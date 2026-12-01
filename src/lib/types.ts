export type ScoreKey = "performance" | "seo" | "security" | "authority";

export type CategoryKey =
  | "Improve Page Load"
  | "Boost Keywords"
  | "Enhance Security"
  | "Grow Backlinks";

export type Status = "pass" | "warn" | "fail";

export interface CheckItem {
  id: string;
  label: string;
  category: CategoryKey;
  status: Status;
  detail: string;
  weight: number;
}

export interface Vital {
  id: string;
  label: string;
  value: string;
  status: Status;
  note: string;
}

export interface PageFacts {
  statusCode: number | null;
  finalUrl: string;
  ttfbMs: number;
  transferMs: number;
  htmlBytes: number;
  title: string | null;
  metaDescription: string | null;
  h1Count: number;
  h2Count: number;
  imageCount: number;
  imagesMissingAlt: number;
  scriptCount: number;
  stylesheetCount: number;
  inlineStyleBlocks: number;
  internalLinks: number;
  externalLinks: number;
  socialLinks: string[];
  wordCount: number;
  isHttps: boolean;
  hasViewport: boolean;
  hasLang: boolean;
  hasCanonical: boolean;
  hasOpenGraph: boolean;
  hasJsonLd: boolean;
  hasFavicon: boolean;
  hasRobotsTxt: boolean;
  hasSitemapXml: boolean;
  compression: string | null;
  cacheControl: string | null;
  serverHeader: string | null;
  securityHeaders: string[];
  missingSecurityHeaders: string[];
  http2: boolean;
  redirects: number;
  sslLabsGrade: string | null;
  tlsProtocol: string | null;
  tlsIssuer: string | null;
  tlsValidDays: number | null;
  tlsAuthorized: boolean | null;
}

export interface Recommendation {
  id: string;
  title: string;
  category: CategoryKey;
  priority: "critical" | "high" | "medium" | "low";
  effort: "Quick win" | "Moderate" | "Strategic";
  detail: string;
  impactPoints: number;
}

export interface SourceBadge {
  name: string;
  label: string;
  status: "live" | "modelled" | "unavailable";
  note: string;
}

export interface AnalysisScores {
  performance: number;
  seo: number;
  security: number;
  /** Null when Moz/Ahrefs credentials are absent — UI must show an unavailable state, never a modelled number. */
  authority: number | null;
}

export type AuditStrategy = "mobile" | "desktop";

export interface KeywordItem {
  keyword: string;
  volume: string;
  difficulty: string;
  position: string;
  intent: "Commercial" | "Transactional" | "Informational" | "Navigational";
  cpc: string;
  trend: "up" | "stable" | "hot";
}

export interface CompetitorGap {
  domain: string;
  organicTraffic: string;
  commonKeywords: string;
  authorityScore: number;
  speedScore: number;
  status: "ahead" | "competing" | "lagging";
}

export interface AiVisibility {
  aiScore: number;
  chatGptReadiness: number;
  perplexityCitationIndex: number;
  googleAiOverviewPotential: number;
  entityClarity: "High" | "Medium" | "Needs Enhancement";
  keyTakeaway: string;
}

export interface BacklinkProfile {
  totalBacklinks: string;
  referringDomains: string;
  dofollowRatio: string;
  toxicLinkRisk: "Low" | "Medium" | "High";
  topAnchor: string;
}

export interface AutomatedSnippets {
  jsonLdSchema: string;
  nginxHeaders: string;
  apacheHeaders: string;
  robotsTxt: string;
  optimizedMeta: {
    title: string;
    description: string;
    openGraph: string;
  };
}

export type VerificationMethod = "live_api" | "live_handshake" | "live_crawl" | "modelled";
export type TrustIcon = "speed" | "links" | "shield" | "crawl";

/**
 * Explicit connection state for a verified provider — set server-side from the
 * actual fetch result, never inferred from display text:
 *  - live             : official API/handshake/crawl returned data
 *  - failed           : credentials ARE configured but the live call failed (quota/timeout)
 *  - missing_key      : an API key is required and has not been configured
 *  - keyless_fallback : a keyless service (e.g. SSL Labs) was queued/unreachable,
 *                       so live TLS/header checks were used instead
 */
export type ProviderState = "live" | "failed" | "missing_key" | "keyless_fallback";

/** One row of evidence comparing the official API value with what we display. */
export interface MetricVerification {
  id: string;
  /** Dashboard metric name, e.g. "Performance Score" */
  metric: string;
  /** Official source label, e.g. "Google PageSpeed API" */
  source: string;
  method: VerificationMethod;
  state: ProviderState;
  /** Whether this provider requires an API key to return live data */
  requiresKey: boolean;
  icon: TrustIcon;
  /** The value returned by the official API, when available */
  officialValue: string | null;
  /** The value shown in the Analyzer dashboard */
  analyzerValue: string;
  /** True when official and displayed values disagree beyond tolerance */
  discrepancy: boolean;
  detail: string;
}

export interface VerificationReport {
  /** ISO timestamp the audit completed */
  analyzedAt: string;
  /** Human-readable completion time */
  analyzedAtLabel: string;
  completedInMs: number;
  liveCount: number;
  modelledCount: number;
  /** Metrics that require an API key which is absent or whose live call failed. */
  unavailableCount: number;
  mismatchCount: number;
  metrics: MetricVerification[];
}

export interface AnalysisResult {
  id: string;
  url: string;
  strategy: AuditStrategy;
  host: string;
  createdAt: string;
  overallScore: number;
  grade: string;
  summary: string;
  scores: AnalysisScores;
  vitals: Vital[];
  facts: PageFacts;
  checks: CheckItem[];
  recommendations: Recommendation[];
  sources: SourceBadge[];
  keywords: KeywordItem[];
  competitors: CompetitorGap[];
  aiVisibility: AiVisibility;
  /** Null unless a Moz/Ahrefs API returned live link data — never fabricated. */
  backlinks: BacklinkProfile | null;
  automateSnippets: AutomatedSnippets;
  verification: VerificationReport;
}
