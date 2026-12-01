# Lightspeed Analyzer — Elementor Integration Guide

`lightspeed-analyzer-widget.html` is a **single, self-contained block** (HTML + CSS + JS).
No jQuery, no CDN, no build step, no external libraries.

---

## 1. Paste it into Elementor

1. Edit the page **Lightspeed Analyzer** in Elementor.
2. Drag in an **HTML** widget (Elementor › Basic › HTML) — use one full-width section,
   container padding `0`, so the widget controls its own spacing.
3. Paste the **entire contents** of `lightspeed-analyzer-widget.html`.
4. Update, then **hard-refresh** (Ctrl/Cmd + Shift + R).

> Keep it in **one** HTML widget. The `<style>` and `<script>` must stay with the markup.

---

## 2. Add the SEO meta description  ⚠️ required

An HTML widget **cannot** reliably set a meta description — WordPress renders `<head>`
before the widget runs. Set it with your SEO plugin:

**Yoast SEO / Rank Math → edit page → Snippet / Meta description:**

```
Analyze your website's SEO, performance, security and technical health with Lightspeed Analyzer. Get actionable insights to improve visibility, speed and conversions.
```

**SEO title:**

```
Free Website SEO Analyzer & Audit Tool | Lightspeed Technologies
```

**Canonical:** `https://lightspeedtech.com.ng/lightspeed-analyzer/`

**Open Graph (Yoast → Social tab):**
- OG Title: `Lightspeed Analyzer | Free Website SEO & Health Check`
- OG Description: `Discover SEO, performance, security and technical issues affecting your website. Analyze your site and get actionable recommendations with Lightspeed Analyzer.`
- OG Image: 1200×630 branded image.

*No SEO plugin?* Add to your child theme's `functions.php`:

```php
add_action('wp_head', function () {
    if (is_page('lightspeed-analyzer')) {
        echo '<meta name="description" content="Analyze your website\'s SEO, performance, security and technical health with Lightspeed Analyzer. Get actionable insights to improve visibility, speed and conversions." />' . "\n";
        echo '<link rel="canonical" href="https://lightspeedtech.com.ng/lightspeed-analyzer/" />' . "\n";
    }
}, 1);
```

---

## 3. Heading hierarchy (already correct)

Ensure no other Elementor widget on this page outputs a second `<h1>`.

| Level | Content |
|---|---|
| H1 | Analyze Your Website. Find What Needs Fixing. |
| H2 | What Is Lightspeed Analyzer? · Turn Technical Problems Into Measurable Growth · What We Check · How Lightspeed Analyzer Works · Where Our Numbers Come From · Free to Analyze… · FAQ · Found issues you want fixed? |
| H3 | Sub-cards inside each section |

---

## 4. CORS — already enabled server-side

The widget calls the analyzer API cross-origin. I added an **origin-restricted**
allow-list (`src/lib/cors.ts`) covering:

- `https://lightspeedtech.com.ng`
- `https://www.lightspeedtech.com.ng`
- any `*.lightspeedtech.com.ng` subdomain

⚠️ **This requires a redeploy of the analyzer app to take effect.** Until then the widget
still works — it degrades gracefully and offers an "Open the full Analyzer" button.

Never change this to `*`; that would let any site abuse your API.

---

## 5. Configuration

Edit `LSA_CONFIG` at the top of the `<script>` block:

| Key | Purpose |
|---|---|
| `analyzeEndpoint` | Analyzer API URL |
| `leadEndpoint` | Lead-capture API URL |
| `fallbackAppUrl` | Opened if the API is unreachable |
| `bookingUrl` | Consultation / contact page |
| `contactEmail` | Shown if lead submission fails |
| `maxRunsPerWindow` | Client-side rate limit (default 8 per 10 min) |
| `requestTimeoutMs` | Request timeout (default 60 s) |

---

## 6. ⚠️ Testimonials — deliberately left blank

You asked for "testimonials or proof". Your own earlier brief said **do not fabricate
testimonials, user numbers, or statistics**, so I did **not** invent any.

Instead:

- **Proof section is live** and uses only verifiable facts — the real data sources
  (Google PageSpeed Insights, SSL Labs, Moz/Ahrefs) and an explicit honesty statement
  that unavailable metrics are labelled, never estimated.
- **Testimonial block is built but hidden.** Find `id="lsa-testimonials"`, replace the
  three `REPLACE WITH A REAL CLIENT QUOTE.` placeholders with real, attributable quotes
  (with client permission), then **delete the `hidden` attribute** to publish it.

Publishing invented testimonials risks FTC/ASA-style advertising violations and destroys
the credibility this page is designed to build.

---

## 7. Pricing — verify before publishing

Pricing reflects what the product actually does today:

| Tier | Price shown |
|---|---|
| Website Analysis | **Free** |
| Expert Review Call | **Free · 30 min** |
| Implementation | **Custom quote** |

If your commercial terms differ, edit the `.lsa-tier` blocks. Avoid publishing a fixed
figure you cannot honour.

---

## 8. Fonts

The widget uses `Playfair Display` (headings) and `Bricolage Grotesque` (body) with
system fallbacks. Your theme most likely already loads them. If headings look wrong,
add them in **Elementor → Site Settings → Global Fonts**, or enqueue them once.

---

## 9. Hardening included

| Area | Protection |
|---|---|
| XSS | All API data written via `textContent` — never `innerHTML` |
| SSRF | Client blocks `localhost`, `127.*`, `10.*`, `192.168.*`, `172.16–31.*`, `169.254.*`, `.local`, `.internal`, cloud metadata; server re-validates with DNS resolution |
| Protocol | `http`/`https` only; credentials in URL rejected |
| Duplicate submits | `isRunning` flag + disabled button |
| Rate limiting | 8 runs / 10 min client-side + 12/min & 60/10min server-side |
| Timeouts | `AbortController`, 60 s analyze / 15 s lead |
| Spam | Off-screen honeypot field |
| Errors | Friendly messages only — no stack traces or raw server errors |
| CSS isolation | Everything namespaced under `.lsa-root` |
| JS isolation | IIFE, zero globals, no inline handlers |
| A11y | Semantic landmarks, `aria-live`, `aria-busy`, visible focus rings, `prefers-reduced-motion`, status conveyed by icon + text (not colour alone) |

---

## 10. Mobile

Mobile-first, single-column by default; 2-col at ≥600px, 3/4-col at ≥860px.
- Search bar stacks vertically on phones; the CTA is a **full-width tappable button**.
- All tap targets ≥44px.
- `overflow-x: clip` on the root prevents sideways scroll.

Test at 320 / 360 / 375 / 390 / 414 / 768 / 1024 / 1440 px.

---

## 11. Post-launch checklist

- [ ] Meta description + SEO title set in Yoast/Rank Math
- [ ] Canonical points to `/lightspeed-analyzer/`
- [ ] Only one `<h1>` on the page
- [ ] Redeploy analyzer app so CORS is active
- [ ] Submit a test URL — confirm results render
- [ ] Submit an invalid URL (`localhost`) — confirm it's rejected
- [ ] Test the lead form
- [ ] Verify on a real phone
- [ ] Rich Results Test: https://search.google.com/test/rich-results
- [ ] Replace or remove the hidden testimonials block
