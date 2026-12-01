import { runAnalysis } from "@/lib/analyzer";
import { ReportViewer } from "@/components/ReportViewer";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Desktop Audit Preview — Lightspeed Analyzer",
  description: "Live interactive preview of Desktop Profile audit with high-bandwidth Lighthouse performance and enterprise security headers.",
};

export default async function DesktopPreviewPage() {
  const result = await runAnalysis("https://lightspeedtech.com.ng", "desktop");

  return (
    <div className="min-h-screen">
      <div className="ls-hero">
        <div className="ls-shell relative z-10 py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="chip-ls bg-violet-500/25 border border-violet-400/40 text-violet-200 font-extrabold uppercase tracking-wider text-xs">
              💻 Desktop Audit · High-Bandwidth Profile
            </span>
            <span className="chip-ls border border-white/25 bg-white/10 text-white font-bold text-xs">
              Live Interactive Report
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Desktop Audit for <span className="gradient-text">{result.host}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
            High-bandwidth desktop Lighthouse profile · Deep security headers & TLS handshake · Score: {result.overallScore}/100 (Grade {result.grade})
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="btn-ls btn-ls-accent shadow-md">
              Run Your Own Website ↗
            </Link>
            <Link href="/preview/a" className="btn-ls btn-ls-ghost">
              Switch to Mobile Audit →
            </Link>
          </div>
        </div>
      </div>
      <main className="ls-shell py-12 md:py-16">
        <ReportViewer result={{ ...result, strategy: "desktop" }} />
      </main>
    </div>
  );
}
