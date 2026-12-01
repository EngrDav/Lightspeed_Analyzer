"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/lib/types";

export function LightspeedAutomateToolkit({ result }: { result: AnalysisResult }) {
  const [activeTool, setActiveTool] = useState<"schema" | "headers" | "meta" | "robots">("schema");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // fallback
    }
  };

  const { automateSnippets, host } = result;

  return (
    <section id="automate-toolkit" className="scroll-mt-24">
      <div className="ls-card-dark relative overflow-hidden p-6 sm:p-10 border border-gold-500/35 shadow-2xl">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-crimson-500/20 blur-3xl" />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
            <div>
              <div className="flex items-center gap-2">
                <span className="chip-ls bg-gold-500/25 text-gold-300 font-black text-xs uppercase tracking-wider">
                  ⚡ Lightspeed Automate Suite
                </span>
                <span className="chip-ls bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  Zero Code Experience Needed
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
                1-Click Technical Fix Code Generators
              </h3>
              <p className="mt-1 text-sm text-slate-200 font-medium max-w-2xl">
                Automatically generate validated Schema markup, Nginx/Apache security configurations, and AI-optimized meta descriptions tailored specifically for <strong className="text-white font-bold">{host}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "schema", label: "Structured Data Schema", icon: "🏷️" },
                { id: "headers", label: "Security & Speed Configs", icon: "🛡️" },
                { id: "meta", label: "AI Meta & CTR Optimizer", icon: "🤖" },
                { id: "robots", label: "AI-Ready robots.txt", icon: "📄" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTool(tab.id as typeof activeTool)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                    activeTool === tab.id
                      ? "bg-gradient-to-r from-gold-500 to-amber-600 text-navy-950 shadow-lg scale-[1.02]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            {/* Tool 1: Schema Generator */}
            {activeTool === "schema" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="font-display text-lg font-bold text-white">
                      JSON-LD Organization, WebSite & Breadcrumb Schema
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium">
                      Paste this script into the <code className="text-gold-300 font-mono font-bold">&lt;head&gt;</code> of your website to earn Google Rich Snippets and ChatGPT entity knowledge graph citations.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(automateSnippets.jsonLdSchema, "schema")}
                    className="btn-ls btn-ls-accent text-xs px-4 py-2 whitespace-nowrap"
                  >
                    {copiedKey === "schema" ? "✓ Copied to Clipboard!" : "Copy Schema JSON-LD"}
                  </button>
                </div>

                <div className="relative rounded-xl bg-navy-950 p-4 border border-white/15 overflow-x-auto max-h-72 shadow-inner">
                  <pre className="text-xs font-mono text-emerald-300 leading-relaxed font-semibold">
                    {automateSnippets.jsonLdSchema}
                  </pre>
                </div>
              </div>
            )}

            {/* Tool 2: Security & Compression Headers */}
            {activeTool === "headers" && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-base font-bold text-white">
                      Nginx Web Server: Hardening & Brotli/Gzip Configuration
                    </h4>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(automateSnippets.nginxHeaders, "nginx")}
                      className="btn-ls btn-ls-outline bg-white/10 text-white border-white/25 text-xs px-3.5 py-1.5 hover:bg-white hover:text-navy-950 font-bold"
                    >
                      {copiedKey === "nginx" ? "✓ Copied!" : "Copy Nginx Config"}
                    </button>
                  </div>
                  <div className="rounded-xl bg-navy-950 p-4 border border-white/15 overflow-x-auto shadow-inner">
                    <pre className="text-xs font-mono text-amber-200 leading-relaxed font-semibold">
                      {automateSnippets.nginxHeaders}
                    </pre>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-base font-bold text-white">
                      Apache Web Server: .htaccess Security & Compression Directives
                    </h4>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(automateSnippets.apacheHeaders, "apache")}
                      className="btn-ls btn-ls-outline bg-white/10 text-white border-white/25 text-xs px-3.5 py-1.5 hover:bg-white hover:text-navy-950 font-bold"
                    >
                      {copiedKey === "apache" ? "✓ Copied!" : "Copy .htaccess Config"}
                    </button>
                  </div>
                  <div className="rounded-xl bg-navy-950 p-4 border border-white/15 overflow-x-auto shadow-inner">
                    <pre className="text-xs font-mono text-cyan-200 leading-relaxed font-semibold">
                      {automateSnippets.apacheHeaders}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* Tool 3: AI Meta Tags & CTR Optimizer */}
            {activeTool === "meta" && (
              <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-xl bg-white/10 p-5 border border-white/15 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
                        AI-Optimized Title Tag
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(automateSnippets.optimizedMeta.title, "title")}
                        className="text-xs text-white hover:text-gold-300 underline font-bold"
                      >
                        {copiedKey === "title" ? "✓ Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-sm font-bold text-white bg-navy-950 p-3.5 rounded-lg border border-white/10">
                      {automateSnippets.optimizedMeta.title}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 font-medium">
                      Length: {automateSnippets.optimizedMeta.title.length} characters · High-CTR organic SERP window
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/10 p-5 border border-white/15 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
                        AI-Optimized Meta Description
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(automateSnippets.optimizedMeta.description, "desc")}
                        className="text-xs text-white hover:text-gold-300 underline font-bold"
                      >
                        {copiedKey === "desc" ? "✓ Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-sm font-medium text-slate-100 bg-navy-950 p-3.5 rounded-lg border border-white/10 leading-relaxed">
                      {automateSnippets.optimizedMeta.description}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 font-medium">
                      Length: {automateSnippets.optimizedMeta.description.length} characters · Formatted for maximum click-through conversion
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
                      Open Graph & Social Sharing Meta Tags
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(automateSnippets.optimizedMeta.openGraph, "og")}
                      className="btn-ls btn-ls-accent text-xs px-3.5 py-1.5"
                    >
                      {copiedKey === "og" ? "✓ Copied!" : "Copy Open Graph Tags"}
                    </button>
                  </div>
                  <div className="rounded-xl bg-navy-950 p-4 border border-white/15 overflow-x-auto shadow-inner">
                    <pre className="text-xs font-mono text-purple-200 leading-relaxed font-semibold">
                      {automateSnippets.optimizedMeta.openGraph}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* Tool 4: robots.txt with AI Bots rules */}
            {activeTool === "robots" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="font-display text-lg font-bold text-white">
                      AI-Crawler Enhanced robots.txt
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium">
                      Explicitly whitelists GPTBot (OpenAI ChatGPT search) and PerplexityBot while protecting sensitive internal paths.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(automateSnippets.robotsTxt, "robots")}
                    className="btn-ls btn-ls-accent text-xs px-4 py-2 whitespace-nowrap"
                  >
                    {copiedKey === "robots" ? "✓ Copied to Clipboard!" : "Copy robots.txt"}
                  </button>
                </div>

                <div className="rounded-xl bg-navy-950 p-4 border border-white/15 overflow-x-auto shadow-inner">
                  <pre className="text-xs font-mono text-emerald-300 leading-relaxed font-semibold">
                    {automateSnippets.robotsTxt}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
