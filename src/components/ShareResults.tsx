"use client";

import { useMemo, useState } from "react";
import type { AnalysisResult } from "@/lib/types";

export function shareUrlFor(result: AnalysisResult) {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return result.id ? `${origin}/report/${result.id}` : origin;
}

export function ShareResults({ result }: { result: AnalysisResult }) {
  const [copied, setCopied] = useState(false);
  const url = useMemo(() => shareUrlFor(result), [result]);

  const text = `My website ${result.host} scored ${result.overallScore}/100 (Grade ${result.grade}) on Lightspeed Analyzer. See your instant speed and SEO diagnostics:`;

  const links = [
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: "bg-[#1877F2]",
      icon: (
        <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.6-1.5H16.5V5.0C16.2 5 15.1 5 13.8 5c-2.7 0-4.5 1.6-4.5 4.6V11H6.9v3h2.4v7h4.2z" />
      ),
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      color: "bg-[#0A66C2]",
      icon: (
        <path d="M6.94 8.5H4.2V20h2.74V8.5zM5.57 4a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2zM20 13.6c0-3-1.6-4.4-3.74-4.4-1.72 0-2.5.95-2.93 1.62V8.5H10.6c.04.74 0 11.5 0 11.5h2.73v-6.4c0-.25.02-.5.09-.67.2-.5.65-1 1.41-1 .99 0 1.39.76 1.39 1.87V20H19v-6.4z" />
      ),
    },
    {
      name: "X (Twitter)",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      color: "bg-black",
      icon: (
        <path d="M17.3 3h3.1l-6.77 7.74L21 21h-5.5l-4.3-5.62L6.1 21H3l7.05-8.06L3.2 3h5.6l4.03 5.33L17.3 3zm-1.08 16.1h1.72L7.9 4.8H6.07l10.15 14.3z" />
      ),
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
      color: "bg-[#25D366]",
      icon: (
        <path d="M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3zm0 16.2a7.2 7.2 0 01-3.7-1l-.26-.16-2.7.7.72-2.63-.17-.27A7.2 7.2 0 1112 19.2zm4.1-5.3c-.22-.11-1.3-.65-1.5-.72-.2-.08-.35-.11-.5.1-.14.22-.56.72-.68.87-.13.14-.25.16-.47.05-.22-.11-.92-.34-1.75-1.08-.65-.58-1.09-1.3-1.21-1.52-.13-.21-.01-.33.1-.44.1-.1.22-.25.33-.38.11-.13.15-.22.22-.36.07-.15.03-.27-.02-.38-.05-.11-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38h-.42c-.15 0-.38.05-.58.27-.2.22-.76.74-.76 1.8s.78 2.09.89 2.23c.11.15 1.53 2.34 3.7 3.28.52.22.92.35 1.24.45.52.16.99.14 1.36.09.42-.06 1.3-.53 1.48-1.05.18-.51.18-.95.13-1.05-.05-.1-.2-.16-.42-.27z" />
      ),
    },
    {
      name: "Email Report",
      href: `mailto:?subject=${encodeURIComponent(`Lightspeed Analyzer Audit Report for ${result.host}`)}&body=${encodeURIComponent(`${text}\n\nView Full Report: ${url}`)}`,
      color: "bg-navy-900",
      icon: (
        <path d="M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1zm8 7.2L4.9 8.2v.01L12 12.9l7.1-4.7v-.01L12 13.2z" />
      ),
    },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function nativeShare() {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title: "Lightspeed Analyzer Report", text, url });
      } catch {
        /* user dismissed */
      }
      return;
    }
    await copyLink();
  }

  return (
    <div className="ls-card p-6 sm:p-8 border border-navy-900/10 shadow-lg bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-navy-900/8">
        <div>
          <p className="eyebrow-ls text-crimson-600">Share Diagnostic Results</p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-navy-950">
            Share Report with Your Team or Stakeholders
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-500 font-medium">
            Send a permanent live report link that anyone can open immediately — no password or login required.
          </p>
        </div>
        <button type="button" onClick={nativeShare} className="btn-ls btn-ls-outline text-xs font-bold px-4 py-2">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M18 16.1a3 3 0 00-2 .8l-7.1-4.1a3 3 0 000-1.6L16 7.1a3 3 0 10-1-2.2l-7.1 4.1a3 3 0 100 4l7.1 4.1a3 3 0 103-1z" />
          </svg>
          Share Live Link
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className={`inline-flex items-center gap-2 rounded-xl ${link.color} px-4 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              {link.icon}
            </svg>
            {link.name}
          </a>
        ))}
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-xl border border-navy-900/15 bg-cream-50 px-4 py-2.5 text-xs font-bold text-navy-950 transition hover:-translate-y-0.5 hover:border-gold-500 shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M10.6 13.4a1 1 0 001.4 0l4.2-4.2a3 3 0 10-4.2-4.2l-1.1 1.1 1.4 1.4 1.1-1.1a1 1 0 111.4 1.4l-4.2 4.2a1 1 0 000 1.4zm2.8-2.8a1 1 0 00-1.4 0l-4.2 4.2a3 3 0 104.2 4.2l1.1-1.1-1.4-1.4-1.1 1.1a1 1 0 11-1.4-1.4l4.2-4.2a1 1 0 000-1.4z" />
          </svg>
          {copied ? "✓ Copied to Clipboard!" : "Copy Report Link"}
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-xl bg-cream-50 p-3 border border-navy-900/8">
        <span className="truncate font-mono text-xs text-navy-900 font-semibold">{url || "Link will generate automatically upon audit completion"}</span>
      </div>
    </div>
  );
}
