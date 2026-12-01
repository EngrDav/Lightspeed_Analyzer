import { NextResponse } from "next/server";
import { db } from "@/db";
import { analyses } from "@/db/schema";
import { runAnalysis } from "@/lib/analyzer";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { UrlRejectedError } from "@/lib/security";
import { corsHeaders, corsPreflight } from "@/lib/cors";
import type { AnalysisResult, AuditStrategy } from "@/lib/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Conservative limits to protect against 429 / entry-process pressure:
//  - 12 audits per IP per 60 seconds (bursts for mobile+desktop pairs)
//  - 60 audits per IP per 10 minutes
const PER_MINUTE = { limit: 12, windowMs: 60_000 };
const PER_TEN_MIN = { limit: 60, windowMs: 600_000 };

export async function OPTIONS(request: Request) {
  return corsPreflight(request);
}

export async function POST(request: Request) {
  const cors = corsHeaders(request);
  // 1) Rate limiting — never let one client trigger unlimited audits.
  const key = clientKey(request);
  const minute = rateLimit(`analyze:min:${key}`, PER_MINUTE);
  const tenMin = rateLimit(`analyze:10m:${key}`, PER_TEN_MIN);

  const exceeded = !minute.allowed ? minute : !tenMin.allowed ? tenMin : null;
  if (exceeded) {
    return NextResponse.json({ error:
          "Analysis temporarily unavailable — you've sent several requests in a short time. Please wait a few minutes and try again.",
        rateLimited: true,
      },
      {
        status: 429,
        headers: { ...cors, "Retry-After": String(exceeded.retryAfterSeconds || 60) },
      },
    );
  }

  // 2) Body validation — untrusted input.
  let body: { url?: string; strategy?: AuditStrategy } = {};
  try {
    body = (await request.json()) as { url?: string; strategy?: AuditStrategy };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400, headers: cors });
  }

  const rawUrl = typeof body.url === "string" ? body.url.trim() : "";
  if (!rawUrl) {
    return NextResponse.json({ error: "Please enter a website URL." }, { status: 400, headers: cors });
  }
  if (rawUrl.length > 2048) {
    return NextResponse.json({ error: "That URL is too long." }, { status: 400, headers: cors });
  }

  const strategy: AuditStrategy = body.strategy === "desktop" ? "desktop" : "mobile";

  // 3) Run the analysis. Validation/SSRF errors become friendly 400s;
  //    anything unexpected becomes a generic 503 without stack traces.
  let result: AnalysisResult;
  try {
    result = await runAnalysis(rawUrl, strategy);
  } catch (error) {
    if (error instanceof UrlRejectedError) {
      return NextResponse.json({ error: error.message }, { status: 400, headers: cors });
    }
    const message = error instanceof Error ? error.message : "";
    if (/couldn't resolve|no public DNS|redirects to a private/i.test(message)) {
      return NextResponse.json({ error: message }, { status: 400, headers: cors });
    }
    console.error("analysis failed", error);
    return NextResponse.json({ error:
          "We couldn't analyze this website. It may be unavailable, blocking automated requests, or taking too long to respond. Please verify the URL and try again.",
      },
      { status: 503, headers: cors },
    );
  }

  // 4) Persistence is best-effort — analysis itself must work without a DB.
  try {
    const [row] = await db
      .insert(analyses)
      .values({
        url: result.url,
        host: result.host,
        overallScore: result.overallScore,
        performanceScore: result.scores.performance,
        seoScore: result.scores.seo,
        securityScore: result.scores.security,
        authorityScore: result.scores.authority,
        grade: result.grade,
        summary: result.summary,
        metrics: {
          strategy: result.strategy,
          vitals: result.vitals,
          facts: result.facts,
          keywords: result.keywords,
          competitors: result.competitors,
          aiVisibility: result.aiVisibility,
          backlinks: result.backlinks,
          automateSnippets: result.automateSnippets,
          verification: result.verification,
        },
        checks: result.checks,
        recommendations: result.recommendations,
        sources: result.sources,
      })
      .returning({ id: analyses.id });
    result = { ...result, id: row?.id ?? "" };
  } catch (error) {
    console.error("analysis persist failed", error);
  }

  return NextResponse.json(result, { headers: cors });
}
