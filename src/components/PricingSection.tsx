export function PricingSection() {
  const tiers = [
    {
      name: "Website Analysis",
      price: "Free",
      blurb: "Run the full Mobile + Desktop audit yourself.",
      features: [
        "Mobile + desktop Lighthouse audit",
        "SEO, performance, security & technical checks",
        "Prioritised recommendations",
        "No sign-up required",
      ],
      cta: "Analyze My Website",
      href: "#analyzer",
      featured: false,
    },
    {
      name: "Expert Review Call",
      price: "Free · 30 min",
      blurb: "Our recommended next step — a human walkthrough of your report.",
      features: [
        "We walk through your report together",
        "Identify the highest-impact fixes",
        "Get a 90-day action roadmap",
        "No obligation to buy anything",
      ],
      cta: "Book a Free Consultation",
      href: "https://www.lightspeedtech.com.ng/contact",
      featured: true,
    },
    {
      name: "Implementation",
      price: "Custom quote",
      blurb: "We implement the fixes for you.",
      features: [
        "SEO, speed, security & infrastructure",
        "Development & automation support",
        "Scoped and quoted after the call",
        "Ongoing support available",
      ],
      cta: "Request a Quote",
      href: "https://www.lightspeedtech.com.ng/contact",
      featured: false,
    },
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto">
        <p className="eyebrow-ls text-crimson-600">Pricing</p>
        <h2 id="pricing-h" className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance text-navy-950">
          Free to Analyze. Paid Only If You Want Us to Fix It.
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-500 font-medium">
          Start free. When you want hands-on help, book the Expert Review Call — our recommended way to turn the
          report into results.
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3 items-stretch">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 shadow-sm ${
              tier.featured
                ? "border-crimson-500 bg-white shadow-[0_24px_60px_-24px_rgba(192,57,43,0.45)] ring-1 ring-crimson-500/40"
                : "border-navy-900/10 bg-white"
            }`}
          >
            {tier.featured ? (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-crimson-500 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                ★ Recommended · Most popular
              </span>
            ) : null}
            <h3 className="font-display text-lg font-bold text-navy-950">{tier.name}</h3>
            <p className="mt-1 font-display text-2xl font-black text-navy-950">{tier.price}</p>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-500 font-medium leading-relaxed">{tier.blurb}</p>
            <ul className="mt-4 space-y-2.5 flex-1">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-500 font-medium">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-[11px] font-black text-emerald-700">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={tier.href}
              target={tier.href.startsWith("http") ? "_blank" : undefined}
              rel={tier.href.startsWith("http") ? "noreferrer" : undefined}
              className={`btn-ls mt-6 w-full ${tier.featured ? "btn-ls-primary" : "btn-ls-outline"}`}
            >
              {tier.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
