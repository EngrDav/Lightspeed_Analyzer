import { jsPDF } from "jspdf";
import type { AnalysisScores, AuditStrategy, Recommendation, VerificationReport } from "./types";

export interface EmailReportData {
  host: string;
  strategy: AuditStrategy;
  createdAt: string;
  overallScore: number;
  grade: string;
  summary: string;
  scores: AnalysisScores;
  facts: { sslLabsGrade: string | null; tlsProtocol: string | null };
  recommendations: Recommendation[];
  verification?: VerificationReport;
}

const NAVY: [number, number, number] = [10, 22, 48];
const CRIMSON: [number, number, number] = [192, 57, 43];
const GOLD: [number, number, number] = [201, 138, 43];
const MINT: [number, number, number] = [16, 155, 113];
const AMBER: [number, number, number] = [180, 83, 9];
const GREY: [number, number, number] = [90, 96, 114];

function scoreColor(score: number | null): [number, number, number] {
  if (score == null) return GREY;
  if (score >= 80) return MINT;
  if (score >= 60) return AMBER;
  return CRIMSON;
}

function writeWrapped(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight = 12,
): number {
  const lines = doc.splitTextToSize(text, maxWidth) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

/**
 * Creates a compact, server-safe branded PDF attachment for report emails.
 * This deliberately contains factual API/crawl output only — no browser DOM
 * or client-side save APIs — so it works with Resend and SMTP in production.
 */
export function buildEmailReportPdf(result: EmailReportData): Buffer {
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  let y = 0;

  // Header
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 86, "F");
  doc.setFillColor(...CRIMSON);
  doc.rect(0, 83, pageWidth, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text("LIGHTSPEED TECHNOLOGIES", margin, 35);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(210, 220, 236);
  doc.text("Website Health Report · Lightspeed Analyzer", margin, 52);
  doc.setTextColor(...GOLD);
  doc.text(`${result.strategy.toUpperCase()} AUDIT`, pageWidth - margin, 35, { align: "right" });
  doc.setTextColor(210, 220, 236);
  doc.text(new Date(result.createdAt).toLocaleString(), pageWidth - margin, 52, { align: "right" });

  y = 118;
  // Score block
  const [r, g, b] = scoreColor(result.overallScore);
  doc.setFillColor(247, 247, 250);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 126, 12, 12, "F");
  doc.setFillColor(r, g, b);
  doc.circle(margin + 56, y + 62, 37, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.text(String(result.overallScore), margin + 56, y + 71, { align: "center" });
  doc.setFontSize(8);
  doc.text(`GRADE ${result.grade}`, margin + 56, y + 96, { align: "center" });

  doc.setTextColor(...NAVY);
  doc.setFontSize(16);
  doc.text("Overall Website Health", margin + 116, y + 34);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...GREY);
  writeWrapped(doc, result.summary, margin + 116, y + 54, pageWidth - margin - (margin + 116));
  doc.setFontSize(8);
  doc.text(`Website: ${result.host}`, margin + 116, y + 105);
  y += 158;

  // Score breakdown
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...NAVY);
  doc.text("Score Breakdown", margin, y);
  y += 18;

  const scoreRows: Array<[string, number | null, string]> = [
    ["Performance", result.scores.performance, "Google PageSpeed Insights"],
    ["On-page SEO", result.scores.seo, "Lighthouse + live page crawl"],
    ["Security", result.scores.security, "SSL Labs + TLS + headers"],
    [
      "Domain Authority",
      result.scores.authority,
      result.scores.authority == null
        ? "Unavailable — Moz/Ahrefs API key not configured"
        : "Moz / Ahrefs API",
    ],
  ];

  for (const [label, score, source] of scoreRows) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...NAVY);
    doc.text(label, margin, y + 10);
    doc.setTextColor(...scoreColor(score));
    doc.text(score == null ? "UNAVAILABLE" : `${score}/100`, pageWidth - margin, y + 10, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GREY);
    doc.text(source, margin, y + 23);
    if (score != null) {
      doc.setFillColor(230, 232, 237);
      doc.roundedRect(margin, y + 30, pageWidth - margin * 2, 7, 3.5, 3.5, "F");
      doc.setFillColor(...scoreColor(score));
      doc.roundedRect(margin, y + 30, Math.max(7, (pageWidth - margin * 2) * (score / 100)), 7, 3.5, 3.5, "F");
    }
    y += 50;
  }

  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...NAVY);
  doc.text("Top Priority Recommendations", margin, y);
  y += 18;

  for (const rec of result.recommendations.slice(0, 6)) {
    const detail = `${rec.title} — ${rec.detail}`;
    const lines = doc.splitTextToSize(detail, pageWidth - margin * 2 - 18) as string[];
    const rowHeight = Math.max(34, lines.length * 11 + 15);
    if (y + rowHeight > pageHeight - 100) break;
    doc.setFillColor(248, 248, 250);
    doc.roundedRect(margin, y, pageWidth - margin * 2, rowHeight, 7, 7, "F");
    doc.setFillColor(...(rec.priority === "critical" ? CRIMSON : rec.priority === "high" ? GOLD : NAVY));
    doc.roundedRect(margin, y, 4, rowHeight, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    doc.text(rec.title, margin + 14, y + 15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GREY);
    doc.text(lines.slice(1), margin + 14, y + 27);
    y += rowHeight + 9;
  }

  // Footer on every emailed report
  doc.setDrawColor(220, 222, 228);
  doc.line(margin, pageHeight - 62, pageWidth - margin, pageHeight - 62);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...GREY);
  doc.text(
    "Data verified by Google PageSpeed, Moz/Ahrefs, SSL Labs APIs. Results are point-in-time snapshots of publicly available signals.",
    margin,
    pageHeight - 45,
  );
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.text(
    "Lightspeed Technologies · Build · Automate · Secure · Support · Educate",
    margin,
    pageHeight - 32,
  );

  return Buffer.from(doc.output("arraybuffer"));
}
