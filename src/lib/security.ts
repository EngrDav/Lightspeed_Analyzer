import nodeNet from "node:net";

/**
 * Security helpers for the public analyzer endpoint.
 * Submitted URLs are treated as untrusted input: only public http(s) hosts
 * may be fetched, redirects are bounded, and responses are size-capped.
 */

export class UrlRejectedError extends Error {}

const MAX_URL_LENGTH = 2048;
const MAX_REDIRECTS = 3;
export const MAX_HTML_BYTES = 3_000_000; // 3 MB — an HTML audit never needs more

/** Block obvious non-hostnames and disallow credentials / non-http schemes. */
export function validatePublicUrl(raw: string): URL {
  if (!raw || raw.length > MAX_URL_LENGTH) {
    throw new UrlRejectedError("Please enter a valid website URL.");
  }
  let value = raw.trim();
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new UrlRejectedError("That doesn't look like a valid website address.");
  }

  if (!/^https?:$/.test(parsed.protocol)) {
    throw new UrlRejectedError("Only http and https websites can be analyzed.");
  }
  if (parsed.username || parsed.password) {
    throw new UrlRejectedError("URLs with login credentials are not allowed.");
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, "");
  if (!hostname || !hostname.includes(".") || hostname.includes(" ")) {
    throw new UrlRejectedError("Please enter a valid domain name (e.g. example.com).");
  }

  if (isBlockedHostname(hostname)) {
    throw new UrlRejectedError("That address is not a publicly accessible website.");
  }

  return parsed;
}

/** True for localhost, link-local, private RFC1918 ranges and metadata endpoints. */
export function isBlockedHostname(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (h === "localhost" || h.endsWith(".localhost") || h === "localhost.localdomain") return true;
  if (h === "0.0.0.0" || h === "::" || h === "::1") return true;
  if (h.endsWith(".local") || h.endsWith(".internal") || h.endsWith(".localdomain")) return true;
  if (h.endsWith(".test") || h.endsWith(".example") || h.endsWith(".invalid")) return true;

  // Cloud / link-local metadata endpoints must never be reachable.
  if (h === "169.254.169.254" || h === "metadata.google.internal") return true;
  if (h === "fd00:ec2::254") return true;

  // IPv4 private / reserved ranges.
  if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h)) {
    const [a, b] = h.split(".").map(Number);
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 0) return true;
    if (a >= 224) return true; // multicast + reserved
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a === 192 && b === 0) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
  }

  // IPv6 — block unique-local (fc00::/7), link-local (fe80::/10), loopback.
  if (h.includes(":")) {
    if (/^f[cd][0-9a-f]{2}:/.test(h)) return true;
    if (/^fe[89ab][0-9a-f]:/.test(h)) return true;
  }

  return false;
}

/**
 * Resolve a hostname and reject it if any resolved address is private.
 * Defense in depth: hostname blocklists can be bypassed with DNS rebinding,
 * so we verify the actual resolved IPs before crawling.
 */
export async function assertPublicHost(hostname: string): Promise<void> {
  if (isBlockedHostname(hostname)) {
    throw new UrlRejectedError("That address is not a publicly accessible website.");
  }
  // IPv6 literals / raw IPs are already classified above.
  if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname) || hostname.includes(":")) {
    return;
  }

  const dns = await import("node:dns/promises");
  let addresses: { address: string; family: number }[];
  try {
    addresses = await dns.lookup(hostname, { all: true, verbatim: true });
  } catch {
    throw new UrlRejectedError("We couldn't resolve that domain. Please check the URL and try again.");
  }
  if (!addresses.length) {
    throw new UrlRejectedError("That domain has no public DNS records.");
  }
  for (const { address } of addresses) {
    if (isBlockedIp(address)) {
      throw new UrlRejectedError("That address resolves to a private or internal network and cannot be scanned.");
    }
  }
}

export function isBlockedIp(ip: string): boolean {
  const clean = ip.replace(/^::ffff:/, ""); // IPv4-mapped IPv6
  if (clean.includes(":")) {
    return /^f[cd]/i.test(clean) || /^fe[89ab]/i.test(clean) || clean === "::1" || clean === "::";
  }
  const parts = clean.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true;
  const [a, b] = parts;
  return (
    a === 10 ||
    a === 127 ||
    a === 0 ||
    a >= 224 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 169 && b === 254) ||
    (a === 100 && b >= 64 && b <= 127)
  );
}

/**
 * Fetch an HTML document safely: bounded redirects (each hop re-validated),
 * hard timeout, content-type/size cap and an SSRF check on every redirect.
 */
export async function safeHtmlFetch(initialUrl: URL, timeoutMs = 12000): Promise<{
  response: Response | null;
  finalUrl: string;
  redirectCount: number;
}> {
  let current = initialUrl;
  let redirectCount = 0;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    // Validate the exact hostname that fetch() will resolve; do not normalize
    // away "www." here because it can resolve differently from the apex host.
    await assertPublicHost(current.hostname);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let res: Response;
    try {
      res = await fetch(current.toString(), {
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "user-agent": "Mozilla/5.0 (compatible; LightspeedAnalyzer/1.0; +https://www.lightspeedtech.com.ng)",
          accept: "text/html,application/xhtml+xml",
          "accept-encoding": "gzip, deflate, br",
        },
      });
    } catch {
      clearTimeout(timer);
      return { response: null, finalUrl: current.toString(), redirectCount };
    } finally {
      clearTimeout(timer);
    }

    const status = res.status;
    if (status >= 300 && status < 400 && res.headers.get("location")) {
      if (redirectCount >= MAX_REDIRECTS) {
        return { response: null, finalUrl: current.toString(), redirectCount };
      }
      const next = new URL(res.headers.get("location") as string, current);
      if (!/^https?:$/.test(next.protocol) || isBlockedHostname(next.hostname)) {
        return { response: null, finalUrl: current.toString(), redirectCount };
      }
      await assertPublicHost(next.hostname).catch(() => {
        throw new UrlRejectedError("The website redirects to a private or invalid address.");
      });
      current = next;
      redirectCount += 1;
      continue;
    }

    // Guard against absurd payloads before buffering the body.
    const lengthHeader = Number(res.headers.get("content-length") ?? "0");
    if (lengthHeader > MAX_HTML_BYTES) {
      return { response: null, finalUrl: current.toString(), redirectCount };
    }
    const contentType = (res.headers.get("content-type") ?? "").toLowerCase();
    if (contentType && !contentType.includes("html") && !contentType.includes("text")) {
      // Still allow it through; some servers omit/lie about content type.
    }

    // Stream with a hard byte cap so a huge body cannot exhaust memory.
    const limited = await capResponseBody(res, MAX_HTML_BYTES);
    return { response: limited, finalUrl: current.toString(), redirectCount };
  }

  return { response: null, finalUrl: current.toString(), redirectCount };
}

async function capResponseBody(res: Response, maxBytes: number): Promise<Response> {
  const reader = res.clone().body?.getReader();
  if (!reader) return res;
  let size = 0;
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      size += value.byteLength;
      if (size > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          /* noop */
        }
        break;
      }
      chunks.push(value);
    }
  }
  const body = chunks.length ? Buffer.concat(chunks).toString("utf8") : await res.text();
  return new Response(body.slice(0, maxBytes * 4), {
    status: res.status,
    headers: res.headers,
  });
}

/** Keep unused node import referenced for future socket-level checks. */
export const _net = nodeNet;
