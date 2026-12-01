import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportViewer } from "@/components/ReportViewer";
import { getAnalysisById } from "@/lib/report-record";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await getAnalysisById(id).catch(() => null);
  if (!result) return { title: "Report not found — Lightspeed Analyzer" };
  return {
    title: `${result.host} scored ${result.overallScore}/100 — Lightspeed Analyzer`,
    description: result.summary,
  };
}

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getAnalysisById(id).catch(() => null);
  if (!result) notFound();

  return (
    <div className="min-h-screen">
      <div className="ls-hero">
        <div className="ls-shell relative z-10 py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="chip-ls bg-gold-500/25 border border-gold-400/40 text-gold-200 font-extrabold uppercase tracking-wider text-xs">
              Verified Technical Report
            </span>
            <span className="chip-ls border border-white/25 bg-white/10 text-white font-bold text-xs">
              Lightspeed Analyzer Engine
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Website Audit for <span className="gradient-text">{result.host}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
            Audited {new Date(result.createdAt).toLocaleString()} · Grade {result.grade} · Overall Score {result.overallScore}/100
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="btn-ls btn-ls-accent shadow-md">
              Analyze Another Website ↗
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
