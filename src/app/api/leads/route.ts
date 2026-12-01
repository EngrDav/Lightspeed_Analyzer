import { NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { corsHeaders, corsPreflight } from "@/lib/cors";
import { sendEmail } from "@/lib/email";
import { buildEmailReportPdf, type EmailReportData } from "@/lib/report-email-pdf";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import type { AuditStrategy, Recommendation } from "@/lib/types";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LEAD_LIMIT = { limit: 5, windowMs: 10 * 60_000 };

export async function OPTIONS(request: Request) {
  return corsPreflight(request);
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function number(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.min(100, Math.round(value)))
    : fallback;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char] ?? char);
}

/** Converts only allowed client fields into a safe, bounded PDF report. */
function sanitizeReport(value: unknown): EmailReportData | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const host = text(raw.host, 253).replace(/[^a-z0-9.-]/gi, "");
  if (!host || !host.includes(".")) return null;

  const strategy: AuditStrategy = raw.strategy === "desktop" ? "desktop" : "mobile";
  const rawScores = raw.scores && typeof raw.scores === "object" ? (raw.scores as Record<string, unknown>) : {};
  const recommendationsRaw = Array.isArray(raw.recommendations) ? raw.recommendations.slice(0, 8) : [];
  const allowedCategories = new Set(["Improve Page Load", "Boost Keywords", "Enhance Security", "Grow Backlinks"]);
  const allowedPriority = new Set(["critical", "high", "medium", "low"]);
  const allowedEffort = new Set(["Quick win", "Moderate", "Strategic"]);

  const recommendations: Recommendation[] = recommendationsRaw.map((item, index) => {
    const rec = item && typeof item === "object" ? (item as Record<string, unknown>) : {};
    const category = text(rec.category, 50);
    const priority = text(rec.priority, 20);
    const effort = text(rec.effort, 20);
    return {
      id: text(rec.id, 80) || `email-rec-${index + 1}`,
      title: text(rec.title, 160) || "Recommended improvement",
      category: (allowedCategories.has(category) ? category : "Improve Page Load") as Recommendation["category"],
      priority: (allowedPriority.has(priority) ? priority : "medium") as Recommendation["priority"],
      effort: (allowedEffort.has(effort) ? effort : "Moderate") as Recommendation["effort"],
      detail: text(rec.detail, 1200) || "Review this item in your Lightspeed Analyzer report.",
      impactPoints: number(rec.impactPoints, 0),
    };
  });

  return {
    host,
    strategy,
    createdAt: text(raw.createdAt, 64) || new Date().toISOString(),
    overallScore: number(raw.overallScore, 0),
    grade: text(raw.grade, 4) || "—",
    summary: text(raw.summary, 600) || `Website audit report for ${host}.`,
    scores: {
      performance: number(rawScores.performance, 0),
      seo: number(rawScores.seo, 0),
      security: number(rawScores.security, 0),
      authority: typeof rawScores.authority === "number" ? number(rawScores.authority, 0) : null,
    },
    facts: {
      sslLabsGrade: raw.facts && typeof raw.facts === "object" ? text((raw.facts as Record<string, unknown>).sslLabsGrade, 8) || null : null,
      tlsProtocol: raw.facts && typeof raw.facts === "object" ? text((raw.facts as Record<string, unknown>).tlsProtocol, 24) || null : null,
    },
    recommendations,
  };
}

