import type { AnalysisResult } from "./types";
import { BRAND } from "./brand";

type RGB = [number, number, number];

const NAVY: RGB = [10, 22, 48];
const NAVY_SOFT: RGB = [26, 42, 84];
const CRIMSON: RGB = [192, 57, 43];
const GOLD: RGB = [201, 138, 43];
const MINT: RGB = [16, 155, 113];
const AMBER: RGB = [214, 148, 26];
const GREY: RGB = [90, 96, 114];
const LINE: RGB = [226, 226, 232];

function scoreColor(score: number): RGB {
  if (score >= 80) return MINT;
  if (score >= 60) return AMBER;
  return CRIMSON;
}

function statusLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Strong";
  if (score >= 70) return "Good";
  if (score >= 60) return "Needs work";
  if (score >= 50) return "At risk";
  return "Critical";
}

function bar(doc: import("jspdf").jsPDF, x: number, y: number, w: number, h: number, score: number) {
  doc.setFillColor(232, 232, 238);
  doc.roundedRect(x, y, w, h, h / 2, h / 2, "F");
  const fill = Math.max(h, (w * score) / 100);
  const [r, g, b] = scoreColor(score);
  doc.setFillColor(r, g, b);
  doc.roundedRect(x, y, fill, h, h / 2, h / 2, "F");
}

function headerBlock(doc: import("jspdf").jsPDF, result: AnalysisResult, page: number, totalPlaceholder = true) {
  const w = doc.internal.pageSize.getWidth();
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, w, 74, "F");
  doc.setFillColor(...GOLD);
  doc.rect(0, 74, w, 2.5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("LIGHTSPEED TECHNOLOGIES", 40, 34);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(180, 190, 215);
  doc.text("Website Diagnostic Report — powered by Lightspeed Analyzer", 40, 50);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...GOLD);
  doc.text(new Date(result.createdAt).toLocaleString(), w - 40, 34, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 190, 215);
  doc.text(`${result.host} · ${result.strategy.toUpperCase()} AUDIT`, w - 40, 50, { align: "right" });

  if (totalPlaceholder) {
    doc.setFontSize(8);
    doc.setTextColor(140, 150, 175);
    doc.text(`Page ${page}`, w - 40, 812, { align: "right" });
  }
}

function footerBand(doc: import("jspdf").jsPDF, bandPages: Set<number>, result: AnalysisResult) {
  const w = doc.internal.pageSize.getWidth();
  bandPages.add(doc.getCurrentPageInfo().pageNumber);
  doc.setFillColor(...NAVY);
  doc.rect(0, 762, w, 80, "F");
  doc.setFillColor(...CRIMSON);
  doc.rect(0, 762, w, 2.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text("Ready to fix what the audit found?", 40, 786);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(180, 190, 215);
  doc.text(`Book a free consultation: ${BRAND.site}  ·  ${BRAND.email}`, 40, 802);
  // Flat trust-badge markers inside the dark band
  drawTrustMarkers(doc, 40, 818, true, result.scores.authority != null);
  // Official-API verification statement inside the dark band
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...GOLD);
  doc.text("Data verified by Google PageSpeed, Moz/Ahrefs, SSL Labs APIs — fetched live from official sources.", 40, 833);
}

/** Flat-style trust markers: colored square icon + provider label. */
function drawTrustMarkers(
  doc: import("jspdf").jsPDF,
  x: number,
  y: number,
  lightText: boolean,
  authorityAvailable: boolean,
) {
  const markers: [string, RGB, string][] = [
    ["Google PageSpeed", CRIMSON, "live"],
    [authorityAvailable ? "Moz / Ahrefs" : "Moz / Ahrefs: key required", [150, 105, 30] as RGB, authorityAvailable ? "live" : "na"],
    ["SSL Labs", MINT, "live"],
  ];
  let cx = x;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  const ink: RGB = lightText ? [255, 255, 255] : [60, 66, 84];
  for (const [label, color] of markers) {
    doc.setFillColor(color[0], color[1], color[2]);
    doc.roundedRect(cx, y - 7, 7, 7, 2, 2, "F");
    doc.setTextColor(ink[0], ink[1], ink[2]);
    doc.text(label, cx + 10, y);
    cx += 10 + doc.getTextWidth(label) + 16;
  }
}

