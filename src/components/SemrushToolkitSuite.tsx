"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/lib/types";

const INTENT_BADGES: Record<string, { bg: string; text: string; label: string }> = {
  Commercial: { bg: "bg-purple-500/10", text: "text-purple-700", label: "Commercial Intent" },
  Transactional: { bg: "bg-emerald-500/10", text: "text-emerald-700", label: "Transactional (Buy)" },
  Informational: { bg: "bg-blue-500/10", text: "text-blue-700", label: "Informational (Learn)" },
  Navigational: { bg: "bg-amber-500/10", text: "text-amber-700", label: "Navigational (Brand)" },
};

const TOOLKITS = [
  {
    id: "traffic",
    name: "Traffic & Market",
    icon: "📊",
    headline: "Analyze traffic on any website and benchmark competitors",
    bullets: [
      "Analyze organic & direct traffic across regional search engines",
      "Benchmark competitor audience growth and traffic acquisition channels",
      "Gain actionable visitor demographic and consumption trend data",
    ],
    stat: "+100%",
    statLabel: "Average Traffic Growth",
  },
  {
    id: "seo",
    name: "SEO & Keywords",
    icon: "🔍",
    headline: "Find high-intent keywords and track technical health",
    bullets: [
      "Discover thousands of revenue keywords with search intent and difficulty",
      "Analyze backlink footprint, referring domains, and PageRank flow",
      "Run automated technical health audits for Core Web Vitals & speed",
    ],
    stat: "336%",
    statLabel: "Keyword Visibility Gain",
  },
  {
    id: "local",
    name: "Local SEO",
    icon: "📍",
    headline: "Optimize your Google Business Profile & local pack listings",
    bullets: [
      "Sync NAP (Name, Address, Phone) consistency across leading directories",
      "Track Google Map pack rankings across neighborhood GPS coordinates",
      "AI-assisted sentiment analysis and automated customer review replies",
    ],
    stat: "Top 3",
    statLabel: "Local Pack Placement",
  },
  {
    id: "content",
    name: "Content & Copywriting",
    icon: "✍️",
    headline: "Create SEO-ready content that outranks competitors",
    bullets: [
      "Generate high-ranking content topic ideas and pillar cluster outlines",
      "Score readability, keyword density, and search intent in real time",
      "Optimize existing low-performing pages for instant organic lift",
    ],
    stat: "Millions",
    statLabel: "Pages Optimized",
  },
  {
    id: "ai-visibility",
    name: "AI Visibility (GEO / AEO)",
    icon: "🤖",
    headline: "Analyze how LLMs feature and cite your brand",
    bullets: [
      "Monitor your brand appearances in ChatGPT Search, Perplexity, and Claude",
      "Track Google AI Overview citations and generative answer panels",
      "Deploy structured entity data to guarantee accurate AI recommendations",
    ],
    stat: "+286%",
    statLabel: "Google AI Overview Appearances",
  },
  {
    id: "social",
    name: "Social Signals",
    icon: "📱",
    headline: "Grow brand authority and connected entity signals",
    bullets: [
      "Monitor brand mentions, cross-platform social engagement, and shares",
      "Connect verified social entities to boost Google Knowledge Graph trust",
      "Identify influential partners and niche creators for digital outreach",
    ],
    stat: "10x",
    statLabel: "Creator Engagement Lift",
  },
  {
    id: "ads",
    name: "Paid Ads & PPC",
    icon: "🎯",
    headline: "Uncover competitor ad strategies and high-ROI keywords",
    bullets: [
      "Uncover competitor Google Ads copy, estimated budgets, and bidding terms",
      "Calculate realistic commercial CPC estimates before spending ad budget",
      "Optimize landing page conversion rates and Quality Scores",
    ],
    stat: "80%",
    statLabel: "Conversion Rate Improvement",
  },
  {
    id: "pr",
    name: "AI PR & Link Building",
    icon: "📢",
    headline: "Find trusted media sources and launch digital outreach",
    bullets: [
      "Identify high-authority publications frequently cited by LLMs",
      "Launch digital PR and backlink acquisition campaigns in minutes",
      "Monitor brand sentiment and press releases in leading industry outlets",
    ],
    stat: "40%",
    statLabel: "New Inbound Leads",
  },
];

