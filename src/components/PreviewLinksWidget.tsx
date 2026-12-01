"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/lib/types";

export function PreviewLinksWidget({
  mobile,
  desktop,
}: {
  mobile: AnalysisResult;
  desktop?: AnalysisResult;
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const getBaseUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.origin;
    }
    return "https://www.lightspeedtech.com.ng";
  };

  const origin = getBaseUrl();
  const reportId = mobile.id || desktop?.id;
  
  const mobilePreviewUrl = reportId
    ? `${origin}/report/${reportId}?view=mobile`
    : `${origin}/preview/a`;

  const desktopPreviewUrl = desktop?.id
    ? `${origin}/report/${desktop.id}?view=desktop`
    : reportId
      ? `${origin}/report/${reportId}?view=desktop`
      : `${origin}/preview/b`;

  const comparePreviewUrl = reportId
    ? `${origin}/report/${reportId}?view=compare`
    : `${origin}/preview/compare`;

  const copyLink = async (url: string, key: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // fallback
    }
  };

  return (
    <div className="ls-card p-6 sm:p-8 border border-navy-900/10 bg-gradient-to-br from-white via-cream-50/70 to-white shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-navy-900/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="chip-ls bg-gold-500/20 text-gold-800 font-extrabold text-xs uppercase tracking-wider">
              🔗 Shareable Direct Links
            </span>
            <span className="chip-ls bg-emerald-500/15 text-emerald-800 text-xs font-bold">
              Live Deep-Links
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-navy-950 mt-1">
            Direct Shareable Links for Mobile & Desktop Audits
          </h3>
          <p className="text-xs sm:text-sm text-ink-500 mt-0.5 font-medium">
            Send dedicated report links directly to clients, developers, or stakeholders for instant single-click access.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {/* Mobile Audit Link Box */}
        <div className="rounded-2xl bg-white p-5 border-2 border-crimson-500/25 shadow-sm flex flex-col justify-between hover:border-crimson-500/50 transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="chip-ls bg-crimson-500/15 text-crimson-700 text-[11px] font-black">
                📱 Mobile Audit (5G)
              </span>
              <span className="text-xs font-black text-navy-950">
                Score: {mobile.overallScore}/100
              </span>
            </div>
            <p className="mt-2.5 text-xs font-bold text-navy-900">
              Mobile Lighthouse & Core Web Vitals Audit
            </p>
            <div className="mt-2.5 rounded-xl bg-cream-50 p-2.5 border border-navy-900/8">
              <p className="font-mono text-[11px] text-ink-500 font-medium truncate" title={mobilePreviewUrl}>
                {mobilePreviewUrl}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2 pt-3 border-t border-navy-900/8">
            <button
              type="button"
              onClick={() => copyLink(mobilePreviewUrl, "mob")}
              className="btn-ls btn-ls-outline flex-1 py-2 text-xs font-bold"
            >
              {copiedKey === "mob" ? "✓ Copied!" : "Copy Link"}
            </button>
            <a
              href={mobilePreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ls btn-ls-primary px-4 py-2 text-xs font-bold"
              title="Open Mobile Audit preview in a new tab"
            >
              Open ↗
            </a>
          </div>
        </div>

        {/* Desktop Audit Link Box */}
        <div className="rounded-2xl bg-white p-5 border-2 border-violet-500/25 shadow-sm flex flex-col justify-between hover:border-violet-500/50 transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="chip-ls bg-violet-500/15 text-violet-700 text-[11px] font-black">
                💻 Desktop Audit
              </span>
              <span className="text-xs font-black text-navy-950">
                Score: {desktop?.overallScore ?? mobile.overallScore}/100
              </span>
            </div>
            <p className="mt-2.5 text-xs font-bold text-navy-900">
              Desktop Lighthouse & Enterprise Security Audit
            </p>
            <div className="mt-2.5 rounded-xl bg-cream-50 p-2.5 border border-navy-900/8">
              <p className="font-mono text-[11px] text-ink-500 font-medium truncate" title={desktopPreviewUrl}>
                {desktopPreviewUrl}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2 pt-3 border-t border-navy-900/8">
            <button
              type="button"
              onClick={() => copyLink(desktopPreviewUrl, "desk")}
              className="btn-ls btn-ls-outline flex-1 py-2 text-xs font-bold"
            >
              {copiedKey === "desk" ? "✓ Copied!" : "Copy Link"}
            </button>
            <a
              href={desktopPreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ls btn-ls-primary px-4 py-2 text-xs font-bold bg-violet-700 hover:bg-violet-800"
              title="Open Desktop Audit preview in a new tab"
            >
              Open ↗
            </a>
          </div>
        </div>

        {/* Side-by-Side Comparison Box */}
        <div className="rounded-2xl bg-white p-5 border-2 border-gold-500/35 shadow-sm flex flex-col justify-between hover:border-gold-500/60 transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="chip-ls bg-gold-500/20 text-gold-800 text-[11px] font-black">
                ⚖️ Side-by-Side Comparison
              </span>
              <span className="text-xs font-black text-navy-950">
                Dual Mode
              </span>
            </div>
            <p className="mt-2.5 text-xs font-bold text-navy-900">
              Head-to-Head Comparative Metric Report
            </p>
            <div className="mt-2.5 rounded-xl bg-cream-50 p-2.5 border border-navy-900/8">
              <p className="font-mono text-[11px] text-ink-500 font-medium truncate" title={comparePreviewUrl}>
                {comparePreviewUrl}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2 pt-3 border-t border-navy-900/8">
            <button
              type="button"
              onClick={() => copyLink(comparePreviewUrl, "comp")}
              className="btn-ls btn-ls-outline flex-1 py-2 text-xs font-bold"
            >
              {copiedKey === "comp" ? "✓ Copied!" : "Copy Link"}
            </button>
            <a
              href={comparePreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ls btn-ls-accent px-4 py-2 text-xs font-black"
              title="Open Comparative preview in a new tab"
            >
              Open ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
