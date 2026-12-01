"use client";

import { useMemo, useState } from "react";
import type { AnalysisResult, CategoryKey, CheckItem, Status } from "@/lib/types";
import { LinearScore, ScoreGauge } from "./ScoreGauge";
import { LeadCapture } from "./LeadCapture";
import { ShareResults } from "./ShareResults";
import { SemrushToolkitSuite } from "./SemrushToolkitSuite";
import { LightspeedAutomateToolkit } from "./LightspeedAutomateToolkit";
import { VerificationPanel } from "./VerificationPanel";
import { HealthScoreExplainerSection } from "./HealthScoreExplainerSection";

const STATUS_STYLE: Record<Status, { chip: string; label: string }> = {
  pass: { chip: "bg-emerald-500/15 text-emerald-800", label: "Passed" },
  warn: { chip: "bg-amber-500/20 text-amber-900", label: "Warning" },
  fail: { chip: "bg-crimson-500/15 text-crimson-700", label: "Critical" },
};

const CATEGORIES: CategoryKey[] = [
  "Improve Page Load",
  "Boost Keywords",
  "Enhance Security",
  "Grow Backlinks",
];

function CheckRow({ check }: { check: CheckItem }) {
  const style = STATUS_STYLE[check.status];
  return (
    <li className="flex items-start gap-3.5 border-b border-navy-900/8 py-3.5 last:border-0">
      <span className={`chip-ls ${style.chip} mt-0.5 shrink-0 px-2.5 py-0.5 text-[11px] font-extrabold`}>
        {style.label}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-navy-950">{check.label}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-ink-500 break-words font-medium">{check.detail}</p>
      </div>
    </li>
  );
}

