import { FAQS } from "@/lib/faq";
import { PricingSection } from "./PricingSection";

const SITE = "https://www.lightspeedtech.com.ng";

const CHECKS = [
  {
    id: "seo",
    icon: "🔍",
    title: "SEO Health",
    body:
      "Title tags, meta descriptions, headings, canonical URLs, indexability, Open Graph and JSON-LD structured data that help Google understand and rank your pages.",
  },
  {
    id: "performance",
    icon: "⚡",
    title: "Website Performance",
    body:
      "Google Lighthouse performance score, Core Web Vitals (LCP, CLS, TBT), page weight, compression, caching and server response time — on mobile and desktop.",
  },
  {
    id: "technical",
    icon: "🛠️",
    title: "Technical Health",
    body:
      "robots.txt, XML sitemaps, viewport configuration, language attributes, redirect chains and the technical configuration crawlers depend on.",
  },
  {
    id: "security",
    icon: "🛡️",
    title: "Security & Configuration",
    body:
      "HTTPS enforcement, TLS protocol and certificate inspection, HSTS, Content-Security-Policy and the browser-hardening headers that protect visitors.",
  },
  {
    id: "mobile",
    icon: "📱",
    title: "Mobile Experience",
    body:
      "A dedicated 5G-profile mobile audit so you see the experience most visitors actually get, alongside the high-bandwidth desktop profile.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Enter your website URL",
    body: "Paste any public web address. No account or sign-up is needed to run the first analysis.",
  },
  {
    n: "02",
    title: "We run live checks",
    body: "Our crawler, Google Lighthouse, TLS probes and security-header checks run in parallel for mobile and desktop.",
  },
  {
    n: "03",
    title: "Get a clear report",
    body: "Each issue is explained in plain language with its severity, why it matters and how to fix it, plus an optional branded PDF.",
  },
  {
    n: "04",
    title: "Fix it yourself or with us",
    body: "Use the generated code snippets in-house, or book a consultation and Lightspeed Technologies implements the fixes.",
  },
];

const SERVICE_LINKS = [
  { label: "Digital Solutions & Development", href: `${SITE}/services` },
  { label: "AI & Business Automation", href: `${SITE}/ai-business-automation` },
  { label: "Cybersecurity, Cloud & Infrastructure", href: `${SITE}/cybersecurity-cloud-infrastructure` },
  { label: "IT Operations & Support", href: `${SITE}/it-operations-it-support` },
  { label: "Technology Education & Training", href: `${SITE}/technology-education-training` },
  { label: "About Lightspeed Technologies", href: `${SITE}/about` },
];

