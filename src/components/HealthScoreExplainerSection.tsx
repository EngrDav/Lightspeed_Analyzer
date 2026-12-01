export function HealthScoreExplainerSection() {
  return (
    <section className="ls-card-dark border border-white/15 p-6 sm:p-10 shadow-2xl relative overflow-hidden" aria-labelledby="health-explainer-title">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-crimson-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <span className="inline-block chip-ls bg-white/10 text-white font-extrabold text-xs uppercase tracking-wider mb-3 border border-white/20">
            YOUR WEBSITE HEALTH REPORT
          </span>
          <h2 id="health-explainer-title" className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            One overall health score, with the reasoning behind it
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
            Every finding is marked with an icon and a text label — not colour alone:
          </p>

          <ul className="mt-4 space-y-3 text-sm text-slate-100 font-medium">
            <li className="flex items-center gap-3">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-black shrink-0">
                ✓
              </span>
              <span><strong className="text-white">Good</strong> — meets the recommendation</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-amber-500/20 text-amber-300 text-xs font-black shrink-0">
                ⚠
              </span>
              <span><strong className="text-white">Needs Attention</strong> — worth improving</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-crimson-500/25 text-crimson-300 text-xs font-black shrink-0">
                !
              </span>
              <span><strong className="text-white">Critical</strong> — fix to avoid ranking, speed or security problems</span>
            </li>
          </ul>

          <p className="mt-5 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
            Each issue includes <strong className="text-white font-bold">why it matters</strong> in plain language and an expandable technical view for developers.
          </p>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">SEO</p>
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">82</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300">
                Good
              </span>
            </div>

            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">PERFORMANCE</p>
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">74</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300">
                Needs Attention
              </span>
            </div>

            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">TECHNICAL</p>
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">91</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300">
                Good
              </span>
            </div>

            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">SECURITY</p>
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">88</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300">
                Good
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed mt-4 px-1">
            Illustrated formatting above shows how reports present scores. Your actual scores are calculated live from official APIs and the page crawl — never fabricated.
          </p>
        </div>
      </div>
    </section>
  );
}
