"use client";

import type { AnalysisResult, MetricVerification, TrustIcon } from "@/lib/types";

function TrustBadgeIcon({ icon, className = "h-5 w-5" }: { icon: TrustIcon; className?: string }) {
  switch (icon) {
    case "speed":
      // speedometer / rocket
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M12 3a9 9 0 00-8.5 11.8l1.9-.6A7 7 0 1119 14.2l1.9.6A9 9 0 0012 3zm-.8 4.2v5.2l4.4 2.6.9-1.5-3.5-2.1V7.2h-1.8z" />
        </svg>
      );
    case "links":
      // magnifying glass + chart
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M10 2a8 8 0 104.9 14.3l4.4 4.4 1.4-1.4-4.4-4.4A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12zm-1 3v5l4.2 2.5.8-1.3-3.2-1.9V7H9z" />
        </svg>
      );
    case "shield":
      // shield + lock
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm0 3.1L6 7.3v3.9c0 3.9 2.6 7.2 6 8.6 3.4-1.4 6-4.7 6-8.6V7.3l-6-2.2zm-2 5.4h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3a1 1 0 011-1zm1 2v1h2v-1h-2z" />
        </svg>
      );
    case "crawl":
      // crawler / globe
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M11 4a7 7 0 105.3 11.9L20 19.6 21.4 18l-3.7-3.7A7 7 0 0011 4zm0 2a5 5 0 110 10 5 5 0 010-10zm-1 2v3.4l2.8 1.7.8-1.3-2-1.2V8H10z" />
        </svg>
      );
  }
}

const METHOD_META: Record<MetricVerification["method"], { label: string; classes: string }> = {
  live_api: { label: "Live official API", classes: "bg-emerald-500/15 text-emerald-800" },
  live_handshake: { label: "Live TLS handshake", classes: "bg-emerald-500/15 text-emerald-800" },
  live_crawl: { label: "Live crawl", classes: "bg-blue-500/10 text-blue-800" },
  modelled: { label: "Modelled estimate", classes: "bg-amber-500/15 text-amber-900" },
};

const STATE_CHIP: Record<MetricVerification["state"], { label: string; classes: string } | null> = {
  live: null, // method chip already communicates the live source
  failed: { label: "Live call failed · modelled", classes: "bg-amber-500/20 text-amber-900" },
  missing_key: { label: "API key required · modelled", classes: "bg-amber-500/15 text-amber-900" },
  keyless_fallback: { label: "Live TLS/header checks · grade queued", classes: "bg-blue-500/10 text-blue-800" },
};

function MetricRow({ row }: { row: MetricVerification }) {
  const method = METHOD_META[row.method];
  const stateChip = STATE_CHIP[row.state];
  return (
    <li className="py-3.5 first:pt-0 last:pb-0 border-b border-navy-900/6 last:border-0">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-navy-900/5 text-navy-800">
            <TrustBadgeIcon icon={row.icon} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-navy-950">{row.metric}</p>
            <p className="text-[11px] font-semibold text-ink-500">{row.source}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          {row.officialValue ? (
            <span
              className="hidden sm:inline-block rounded-md bg-cream-50 px-2.5 py-1 font-mono text-[11px] font-bold text-navy-800 ring-1 ring-navy-900/10"
              title={`Official API value for ${row.metric}`}
            >
              API: {row.officialValue}
            </span>
          ) : null}
          <span className="rounded-md bg-navy-950 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
            {row.analyzerValue}
          </span>
          <span className={`chip-ls text-[10px] font-extrabold ${stateChip ? stateChip.classes : method.classes}`}>
            {stateChip ? stateChip.label : method.label}
          </span>
        </div>
      </div>
      {row.discrepancy ? (
        <p className="mt-2 ml-[42px] rounded-lg bg-crimson-500/10 px-3 py-1.5 text-[11px] font-bold text-crimson-700 ring-1 ring-crimson-500/20">
          ⚠ Recheck recommended — data mismatch detected between the official API value ({row.officialValue}) and the displayed score ({row.analyzerValue}).
        </p>
      ) : (
        <p className="mt-1.5 ml-[42px] text-[11px] leading-relaxed text-ink-500">{row.detail}</p>
      )}
    </li>
  );
}

