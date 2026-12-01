import { runAnalysis } from "@/lib/analyzer";
import { ReportViewer } from "@/components/ReportViewer";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mobile Audit Preview (5G Profile) — Lightspeed Analyzer",
  description: "Live interactive preview of Mobile Profile audit with Core Web Vitals, speed metrics under 5G mobile throttling, and on-page SEO diagnostics.",
};

export default async function MobilePreviewPage() {
  const result = await runAnalysis("https://lightspeedtech.com.ng", "mobile");

  return (
    <div className="min-h-screen">
      <div className="ls-hero">
        <div className="ls-shell relative z-10 py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="chip-ls bg-crimson-500/25 border border-crimson-400/40 text-crimson-200 font-extrabold uppercase tracking-wider text-xs">
              📱 Mobile Audit · 5G Throttling Profile
            </span>
            <span className="chip-ls border border-white/25 bg-white/10 text-white font-bold text-xs">
              Live Interactive Report
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Mobile Audit for <span className="gradient-text">{result.host}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
            Simulated 5G mobile network conditions · Core Web Vitals (LCP, CLS, TBT) · Score: {result.overallScore}/100 (Grade {result.grade})
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="btn-ls btn-ls-accent shadow-md">
              Run Your Own Website ↗
            </Link>
            <Link href="/preview/b" className="btn-ls btn-ls-ghost">
              Switch to Desktop Audit →
            </Link>
          </div>
        </div>
      </div>
      <main className="ls-shell py-12 md:py-16">
        <ReportViewer result={result} />
      </main>
    </div>
  );
}
