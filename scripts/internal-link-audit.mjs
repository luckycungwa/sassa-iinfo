#!/usr/bin/env node
/**
 * Internal-link and cannibalisation audit over the JSON content tree.
 *
 *   npm run audit:links
 *   npm run audit:links -- --json
 *
 * Reads every content file, resolves the routes that exist on the site
 * (content slugs + static pages + configured redirects), and reports:
 *
 *   A. orphan pages — published pages with no inbound internal link
 *   B. weakly connected pages — fewer than two distinct inbound sources
 *   C. broken destinations — internal links that resolve to no route
 *   D. competing pages — URLs with heavily overlapping titles
 *
 * Read-only. Exits non-zero only when a broken internal destination is found,
 * so it can run in CI without failing on editorial link counts.
 */

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const CONTENT = join(ROOT, "content");
const APP = join(ROOT, "app");
const JSON_OUT = process.argv.includes("--json");

/* ------------------------------------------------------------------ */
/* Route resolution                                                    */
/* ------------------------------------------------------------------ */

function walk(dir, predicate = () => true) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

/** Static routes declared by the App Router, e.g. app/(site)/about/page.tsx -> /about */
function staticRoutes() {
  const routes = new Set(["/"]);
  for (const file of walk(APP, (f) => f.endsWith("page.tsx") || f.endsWith("route.ts"))) {
    if (file.includes(`${join("app", "api")}`)) continue;
    const rel = relative(APP, file).replace(/\\/g, "/");
    const segments = rel
      .replace(/^\([^)]+\)\//, "")
      .replace(/\/(page\.tsx|route\.ts)$/, "")
      .split("/")
      .filter((s) => s && !s.startsWith("(") && !s.startsWith("[") && !s.startsWith("@"));
    routes.add(`/${segments.join("/")}`.replace(/\/$/, "") || "/");
  }
  return routes;
}

/** Redirect sources in next.config.ts are valid destinations for a crawler. */
function redirectSources() {
  const config = readFileSync(join(ROOT, "next.config.ts"), "utf8");
  const sources = new Set();
  for (const match of config.matchAll(/source:\s*"([^"]+)"/g)) {
    const source = match[1];
    if (source.includes(":")) continue; // dynamic host/path catch-alls
    sources.add(source.replace(/\/$/, "") || "/");
  }
  return sources;
}

const allContent = walk(CONTENT, (f) => f.endsWith(".json")).map((file) => {
  try {
    return { file, page: JSON.parse(readFileSync(file, "utf8")) };
  } catch (error) {
    return { file, error: String(error) };
  }
});

const published = allContent.filter(({ page }) => page?.slug && page?.status === "published");

// Office detail routes are generated from lib/data/offices.ts in addition to
// (draft) content files, so their ids must count as existing destinations.
function dataRoutes() {
  const routes = new Set();
  const officeFile = join(ROOT, "lib", "data", "offices.ts");
  if (existsSync(officeFile)) {
    for (const match of readFileSync(officeFile, "utf8").matchAll(/^\s*id:\s*"([^"]+)"/gm)) {
      routes.add(`/offices/${match[1]}`);
    }
  }
  return routes;
}

const knownRoutes = new Set([
  ...staticRoutes(),
  ...redirectSources(),
  ...dataRoutes(),
  ...published.map(({ page }) => page.slug.replace(/\/$/, "") || "/"),
]);

/* ------------------------------------------------------------------ */
/* Link extraction                                                     */
/* ------------------------------------------------------------------ */

const LINK_KEYS = new Set(["href", "slug"]);
const external = /^(https?:|mailto:|tel:)/i;

function collectLinks(value, out = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectLinks(item, out));
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, val] of Object.entries(value)) {
      if (LINK_KEYS.has(key) && typeof val === "string") out.push(val);
      else if (val && typeof val === "object") collectLinks(val, out);
    }
  }
  return out;
}

function normalise(href) {
  if (!href || external.test(href) || href.startsWith("#")) return null;
  const path = href.split("#")[0].split("?")[0];
  if (!path.startsWith("/")) return null;
  return path.replace(/\/+$/, "") || "/";
}

const inbound = new Map();
const broken = new Map();

for (const { page } of published) {
  const source = page.slug.replace(/\/+$/, "") || "/";
  const seen = new Set();
  for (const href of collectLinks(page)) {
    const target = normalise(href);
    if (!target || target === source) continue;
    if (!knownRoutes.has(target)) {
      if (!broken.has(target)) broken.set(target, new Set());
      broken.get(target).add(source);
      continue;
    }
    if (seen.has(target)) continue;
    seen.add(target);
    if (!inbound.has(target)) inbound.set(target, new Set());
    inbound.get(target).add(source);
  }
}

/* ------------------------------------------------------------------ */
/* Page inventory and orphans                                          */
/* ------------------------------------------------------------------ */

const pages = published.map(({ page }) => {
  const slug = page.slug.replace(/\/+$/, "") || "/";
  const sources = inbound.get(slug) ?? new Set();
  return {
    slug,
    classification: page.classification,
    title: page.title ?? "",
    inbound: sources.size,
    sources: [...sources],
    related: Array.isArray(page.relatedPages) ? page.relatedPages.length : 0,
    reviewed: page.lastReviewed ?? page.lastUpdated ?? "",
  };
});