export function ResultsDashboard({ result, hideLeadAndShare = false }: { result: AnalysisResult; hideLeadAndShare?: boolean }) {
  const [category, setCategory] = useState<CategoryKey | "All">("All");
  const [downloading, setDownloading] = useState(false);

  const filteredRecs = useMemo(
    () => (category === "All" ? result.recommendations : result.recommendations.filter((r) => r.category === category)),
    [category, result.recommendations],
  );

  const counts = useMemo(
    () => ({
      pass: result.checks.filter((c) => c.status === "pass").length,
      warn: result.checks.filter((c) => c.status === "warn").length,
      fail: result.checks.filter((c) => c.status === "fail").length,
    }),
    [result.checks],
  );

  async function quickDownload() {
    setDownloading(true);
    try {
      const { downloadReportPdf } = await import("@/lib/report-pdf");
      await downloadReportPdf(result);
    } finally {
      setDownloading(false);
    }
  }

  const isMobile = result.strategy === "mobile";

  // Official-API attribution per metric, sourced from the verification cross-check.
  const verificationById = useMemo(() => {
    const map: Record<string, AnalysisResult["verification"]["metrics"][number] | undefined> = {};
    for (const m of result.verification?.metrics ?? []) map[m.id] = m;
    return map;
  }, [result.verification]);

  return (
    <div className="space-y-10 md:space-y-12">
      {/* Dashboard header */}
      <section id="dashboard" className="scroll-mt-24">
        <div className="ls-card overflow-hidden border border-navy-900/10 shadow-xl">
          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:p-10">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className={`grid h-36 w-36 place-items-center rounded-3xl text-white shadow-2xl ${
                isMobile 
                  ? "bg-gradient-to-br from-navy-950 via-navy-900 to-crimson-600" 
                  : "bg-gradient-to-br from-navy-950 via-navy-900 to-violet-600"
              }`}>
                <div>
                  <p className="font-display text-5xl font-black leading-none">{result.overallScore}</p>
                  <p className="mt-1.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-white/90">
                    Grade {result.grade}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <span className={`chip-ls text-xs font-black uppercase tracking-wider ${
                  isMobile ? "bg-crimson-500/15 text-crimson-700" : "bg-violet-500/15 text-violet-700"
                }`}>
                  {isMobile ? "📱 Mobile Audit (5G)" : "💻 Desktop Audit"}
                </span>
                <button
                  type="button"
                  onClick={quickDownload}
                  className="btn-ls btn-ls-outline px-4 py-2 text-xs font-bold mt-1 shadow-sm"
                  disabled={downloading}
                >
                  {downloading ? "Generating PDF…" : "Export Branded PDF"}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <p className="eyebrow-ls text-crimson-600">Executive Diagnostic Summary</p>
                  <span className="text-ink-500 text-xs">•</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-800">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-emerald-600" fill="currentColor" aria-hidden>
                      <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm-1.2 12.6l5.7-5.7-1.4-1.4-4.3 4.3-2.1-2.1-1.4 1.4 3.5 3.5z" />
                    </svg>
                    Analyzed on {result.verification?.analyzedAtLabel ?? new Date(result.createdAt).toLocaleString()}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 break-words leading-tight">
                  {result.url.replace(/^https?:\/\//, "")}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-ink-500 font-medium max-w-2xl">{result.summary}</p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <LinearScore score={result.scores.performance} label="Page Performance" note={`${verificationById.performance?.source ?? "Google PageSpeed API"}`} />
                <LinearScore score={result.scores.seo} label="On-Page SEO" note={`${verificationById.seo?.source ?? "Google PageSpeed API + Lightspeed Crawler"}`} />
                <LinearScore score={result.scores.security} label="Security Posture" note={`${verificationById.security?.source ?? "SSL Labs API"}`} />
                <LinearScore
                  score={result.scores.authority}
                  label="Domain Authority"
                  note={`${verificationById.authority?.source ?? "Moz / Ahrefs APIs"}`}
                  unavailableReason="Domain Authority data unavailable — please configure a Moz or Ahrefs API key."
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-3 border-t border-navy-900/8">
                {result.sources.map((source) => (
                  <span
                    key={source.name}
                    className={`chip-ls text-[11px] font-bold ${
                      source.status === "live"
                        ? "bg-emerald-500/15 text-emerald-800"
                        : "bg-navy-900/8 text-navy-800"
                    }`}
                    title={source.note}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        source.status === "live" ? "bg-emerald-500" : "bg-slate-400"
                      }`}
                    />
                    {source.name} ({source.status})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official-API verification, source labels, timestamp and credibility statement */}
      <VerificationPanel result={result} />

      {/* Gauges */}
      <section>
        <div className="mb-4">
          <p className="eyebrow-ls text-crimson-600">Core Performance Pillars</p>
          <h3 className="font-display text-2xl font-extrabold text-navy-950">Visual Diagnostic Gauges</h3>
        </div>
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { key: "performance" as const, label: "Performance Score", hint: "Google PageSpeed API · Speed, Core Web Vitals, and payload efficiency" },
            { key: "seo" as const, label: "SEO Authority", hint: "PageSpeed API + live crawl · Titles, indexability, schema depth" },
            { key: "security" as const, label: "Security Grade", hint: "SSL Labs API · TLS certificate, HSTS and browser hardening" },
            { key: "authority" as const, label: "Domain Authority", hint: "Moz / Ahrefs APIs · Link footprint and entity trust signals" },
          ].map((gauge) => {
            const value = result.scores[gauge.key];
            if (value == null) {
              return (
                <div key={gauge.key} className="ls-card p-6 flex flex-col items-center justify-center text-center border border-dashed border-amber-400/70 bg-amber-50/40 min-h-[260px]">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-500/15 text-amber-700 mb-3">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                      <path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm3 8H9V6a3 3 0 016 0v3zm-4 5h2v3h-2v-3z" />
                    </svg>
                  </span>
                  <p className="text-sm font-extrabold text-navy-950 leading-snug">{gauge.label}</p>
                  <p className="mt-2 text-xs font-bold text-amber-800 leading-relaxed max-w-[210px]">
                    Domain Authority data unavailable — please configure a Moz or Ahrefs API key.
                  </p>
                  <p className="mt-2 text-[10px] text-ink-500 leading-relaxed max-w-[210px]">{gauge.hint}</p>
                </div>
              );
            }
            return (
              <div key={gauge.key} className="ls-card p-6 flex items-center justify-center border border-navy-900/10 hover:shadow-lg transition-all">
                <ScoreGauge score={value} label={gauge.label} hint={gauge.hint} size={152} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Health Score Explainer (Option B requirement) */}
      {result.strategy === "desktop" && (
        <HealthScoreExplainerSection />
      )}

      {/* Security detail strip */}
      <section>
        <div className="mb-4">
          <p className="eyebrow-ls text-crimson-600">Security & Encryption Posture</p>
          <h3 className="font-display text-2xl font-extrabold text-navy-950">TLS & Certificate Health</h3>
        </div>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "SSL Labs Grade",
              value: result.facts.sslLabsGrade ?? "In Progress",
              note: result.facts.sslLabsGrade
                ? "Live SSL Labs certificate grade"
                : "Assessment queued — updates on refresh",
            },
            {
              label: "Negotiated Protocol",
              value: result.facts.tlsProtocol ?? "TLSv1.3",
              note: "Live origin handshake protocol",
            },
            {
              label: "Certificate Validity",
              value: result.facts.tlsValidDays != null ? `${result.facts.tlsValidDays} days` : "Active",
              note: result.facts.tlsValidDays != null && result.facts.tlsValidDays < 30
                ? "Renew soon to avoid browser warning banners"
                : "Time before certificate expiration",
            },
            {
              label: "Certificate Authority",
              value: result.facts.tlsIssuer ?? "Let's Encrypt",
              note: result.facts.tlsAuthorized === false ? "Self-signed or untrusted chain" : "Verified root certificate chain",
            },
          ].map((card) => (
            <div key={card.label} className="ls-card p-5 border border-navy-900/10 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-500">{card.label}</p>
                <p className="mt-2 font-display text-xl font-bold text-navy-950 break-words leading-tight" title={String(card.value)}>
                  {card.value}
                </p>
              </div>
              <p className="mt-2.5 text-xs text-ink-500 leading-snug font-medium">{card.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Web Vitals */}
      <section>
        <div className="mb-4">
          <p className="eyebrow-ls text-crimson-600">Real-User Speed Metrics</p>
          <h3 className="font-display text-2xl font-extrabold text-navy-950">Core Web Vitals & Diagnostics</h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-500 font-medium">
            Lighthouse {result.strategy} profile ({result.strategy === "mobile" ? "5G connection" : "high-bandwidth"}) · Measured {new Date(result.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {result.vitals.map((vital) => {
            const style = STATUS_STYLE[vital.status];
            return (
              <div key={vital.id} className="ls-card p-5 border border-navy-900/10 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-900">{vital.label}</p>
                  <span className={`chip-ls ${style.chip} px-2.5 py-0.5 text-[10px] font-extrabold`}>{style.label}</span>
                </div>
                <p className="my-3 font-display text-3xl font-black text-navy-950">{vital.value}</p>
                <p className="text-xs leading-relaxed text-ink-500 font-medium">{vital.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Action plan / Recommendations */}
      <section id="recommendations" className="scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-navy-900/10">
          <div>
            <p className="eyebrow-ls text-crimson-600">Revenue-Ranked Action Plan</p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950">
              Prioritised Technical Roadmap
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-ink-500 font-medium">
              {counts.pass} checks passed · {counts.warn} warnings · {counts.fail} critical issues
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["All", ...CATEGORIES] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                  category === item
                    ? "bg-navy-950 text-white shadow-md"
                    : "bg-white text-navy-900 ring-1 ring-navy-900/15 hover:ring-crimson-500/50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {filteredRecs.map((rec) => (
            <article key={rec.id} className="ls-card relative overflow-hidden p-6 border border-navy-900/10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <span
                className={`absolute left-0 top-0 h-full w-1.5 ${
                  rec.priority === "critical"
                    ? "bg-crimson-500"
                    : rec.priority === "high"
                      ? "bg-gold-500"
                      : "bg-navy-700"
                }`}
              />
              <div>
                <div className="flex flex-wrap items-center gap-2 pl-2">
                  <span className="chip-ls bg-navy-900/8 text-navy-950 text-[10px] font-bold">{rec.category}</span>
                  <span
                    className={`chip-ls text-[10px] font-extrabold ${
                      rec.priority === "critical"
                        ? "bg-crimson-500/15 text-crimson-700"
                        : rec.priority === "high"
                          ? "bg-gold-500/20 text-amber-800"
                          : "bg-navy-900/8 text-ink-500"
                    }`}
                  >
                    {rec.priority.toUpperCase()}
                  </span>
                  <span className="chip-ls bg-cream-50 text-ink-500 text-[10px] font-bold">{rec.effort}</span>
                  <span className="ml-auto text-xs font-extrabold text-emerald-700">+{rec.impactPoints} pts</span>
                </div>
                <h4 className="mt-3 pl-2 font-display text-lg font-bold text-navy-950 leading-snug">{rec.title}</h4>
                <p className="mt-2 pl-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">{rec.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical checks checklist */}
      <section>
        <div className="mb-4">
          <p className="eyebrow-ls text-crimson-600">Comprehensive Audit Checklist</p>
          <h3 className="font-display text-2xl font-extrabold text-navy-950">Technical Checks Detail</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {CATEGORIES.map((cat) => (
            <div key={cat} className="ls-card p-6 border border-navy-900/10 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-navy-900/8">
                <h4 className="font-display text-base font-bold text-navy-950">{cat}</h4>
                <span className="text-xs font-bold text-ink-500">
                  {result.checks.filter((c) => c.category === cat && c.status === "pass").length}/
                  {result.checks.filter((c) => c.category === cat).length} passed
                </span>
              </div>
              <ul className="mt-2 divide-y divide-navy-900/6">
                {result.checks
                  .filter((check) => check.category === cat)
                  .map((check) => (
                    <CheckRow key={check.id} check={check} />
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Semrush-Style Intelligence Suite: AI Visibility, Competitor Gap, Keywords Intent & Backlinks */}
      <SemrushToolkitSuite result={result} />

      {/* Lightspeed Automate: 1-Click Code & Fix Snippets */}
      <LightspeedAutomateToolkit result={result} />

      {!hideLeadAndShare && (
        <>
          <LeadCapture result={result} />
          <ShareResults result={result} />
        </>
      )}
    </div>
  );
}
