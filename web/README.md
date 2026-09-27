# Al Thail Group — website (`web/`)

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS v4 · Payload CMS (planned, not yet wired).

## Current state: visual prototype

- **Homepage** (`app/page.tsx` + `components/home/`) — full build to the approved green mockup, responsive.
- **Nav walkthrough** — every top-level route renders a structured page outline from `lib/pages.ts` via `app/[...slug]/page.tsx`. Placeholder content; shows the real IA.
- Content lives in typed local modules (`lib/site.ts`, `lib/home.ts`, `lib/pages.ts`) shaped to map onto Payload collections later.
- Design tokens: `app/globals.css` (`@theme`). Font: **Raleway**. Logo: `public/atg-logo.png` (header, light bg) / `public/atg-logo-white.png` (footer, dark green bg) — transparent PNGs from `image_lab/ATG Logo Color Variants/brand/`.

## Locked decisions

1. Visual direction = green mockup (`Main Theme.png`).
2. URL architecture = siloed (`/materials-we-buy/aluminium/`, `/our-products/lead-ingots/`, …).
3. H1 policy = keyword-bearing H1s; "FROM SCRAP TO SKY" is eyebrow only.

## Run

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all routes prerender)
```

> Note: on the current dev machine, Chrome only reaches `localhost:3000` (proxy/policy);
> other ports return a browser error page even though the server responds. Use port 3000.

## Not yet done

- Inner-page designs (only homepage is designed); mobile design pass
- Payload CMS setup + migrating `lib/*` content into collections
- Real photography, copy bodies, management-verified data
- Interactive components: Oman/UAE map, impact dashboard, the 3 conversion forms
- SEO tech: schema templates, sitemap, redirect manager