const orphans = pages.filter((p) => p.slug !== "/" && p.inbound === 0);
const weak = pages.filter((p) => p.slug !== "/" && p.inbound > 0 && p.inbound < 2);

/* ------------------------------------------------------------------ */
/* Overlap heuristic                                                   */
/* ------------------------------------------------------------------ */

const STOP = new Set([
  "a", "an", "and", "the", "your", "you", "for", "of", "to", "in", "on", "is", "it",
  "how", "what", "why", "when", "sassa", "grant", "grants", "2026", "guide", "complete",
  "full", "all", "with", "or", "vs", "from", "after", "before", "get", "can", "do",
]);

function tokens(text) {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w)),
  );
}

/**
 * Parent and child pages share vocabulary by design, and the monthly calendar
 * pages are a deliberate archive of one template. Only cross-family pairs are
 * candidate cannibalisation, so both cases are excluded from the heuristic.
 */
function sameFamily(a, b) {
  return a.startsWith(`${b}/`) || b.startsWith(`${a}/`);
}

const overlaps = [];
for (let i = 0; i < pages.length; i += 1) {
  for (let j = i + 1; j < pages.length; j += 1) {
    const a = pages[i];
    const b = pages[j];
    if (sameFamily(a.slug, b.slug)) continue;
    if (a.slug.startsWith("/payment-dates/") && b.slug.startsWith("/payment-dates/")) continue;
    const ta = tokens(a.title);
    const tb = tokens(b.title);
    if (ta.size < 2 || tb.size < 2) continue;
    const shared = [...ta].filter((t) => tb.has(t));
    const score = shared.length / Math.min(ta.size, tb.size);
    if (shared.length >= 3 && score >= 0.6) {
      overlaps.push({ a: a.slug, b: b.slug, score: +score.toFixed(2), shared });
    }
  }
}
overlaps.sort((x, y) => y.score - x.score);

/** Pairs named in the December 2026 SEO brief, tracked whether or not the
 * title heuristic flags them. `decision` records the editorial resolution. */
const WATCHLIST = [
  { a: "/payment-dates/2026-august", b: "/news/august-2026-payment-dates", decision: "calendar owns the schedule; news is the announcement record" },
  { a: "/payment-dates/2026-september", b: "/news/september-2026-payment-dates", decision: "calendar owns the schedule; news is the announcement record" },
  { a: "/payment-dates/2026-november", b: "/news/sassa-november-2026-payment-dates-revised", decision: "calendar owns the schedule; news explains the revision" },
  { a: "/guides/how-to-apply-sassa-grant", b: "/banking/how-to-register-for-srd-portal", decision: "general application vs SRD portal account setup" },
  { a: "/guides/how-to-check-sassa-status", b: "/grants/srd-r370-grant/status-check", decision: "channel guide vs SRD status-code meanings" },
  { a: "/grants/srd-r370-grant", b: "/news/srd-r370-grant-extended-to-2028", decision: "pillar vs policy announcement" },
  { a: "/grants/disability-grant", b: "/grants/disability-grant/medical-assessment", decision: "pillar vs assessment detail" },
];

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

const report = {
  totals: { published: pages.length, routes: knownRoutes.size },
  orphans: orphans.map((p) => ({ slug: p.slug, classification: p.classification, related: p.related })),
  weak: weak.map((p) => ({ slug: p.slug, inbound: p.inbound })),
  broken: [...broken].map(([target, sources]) => ({ target, linkedFrom: [...sources] })),
  overlaps: overlaps.slice(0, 40),
  watchlist: WATCHLIST,
  leastLinked: [...pages].sort((a, b) => a.inbound - b.inbound).slice(0, 25),
};

if (JSON_OUT) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`\nInternal-link audit — ${pages.length} published pages, ${knownRoutes.size} known routes\n`);

  console.log(`A. Orphan pages (no inbound content link): ${orphans.length}`);
  for (const p of orphans) console.log(`   - ${p.slug} (${p.classification})`);

  console.log(`\nB. Weakly connected (1 inbound source): ${weak.length}`);
  for (const p of weak) console.log(`   - ${p.slug} <- ${p.sources.join(", ")}`);

  console.log(`\nC. Broken internal destinations: ${report.broken.length}`);
  for (const b of report.broken) console.log(`   - ${b.target}  <- ${b.linkedFrom.join(", ")}`);

  console.log(`\nD. Competing titles (cross-family, overlap >= 0.6): ${overlaps.length}`);
  for (const o of overlaps.slice(0, 25)) {
    console.log(`   - ${o.a}  ~  ${o.b}  [${o.score}] ${o.shared.join(", ")}`);
  }

  console.log("\nD2. Watchlist pairs from the brief");
  for (const w of WATCHLIST) console.log(`   - ${w.a}  ~  ${w.b}: ${w.decision}`);

  console.log("\nE. Least-linked published pages");
  for (const p of report.leastLinked) console.log(`   ${String(p.inbound).padStart(2)}  ${p.slug}`);

  if (!existsSync(join(ROOT, "content"))) console.log("\n(content directory missing)");
  console.log("");
}

process.exit(report.broken.length ? 1 : 0);
