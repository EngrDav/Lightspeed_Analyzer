import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/85 backdrop-blur-md">
      <div className="ls-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-crimson-500 to-gold-500 text-sm font-black text-white">
            LS
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-white">
              Lightspeed Technologies
            </span>
            <span className="block text-[11px] tracking-[0.18em] text-white/50">
              ANALYZER
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
          <a href="#analyzer" className="transition hover:text-white">
            Analyzer
          </a>
          <a href="#dashboard" className="transition hover:text-white">
            Dashboard
          </a>
          <a href="#recommendations" className="transition hover:text-white">
            Recommendations
          </a>
          <a href="#consultation" className="transition hover:text-white">
            Consultation
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={BRAND.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ls btn-ls-primary hidden px-5 py-2.5 text-sm sm:inline-flex"
          >
            Book Consultation
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-navy-900 py-14 text-white/70">
      <div className="ls-shell grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-crimson-500 to-gold-500 font-black text-white">
              LS
            </span>
            <span className="font-display text-lg font-semibold text-white">{BRAND.name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            {BRAND.tagline}. We help organisations build, automate, secure and scale the technology
            behind their growth — and we teach the next generation to do the same.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Tools</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#analyzer" className="transition hover:text-white">
                Lightspeed Analyzer
              </a>
            </li>
            <li>
              <a href="#recommendations" className="transition hover:text-white">
                SEO Recommendations
              </a>
            </li>
            <li>
              <a href="#consultation" className="transition hover:text-white">
                Free Consultation
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={BRAND.site} target="_blank" rel="noreferrer" className="transition hover:text-white">
                lightspeedtech.com.ng
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="transition hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li>
              <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="transition hover:text-white">
                {BRAND.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ls-shell mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved. Scores are indicative and
        combine live crawler data with modelled estimates.
      </div>
    </footer>
  );
}
