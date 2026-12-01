import { runAnalysis } from "@/lib/analyzer";
import { DualComparisonOverview } from "@/components/DualComparisonOverview";
import { PreviewLinksWidget } from "@/components/PreviewLinksWidget";
import { VerificationPanel } from "@/components/VerificationPanel";
import { SemrushToolkitSuite } from "@/components/SemrushToolkitSuite";
import { LightspeedAutomateToolkit } from "@/components/LightspeedAutomateToolkit";
import { LeadCapture } from "@/components/LeadCapture";
import { ShareResults } from "@/components/ShareResults";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mobile vs Desktop Comparative Audit Preview — Lightspeed Analyzer",
  description: "Live side-by-side comparison of Mobile Audit vs Desktop Audit Lighthouse scores, Core Web Vitals, and security metrics.",
};

export default async function ComparePreviewPage() {
  const [mobile, desktop] = await Promise.all([
    runAnalysis("https://lightspeedtech.com.ng", "mobile"),
    runAnalysis("https://lightspeedtech.com.ng", "desktop"),
  ]);

  return (
    <div className="min-h-screen">
      <div className="ls-hero">
        <div className="ls-shell relative z-10 py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="chip-ls bg-gold-500/25 border border-gold-400/40 text-gold-200 font-extrabold uppercase tracking-wider text-xs">
              ⚖️ Side-by-Side Dual Analysis
            </span>
            <span className="chip-ls border border-white/25 bg-white/10 text-white font-bold text-xs">
              Live Comparative Report
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Mobile vs Desktop Comparative Audit
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
            Side-by-side performance delta and technical health breakdown for <span className="gradient-text">{mobile.host}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="btn-ls btn-ls-accent shadow-md">
              Analyze Another Website ↗
            </Link>
            <Link href="/preview/a" className="btn-ls btn-ls-ghost">
              View Mobile Audit (5G)
            </Link>
            <Link href="/preview/b" className="btn-ls btn-ls-ghost">
              View Desktop Audit
            </Link>
          </div>
        </div>
      </div>
      <main className="ls-shell py-12 md:py-16">
        <div className="space-y-12">
          <PreviewLinksWidget mobile={mobile} desktop={desktop} />
          <DualComparisonOverview mobile={mobile} desktop={desktop} />
          <VerificationPanel result={mobile} />
          <SemrushToolkitSuite result={mobile} />
          <LightspeedAutomateToolkit result={mobile} />
          <LeadCapture result={mobile} />
          <ShareResults result={mobile} />
          <ConsultationCTA defaultWebsite={mobile.url} />
        </div>
      </main>
    </div>
  );
}
