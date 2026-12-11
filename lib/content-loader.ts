import type { BasePage, PageClassification } from "./schema/contentSchema";
import { validateBasePage } from "./schema/contentSchema";

// Content JSON is bundled at build time. Cloudflare Workers has no project
// filesystem, so reading content/ with `fs` at request time returns a 500.
type JsonContext = { keys(): string[]; (key: string): unknown };
declare const require: {
  context(dir: string, recursive: boolean, filter: RegExp): JsonContext;
};

const contentFiles = require.context("../content", true, /\.json$/);

let cache: BasePage[] | null = null;

// Same order as a sorted directory walk: compare one path segment at a time.
function comparePaths(a: string, b: string): number {
  const left = a.split("/");
  const right = b.split("/");
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    if (left[i] !== right[i]) return left[i] < right[i] ? -1 : 1;
  }
  return left.length - right.length;
}

function loadBundledContent(): BasePage[] {
  const pages: BasePage[] = [];
  const keys = contentFiles
    .keys()
    .filter((key) => key.startsWith("./") && !key.endsWith("/_index.json"))
    .sort(comparePaths);
  for (const key of keys) {
    const data = contentFiles(key) as BasePage;
    const result = validateBasePage(data);
    if (result.isValid) {
      pages.push(data);
    } else {
      console.warn(`[content-loader] Skipping ${key}: ${result.errors.join("; ")}`);
    }
  }
  return pages;
}

export function loadAllContent(): BasePage[] {
  if (cache) return cache;
  cache = loadBundledContent();
  return cache;
}

export function getPageBySlug(slug: string): BasePage | undefined {
  return loadAllContent().find((p) => p.slug === slug);
}

export function getPagesByClassification(
  classification: PageClassification
): BasePage[] {
  return loadAllContent().filter((p) => p.classification === classification);
}

export function getRelatedPages(page: BasePage): BasePage[] {
  if (!page.relatedPages) return [];
  const bySlug = new Map(loadAllContent().map((p) => [p.slug, p]));
  return page.relatedPages
    .map((r) => bySlug.get(r.slug))
    .filter((p): p is BasePage => Boolean(p));
}

export function clearContentCache() {
  cache = null;
}