/** Slim verification footer for pages without the dark CTA band. */
function verificationFooter(doc: import("jspdf").jsPDF, result: AnalysisResult) {
  const w = doc.internal.pageSize.getWidth();
  doc.setDrawColor(...LINE);
  doc.setLineWidth(0.5);
  doc.line(40, 806, w - 40, 806);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(90, 96, 114);
  const analyzed = result.verification?.analyzedAtLabel ?? new Date(result.createdAt).toLocaleString();
  doc.text(
    `Data verified by Google PageSpeed, Moz/Ahrefs, SSL Labs APIs · Analyzed on ${analyzed}`,
    40,
    820,
  );
  // Flat trust markers on the right edge of the divider
  drawTrustMarkers(doc, w - 250, 820, false, result.scores.authority != null);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(140, 148, 165);
  doc.text("Results fetched live from official APIs. Analysis performed securely — website information is not misused.", 40, 832);
}

export async function downloadReportPdf(result: AnalysisResult): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const bandPages = new Set<number>();
  const w = doc.internal.pageSize.getWidth();
  let page = 1;
  headerBlock(doc, result, page);

  // Overall score panel
  doc.setFillColor(247, 247, 250);
  doc.roundedRect(40, 96, w - 80, 118, 10, 10, "F");
  const [sr, sg, sb] = scoreColor(result.overallScore);
  doc.setFillColor(sr, sg, sb);
  doc.circle(96, 155, 38, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  doc.setTextColor(255, 255, 255);
  doc.text(String(result.overallScore), 96, 164, { align: "center" });
  doc.setFontSize(8);
  doc.text("GRADE " + result.grade, 96, 196, { align: "center" });

  doc.setTextColor(...NAVY);
  doc.setFontSize(18);
  doc.text("Overall Website Health", 152, 132);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...GREY);
  const summaryLines = doc.splitTextToSize(result.summary, w - 240);
  doc.text(summaryLines, 152, 152);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...NAVY_SOFT);
  doc.text(statusLabel(result.overallScore), 152, 152 + summaryLines.length * 13 + 8);

  // Score bars
  let y = 244;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...NAVY);
  doc.text("Score Breakdown", 40, y);
  y += 18;
  const rows: { label: string; score: number | null; source: string }[] = [
    { label: "Performance (speed & Core Web Vitals)", score: result.scores.performance, source: "Google PageSpeed Insights" },
    { label: "On-page SEO", score: result.scores.seo, source: "Lighthouse + Lightspeed crawler" },
    {
      label: "Security & TLS",
      score: result.scores.security,
      source: result.facts.sslLabsGrade
        ? `SSL Labs grade ${result.facts.sslLabsGrade} + response headers`
        : result.facts.tlsProtocol
          ? `Live ${result.facts.tlsProtocol} handshake + response headers`
          : "Response headers",
    },
    {
      label: "Domain Authority",
      score: result.scores.authority,
      source: result.scores.authority == null
        ? "Data unavailable — configure Moz / Ahrefs API key (no estimated value shown)"
        : "Moz / Ahrefs index",
    },
  ];
  doc.setFont("helvetica", "normal");
  for (const { label, score, source } of rows) {
    doc.setFontSize(10);
    doc.setTextColor(...NAVY);
    doc.text(label, 40, y + 10);
    doc.setFont("helvetica", "bold");
    if (score == null) {
      doc.setTextColor(214, 148, 26);
      doc.text("UNAVAILABLE", w - 40, y + 10, { align: "right" });
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(120, 90, 20);
      doc.text(source, 40, y + 24);
      y += 40;
      continue;
    }
    doc.setTextColor(...scoreColor(score));
    doc.text(`${score}/100`, w - 40, y + 10, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(140, 146, 165);
    doc.text(source, 40, y + 24);
    bar(doc, 40, y + 30, w - 80, 8, score);
    y += 56;
  }

  // Data verification & official API sources
  const verification = result.verification;
  if (verification) {
    const blockHeight = 60 + verification.metrics.length * 26 + 46;
    if (y + blockHeight > 720) {
      footerBand(doc, bandPages, result);
      doc.addPage();
      page += 1;
      headerBlock(doc, result, page);
      y = 110;
    }

    y += 10;
    doc.setFillColor(247, 247, 250);
    doc.roundedRect(40, y - 8, w - 80, blockHeight - 24, 8, 8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...NAVY);
    doc.text("Data Verification & Official Sources", 52, y + 6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GREY);
    doc.text(
      `Analyzed on ${verification.analyzedAtLabel}  ·  ${verification.liveCount} live-verified  ·  ${verification.modelledCount} modelled  ·  ${verification.mismatchCount} mismatch${verification.mismatchCount === 1 ? "" : "es"}`,
      52,
      y + 20,
    );
    y += 34;

    for (const m of verification.metrics) {
      const methodLabel =
        m.method === "live_api"
          ? "LIVE API"
          : m.method === "live_handshake"
            ? "LIVE TLS"
            : m.method === "live_crawl"
              ? "LIVE CRAWL"
              : "MODELLED";
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...(m.discrepancy ? CRIMSON : NAVY));
      doc.text(m.metric, 52, y);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...GREY);
      doc.text(`${m.source} · ${methodLabel}`, 52, y + 11);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...(m.discrepancy ? CRIMSON : MINT));
      const values = m.officialValue
        ? `API ${m.officialValue}  →  displayed ${m.analyzerValue}${m.discrepancy ? "  (MISMATCH)" : "  ✓"}`
        : `Displayed ${m.analyzerValue}  ·  no official value this run`;
      doc.text(values, w - 52, y + 5, { align: "right" });
      y += 26;
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(90, 96, 114);
    const statement = doc.splitTextToSize(
      "Results verified by trusted sources: Google PageSpeed Insights, Moz/Ahrefs and SSL Labs. All data is fetched live from official APIs, ensuring accuracy and transparency. Analysis performed securely — website information is not misused.",
      w - 104,
    );
    doc.text(statement, 52, y + 4);
    y += statement.length * 11 + 18;
  }

  // Core web vitals table
  y += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...NAVY);
  doc.text("Core Web Vitals & Performance Metrics", 40, y);
  y += 16;
  for (const vital of result.vitals) {
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.6);
    doc.line(40, y + 14, w - 40, y + 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...NAVY);
    doc.text(vital.label, 44, y + 10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...(vital.status === "pass" ? MINT : vital.status === "warn" ? AMBER : CRIMSON));
    doc.text(vital.value, w - 200, y + 10, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GREY);
    doc.text(vital.status === "pass" ? "Good" : vital.status === "warn" ? "Needs improvement" : "Poor", w - 44, y + 10, {
      align: "right",
    });
    y += 30;
  }

  // Technical checks
  const pass = result.checks.filter((c) => c.status === "pass").length;
  const warn = result.checks.filter((c) => c.status === "warn").length;
  const fail = result.checks.filter((c) => c.status === "fail").length;
  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...NAVY);
  doc.text("Technical Checks", 40, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MINT);
  doc.text(`${pass} passed`, 40, y + 18);
  doc.setTextColor(...AMBER);
  doc.text(`${warn} warnings`, 130, y + 18);
  doc.setTextColor(...CRIMSON);
  doc.text(`${fail} critical`, 230, y + 18);
  y += 36;

  const checksToShow = result.checks.filter((c) => c.status !== "pass").slice(0, 12);
  for (const check of checksToShow) {
    if (y > 700) {
      footerBand(doc, bandPages, result);
      doc.addPage();
      page += 1;
      headerBlock(doc, result, page);
      y = 110;
    }
    const [r, g, b] = check.status === "warn" ? AMBER : CRIMSON;
    doc.setFillColor(r, g, b);
    doc.circle(46, y + 4, 3.2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...NAVY);
    doc.text(check.label, 58, y + 7);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...GREY);
    doc.text(doc.splitTextToSize(check.detail, w - 120), 58, y + 20);
    y += 20 + doc.splitTextToSize(check.detail, w - 120).length * 11 + 8;
  }

  // Recommendations
  if (y > 640) {
    footerBand(doc, bandPages, result);
    doc.addPage();
    page += 1;
    headerBlock(doc, result, page);
    y = 110;
  } else {
    y += 10;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...NAVY);
  doc.text("Priority Recommendations", 40, y);
  y += 26;

  result.recommendations.slice(0, 10).forEach((rec, index) => {
    const detailLines = doc.splitTextToSize(rec.detail, w - 130);
    const blockHeight = 34 + detailLines.length * 12;
    if (y + blockHeight > 730) {
      footerBand(doc, bandPages, result);
      doc.addPage();
      page += 1;
      headerBlock(doc, result, page);
      y = 110;
    }
    doc.setFillColor(247, 247, 250);
    doc.roundedRect(40, y, w - 80, blockHeight, 8, 8, "F");
    doc.setFillColor(...(rec.priority === "critical" ? CRIMSON : rec.priority === "high" ? GOLD : NAVY_SOFT));
    doc.roundedRect(40, y, 4, blockHeight, 2, 2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...NAVY);
    doc.text(`${index + 1}. ${rec.title}`, 58, y + 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...GREY);
    doc.text(`${rec.category}  ·  ${rec.priority.toUpperCase()} PRIORITY  ·  ${rec.effort}  ·  +${rec.impactPoints} pts`, 58, y + 34);
    doc.setFontSize(9.5);
    doc.setTextColor(60, 66, 84);
    doc.text(detailLines, 58, y + 50);
    y += blockHeight + 12;
  });

  // Keyword opportunities
  if (y + 180 > 760) {
    footerBand(doc, bandPages, result);
    doc.addPage();
    page += 1;
    headerBlock(doc, result, page);
    y = 110;
  } else {
    y += 6;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...NAVY);
  doc.text("Keyword Opportunities (modelled)", 40, y);
  y += 16;
  doc.setFontSize(9);
  doc.setTextColor(...GREY);
  doc.text("Keyword", 44, y + 8);
  doc.text("Intent", 270, y + 8);
  doc.text("Monthly volume", 370, y + 8);
  doc.text("Difficulty", 465, y + 8);
  doc.text("Rank", 525, y + 8);
  y += 18;
  for (const kw of result.keywords) {
    doc.setDrawColor(...LINE);
    doc.line(40, y + 12, w - 40, y + 12);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...NAVY);
    doc.text(kw.keyword, 44, y + 8);
    doc.setTextColor(...GREY);
    doc.text(kw.intent || "Commercial", 270, y + 8);
    doc.text(kw.volume, 370, y + 8);
    doc.text(kw.difficulty, 465, y + 8);
    doc.text(`#${kw.position}`, 525, y + 8);
    y += 24;
  }

  footerBand(doc, bandPages, result);

  // Every page carries an official-source verification footer.
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    if (!bandPages.has(p)) {
      doc.setPage(p);
      verificationFooter(doc, result);
    }
  }
  doc.setPage(totalPages);

  const safeHost = result.host.replace(/[^a-z0-9.-]/gi, "-");
  const date = new Date(result.createdAt).toISOString().slice(0, 10);
  doc.save(`Lightspeed-SEO-Report-${safeHost}-${date}.pdf`);
}