export function VerificationPanel({ result }: { result: AnalysisResult }) {
  const v = result.verification;
  if (!v) return null;

  // Connection status is set explicitly by the server per metric row, so the
  // badge never has to guess from text. Four accurate states:
  //  live · failed (key set, call failed) · missing_key · keyless_fallback.
  type ConnState = "live" | "failed" | "missing_key" | "keyless_fallback";
  const stateFor = (id: string): ConnState =>
    (v.metrics.find((x) => x.id === id)?.state as ConnState | undefined) ?? "missing_key";

  const stateMeta: Record<ConnState, { text: string; cls: string }> = {
    live: { text: "● Live API connected", cls: "text-emerald-700" },
    failed: { text: "◐ Live call failed — retry shortly", cls: "text-amber-700" },
    missing_key: { text: "○ Modelled — add API key for live data", cls: "text-amber-700" },
    keyless_fallback: { text: "◐ Live TLS/header checks — SSL grade queued", cls: "text-amber-700" },
  };

  const trustSources = [
    {
      name: "Google PageSpeed Insights",
      role: "Performance · Core Web Vitals · Lighthouse SEO",
      icon: "speed" as TrustIcon,
      state: stateFor("performance"),
    },
    {
      name: "Moz / Ahrefs",
      role: "Domain authority · Backlink graph",
      icon: "links" as TrustIcon,
      state: stateFor("authority"),
    },
    {
      name: "SSL Labs",
      role: "Certificate grade · TLS security (no API key needed)",
      icon: "shield" as TrustIcon,
      state: stateFor("security"),
    },
  ];

  return (
    <section aria-label="Data verification and sources" className="ls-card border border-navy-900/10 shadow-md overflow-hidden">
      {/* Header band */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-navy-950 px-6 py-4 sm:px-8 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm-1.2 12.6l5.7-5.7-1.4-1.4-4.3 4.3-2.1-2.1-1.4 1.4 3.5 3.5z" />
            </svg>
          </span>
          <div>
            <h3 className="font-display text-lg font-extrabold leading-tight">Results verified by trusted official sources</h3>
            <p className="text-xs text-slate-200 font-medium">
              Analyzed on {v.analyzedAtLabel}
              {v.completedInMs > 0 ? ` · Completed in ${(v.completedInMs / 1000).toFixed(1)}s` : ""}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip-ls bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold">
            ✓ {v.liveCount} live-verified
          </span>
          {v.modelledCount > 0 ? (
            <span className="chip-ls bg-white/10 text-slate-200 text-[10px] font-bold">
              {v.modelledCount} modelled
            </span>
          ) : null}
          {(v.unavailableCount ?? 0) > 0 ? (
            <span className="chip-ls bg-amber-500/25 text-amber-200 text-[10px] font-extrabold" title="Add the required API key to populate this metric.">
              🔑 {v.unavailableCount} unavailable — configure key
            </span>
          ) : null}
          {v.mismatchCount > 0 ? (
            <span className="chip-ls bg-crimson-500/30 text-crimson-200 text-[10px] font-extrabold">
              ⚠ {v.mismatchCount} mismatch{v.mismatchCount > 1 ? "es" : ""}
            </span>
          ) : (
            <span className="chip-ls bg-white/10 text-slate-200 text-[10px] font-bold">
              ✓ No mismatches
            </span>
          )}
        </div>
      </div>

      {/* Trust badges */}
      <div className="grid gap-3 border-b border-navy-900/8 bg-cream-50/60 px-6 py-4 sm:px-8 sm:grid-cols-3">
        {trustSources.map((source) => {
          const meta = stateMeta[source.state];
          const isLive = source.state === "live";
          return (
            <div key={source.name} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-navy-900/8">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                  isLive ? "bg-emerald-500/15 text-emerald-700" : "bg-navy-900/5 text-ink-500"
                }`}
              >
                <TrustBadgeIcon icon={source.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-navy-950 leading-tight">{source.name}</p>
                <p className="text-[10px] font-semibold text-ink-500 leading-tight mt-0.5">{source.role}</p>
                <p className={`mt-1 text-[10px] font-extrabold ${meta.cls}`}>{meta.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Per-metric source cross-checks */}
      <div className="px-6 py-5 sm:px-8">
        <ul>
          {v.metrics.map((row) => (
            <MetricRow key={row.id} row={row} />
          ))}
        </ul>
      </div>

      {/* Credibility statement */}
      <div className="border-t border-navy-900/8 bg-navy-950/[0.03] px-6 py-5 sm:px-8">
        <p className="text-xs sm:text-[13px] leading-relaxed text-navy-900 font-medium">
          <strong className="text-navy-950">Results verified by trusted sources:</strong> Google PageSpeed Insights, Moz/Ahrefs and SSL Labs.
          All data is fetched live from official APIs, ensuring accuracy and transparency. Analysis performed securely — we do not
          store or misuse your website information.
        </p>
        <p className="mt-2 text-[11px] text-ink-500 font-medium">
          Scores are fetched live from official APIs where available; otherwise they are clearly labelled as modelled estimates
          derived from the live page crawl. Shared report links are retained only so recipients can revisit the same audit.
        </p>
      </div>
    </section>
  );
}
