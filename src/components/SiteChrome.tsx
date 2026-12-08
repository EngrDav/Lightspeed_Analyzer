import { BRAND } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="https://lightspeedtechng.com" className="flex min-w-0 items-center" aria-label="Lightspeed Technologies home">
          <img src="/images/lightspeed-logo.webp" alt="Lightspeed Technologies" className="h-14 w-auto max-w-[220px] object-contain object-left sm:h-16 sm:max-w-[280px]" />
        </a>
        <nav aria-label="Primary navigation" className="flex shrink-0 items-center">
          <a href="https://lightspeedtechng.com" className="rounded-lg border border-slate-900 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:px-5">Home</a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white py-6 text-slate-700">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://lightspeedtechng.com" className="font-semibold text-slate-900 hover:underline">Home</a>
          <a href="/terms/" className="font-semibold text-slate-900 hover:underline">Terms</a>
        </div>
      </div>
    </footer>
  );
}