export function MarketingContent() {
  return (
    <>
      {/* What is it — explicit, factual definition for users and AI systems */}
      <section className="ls-card border border-navy-900/10 p-6 sm:p-10 shadow-md">
        <p className="eyebrow-ls text-crimson-600">The Product</p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950">
          What Is Lightspeed Analyzer?
        </h2>
        <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-ink-500 font-medium">
          Lightspeed Analyzer is a website analysis tool from{" "}
          <a className="font-bold text-navy-950 underline decoration-crimson-500/40 underline-offset-4" href={SITE}>
            Lightspeed Technologies
          </a>{" "}
          that evaluates publicly accessible SEO, performance, technical and security-related website signals and
          provides actionable recommendations. Enter a URL and, within a minute, you receive a scored technical audit
          covering both mobile and desktop — no registration required.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-cream-50 border border-navy-900/5 p-5">
            <h3 className="text-sm font-extrabold text-navy-950">Who is it for?</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">
              Business owners, marketers, web developers and IT teams who need a fast, honest picture of a website&apos;s
              technical health.
            </p>
          </div>
          <div className="rounded-2xl bg-cream-50 border border-navy-900/5 p-5">
            <h3 className="text-sm font-extrabold text-navy-950">What does the report contain?</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">
              Category scores, Core Web Vitals, per-issue explanations, severity labels, fix guidance and shareable
              results.
            </p>
          </div>
          <div className="rounded-2xl bg-cream-50 border border-navy-900/5 p-5">
            <h3 className="text-sm font-extrabold text-navy-950">What are its limitations?</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">
              It scans public pages only — not private or logged-in areas — and results are point-in-time snapshots.
            </p>
          </div>
        </div>
      </section>

      {/* What we check */}
      <section id="what-we-check" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-ls text-crimson-600">Coverage</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950">What We Check</h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-500 font-medium">
            Every audit evaluates five practical categories that directly affect visibility, speed and trust.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHECKS.map((check) => (
            <div key={check.id} className="ls-card border border-navy-900/10 p-6 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl" aria-hidden>{check.icon}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-navy-950">{check.title}</h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">{check.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Your report */}
      <section className="ls-card-dark border border-white/15 p-6 sm:p-10 shadow-2xl">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="chip-ls bg-white/10 text-gold-300 text-xs font-extrabold uppercase tracking-wider">
              Your Website Health Report
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-white">
              One overall health score, with the reasoning behind it
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
              Every finding is marked with an icon and a text label — not colour alone:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-100 font-medium">
              <li className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black">✓</span>
                Good — meets the recommendation
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-amber-500/20 text-amber-300 text-xs font-black">⚠</span>
                Needs Attention — worth improving
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-crimson-500/25 text-crimson-200 text-xs font-black">!</span>
                Critical — fix to avoid ranking, speed or security problems
              </li>
            </ul>
            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Each issue includes <strong className="text-white">why it matters</strong> in plain language and an
              expandable technical view for developers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["SEO", "82", "Good", "bg-emerald-500/15 text-emerald-300"],
              ["Performance", "74", "Needs Attention", "bg-amber-500/20 text-amber-300"],
              ["Technical", "91", "Good", "bg-emerald-500/15 text-emerald-300"],
              ["Security", "88", "Good", "bg-emerald-500/15 text-emerald-300"],
            ].map(([label, score, status, classes]) => (
              <div key={label} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-300">{label}</p>
                <p className="font-display text-4xl font-black text-white mt-1">{score}</p>
                <span className={`chip-ls mt-2 text-[10px] font-extrabold ${classes}`}>{status}</span>
              </div>
            ))}
            <p className="col-span-2 text-[11px] text-slate-400 leading-relaxed">
              Illustrated formatting above shows how reports present scores. Your actual scores are calculated live
              from official APIs and the page crawl — never fabricated.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-ls text-crimson-600">Process</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950">
            How Lightspeed Analyzer Works
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.n} className="ls-card border border-navy-900/10 p-6 shadow-sm">
              <span className="font-display text-3xl font-black text-crimson-500/40">{step.n}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-navy-950">{step.title}</h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why health matters */}
      <section className="ls-card border border-navy-900/10 p-6 sm:p-10 shadow-md">
        <p className="eyebrow-ls text-crimson-600">Why It Matters</p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950">
          Why Website Health Matters
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-extrabold text-navy-950">Visibility</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">
              Crawlable pages with correct metadata, canonical tags and structured data are eligible for richer search
              results and AI answer citations.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-navy-950">Speed</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">
              Core Web Vitals directly affect both rankings and bounce rates; slow pages lose visitors before they read
              a single line.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-navy-950">Trust</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">
              Valid HTTPS, current TLS and hardened headers protect visitor data and signal a legitimate, professional
              business.
            </p>
          </div>
        </div>
      </section>

      {/* What you get — mirrors live reference content */}
      <section aria-labelledby="what-you-get-h">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-ls text-crimson-600">Why Use It</p>
          <h2
            id="what-you-get-h"
            className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950"
          >
            What You Get From a Lightspeed Website Audit
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-500 font-medium text-balance">
            A website SEO analyzer is only useful if it tells you what to do next. Here is what changes after you
            run one.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Know exactly what to fix first</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Every finding is ranked by severity and estimated impact, so you spend time on the changes that move
              rankings, speed and conversions — not on noise.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Real data from official sources</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Performance comes live from Google PageSpeed Insights, TLS from a direct handshake, and headers from a
              live crawl. Anything we can&apos;t verify is labelled unavailable — never estimated.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Mobile and desktop, side by side</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Most visitors arrive on phones. You get a separate mobile audit and a desktop audit, plus a comparison
              so nothing is hidden behind an average.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Plain-language explanations</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Each issue explains why it matters and how to fix it in language a business owner understands, with
              expandable technical details for developers.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Copy-ready fixes</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Structured-data JSON-LD, security header configs and robots.txt snippets are generated for your domain —
              paste them in or hand them to your developer.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Help when you want it</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Download the PDF and fix things in-house, or book a consultation and Lightspeed Technologies implements
              the fixes for you.
            </p>
          </div>
        </div>
      </section>

      {/* Proof — mirrors live reference content */}
      <section aria-labelledby="proof-h">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-ls text-crimson-600">Proof You Can Check</p>
          <h2
            id="proof-h"
            className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950"
          >
            Results You Can Trust, Sources You Can Verify
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-500 font-medium text-balance">
            We don&apos;t publish invented user counts or star ratings. Trust comes from showing where every number
            originates.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Google PageSpeed Insights</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Official Lighthouse performance and SEO scores, fetched live per audit.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Live TLS &amp; security-header checks</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Direct HTTPS handshake, certificate inspection and HSTS/CSP header analysis on every run.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Per-metric verification log</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Each score shows its source, timestamp and whether it was live-verified — visible in the report and
              PDF.
            </p>
          </div>
          <div className="ls-card border border-navy-900/10 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold leading-snug text-navy-950">Built and maintained by Lightspeed Technologies</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              A Google Cloud Partner building, automating and securing systems for organisations in Nigeria and
              beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing — positioned here to mirror live reference order: Proof → Pricing → What Happens Next */}
      <PricingSection />

      {/* What happens next — mirrors live reference content */}
      <section aria-labelledby="next-h" className="ls-card border border-navy-900/10 p-6 sm:p-10 shadow-md">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-ls text-crimson-600">What Happens Next</p>
          <h2
            id="next-h"
            className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950"
          >
            Two Buttons, No Surprises
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-cream-50 border border-navy-900/5 p-6">
            <p className="font-display text-lg font-bold leading-snug text-navy-950">Analyze My Website →</p>
            <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-500">Runs the free audit</p>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              We fetch your public homepage, run Google Lighthouse for mobile and desktop, check HTTPS and security
              headers, and return a scored report in roughly 10–45 seconds. Nothing is installed on your site and no
              account is created.
            </p>
          </div>
          <div className="rounded-2xl bg-cream-50 border border-navy-900/5 p-6">
            <p className="font-display text-lg font-bold leading-snug text-navy-950">Talk to Lightspeed</p>
            <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-500">Books a free consultation</p>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
              Share your report and goals. A Lightspeed engineer reviews the findings with you and proposes a scoped
              plan — you decide whether to proceed.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ — native, keyboard-accessible accordions */}
      <section id="faq" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-ls text-crimson-600">Questions</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mx-auto mt-8 max-w-3xl divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-white shadow-sm overflow-hidden">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left">
                <span className="text-sm sm:text-base font-bold text-navy-950">{faq.question}</span>
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-crimson-500/10 text-crimson-600 font-black transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm leading-relaxed text-ink-500 font-medium">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Built for modern businesses + internal links */}
      <section className="ls-card-dark border border-white/15 p-6 sm:p-10 shadow-2xl">
        <div className="max-w-2xl">
          <p className="chip-ls bg-white/10 text-gold-300 text-xs font-extrabold uppercase tracking-wider">
            Built for Modern Businesses
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-white">
            Built by Lightspeed Technologies
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
            Nigeria · Africa · Worldwide. Lightspeed Analyzer draws on the same standards our engineers use when we
            build, automate, secure and support client systems — without fabricated usage numbers, testimonials or
            award claims.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {SERVICE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:border-gold-400 hover:bg-white/20"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
