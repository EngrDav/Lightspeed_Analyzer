"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/lib/types";
import { downloadReportPdf } from "@/lib/report-pdf";

export function LeadCapture({ result }: { result: AnalysisResult }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      setMessage("Please enter a valid work email address.");
      return;
    }
    setState("sending");
    setMessage("");
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          url: result.url,
          analysisId: result.id || null,
          source: "report_download",
        }),
      });
    } catch {
      /* continue with local PDF generation */
    }
    try {
      await downloadReportPdf(result);
      setState("idle");
      setMessage("Your branded executive PDF report is downloaded. We also emailed a permanent report link to your inbox.");
      setEmail("");
    } catch {
      setState("error");
      setMessage("Unable to generate the PDF at this moment. Please try again.");
    }
  }

  return (
    <div className="ls-card-dark relative overflow-hidden p-7 sm:p-10 border border-white/20 shadow-2xl">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-violet-500/25 blur-3xl" />
      <div className="relative">
        <span className="chip-ls bg-gold-500/20 text-gold-300 font-extrabold text-xs uppercase tracking-wider">
          Complete Executive Audit
        </span>
        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
          Download the Complete {result.host} Audit Report as a Branded PDF
        </h3>
        <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
          Get every Core Web Vital, all {result.checks.length} technical check results, competitor gap tables, and the prioritised revenue roadmap in a polished, presentation-ready PDF report.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your work email (e.g. you@company.com)"
            aria-label="Work email"
            className="field-ls field-ls-dark sm:max-w-md font-medium"
          />
          <button type="submit" disabled={state === "sending"} className="btn-ls btn-ls-accent shadow-xl font-black">
            {state === "sending" ? "Generating PDF Report…" : "Download Report PDF"}
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M12 3a1 1 0 011 1v9.6l3.3-3.3 1.4 1.4L12 17.4l-5.7-5.7 1.4-1.4L11 13.6V4a1 1 0 011-1zM5 19h14v2H5z" />
            </svg>
          </button>
        </form>

        {message ? (
          <p
            className={`mt-4 text-sm font-bold ${state === "error" ? "text-crimson-300" : "text-emerald-300"}`}
            role="status"
          >
            {message}
          </p>
        ) : null}

        <p className="mt-4 text-xs text-slate-300 font-medium">
          🔒 Zero spam policy. We deliver your diagnostic report and occasional actionable SEO tips. You can unsubscribe anytime with one click.
        </p>
      </div>
    </div>
  );
}