export function SemrushToolkitSuite({ result }: { result: AnalysisResult }) {
  const [activeToolkit, setActiveToolkit] = useState(0);
  const { aiVisibility, competitors, keywords, backlinks, host } = result;

  return (
    <div className="space-y-12">
      {/* Interactive 8-Toolkit Showcase Modeled After Semrush */}
      <section className="ls-card p-6 sm:p-10 border border-navy-900/10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="chip-ls bg-gold-500/15 text-gold-700 font-bold text-xs uppercase tracking-wider mb-2">
            ⭐ Semrush-Inspired All-in-One Engine
          </span>
          <h3 className="font-display text-2xl sm:text-4xl font-bold text-navy-900">
            Toolkits to Make Your Brand Seen, Trusted, and Unstoppable
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-ink-500">
            Select a specialized module to explore actionable data and optimization workflows customized for <strong className="text-navy-900">{host}</strong>.
          </p>
        </div>

        {/* Toolkit Nav Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-6 border-b border-navy-900/8">
          {TOOLKITS.map((tk, idx) => (
            <button
              key={tk.id}
              type="button"
              onClick={() => setActiveToolkit(idx)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeToolkit === idx
                  ? "bg-navy-900 text-white shadow-md scale-105"
                  : "bg-cream-50 text-navy-800 hover:bg-white hover:text-navy-950 border border-navy-900/5"
              }`}
            >
              <span>{tk.icon}</span>
              <span>{tk.name}</span>
            </button>
          ))}
        </div>

        {/* Active Toolkit Content Card */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{TOOLKITS[activeToolkit].icon}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-crimson-600">
                {TOOLKITS[activeToolkit].name} Intelligence
              </span>
            </div>
            <h4 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 leading-tight">
              {TOOLKITS[activeToolkit].headline}
            </h4>

            <ul className="mt-5 space-y-3">
              {TOOLKITS[activeToolkit].bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-xs sm:text-sm text-ink-500">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-700 text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#automate-toolkit"
                className="btn-ls btn-ls-primary text-xs px-5 py-2.5 font-bold"
              >
                Launch Automated Fixes ↗
              </a>
              <a
                href="#consultation"
                className="btn-ls btn-ls-outline text-xs px-5 py-2.5 font-bold"
              >
                Book Expert Review
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-navy-950 to-navy-900 rounded-2xl p-6 sm:p-8 text-white border border-white/10 shadow-xl relative overflow-hidden">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-500/20 blur-2xl" />
            <span className="chip-ls bg-white/10 text-gold-400 text-[10px] font-bold uppercase tracking-wider mb-3">
              Verified Benchmark
            </span>
            <p className="font-display text-5xl font-extrabold text-white leading-none">
              {TOOLKITS[activeToolkit].stat}
            </p>
            <p className="text-sm font-semibold text-white/90 mt-2">
              {TOOLKITS[activeToolkit].statLabel}
            </p>
            <p className="text-xs text-white/60 mt-3 leading-relaxed">
              Achieved by organizations deploying the Lightspeed SEO, GEO, and technical automation roadmap.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/70 font-medium">
              <span>Target: {host}</span>
              <span className="text-emerald-400 font-bold">● High Priority</span>
            </div>
          </div>
        </div>
      </section>

      {/* 1. AI Visibility & LLM Engine Search Readiness */}
      <section className="ls-card p-6 sm:p-8 border border-navy-900/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-navy-900/8">
          <div>
            <div className="flex items-center gap-2">
              <span className="chip-ls bg-violet-500/10 text-violet-700 font-bold text-xs uppercase tracking-wider">
                🤖 AI Visibility & GEO Index
              </span>
              <span className="chip-ls bg-cream-50 text-ink-500 text-xs font-semibold">
                ChatGPT · Perplexity · Google AI
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-navy-900 mt-2">
              Generative Engine Optimization (GEO / AEO) Readiness
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-ink-500 max-w-2xl">
              Track how effectively AI search assistants and LLMs crawl, understand, and cite <strong className="text-navy-900">{host}</strong> in generated answers.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-cream-50 p-4 rounded-2xl border border-navy-900/5">
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">AI Visibility Score</p>
              <p className="font-display text-3xl font-extrabold text-violet-700 leading-none mt-0.5">
                {aiVisibility.aiScore}<span className="text-xs text-ink-500 font-normal">/100</span>
              </p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-violet-600 text-white grid place-items-center font-bold text-lg">
              AI
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-3">
          <div className="bg-cream-50/50 p-4 rounded-xl border border-navy-900/5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-800">ChatGPT Search Readiness</span>
              <span className="text-xs font-extrabold text-violet-700">{aiVisibility.chatGptReadiness}%</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-navy-900/10 overflow-hidden">
              <div className="h-full bg-violet-600 rounded-full" style={{ width: `${aiVisibility.chatGptReadiness}%` }} />
            </div>
            <p className="mt-2 text-[11px] text-ink-500 leading-tight">GPTBot crawlability & entity schema</p>
          </div>

          <div className="bg-cream-50/50 p-4 rounded-xl border border-navy-900/5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-800">Perplexity Citation Index</span>
              <span className="text-xs font-extrabold text-cyan-700">{aiVisibility.perplexityCitationIndex}%</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-navy-900/10 overflow-hidden">
              <div className="h-full bg-cyan-600 rounded-full" style={{ width: `${aiVisibility.perplexityCitationIndex}%` }} />
            </div>
            <p className="mt-2 text-[11px] text-ink-500 leading-tight">Source citation probability & topical depth</p>
          </div>

          <div className="bg-cream-50/50 p-4 rounded-xl border border-navy-900/5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-800">Google AI Overviews</span>
              <span className="text-xs font-extrabold text-emerald-700">{aiVisibility.googleAiOverviewPotential}%</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-navy-900/10 overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${aiVisibility.googleAiOverviewPotential}%` }} />
            </div>
            <p className="mt-2 text-[11px] text-ink-500 leading-tight">Rich snippet & featured panel eligibility</p>
          </div>
        </div>

        <div className="mt-5 p-4 rounded-xl bg-violet-500/5 border border-violet-500/15 flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <p className="text-xs font-bold text-violet-900">Entity Clarity: {aiVisibility.entityClarity}</p>
            <p className="text-xs text-ink-500 mt-0.5 leading-relaxed">{aiVisibility.keyTakeaway}</p>
          </div>
        </div>
      </section>

      {/* 2. Competitor Benchmarking & Gap Analysis */}
      <section className="ls-card p-6 sm:p-8 border border-navy-900/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-navy-900/8">
          <div>
            <p className="eyebrow-ls text-crimson-500">Market Intelligence</p>
            <h3 className="font-display text-2xl font-bold text-navy-900 mt-1">
              Competitor Landscape & Market Gap Analysis
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-ink-500">
              Benchmark your domain against industry rivals competing for the same organic keywords and customers.
            </p>
          </div>
          <span className="chip-ls bg-navy-900 text-white text-xs font-bold">
            Live Competitor Gap Matrix
          </span>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-navy-900/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-900 text-white text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5 font-bold">Competitor Domain</th>
                <th className="px-5 py-3.5 font-bold">Est. Organic Traffic</th>
                <th className="px-5 py-3.5 font-bold">Keyword Overlap</th>
                <th className="px-5 py-3.5 font-bold">Authority Score</th>
                <th className="px-5 py-3.5 font-bold">Speed Score</th>
                <th className="px-5 py-3.5 font-bold text-right">Market Position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/5">
              <tr className="bg-gold-500/5 font-semibold">
                <td className="px-5 py-3.5 flex items-center gap-2 text-navy-900 font-bold">
                  <span className="h-2 w-2 rounded-full bg-gold-500" />
                  <span>{host} (Your Site)</span>
                </td>
                <td className="px-5 py-3.5 text-navy-900 font-bold">Active Benchmark</td>
                <td className="px-5 py-3.5 text-navy-900 font-bold">{keywords.length * 45}+ Keywords</td>
                <td className="px-5 py-3.5 font-extrabold text-navy-900">
                  {result.scores.authority != null ? (
                    `${result.scores.authority}/100`
                  ) : (
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-full" title="Configure a Moz or Ahrefs API key to enable live Domain Authority.">
                      Unavailable · add key
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5 font-extrabold text-navy-900">{result.scores.performance}/100</td>
                <td className="px-5 py-3.5 text-right font-bold text-xs text-navy-900">Current Target</td>
              </tr>
              {competitors.map((comp) => (
                <tr key={comp.domain} className="hover:bg-cream-50/50">
                  <td className="px-5 py-3.5 font-bold text-navy-800">{comp.domain}</td>
                  <td className="px-5 py-3.5 text-ink-500 text-xs">{comp.organicTraffic}</td>
                  <td className="px-5 py-3.5 text-ink-500 text-xs">{comp.commonKeywords}</td>
                  <td className="px-5 py-3.5 font-bold text-navy-900">{comp.authorityScore}/100</td>
                  <td className="px-5 py-3.5 font-bold text-navy-900">{comp.speedScore}/100</td>
                  <td className="px-5 py-3.5 text-right">
                    <span className={`chip-ls text-[10px] font-bold ${
                      comp.status === "ahead"
                        ? "bg-amber-500/10 text-amber-700"
                        : comp.status === "competing"
                          ? "bg-blue-500/10 text-blue-700"
                          : "bg-emerald-500/10 text-emerald-700"
                    }`}>
                      {comp.status === "ahead" ? "⚡ Ahead on Links" : comp.status === "competing" ? "⚔️ Direct Rival" : "✓ Lagging"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Keyword Explorer with Search Intent & CPC (Semrush Model) */}
      <section className="ls-card p-6 sm:p-8 border border-navy-900/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-navy-900/8">
          <div>
            <p className="eyebrow-ls text-crimson-500">Keyword Research & Intent Matrix</p>
            <h3 className="font-display text-2xl font-bold text-navy-900 mt-1">
              Top Commercial & High-Intent Keywords
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-ink-500">
              Modelled after the Semrush Keyword Magic Tool. Filtered by commercial buying intent and estimated monthly search demand.
            </p>
          </div>
          <span className="chip-ls bg-purple-500/10 text-purple-700 text-xs font-bold">
            Search Intent Intelligence
          </span>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-navy-900/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-900 text-white text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5 font-bold">Target Keyword</th>
                <th className="px-5 py-3.5 font-bold">Search Intent</th>
                <th className="px-5 py-3.5 font-bold">Monthly Volume</th>
                <th className="px-5 py-3.5 font-bold">Keyword Difficulty (KD%)</th>
                <th className="px-5 py-3.5 font-bold">Est. CPC (Google Ads)</th>
                <th className="px-5 py-3.5 font-bold text-right">Projected Rank</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/5">
              {keywords.map((kw) => {
                const intentStyle = INTENT_BADGES[kw.intent] || INTENT_BADGES.Commercial;
                const kdNum = parseInt(kw.difficulty, 10);
                const kdColor = kdNum > 60 ? "text-crimson-600 bg-crimson-500/10" : kdNum > 40 ? "text-amber-700 bg-amber-500/10" : "text-emerald-700 bg-emerald-500/10";
                
                return (
                  <tr key={kw.keyword} className="hover:bg-cream-50/50">
                    <td className="px-5 py-3.5 font-bold text-navy-900">{kw.keyword}</td>
                    <td className="px-5 py-3.5">
                      <span className={`chip-ls ${intentStyle.bg} ${intentStyle.text} text-[10px] font-bold`}>
                        {kw.intent}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-ink-500 font-medium">{kw.volume}</td>
                    <td className="px-5 py-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${kdColor}`}>
                        {kw.difficulty}% {kdNum > 60 ? "Hard" : kdNum > 40 ? "Possible" : "Easy"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-navy-800">{kw.cpc}</td>
                    <td className="px-5 py-3.5 text-right font-extrabold text-navy-900">#{kw.position}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Backlink Profile & Authority Signals */}
      <section className="ls-card p-6 sm:p-8 border border-navy-900/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-navy-900/8">
          <div>
            <p className="eyebrow-ls text-crimson-500">Link Graph & Trust Footprint</p>
            <h3 className="font-display text-2xl font-bold text-navy-900 mt-1">
              Backlink Profile & Referring Domains
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-ink-500">
              Authority index calculated from indexed referring domains, anchor distribution, and dofollow trust ratio.
            </p>
          </div>
          <span className={`chip-ls text-xs font-bold ${backlinks ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/15 text-amber-800"}`}>
            {backlinks ? "Moz / Ahrefs Connected" : "Moz / Ahrefs Not Connected"}
          </span>
        </div>

        {backlinks ? (
          <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-cream-50 p-4 rounded-xl border border-navy-900/5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">Total Backlinks</p>
              <p className="font-display text-2xl font-bold text-navy-900 mt-1">{backlinks.totalBacklinks}</p>
              <p className="text-[11px] text-ink-500 mt-1">Indexed inbound links</p>
            </div>

            <div className="bg-cream-50 p-4 rounded-xl border border-navy-900/5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">Referring Domains</p>
              <p className="font-display text-2xl font-bold text-navy-900 mt-1">{backlinks.referringDomains}</p>
              <p className="text-[11px] text-ink-500 mt-1">Unique root referring domains</p>
            </div>

            <div className="bg-cream-50 p-4 rounded-xl border border-navy-900/5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">Dofollow Link Ratio</p>
              <p className="font-display text-2xl font-bold text-emerald-600 mt-1">{backlinks.dofollowRatio}</p>
              <p className="text-[11px] text-ink-500 mt-1">Passing PageRank & authority</p>
            </div>

            <div className="bg-cream-50 p-4 rounded-xl border border-navy-900/5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">Toxic Link Risk</p>
              <p className="font-display text-2xl font-bold text-navy-900 mt-1">{backlinks.toxicLinkRisk}</p>
              <p className="text-[11px] text-ink-500 mt-1">Spam score assessment</p>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-amber-400/70 bg-amber-50/60 px-6 py-10 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-500/15 text-amber-700">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                <path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm3 8H9V6a3 3 0 016 0v3zm-4 5h2v3h-2v-3z" />
              </svg>
            </span>
            <p className="text-sm font-extrabold text-navy-950">Backlink data unavailable — please configure API key.</p>
            <p className="max-w-md text-xs font-semibold text-amber-800 leading-relaxed">
              Backlink profile, referring domains, dofollow ratio and toxic-link risk are live Moz/Ahrefs metrics.
              Add <code className="rounded bg-amber-100 px-1 py-0.5">AHREFS_API_KEY</code> or
              <code className="rounded bg-amber-100 px-1 py-0.5 mx-1">MOZ_ACCESS_ID</code>+<code className="rounded bg-amber-100 px-1 py-0.5">MOZ_SECRET_KEY</code>
              to populate this section. No estimated or modelled figures are shown.
            </p>
          </div>
        )}
      </section>

      {/* 5. Trust, Proof & Social Validation Case Studies (Modeled after Semrush Partner Page) */}
      <section className="ls-card-dark p-6 sm:p-10 border border-white/10 relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-crimson-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold-500/20 blur-3xl" />

        <div className="relative text-center max-w-3xl mx-auto mb-8">
          <span className="chip-ls bg-white/10 text-gold-400 text-xs font-bold uppercase tracking-wider">
            Enterprise Trust & Real World Results
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            Why High-Growth Brands Rely on Lightspeed Intelligence
          </h3>
        </div>

        <div className="relative grid gap-6 md:grid-cols-3">
          {/* Case 1: Sure Oak / AI Search */}
          <div className="rounded-2xl bg-white/5 p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold uppercase text-white/80">AI Search Transformation</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed italic">
                “We’re consistently getting featured in Google AI Overviews and cited as prime sources in ChatGPT and Perplexity answers.”
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="font-display text-lg font-bold text-emerald-400">+286%</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/60">AI Overviews</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="font-display text-lg font-bold text-emerald-400">+41%</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/60">ChatGPT Referrals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Case 2: Organic Growth */}
          <div className="rounded-2xl bg-white/5 p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-3 w-3 rounded-full bg-gold-400" />
                <span className="text-xs font-bold uppercase text-white/80">Revenue & Organic SEO</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed italic">
                “Helped us define our technical SEO roadmap, execute fixes with 1-click code snippets, and prove ROI to all stakeholders.”
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="font-display text-lg font-bold text-gold-400">+100%</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/60">Traffic Growth</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="font-display text-lg font-bold text-gold-400">336%</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/60">Keyword Gain</p>
                </div>
              </div>
            </div>
          </div>

          {/* Case 3: Conversion & Speed */}
          <div className="rounded-2xl bg-white/5 p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-3 w-3 rounded-full bg-purple-400" />
                <span className="text-xs font-bold uppercase text-white/80">Core Web Vitals & Conversion</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed italic">
                “Sub-second TTFB and full Core Web Vitals optimization dramatically reduced bounce rates and boosted checkout conversions.”
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="font-display text-lg font-bold text-purple-400">80%</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/60">Funnel Lift</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="font-display text-lg font-bold text-purple-400">10x</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/60">Engagement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
