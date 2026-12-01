# Lightspeed Analyzer Pro foundation

This project uses a dedicated Supabase project:

- Project ref: `jawztwymgktjedlwccrf`
- Region: `eu-west-1`
- Database: PostgreSQL 17
- Git branch: `feature/analyzer-pro-foundation`

The existing free Analyzer and its production database/deployment are intentionally kept separate.

## Environment

Set these variables for local development and the Pro preview deployment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The publishable key is designed for browser use. Never expose a Supabase secret key or legacy `service_role` key through a `NEXT_PUBLIC_` variable or client bundle.

## Authentication callback

Configure the Supabase Auth Site URL and allowed redirect URLs to include the deployed Pro origin and:

`/pro/auth/callback`

For local development, allow `http://localhost:3000/pro/auth/callback`. Add the production origin only when the Pro release domain is selected.

## Database foundation

Migration `20261201170000_analyzer_pro_foundation.sql` creates:

- `profiles`: one profile per Supabase Auth user, created by an Auth trigger.
- `websites`: saved domains owned by individual users.
- `scan_runs`: future scan history and report snapshots.

Row Level Security is enabled on all three tables. Profile and website policies are owner-scoped using `auth.uid()`. Scan history is readable only by its owner; writes are reserved for trusted server-side scan processing.

The migration grants only the table privileges required by authenticated users. It does not grant anonymous access.

## Release safety

- Do not merge this branch into `main` until the preview build and end-to-end auth checks pass.
- Do not add Pro Supabase variables to the production environment until a separate production release is approved.
- Do not change the existing free Analyzer routes or production database as part of this foundation.
- Paystack, monitoring schedules, alert delivery, and agency/white-label features are not included in this first foundation.