export async function POST(request: Request) {
  const cors = corsHeaders(request);
  const limit = rateLimit(`lead:${clientKey(request)}`, LEAD_LIMIT);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Please wait a few minutes before requesting another report email." },
      { status: 429, headers: { ...cors, "Retry-After": String(limit.retryAfterSeconds || 60) } },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 300_000) {
    return NextResponse.json({ error: "That report request is too large." }, { status: 413, headers: cors });
  }

  let body: {
    email?: string;
    url?: string;
    analysisId?: string | null;
    source?: string;
    /** Legacy single-profile snapshot. */
    report?: unknown;
    /** Widget dual-profile snapshots (mobile + desktop). */
    reports?: unknown[];
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400, headers: cors });
  }

  const email = text(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400, headers: cors });
  }

  const reportsRaw = Array.isArray(body.reports) ? body.reports.slice(0, 2) : [body.report];
  const reports = reportsRaw.map(sanitizeReport).filter((report): report is EmailReportData => report !== null);
  const primaryReport = reports[0] ?? null;

  // Legacy clients may request an email link with only an analysis ID. New
  // Elementor clients send report snapshots so real PDF files are attached.
  const analysisId = body.analysisId && UUID_RE.test(body.analysisId) ? body.analysisId : null;
  if (!primaryReport && !analysisId) {
    return NextResponse.json(
      { error: "Please run an analysis before requesting a PDF report." },
      { status: 400, headers: cors },
    );
  }

  const websiteUrl = text(body.url, 500) || (primaryReport ? `https://${primaryReport.host}` : "https://lightspeed-analyzer.vercel.app");
  const source = text(body.source, 60) || "report_download";

  // Store the lead if the optional database is available. A database outage must
  // never prevent PDF email delivery — this fixes the previous failure mode.
  let persisted = false;
  try {
    await db.insert(leads).values({ email, url: websiteUrl, analysisId, source });
    persisted = true;
  } catch (error) {
    console.warn("lead persistence unavailable; continuing with email delivery", error instanceof Error ? error.message : "unknown");
  }

  const publicUrl = process.env.ANALYZER_PUBLIC_URL?.replace(/\/$/, "") || "https://lightspeed-analyzer.vercel.app";
  const reportUrl = analysisId ? `${publicUrl}/report/${analysisId}` : publicUrl;
  const host = primaryReport?.host ?? "your website";
  const attachmentLabel = reports.length > 1 ? "your Mobile and Desktop branded PDF reports" : "your branded PDF report";
  const attachments = reports.map((report) => ({
    filename: `Lightspeed-${report.strategy === "desktop" ? "Desktop" : "Mobile"}-Website-Health-Report-${report.host.replace(/[^a-z0-9.-]/gi, "-")}.pdf`,
    content: buildEmailReportPdf(report),
    contentType: "application/pdf",
  }));

  const delivery = await sendEmail({
    to: email,
    subject: `Your Lightspeed Analyzer report for ${host}`,
    html: `
      <div style="font-family:Arial,sans-serif;color:#0B1A3A;line-height:1.55;max-width:620px;margin:auto">
        <div style="background:#0B1A3A;padding:24px 28px;border-radius:12px 12px 0 0">
          <p style="margin:0;color:#FFFFFF;font-size:19px;font-weight:700">LIGHTSPEED TECHNOLOGIES</p>
          <p style="margin:6px 0 0;color:#FFD782;font-size:13px">Your Website Health Report</p>
        </div>
        <div style="padding:28px;background:#FAF7F1;border:1px solid #E7E2D9;border-top:0;border-radius:0 0 12px 12px">
          <h1 style="font-size:22px;margin:0 0 12px;color:#0B1A3A">Your ${escapeHtml(host)} audit is ready</h1>
          <p style="margin:0 0 16px">${attachments.length ? `Attached are ${attachmentLabel} with scores, live-source labels and priority recommendations.` : "Your report is ready to view online."}</p>
          ${primaryReport ? `<p style="margin:0 0 16px"><strong>Overall health:</strong> ${primaryReport.overallScore}/100 (Grade ${escapeHtml(primaryReport.grade)})</p>` : ""}
          <p style="margin:0 0 22px"><a href="${escapeHtml(reportUrl)}" style="display:inline-block;background:#C0392B;color:#FFFFFF;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:700">View your live report</a></p>
          <p style="font-size:12px;color:#5A6072;margin:0">Data is checked against available live sources including Google PageSpeed Insights, SSL Labs and connected Moz/Ahrefs APIs. Results are point-in-time snapshots of publicly accessible signals.</p>
        </div>
      </div>`,
    text: `Your Lightspeed Analyzer report for ${host} is ready. ${attachments.length ? `Your ${reports.length > 1 ? "Mobile and Desktop PDF reports are" : "PDF report is"} attached. ` : ""}View the live report: ${reportUrl}`,
    attachments,
  });

  if (!delivery.ok) {
    const status = delivery.code === "not_configured" ? 503 : 502;
    return NextResponse.json(
      {
        error: delivery.code === "not_configured"
          ? "PDF email delivery is not configured yet. Please download the report directly or contact Lightspeed Technologies."
          : "We could not deliver the PDF email right now. Please try again shortly.",
        delivery: delivery.code,
        persisted,
      },
      { status, headers: cors },
    );
  }

  return NextResponse.json(
    { ok: true, emailSent: true, provider: delivery.provider, persisted },
    { headers: cors },
  );
}
