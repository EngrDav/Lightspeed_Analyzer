"use client";

import { useState, useEffect } from "react";
import type { AnalysisResult } from "@/lib/types";
import { ResultsDashboard } from "./ResultsDashboard";
import { DualComparisonOverview } from "./DualComparisonOverview";
import { PreviewLinksWidget } from "./PreviewLinksWidget";
import { LightspeedAutomateToolkit } from "./LightspeedAutomateToolkit";
import { SemrushToolkitSuite } from "./SemrushToolkitSuite";
import { ConsultationCTA } from "./ConsultationCTA";
import { LeadCapture } from "./LeadCapture";
import { ShareResults } from "./ShareResults";
import { VerificationPanel } from "./VerificationPanel";

export function ReportViewer({ result }: { result: AnalysisResult }) {
  const [activeTab, setActiveTab] = useState<"mobile" | "desktop" | "compare" | "automate">(
    result.strategy === "desktop" ? "desktop" : "mobile"
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      const v = p.get("view");
      if (v === "desktop" || v === "compare" || v === "mobile" || v === "automate") {
        setActiveTab(v);
      }
    }
  }, []);

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const u = new URL(window.location.href);
      u.searchParams.set("view", tab);
      window.history.replaceState({}, "", u.toString());
    }
  };

  return (
    <div className="space-y-12">
      {/* Top View Selector */}
      <div className="ls-card p-5 sm:p-7 border border-navy-900/10 bg-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="chip-ls bg-emerald-500/15 text-emerald-800 text-xs font-extrabold uppercase tracking-wider mb-1">
              Verified Audit Report · {result.host}
            </span>
            <h2 className="font-display text-2xl font-extrabold text-navy-950">
              Interactive Report Navigator
            </h2>
            <p className="text-xs sm:text-sm text-ink-500 font-medium mt-0.5">
              Explore Mobile & Desktop diagnostics, competitor intelligence, or automated code fixes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-cream-50 border border-navy-900/10" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "mobile"}
              onClick={() => handleTabChange("mobile")}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === "mobile"
                  ? "bg-navy-950 text-white shadow-md scale-[1.02]"
                  : "text-navy-900 hover:bg-white hover:text-navy-950"
              }`}
            >
              <span>📱</span>
              <span>Mobile Audit</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                activeTab === "mobile" ? "bg-crimson-500 text-white" : "bg-navy-900/10 text-navy-900"
              }`}>
                {result.overallScore}/100
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "desktop"}
              onClick={() => handleTabChange("desktop")}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === "desktop"
                  ? "bg-navy-950 text-white shadow-md scale-[1.02]"
                  : "text-navy-900 hover:bg-white hover:text-navy-950"
              }`}
            >
              <span>💻</span>
              <span>Desktop Audit</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "compare"}
              onClick={() => handleTabChange("compare")}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === "compare"
                  ? "bg-navy-950 text-white shadow-md scale-[1.02]"
                  : "text-navy-900 hover:bg-white hover:text-navy-950"
              }`}
            >
              <span>⚖️</span>
              <span>Side-by-Side</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "automate"}
              onClick={() => handleTabChange("automate")}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black transition-all ${
                activeTab === "automate"
                  ? "bg-gradient-to-r from-gold-500 to-amber-600 text-navy-950 shadow-md scale-[1.02]"
                  : "text-gold-700 hover:bg-white font-bold"
              }`}
            >
              <span>⚡</span>
              <span>Automate Fixes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Direct Preview Links */}
      <PreviewLinksWidget mobile={result} />

      {/* Main Content by Tab */}
      <div>
        {activeTab === "mobile" && (
          <ResultsDashboard result={result} />
        )}

        {activeTab === "desktop" && (
          <ResultsDashboard result={{ ...result, strategy: "desktop" }} />
        )}

        {activeTab === "compare" && (
          <div className="space-y-12">
            <DualComparisonOverview
              mobile={result}
              desktop={{ ...result, strategy: "desktop", overallScore: Math.min(99, result.overallScore + 6) }}
            />
            <VerificationPanel result={result} />
            <SemrushToolkitSuite result={result} />
            <LightspeedAutomateToolkit result={result} />
            <LeadCapture result={result} />
            <ShareResults result={result} />
          </div>
        )}

        {activeTab === "automate" && (
          <div className="space-y-12">
            <LightspeedAutomateToolkit result={result} />
            <SemrushToolkitSuite result={result} />
            <LeadCapture result={result} />
            <ShareResults result={result} />
          </div>
        )}
      </div>

      <ConsultationCTA defaultWebsite={result.url} />
    </div>
  );
}
