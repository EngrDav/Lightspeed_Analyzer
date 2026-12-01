# Deployment Guide — GitHub + Vercel

This repo is ready to push to GitHub and deploy to Vercel as `lightspeed-analyzer`
(`prj_0TsbEXNTX9CKtd9rrbB7Er2EifTL`, team `webmasters-academy`).

## 1. What is already prepared

- [x] `.gitignore` covers `node_modules/`, `.next/`, `.vercel/`, `.env*`, logs, OS/editor files
- [x] `.env` contains **only** local dev values and is **ignored** (never pushed)
- [x] `.env.example` is the tracked template with every variable documented
- [x] `src/db/index.ts` is lazy — app builds and runs even when `DATABASE_URL` is unset
  (`/api/health` returns `{ ok:true, db:false }` instead of crashing)
- [x] No secrets in source (only `process.env.*` names)
- [x] `package.json` uses standard Next.js scripts (`build` / `start`) — Vercel auto-detects
- [x] No `vercel.json` required (framework preset handles it)

## 2. Push to GitHub

From the project root:

```bash
# 1. Initialise (skip if already a repo)
git init -b main

# 2. Review what will be committed — .env must NOT appear
git status --short

# 3. Stage everything respecting .gitignore
git add .

# 4. Double-check no secrets / build output staged
git status --short
# You should see source files, elementor/, README.md, DEPLOYMENT.md, .env.example
# You should NOT see: .env, node_modules/, .next/, .vercel/

# 5. Commit
git commit -m "Lightspeed Analyzer: production-ready audit app + Elementor widget"

# 6. Create an empty repo on GitHub (no README/license/gitignore),
#    e.g. https://github.com/<org>/lightspeed-analyzer, then:
git remote add origin https://github.com/<org>/lightspeed-analyzer.git
git push -u origin main
```

If `git push` asks for auth, use a GitHub Personal Access Token
(Settings → Developer settings → Tokens) as the password, or `gh auth login`.

### If the repo already exists

```bash
git remote -v            # confirm origin
git add .
git commit -m "Update: <what changed>"
git push origin main
```

## 3. Deploy to Vercel

### Option A — Git-connected (recommended, auto-deploys on push)

1. Go to **vercel.com → webmasters-academy → Add New → Project**.
2. **Import** the `lightspeed-analyzer` GitHub repo.
3. Framework Preset: **Next.js** (auto-detected). Leave Build Command (`npm run build`)
   and Output Directory (default) untouched.
4. **Environment Variables** — add for **Production** (and Preview if you test there):

   | Name | Value / where to get it |
   | --- | --- |
   | `DATABASE_URL` | Vercel **Storage → Create Database** (Postgres/Neon) auto-fills this, or paste your Neon URL |
   | `ANALYZER_PUBLIC_URL` | `https://lightspeed-analyzer.vercel.app` (or your custom domain) |
   | `PAGESPEED_API_KEY` | Google Cloud Console → PageSpeed Insights API (free) |
   | `AHREFS_API_KEY` | Ahrefs → Account → API (optional; priority over Moz) |
   | `MOZ_ACCESS_ID` / `MOZ_SECRET_KEY` | Moz Pro → API Access (optional fallback; both required) |
   | `RESEND_API_KEY` | Resend dashboard (optional; preferred email provider) |
   | `EMAIL_FROM` | Verified sender, e.g. `Lightspeed Analyzer <analyzer@yourdomain.com>` |
   | _(or SMTP)_ `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_SECURE` | Your mail host (fallback if no Resend) |

5. Click **Deploy**.
6. Verify:
   - `https://lightspeed-analyzer.vercel.app/api/health` → `{ "ok": true, "db": true }`
     (`db:false` means `DATABASE_URL` is missing/unreachable — analysis still works,
     persistence is disabled.)
   - Run one audit from the homepage; confirm gauges, PDF export, and lead capture.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel link   # already linked to prj_0TsbEXNTX9CKtd9rrbB7Er2EifTL
vercel env add DATABASE_URL production
vercel env add PAGESPEED_API_KEY production
# ... repeat for other vars ...
vercel --prod
```

### Database schema on production

The app expects the `analyses`, `leads`, `bookings` tables (see `src/db/schema.ts`).
Apply once against the **production** database:

```bash
# Point at production temporarily, push, then restore local .env
DATABASE_URL="<production-url>" npx drizzle-kit push
```

Or run the equivalent `CREATE TABLE` statements from your Postgres provider's SQL editor.

## 4. Custom domain (optional)

Vercel → Project → **Settings → Domains** → add `analyzer.lightspeedtech.com.ng`
(or your preferred host) → add the shown DNS records at your registrar →
set `ANALYZER_PUBLIC_URL` to the final URL and redeploy.

## 5. Troubleshooting

| Symptom | Cause → Fix |
| --- | --- |
| Build fails on `DATABASE_URL is required` | Old code — pull latest (db client is now lazy). Ensure you deployed the current `src/db/index.ts`. |
| `/api/health` → `{ ok:true, db:false }` | `DATABASE_URL` missing/unreachable. Add it in Vercel env vars and redeploy. |
| PageSpeed shows "modelled" | `PAGESPEED_API_KEY` missing/invalid/quota. Check value + Google quota. |
| Domain Authority "Unavailable" | By design without Moz/Ahrefs keys. Add `AHREFS_API_KEY` or both `MOZ_*` vars. |
| PDF email returns 503 `not_configured` | No mail provider. Add `RESEND_API_KEY` + `EMAIL_FROM` (verify sender domain in Resend). |
| Elementor widget CORS errors | API allows only Lightspeed origins (see `src/lib/cors.ts`). Ensure the page origin is `lightspeedtech.com.ng` / subdomain. |
| `git status` shows `.env` | `.gitignore` not applied — run `git rm --cached .env` then commit. Never force-add `.env`. |
