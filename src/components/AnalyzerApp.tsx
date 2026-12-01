"use client";

import { useEffect, useState } from "react";
import type { AnalysisResult } from "@/lib/types";
import { ResultsDashboard } from "./ResultsDashboard";
import { DualComparisonOverview } from "./DualComparisonOverview";
import { LightspeedAutomateToolkit } from "./LightspeedAutomateToolkit";
import { SemrushToolkitSuite } from "./SemrushToolkitSuite";
import { ConsultationCTA } from "./ConsultationCTA";
import { LeadCapture } from "./LeadCapture";
import { ShareResults } from "./ShareResults";
import { RollingLoader } from "./RollingLoader";
import { MarketingContent } from "./MarketingContent";
import { VerificationPanel } from "./VerificationPanel";
import { PricingSection } from "./PricingSection";

const EXAMPLES = [
  { name: "semrush.com", desc: "SEO & Search Engine Intelligence" },
  { name: "ahrefs.com", desc: "Backlink & Authority Platform" },
  { name: "google.com", desc: "Global Search Engine Standard" },
  { name: "example.com", desc: "Simple reference website" },
];

export function AnalyzerApp() {
  const [url, setUrl] = useState("");
  const [searchModel, setSearchModel] = useState<"domain" | "keywords" | "ai" | "competitors">("domain");
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [activeTab, setActiveTab] = useState<"mobile" | "desktop" | "compare" | "automate">("mobile");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("url") ?? params.get("site") ?? "";
    const requestedView = params.get("view");
    if (requestedView === "desktop" || requestedView === "compare" || requestedView === "mobile" || requestedView === "automate") {
      setActiveTab(requestedView);
    }
    if (prefill) {
      void analyze(prefill);
    }
  }, []);

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (typeof window !== "undefined" && results.length > 0) {
      const u = new URL(window.location.href);
      u.searchParams.set("view", tab);
      window.history.replaceState({}, "", u.toString());
    }
  };

  const scrollToResults = () => {
    const el = document.getElementById("results-section");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToDashboard = () => {
    // Retry briefly so the rendered result section is guaranteed to exist.
    let tries = 0;
    const tryScroll = () => {
      const el = document.getElementById("dashboard");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (tries++ < 20) {
        window.setTimeout(tryScroll, 120);
      }
    };
    tryScroll();
  };

  async function analyze(raw: string) {
    const value = raw.trim();
    if (!value) {
      setState("error");
      setError("Please enter a valid website address to start your diagnostic audit.");
      return;
    }
    setState("loading");
    setError("");
    // Immediately move the view down so the user sees progress, then the result.
    window.setTimeout(scrollToResults, 60);

    try {
      const [mobileRes, desktopRes] = await Promise.all([
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: value, strategy: "mobile" }),
        }),
        new Promise((resolve) => setTimeout(resolve, 800)).then(() =>
          fetch("/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: value, strategy: "desktop" }),
          }),
        ),
      ]);

      const mobileData = (await mobileRes.json()) as AnalysisResult & { error?: string };
      const desktopData = (await desktopRes.json()) as AnalysisResult & { error?: string };

      const combined: AnalysisResult[] = [];
      if (mobileRes.ok && !mobileData.error) combined.push({ ...mobileData, strategy: "mobile" });
      if (desktopRes.ok && !desktopData.error) combined.push({ ...desktopData, strategy: "desktop" });

      if (combined.length === 0) {
        throw new Error(mobileData?.error || desktopData?.error || "We were unable to reach this website. Please verify the URL and try again.");
      }

      setResults(combined);
      setActiveTab("mobile");
      setState("done");

      // Clear search input and clean up URL query bar now that results are ready
      setUrl("");
      window.history.replaceState({}, "", window.location.pathname);

      // Scroll to the finished result display section once it has rendered.
      window.setTimeout(scrollToDashboard, 120);
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "An unexpected error occurred while analyzing this website. Please try again.");
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void analyze(url);
  }

  const mobileResult = results.find((r) => r.strategy === "mobile") ?? results[0];
  const desktopResult = results.find((r) => r.strategy === "desktop") ?? results[1] ?? results[0];

  return (
    <>
      <section className="ls-hero">
        <div className="ls-shell relative z-[2] py-12 px-1 sm:px-5 md:py-24">
          <div className="mx-auto min-w-0 max-w-4xl text-center">
            {/* Eyebrow badge — page starts here from Lightspeed Analyzer */}

            <div className="inline-flex items-center gap-2 rounded-full bg-crimson-500 px-4 py-1.5 shadow-lg shadow-crimson-500/30">
              <span className="text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em]">
                Lightspeed Analyzer
              </span>
            </div>

            {/* Headings — explicitly white with dark text-shadow for guaranteed contrast */}
            <h1 className="font-display text-[2rem] leading-[1.2] sm:text-4xl md:text-[3.2rem] md:leading-[1.08] font-extrabold text-balance px-1"
                style={{ color: "#ffffff", textShadow: "0 2px 16px rgba(0,0,0,0.8), 0 1px 4px rgba(0,0,0,0.6)" }}>
              <span className="block">Analyze Your Website.</span>
              <span className="mt-2 block"
                    style={{ color: "#ffd782", textShadow: "0 2px 12px rgba(0,0,0,0.7), 0 0 40px rgba(201,138,43,0.35)" }}>
                Find What Needs Fixing.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.75] sm:text-base md:leading-relaxed md:text-lg font-medium text-balance px-2"
               style={{ color: "#c8d1e0", textShadow: "0 1px 8px rgba(0,0,0,0.7)" }}>
              Run a powerful website SEO, performance, security and technical health check in minutes. Discover
              what&apos;s holding your website back and get actionable recommendations to improve visibility, speed and
              user experience.
            </p>

            {/* Search Model Selector — fixed 2×2 grid on phones so it never overflows */}
            <div className="mx-auto mt-8 grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 p-1.5 rounded-2xl bg-navy-950/85 border border-white/20 max-w-2xl backdrop-blur-md shadow-2xl mx-2 sm:mx-auto">
              {[
                { id: "domain", label: "Domain Audit & Health", icon: "🌐" },
                { id: "keywords", label: "Keyword & Intent Matrix", icon: "🔑" },
                { id: "ai", label: "AI Search Visibility (GEO)", icon: "🤖" },
                { id: "competitors", label: "Competitor Benchmarks", icon: "⚔️" },
              ].map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setSearchModel(model.id as typeof searchModel)}
                  className={`flex min-w-0 items-center justify-center gap-1.5 rounded-xl px-2 sm:px-3 py-2.5 sm:py-2 text-[10.5px] sm:text-xs font-bold leading-tight text-center whitespace-normal sm:whitespace-nowrap transition-all ${
                    searchModel === model.id
                      ? "bg-gradient-to-r from-gold-500 to-amber-600 text-navy-950 shadow-md sm:scale-[1.02]"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span className="shrink-0">{model.icon}</span>
                  <span className="min-w-0">{model.label}</span>
                </button>
              ))}
            </div>

            <form
              id="analyzer"
              onSubmit={handleSubmit}
              className="mx-auto mt-7 max-w-3xl px-1 sm:px-0"
            >
              <label className="sr-only" htmlFor="analyzer-url">Website URL</label>
              {/* On mobile the pill stacks vertically; sm and up it is the inline white bar from the design */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3 rounded-[24px] sm:rounded-[28px] bg-white p-3 sm:p-3 shadow-[0_18px_50px_-12px_rgba(192,57,43,0.45)] ring-1 ring-white/60">
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  {/* Magnifier icon */}
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-400 sm:h-12 sm:w-12">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-8 sm:w-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <circle cx="11" cy="11" r="7" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </span>

                  <input
                    id="analyzer-url"
                    type="text"
                    inputMode="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter your website URL"
                    className="min-w-0 w-full flex-1 bg-transparent px-1 py-1.5 text-base sm:text-lg text-slate-800 placeholder:text-slate-400 font-medium outline-none border-0 focus:ring-0 focus:outline-none"
                    autoComplete="off"
                    data-1p-ignore="true"
                    data-lpignore="true"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-[18px] sm:rounded-[20px] px-5 py-4 sm:py-4 sm:px-9 text-base sm:text-xl font-extrabold text-white shadow-[0_10px_30px_-8px_rgba(192,57,43,0.8)] transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0"
                  style={{ background: "linear-gradient(120deg, #c0392b 0%, #a82d1c 100%)" }}
                  disabled={state === "loading"}
                >
                  {state === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="inline-block h-5 w-5 animate-spin rounded-full border-[2.5px] border-white/50 border-t-white" />
                      Analyzing…
                    </span>
                  ) : (
                    <>
                      Analyze My Website
                      <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 px-2">
              <a
                href="#what-we-check"
                className="inline-flex items-center gap-1.5 rounded-[18px] border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition hover:border-white/60 hover:bg-white/10"
              >
                See What We Check
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </a>
            </div>

            <div className="mt-6 px-2">
              <p className="text-xs font-semibold text-white mb-2.5">Try popular benchmarks:</p>
              <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
                {EXAMPLES.map((example) => (
                  <button
                    key={example.name}
                    type="button"
                    onClick={() => void analyze(example.name)}
                    className="min-w-0 truncate rounded-full border border-white/30 bg-white/10 px-2 py-2 text-[10.5px] sm:text-xs font-semibold text-white transition hover:border-gold-400 hover:bg-white/20"
                    title={example.desc}
                  >
                    {example.name}
                  </button>
                ))}
              </div>
            </div>

            {error ? (
              <p className="mt-5 rounded-xl bg-crimson-600/30 border border-crimson-500/50 p-4 text-sm text-white font-bold shadow-lg" role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <div className="mt-10 sm:mt-14 grid w-full min-w-0 gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-3">
            {[
              {
                title: "Mobile Audit (5G Profile)",
                copy: "Core Web Vitals, Largest Contentful Paint, Cumulative Layout Shift, and mobile payload measured under 5G mobile throttling.",
                badge: "Mobile Speed",
                badgeColor: "bg-crimson-500/30 text-crimson-200 border border-crimson-400/30",
              },
              {
                title: "Desktop Audit (High-Bandwidth)",
                copy: "High-bandwidth desktop Lighthouse performance, sub-second TTFB, enterprise TLS certificates, and HTTP security hardening.",
                badge: "Desktop Power",
                badgeColor: "bg-violet-500/30 text-violet-200 border border-violet-400/30",
              },
              {
                title: "⚡ Automated Fix Suite",
                copy: "Instant 1-click generators for Schema.org JSON-LD, Nginx/Apache security configs, AI-ready robots.txt, and optimized meta descriptions.",
                badge: "1-Click Code",
                badgeColor: "bg-gold-500/30 text-gold-200 border border-gold-400/30",
              },
            ].map((card) => (
              <div key={card.title} className="min-w-0 rounded-2xl border border-white/20 bg-navy-950/70 p-5 sm:p-6 text-left backdrop-blur-md flex flex-col justify-between hover:border-gold-400/50 shadow-xl transition-all">
                <div className="min-w-0">
                  <span className={`chip-ls ${card.badgeColor} text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider mb-2`}>
                    {card.badge}
                  </span>
                  <p className="font-display text-lg sm:text-xl font-bold text-white mt-2 leading-tight">{card.title}</p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-200 font-medium break-words">{card.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main id="results-section" className="ls-shell scroll-mt-4 py-14 md:py-20">
        {state === "loading" ? (
          <div
            className="ls-card ls-scan relative overflow-hidden p-8 sm:p-12 border border-navy-900/15 shadow-xl"
            role="status"
            aria-live="polite"
            aria-busy="true"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-crimson-500/10 text-crimson-600">
                <RollingLoader />
              </span>
              <div>
                <p className="eyebrow-ls text-crimson-600">Analyzing website</p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-navy-950">
                  Running live mobile &amp; desktop checks
                  <span className="ls-pulse">…</span>
                </h2>
              </div>
            </div>

            {/* Honest checklist: checks show as "running" until the server
                responds — completed states appear in the report itself. */}
            <ul className="mx-auto mt-7 grid max-w-2xl gap-2.5 text-left">
              {[
                "Connecting to the website and validating the URL",
                "Crawling the live HTML and response headers",
                "Running Google Lighthouse (mobile & desktop)",
                "Checking HTTPS, TLS certificate and security headers",
                "Preparing your report and recommendations",
              ].map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-navy-900/10 bg-cream-50/70 px-4 py-3"
                >
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 animate-ping rounded-full bg-crimson-500 motion-safe:animate-ping motion-reduce:animate-none"
                    aria-hidden
                  />
                  <span className="text-sm font-semibold text-navy-900">{label}</span>
                  <span className="ml-auto text-[11px] font-bold uppercase tracking-wider text-ink-500">
                    running
                  </span>
                </li>
              ))}
            </ul>
            <p className="sr-only">
              Analysis usually takes 10 to 45 seconds. This notice updates automatically when results are ready.
            </p>
            <p className="mt-6 text-center text-xs sm:text-sm text-ink-500 font-medium">
              Most audits finish in 10–45 seconds. Please keep this tab open.
            </p>
          </div>
        ) : null}

        {state === "done" && results.length > 0 ? (
          <div className="space-y-12">
            {/* View Switcher Bar */}
            <div id="dashboard" className="scroll-mt-24">
              <div className="ls-card p-5 sm:p-7 border border-navy-900/10 bg-white shadow-lg">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <span className="chip-ls bg-emerald-500/15 text-emerald-800 text-xs font-extrabold uppercase tracking-wider mb-1">
                      Audit Complete · Dual Profiles Ready
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-navy-950">
                      Audit Dashboard & Toolkit Views
                    </h2>
                    <p className="text-xs sm:text-sm text-ink-500 font-medium mt-0.5">
                      Switch between Mobile, Desktop, Side-by-Side Comparison, and the Automated Code Fix Suite.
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
                      {mobileResult && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          activeTab === "mobile" ? "bg-crimson-500 text-white" : "bg-navy-900/10 text-navy-900"
                        }`}>
                          {mobileResult.overallScore}/100
                        </span>
                      )}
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
                      {desktopResult && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          activeTab === "desktop" ? "bg-violet-600 text-white" : "bg-navy-900/10 text-navy-900"
                        }`}>
                          {desktopResult.overallScore}/100
                        </span>
                      )}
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
                      <span>Side-by-Side Comparison</span>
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
                      <span>Automate Fix Suite</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Tab View */}
            <div>
              {activeTab === "mobile" && mobileResult && (
                <ResultsDashboard result={mobileResult} />
              )}

              {activeTab === "desktop" && desktopResult && (
                <ResultsDashboard result={desktopResult} />
              )}

              {activeTab === "compare" && mobileResult && desktopResult && (
                <div className="space-y-12">
                  <DualComparisonOverview mobile={mobileResult} desktop={desktopResult} />
                  <VerificationPanel result={mobileResult} />
                  <SemrushToolkitSuite result={mobileResult} />
                  <LightspeedAutomateToolkit result={mobileResult} />
                  <LeadCapture result={mobileResult} />
                  <ShareResults result={mobileResult} />
                </div>
              )}

              {activeTab === "automate" && mobileResult && (
                <div className="space-y-12">
                  <LightspeedAutomateToolkit result={mobileResult} />
                  <SemrushToolkitSuite result={mobileResult} />
                  <LeadCapture result={mobileResult} />
                  <ShareResults result={mobileResult} />
                </div>
              )}
            </div>

            {/* Always visible Consultation Booking CTA */}
            <ConsultationCTA defaultWebsite={mobileResult?.url ?? results[0]?.url ?? ""} />
            <PricingSection />
          </div>
        ) : null}

        {state === "idle" ? <IdleSections /> : null}
        {state === "error" && results.length === 0 ? <IdleSections /> : null}
      </main>
    </>
  );
}

function IdleSections() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <MarketingContent />

      {/* Semrush-Style Toolkits Overview */}
      <section className="ls-card-dark p-8 sm:p-12 border border-white/15 relative overflow-hidden shadow-2xl">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-crimson-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />

        <div className="relative text-center max-w-3xl mx-auto mb-10">
          <span className="chip-ls bg-gold-500/25 text-gold-300 text-xs font-extrabold uppercase tracking-wider">
            All-In-One Search & Optimization Suite
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white">
            Toolkits to Make Your Brand Seen, Trusted, and Unstoppable
          </h2>
          <p className="mt-2 text-sm text-slate-200 font-medium leading-relaxed">
            Engineered for modern visibility: from traditional Google SERP rankings to next-generation AI LLM search engine discovery on ChatGPT and Perplexity.
          </p>
        </div>

        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "📊",
              title: "Traffic & Market Intelligence",
              desc: "Analyze website performance, benchmark organic search gaps against competitors, and uncover high-growth market opportunities.",
            },
            {
              icon: "🔍",
              title: "Keyword & Search Intent Magic",
              desc: "Uncover commercial, transactional, and informational keywords with difficulty scores (KD%) and realistic Google Ads CPC estimates.",
            },
            {
              icon: "🤖",
              title: "AI Visibility & GEO Readiness",
              desc: "Measure how ChatGPT, Perplexity, and Google AI Overviews cite and recommend your brand in generative search results.",
            },
            {
              icon: "🛡️",
              title: "Enterprise TLS & Cyber Security",
              desc: "Deep security handshake inspection, SSL Labs grade assessment, HSTS enforcement, and CSP browser security headers.",
            },
            {
              icon: "⚡",
              title: "Lightspeed Automate Fix Engine",
              desc: "1-Click generated JSON-LD Schema, Nginx/Apache security configs, robots.txt, and AI CTR-optimized meta descriptions.",
            },
            {
              icon: "📈",
              title: "Link Footprint & Authority Index",
              desc: "Referring domain metrics, dofollow trust ratios, toxic link vulnerability checks, and anchor distribution intelligence.",
            },
          ].map((toolkit) => (
            <div key={toolkit.title} className="rounded-2xl bg-navy-950/70 p-6 border border-white/15 hover:border-gold-400/50 shadow-xl transition-all">
              <span className="text-3xl block mb-3">{toolkit.icon}</span>
              <h3 className="font-display text-lg font-bold text-white">{toolkit.title}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">{toolkit.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
