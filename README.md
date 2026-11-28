# Basitix — Flagship Marketing Website (Phase 1)

Bilingual (Arabic-first `dir="rtl"`, English second `dir="ltr"`), static, SEO-optimised marketing website for **Basitix (بسيطكس)** built with **Astro**, **TypeScript**, and **Cloudflare Pages**.

---

## 1. Setup, Development & Build

### Prerequisites
- Node.js `>= 20` (tested on Node `22.23.1`)
- npm `>= 10`

### Commands
```bash
# Install dependencies
npm install

# Regenerate CSS custom properties from DESIGN_TOKENS.md
npm run tokens

# Regenerate favicons, hero AVIF/WebP, product previews, and bilingual OG PNGs
node scripts/generate-assets.mjs

# Start local dev server
npm run dev

# Type-check with Astro + TypeScript
npm run check

# Production static build (outputs to dist/)
npm run build

# Run automated SEO, i18n, JSON-LD, guardrail, and JS budget checks on dist/
npm run verify
```

---

## 2. Updating `DESIGN_TOKENS.md`

`DESIGN_TOKENS.md` is the single source of truth for all colours, typography, spacing, radii, shadows, and motion durations.

1. Edit the `json design-tokens` code block inside `DESIGN_TOKENS.md`.
2. Run `npm run tokens` to regenerate `src/tokens/tokens.css`.
3. Never hardcode colour hex values or font names inside `.astro` or `.css` files — always reference `var(--token-name)`.

### Enforced Typography & Brand Guardrails
- Fonts: `Geist`, `IBM Plex Sans Arabic`, `Geist Mono` (self-hosted via `@fontsource`).
- Maximum font weight: `600` (`--weight-semibold`). Weight `700` is prohibited.
- `text-transform: uppercase` is prohibited.
- Arabic body line-height is `1.75` (`--leading-ar-body`).
- Western numerals (`0-9`) are used consistently in both languages.

---

## 3. Deploying to Cloudflare Pages

1. Connect this repository in Cloudflare Pages.
2. **Build command:** `npm run build`
3. **Build output directory:** `dist`
4. **Environment variables (optional for contact forwarding):**
   - `CONTACT_WEBHOOK_URL`: Server-side webhook URL (Slack, CRM, or email relay) consumed by `functions/api/contact.ts`. Never expose secrets in client code.
5. **Routing & Security:**
   - `functions/_middleware.ts` negotiates `Accept-Language` on `/` without cookies or IP geolocation, defaulting to `/ar/`.
   - `public/_headers` enforces HSTS, strict CSP (`script-src 'self'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
   - `public/_redirects` redirects `www.basitix.com` and `http://` to `https://basitix.com` with `301`.

---

## 4. Documented Architectural Assumptions

- **Slugs:** Latin slugs (`/products/crm/`, `/nodes/inbox-bridge/`, etc.) are used consistently in both `/ar/` and `/en/` for clean cross-locale mapping and standard Arabic tech conventions.
- **Canonical Host:** Apex domain `https://basitix.com` with `trailingSlash: 'always'` enforced everywhere.
- **Design Tokens:** Synthesized `DESIGN_TOKENS.md` from `CoreViaTechnolgies.md` (Core typography, brand indigo ramp, CoreBrain neural state palette, semantic colours, radii, and motion curve) and extended with WCAG 2.2 AA light/dark neutral surfaces.
- **Phase 1 Scope:** Uses static AVIF/WebP brain architecture illustration with accessible HTML button callouts (Act I), SVG constellation (Act II), and interactive SVG Living Engine demonstration (Act III) with reduced-motion, off-screen, and tab-hidden pausing. Phase 2 Three.js islands are deferred until Phase 1 launch criteria pass.

---

## 5. Acceptance Criteria Checklist (§12)

### SEO
- [x] Every page has unique `<title>`, `<meta name="description">`, self-referencing `<link rel="canonical">`, and reciprocal `hreflang` (`ar`, `en`, `x-default`). *(Verified automatically via `npm run verify`)*
- [x] `sitemap.xml` includes all bilingual URLs with `xhtml:link` alternates and every URL maps to a built page. *(Search Console submission pending deployment)*
- [x] JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`) parses cleanly on every template. *(Verify in Google Rich Results Test after deploy)*
- [ ] Lighthouse SEO score ≥ 95 on every template. *(Run against live/staging URL after deploy)*
- [ ] Search Console property verified and both languages indexed. *(Post-deploy)*

### Performance
- [x] Homepage initial JS gzipped is well under the 90 KB budget (~2 KB gzipped in Phase 1). *(Verified via `npm run verify`)*
- [x] Hero AVIF/WebP image preloaded (`fetchpriority="high"`), explicit dimensions on all images, self-hosted fonts.
- [ ] Mobile 4G field/lab LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. *(Measure on deployed Cloudflare Pages URL)*

### Accessibility
- [x] Skip link, semantic landmarks, real `<button>`/`<a>` elements, ≥ 44×44 px touch targets, visible `:focus-visible` rings, RTL mirroring, and `prefers-reduced-motion` support.
- [ ] axe / Lighthouse accessibility ≥ 95 and manual keyboard-only walkthrough on deployed preview.

### Content and Brand
- [x] "Basitix" spelled identically everywhere (verified automatically; zero `Basitx`/`Basitex`).
- [x] No invented metrics, testimonials, logos, or fake live status dots.
- [ ] Remove all `[TODO]` items listed below before public launch.
- [ ] Native Arabic speaker review of all Arabic copy.
- [ ] Legal review of Privacy Policy and Terms of Service.

### Hosting
- [x] `public/_headers`, `public/_redirects`, `functions/_middleware.ts`, `functions/api/contact.ts`, and bilingual `404.html` implemented.
- [ ] Deployed to Cloudflare Pages on custom domain over HTTPS and headers verified live.

---

## 6. `[TODO]` Tracker (Pre-Launch Blockers)

| Item | Location | Owner |
|---|---|---|
| Legal review of Privacy Policy (AR & EN) | `src/pages/[lang]/privacy.astro` | Legal / Founders |
| Legal review of Terms of Service (AR & EN) | `src/pages/[lang]/terms.astro` | Legal / Founders |
| Add verified company founding history & consented team bios | `src/pages/[lang]/about.astro` | Founders / Marketing |
| Confirm full business address / city & contact email (`hello@basitix.com`) | `src/i18n/ar.ts`, `src/i18n/en.ts`, `src/components/Footer.astro` | Operations |
| Verify real social profile URLs (GitHub, LinkedIn, X) | `src/components/Footer.astro`, `src/pages/[lang]/index.astro` | Marketing |
| Native Arabic review of thesis ("الدماغ معقّد. ومخرجاته بسيطة.") and Core descriptions | `src/content/cores.ar.json`, `src/i18n/ar.ts` | Native Arabic Editor |
| Expand starter Docs and Blog entries | `src/content/editorial.ts` | Engineering / Docs |
| Configure `CONTACT_WEBHOOK_URL` secret in Cloudflare Pages | Cloudflare Pages Dashboard | DevOps |
| Submit `https://basitix.com/sitemap.xml` in Google Search Console | Google Search Console | SEO / Growth |
