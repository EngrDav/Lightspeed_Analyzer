"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";

export function ConsultationCTA({ defaultWebsite = "" }: { defaultWebsite?: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    website: defaultWebsite,
    preferredDate: "",
    challenge: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Submission failed");
      }
      setState("done");
      setMessage("Your request has been received. A senior Lightspeed technical strategist will confirm your appointment within one business day.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit your request right now. Please try again or reach out by email.");
    }
  }

  if (state === "done") {
    return (
      <div id="consultation" className="ls-card-dark p-8 text-center md:p-14 border border-white/20 shadow-2xl">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20 text-3xl text-emerald-300 font-bold">
          ✓
        </div>
        <h3 className="mt-5 font-display text-3xl font-extrabold text-white">Consultation Request Confirmed</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slate-100 font-medium">{message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={BRAND.bookingUrl} target="_blank" rel="noreferrer" className="btn-ls btn-ls-accent font-black">
            Open Calendar Schedule ↗
          </a>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="btn-ls btn-ls-ghost font-bold"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <section id="consultation" className="scroll-mt-24">
      <div className="ls-card-dark relative overflow-hidden p-7 sm:p-12 border border-white/20 shadow-2xl">
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-crimson-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="chip-ls bg-gold-500/25 text-gold-300 font-extrabold text-xs uppercase tracking-wider">
              Free 30-Minute Growth Strategy Call
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white md:text-4xl text-balance">
              Ready to Accelerate Your Rankings & Speed? Book a Strategy Session with Lightspeed Tech.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-100 font-medium">
              We will review your audit findings step-by-step, pinpoint the highest-impact revenue opportunities, and provide a tailored 90-day technical roadmap your team can execute immediately.
            </p>
            <ul className="mt-6 space-y-3.5 text-sm text-slate-100 font-medium">
              {[
                "1-on-1 live screen-share walkthrough of your audit scores",
                "Quick wins to reduce bounce rates and lift Core Web Vitals this week",
                "Enterprise technical SEO, TLS hardening, and structured data plan",
                "High-intent keyword and backlink outreach strategy for your niche",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-xs font-bold text-emerald-300">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href={BRAND.bookingUrl} target="_blank" rel="noreferrer" className="btn-ls btn-ls-accent font-black">
                Book Consultation Now ↗
              </a>
              <a href={`mailto:${BRAND.email}`} className="btn-ls btn-ls-ghost font-bold">
                Email Technical Team
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl bg-navy-950/80 p-6 sm:p-7 border border-white/15 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
                Full Name *
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  className="field-ls field-ls-dark mt-2 normal-case tracking-normal font-medium"
                  placeholder="e.g. Ada Okafor"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
                Work Email *
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  className="field-ls field-ls-dark mt-2 normal-case tracking-normal font-medium"
                  placeholder="you@company.com"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
                Company Name
                <input
                  value={form.company}
                  onChange={update("company")}
                  className="field-ls field-ls-dark mt-2 normal-case tracking-normal font-medium"
                  placeholder="Company name"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
                Phone / WhatsApp
                <input
                  value={form.phone}
                  onChange={update("phone")}
                  className="field-ls field-ls-dark mt-2 normal-case tracking-normal font-medium"
                  placeholder="+234 …"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200 sm:col-span-2">
                Website URL
                <input
                  value={form.website}
                  onChange={update("website")}
                  className="field-ls field-ls-dark mt-2 normal-case tracking-normal font-medium"
                  placeholder="yourdomain.com"
                />
              </label>
            </div>
            <label className="mt-4 block text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
              Primary Goal or Challenge
              <textarea
                rows={3}
                value={form.challenge}
                onChange={update("challenge")}
                className="field-ls field-ls-dark mt-2 normal-case tracking-normal font-medium"
                placeholder="e.g. Organic traffic stalled after website redesign, need to optimize Core Web Vitals..."
              />
            </label>
            <button type="submit" disabled={state === "sending"} className="btn-ls btn-ls-primary mt-5 w-full font-black py-3 text-sm shadow-xl">
              {state === "sending" ? "Submitting Request…" : "Confirm Free Consultation Request"}
            </button>
            {message ? (
              <p className={`mt-3 text-xs font-bold ${state === "error" ? "text-crimson-300" : "text-emerald-300"}`} role="status">
                {message}
              </p>
            ) : null}
            <p className="mt-3.5 text-[11px] leading-relaxed text-slate-300 font-medium">
              Prefer self-scheduling? Use the button above to pick a calendar time directly. Every consultation is confirmed within 24 hours.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
