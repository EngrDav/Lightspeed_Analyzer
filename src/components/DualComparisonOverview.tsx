"use client";

import type { AnalysisResult } from "@/lib/types";
import { LinearScore } from "./ScoreGauge";

export function DualComparisonOverview({
  mobile,
  desktop,
}: {
  mobile: AnalysisResult;
  desktop: AnalysisResult;
}) {
  const diffOverall = desktop.overallScore - mobile.overallScore;
  const diffPerf = desktop.scores.performance - mobile.scores.performance;

  return (
    <div className="space-y-8">
      {/* Head to head overview cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Mobile Profile Card */}
        <div className="ls-card p-6 sm:p-8 border-2 border-crimson-500/25 bg-gradient-to-b from-crimson-500/[0.04] to-transparent shadow-lg">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-navy-900/10">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-crimson-500 text-white font-black text-lg shadow-sm">
                📱
              </span>
              <div>
                <span className="chip-ls bg-crimson-500/15 text-crimson-700 text-xs font-black uppercase tracking-wider">
                  Mobile Profile (5G Throttling)
                </span>
                <h3 className="font-display text-xl font-extrabold text-navy-950 mt-1">Mobile Audit Results</h3>
              </div>
            </div>
            <div className="text-right">
              <span className="font-display text-4xl font-black text-navy-950 leading-none">
                {mobile.overallScore}
              </span>
              <span className="text-xs font-extrabold text-ink-500 block mt-1">Grade {mobile.grade}</span>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <LinearScore score={mobile.scores.performance} label="Performance (Mobile 5G)" note="Google Lighthouse mobile device throttling" />
            <LinearScore score={mobile.scores.seo} label="On-Page SEO" note="Mobile viewport responsiveness & structured meta" />
            <LinearScore score={mobile.scores.security} label="Security Grade" note="TLS certificate & HTTP response headers" />
            <LinearScore score={mobile.scores.authority} label="Domain Authority" note="Moz / Ahrefs live data" unavailableReason="Domain Authority data unavailable — please configure a Moz or Ahrefs API key." />
          </div>

          <div className="mt-6 pt-4 border-t border-navy-900/10">
            <p className="text-xs font-extrabold uppercase tracking-wider text-navy-950 mb-3">Key Mobile Core Web Vitals</p>
            <div className="grid grid-cols-2 gap-2 text-center">
              {mobile.vitals.slice(0, 4).map((v) => (
                <div key={v.id} className="bg-cream-50 rounded-xl p-3 border border-navy-900/5">
                  <p className="text-[10px] uppercase font-bold text-ink-500 truncate">{v.label}</p>
                  <p className="font-display text-lg font-black text-navy-950 mt-1">{v.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Profile Card */}
        <div className="ls-card p-6 sm:p-8 border-2 border-violet-500/25 bg-gradient-to-b from-violet-500/[0.04] to-transparent shadow-lg">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-navy-900/10">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white font-black text-lg shadow-sm">
                💻
              </span>
              <div>
                <span className="chip-ls bg-violet-500/15 text-violet-700 text-xs font-black uppercase tracking-wider">
                  Desktop Profile (High-Bandwidth)
                </span>
                <h3 className="font-display text-xl font-extrabold text-navy-950 mt-1">Desktop Audit Results</h3>
              </div>
            </div>
            <div className="text-right">
              <span className="font-display text-4xl font-black text-navy-950 leading-none">
                {desktop.overallScore}
              </span>
              <span className="text-xs font-extrabold text-ink-500 block mt-1">Grade {desktop.grade}</span>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <LinearScore score={desktop.scores.performance} label="Performance (Desktop)" note="High-bandwidth desktop Lighthouse profile" />
            <LinearScore score={desktop.scores.seo} label="On-Page SEO" note="Desktop document hierarchy & full metadata" />
            <LinearScore score={desktop.scores.security} label="Security Grade" note="TLS certificate & HTTP response headers" />
            <LinearScore score={desktop.scores.authority} label="Domain Authority" note="Moz / Ahrefs live data" unavailableReason="Domain Authority data unavailable — please configure a Moz or Ahrefs API key." />
          </div>

          <div className="mt-6 pt-4 border-t border-navy-900/10">
            <p className="text-xs font-extrabold uppercase tracking-wider text-navy-950 mb-3">Key Desktop Core Web Vitals</p>
            <div className="grid grid-cols-2 gap-2 text-center">
              {desktop.vitals.slice(0, 4).map((v) => (
                <div key={v.id} className="bg-cream-50 rounded-xl p-3 border border-navy-900/5">
                  <p className="text-[10px] uppercase font-bold text-ink-500 truncate">{v.label}</p>
                  <p className="font-display text-lg font-black text-navy-950 mt-1">{v.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Head-to-head comparison table */}
      <div className="ls-card overflow-hidden border border-navy-900/10 shadow-lg">
        <div className="p-6 pb-4 border-b border-navy-900/10">
          <p className="eyebrow-ls text-crimson-600">Side-by-Side Diagnostic Breakdown</p>
          <h3 className="font-display text-2xl font-extrabold text-navy-950 mt-1">
            Mobile vs Desktop Variance Matrix
          </h3>
          <p className="text-xs sm:text-sm text-ink-500 font-medium mt-1">
            {diffOverall >= 0
              ? `Desktop scores +${diffOverall} points higher overall (+${diffPerf} pts speed). Mobile optimization requires priority attention for Core Web Vitals.`
              : `Mobile outperforms desktop by +${Math.abs(diffOverall)} points overall.`}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-950 text-white text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-extrabold">Metric / Signal</th>
                <th className="px-6 py-4 font-extrabold text-crimson-300">📱 Mobile Audit (5G)</th>
                <th className="px-6 py-4 font-extrabold text-violet-200">💻 Desktop Audit</th>
                <th className="px-6 py-4 font-extrabold text-right">Variance Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/6">
              <tr className="bg-cream-50/70">
                <td className="px-6 py-3.5 font-extrabold text-navy-950">Overall Website Health</td>
                <td className="px-6 py-3.5 font-black text-navy-950">{mobile.overallScore}/100 ({mobile.grade})</td>
                <td className="px-6 py-3.5 font-black text-navy-950">{desktop.overallScore}/100 ({desktop.grade})</td>
                <td className="px-6 py-3.5 text-right font-black text-xs">
                  <span className={diffOverall >= 0 ? "text-emerald-700 bg-emerald-500/15 px-2 py-0.5 rounded-full" : "text-crimson-700 bg-crimson-500/15 px-2 py-0.5 rounded-full"}>
                    {diffOverall >= 0 ? `+${diffOverall} Desktop` : `+${Math.abs(diffOverall)} Mobile`}
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-bold text-navy-950">Page Performance Score</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{mobile.scores.performance}/100</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{desktop.scores.performance}/100</td>
                <td className="px-6 py-3.5 text-right font-extrabold text-xs">
                  <span className={diffPerf >= 0 ? "text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded" : "text-crimson-700 bg-crimson-500/10 px-2 py-0.5 rounded"}>
                    {diffPerf >= 0 ? `+${diffPerf} pts` : `${diffPerf} pts`}
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-bold text-navy-950">On-Page SEO Score</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{mobile.scores.seo}/100</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{desktop.scores.seo}/100</td>
                <td className="px-6 py-3.5 text-right text-xs text-ink-500 font-semibold">Shared HTML Hierarchy</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-bold text-navy-950">Security & Encryption</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{mobile.scores.security}/100</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{desktop.scores.security}/100</td>
                <td className="px-6 py-3.5 text-right text-xs text-ink-500 font-semibold">Origin TLS Standard</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-bold text-navy-950">Domain Authority Index</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{mobile.scores.authority != null ? `${mobile.scores.authority}/100` : <span className="text-[11px] font-bold text-amber-700">Unavailable</span>}</td>
                <td className="px-6 py-3.5 font-extrabold text-navy-900">{desktop.scores.authority != null ? `${desktop.scores.authority}/100` : <span className="text-[11px] font-bold text-amber-700">Unavailable</span>}</td>
                <td className="px-6 py-3.5 text-right text-xs text-ink-500 font-semibold">Domain-Wide Footprint</td>
              </tr>
              
              {/* Core web vitals comparative rows */}
              {mobile.vitals.map((mv, idx) => {
                const dv = desktop.vitals[idx];
                return (
                  <tr key={mv.id}>
                    <td className="px-6 py-3.5 font-bold text-navy-900">{mv.label}</td>
                    <td className="px-6 py-3.5 font-black text-navy-950">{mv.value}</td>
                    <td className="px-6 py-3.5 font-black text-navy-950">{dv?.value ?? "—"}</td>
                    <td className="px-6 py-3.5 text-right text-xs">
                      {mv.status === "pass" && dv?.status === "pass" ? (
                        <span className="text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded font-extrabold">✓ Both Pass</span>
                      ) : (
                        <span className="text-amber-800 bg-amber-500/15 px-2 py-0.5 rounded font-bold">Optimisation Needed</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
