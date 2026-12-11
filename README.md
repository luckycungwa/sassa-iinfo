# SASSA Grant Hub

An independent information site about South African Social Security Agency (SASSA) grants, payment dates, status codes and appeals.

**This site is not affiliated with SASSA or the South African government.** It explains public information and links to the official portals. It cannot look up an individual grant record.

## Stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Content stored as validated JSON in `content/`
- Cloudflare Workers deployment through the OpenNext adapter

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `APP_URL` | Production | Canonical origin, `https://www.sassagranthub.co.za`. No trailing slash. |
| `GOOGLE_SITE_VERIFICATION` | Optional | Search Console HTML-tag verification token. |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 measurement ID (`G-...`). |
| `NEXT_PUBLIC_ADSENSE_ID` | Optional | AdSense publisher ID (`ca-pub-...`). Leave blank until approval. |

Never commit `.env.local`, `.dev.vars` or production credentials.

## Build and verification

```bash
npm run validate:content   # validates every JSON content file
npm run build              # standard Next.js production build
npm start                  # serve the standard Next.js production build
```

`npm run build` must pass before deploying. The build fails on invalid content, TypeScript errors and lint errors.

## Cloudflare Workers deployment

This repository uses `@opennextjs/cloudflare`. Do not use `next export` or run `wrangler deploy` before the OpenNext build. Keep Next.js `output: "standalone"` enabled: OpenNext uses the standalone build output as its Worker input. The adapter converts the standalone Next.js build and generates `.open-next/worker.js` and `.open-next/assets`, which are configured in `wrangler.jsonc`.

Run a local Workers-runtime preview before deploying:

```bash
npm run cf:preview
```

Deploy from a machine or CI runner authenticated with Cloudflare:

```bash
npx wrangler login
npm run cf:deploy
```

The OpenNext adapter and Wrangler are dev dependencies, so `npm ci` installs the locked versions. `keep_vars` in `wrangler.jsonc` retains dashboard-managed variables.

For Cloudflare Workers Builds, connect this repository and configure:

- Root directory: `/`
- Production branch: `main`
- Build command: `npm run cf:build`
- Deploy command: `npx wrangler deploy`
- Non-production branch deploy command: `npx opennextjs-cloudflare upload`

Set the build variables `APP_URL=https://www.sassagranthub.co.za` and `NEXT_PUBLIC_ADSENSE_ID` (without it `/ads.txt` is empty). Add the optional analytics, Search Console and ad slot variables only when they are actually used. Configure secrets and variables in the Cloudflare dashboard; do not commit them.

The Worker name is `sassa-grant-hub`. The production custom domain should be attached to that Worker only after the preview has passed route, redirect, sitemap, robots and canonical checks. Keep the existing production host serving traffic until the Cloudflare cutover is deliberately approved.

Prerendered pages are served from a read-only cache, so hourly `revalidate` does not refresh them on Cloudflare. Redeploy after content changes and at the start of each month.

Content JSON is bundled into the Worker by `lib/content-loader.ts`; do not read project files with `fs` at request time.

## Content and dates

- Grant pages, guides, statuses, appeals and payment months live in `content/`.
- Payment schedule data lives in `lib/data/paymentDates.ts`.
- `npm run dates:sync` updates the schedule data; `npm run dates:check` checks for drift without writing.
- `npm run freshness` reports stale content.
- Do not invent dates, amounts, authors or official statements. Cite SASSA or government sources and record the last-checked date.

## Domain and SEO safeguards

The canonical origin is `https://www.sassagranthub.co.za`. Keep `APP_URL` set to that exact origin so canonicals, `sitemap.xml`, `robots.txt`, Open Graph and JSON-LD continue to use the www host. Preserve all existing route paths and redirects during hosting migration.

Before switching DNS or attaching the production custom domain, verify the Cloudflare preview:

1. Homepage and representative grant, guide, status and payment pages return successfully.
2. Existing redirects preserve their destination paths and do not loop.
3. `/robots.txt` is crawlable and `/sitemap.xml` contains only canonical www URLs.
4. Page HTML has the expected canonical, title, description and structured data.
5. Static assets, fonts, client-side interactions and any route handlers work.
6. No unexpected 404s, 500s or missing content appear in Worker logs.

See `MIGRATION.md` for the domain cutover and redirect checklist. Do not change DNS, Search Console verification, sitemap URLs or robots directives as part of the adapter setup.

## Editorial rules

- Clearly distinguish general information from an individual's record.
- Link to `https://srd.sassa.gov.za/` for official status checks.
- Do not claim government affiliation, guaranteed payment dates or "most trusted" status.
- Keep correction and contact routes visible.
