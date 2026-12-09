# Lightspeed Analyzer — Premium SEO / Speed / Security Audit

A full-stack, production-grade website analyzer for **Lightspeed Technologies**
([lightspeedtechng.com](https://analyzer.lightspeedtechng.com).

Live product: **https://lightspeed-analyzer.vercel.app/**

## Features

- **Hero + instant audit form** — enter any URL, get a full diagnostic in seconds.
- **Results dashboard** — animated gauges (Performance, SEO, Security, Domain Authority),
  overall grade, Core Web Vitals and 20+ technical checks.
- **Recommendations engine** — prioritised action plan across *Improve Page Load*,
  *Boost Keywords*, *Enhance Security* and *Grow Backlinks*.
- **Branded PDF export** — jsPDF multi-page report (cover score, bars, vitals, checks,
  roadmap, keyword table, CTA footer).
- **Share results** — Facebook, LinkedIn, X, WhatsApp, Email, copy-link and native
  Web Share API, all pointing at permanent `/report/[id]` links.
- **Lead capture** — email gate for PDF report delivery (stored in Postgres, emailed via Resend/SMTP).
- **Consultation booking CTA** — name, email, company, phone, website, challenge → Postgres
  plus direct booking-calendar link.
- **Elementor widget** — dependency-free HTML/CSS/JS version in `elementor/` for
  WordPress integration (see `elementor/README-INTEGRATION.md`).

## Live data sources

| Signal | Source | Fallback |
| --- | --- | --- |
| Performance / Core Web Vitals | Google PageSpeed Insights (Lighthouse mobile + desktop) | Live crawler timing, payload size, asset counts |
| On-page SEO | Lightspeed crawler (real HTTP fetch + HTML parse) | Conservative defaults when unreachable |
| Security | SSL Labs grade + live TLS handshake (`node:tls`) + response headers | Header-only scoring |
| Authority | Moz Links API or Ahrefs Site Explorer v3 | `null` + "unavailable" UI (never fabricated) |

Every badge in the UI tells the user whether a metric is **live**, **modelled**, or **unavailable**.

## Tech stack

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4
- PostgreSQL via Drizzle ORM (`pg` + `drizzle-orm`)
- jsPDF (PDF export), Nodemailer / Resend (email delivery)

## Getting started (local)

```bash
npm install
cp .env.example .env
# Edit .env — at minimum set DATABASE_URL for full persistence
# e.g. DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db

# Create tables (requires a running Postgres)
npx drizzle-kit push

npm run dev
# → http://localhost:3000
```

Health check: `GET /api/health` → `{ ok: true, db: true|false }`

## Environment variables

See `.env.example` for the full template. Summary:

| Variable | Required? | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Recommended | Postgres connection (Neon / Vercel Postgres in prod). App runs without it; persistence + saved reports are disabled. |
| `ANALYZER_PUBLIC_URL` | Recommended | Canonical public URL used in report links/emails. Defaults to `https://lightspeed-analyzer.vercel.app` |
| `PAGESPEED_API_KEY` | Recommended | Google PageSpeed Insights (free) → live Lighthouse scores |
| `AHREFS_API_KEY` | Optional | Ahrefs Site Explorer v3 → live Domain Rating (takes priority over Moz) |
| `MOZ_ACCESS_ID` + `MOZ_SECRET_KEY` | Optional (both) | Moz Links API → live Domain Authority fallback |
| `RESEND_API_KEY` | Optional (preferred) | Resend → PDF report email delivery on Vercel |
| `EMAIL_FROM` | With Resend/SMTP | Verified sender, e.g. `Lightspeed Analyzer <analyzer@yourdomain.com>` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_SECURE` | Optional fallback | SMTP delivery if Resend is not used |

> Never commit real secrets. `.env*` is git-ignored; only `.env.example` is tracked.

## Database (Drizzle + Postgres)

- `analyses` — every audit run (scores, metrics, checks, recommendations, sources)
- `leads` — report-download email captures
- `bookings` — consultation requests

```bash
npx drizzle-kit push   # apply schema from src/db/schema.ts
```

## API

- `POST /api/analyze` — run an audit (body: `{ "url": "example.com", "strategy": "mobile"|"desktop" }`)
- `GET  /api/reports/:id` — fetch a stored report (404 when DB disabled / not found)
- `POST /api/leads` — capture a lead + email PDF report (`{ email, url?, analysisId?, source?, report?|reports? }`)
- `POST /api/bookings` — create a consultation request
- `GET  /api/health` — `{ ok: true, db: true|false }`

## Deploying to Vercel

Vercel auto-detects Next.js — no `vercel.json` needed.

1. Push this repo to GitHub (see `DEPLOYMENT.md`).
2. Vercel Dashboard → **Add New → Project → Import** the repo.
   - Framework Preset: **Next.js** (auto)
   - Build Command: `npm run build` (default)
   - Output: default
3. **Storage → Create Database** (Vercel Postgres or Neon) **or** set `DATABASE_URL` manually
   under **Settings → Environment Variables** (Production + Preview).
4. Add remaining env vars as needed: `PAGESPEED_API_KEY`, `AHREFS_API_KEY` or
   `MOZ_ACCESS_ID`/`MOZ_SECRET_KEY`, `RESEND_API_KEY` + `EMAIL_FROM`,
   `ANALYZER_PUBLIC_URL=https://<your-domain>`.
5. **Deploy.** Verify `https://<your-app>.vercel.app/api/health` returns `{ ok: true }`.

Full step-by-step: see [`DEPLOYMENT.md`](./DEPLOYMENT.md).

## Brand tokens

Defined once in `src/app/globals.css` (`@theme`):

- Fonts: **Playfair Display** (display) + **Bricolage Grotesque** (body)
- Colours: navy `#0A1630` / `#0B1A3A`, crimson `#C0392B`, gold `#C98A2B`,
  violet `#7248B9`, mint `#10B981`, cream `#FAF7F1`
- Buttons: 8px radius, gradient fills, hover lift + glow (`.btn-ls-*`)
