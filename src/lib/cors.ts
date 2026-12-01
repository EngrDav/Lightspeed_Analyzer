/**
 * Origin-restricted CORS for the public analyzer API.
 *
 * The Elementor widget on lightspeedtech.com.ng calls these endpoints
 * cross-origin. We allow only known Lightspeed origins — never "*" — so the
 * API cannot be embedded and abused by arbitrary third-party sites.
 */

const ALLOWED_ORIGINS = new Set([
  "https://lightspeedtech.com.ng",
  "https://www.lightspeedtech.com.ng",
  "http://localhost:3000",
  "https://lightspeed-analyzer.vercel.app",
  "https://lightspeed-analyzer-webmasters-academy.vercel.app",
]);

/** Returns CORS headers when the request origin is explicitly allow-listed. */
export function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin");
  if (!origin) return {};

  // Also permit any *.lightspeedtech.com.ng subdomain (staging, etc.).
  let allowed = ALLOWED_ORIGINS.has(origin);
  if (!allowed) {
    try {
      const host = new URL(origin).hostname;
      allowed = host === "lightspeedtech.com.ng" || host.endsWith(".lightspeedtech.com.ng");
    } catch {
      allowed = false;
    }
  }
  if (!allowed) return {};

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

/** Standard preflight responder. */
export function corsPreflight(request: Request): Response {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}
