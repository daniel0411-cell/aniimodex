import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = fileURLToPath(new URL('../out/', import.meta.url));
const pages = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (
      name === 'index.html' &&
      path !== join(outDir, 'index.html') &&
      path !== join(outDir, '404', 'index.html')
    ) {
      pages.push(path);
    }
  }
}

walk(outDir);

const errors = [];
const canonicals = new Set();
const sitemap = readFileSync(join(outDir, 'sitemap.xml'), 'utf8');
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]));
const pageCanonicals = new Set();
const noindexCanonicals = new Set();
const allHreflangTargets = [];

for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  const get = (pattern) => html.match(pattern)?.[1];
  const title = get(/<title>(.*?)<\/title>/s);
  const description = get(/<meta name="description" content="([^"]*)"/);
  const canonical = get(/<link rel="canonical" href="([^"]*)"/);
  const noindex = (get(/<meta name="robots" content="([^"]*)"/) ?? '').split(/,\s*/).includes('noindex');
  const h1Count = (html.match(/<h1\b/g) ?? []).length;
  const hreflangs = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)];
  const hreflangCount = hreflangs.length;

  if (!title) errors.push(`${path}: missing title`);
  if (!description) errors.push(`${path}: missing description`);
  if (!canonical) errors.push(`${path}: missing canonical`);
  if (h1Count !== 1) errors.push(`${path}: expected 1 h1, found ${h1Count}`);

  if (noindex) {
    if (hreflangCount !== 0) {
      errors.push(`${path}: noindex page must not emit hreflang links (found ${hreflangCount})`);
    }
    if (canonical) noindexCanonicals.add(canonical);
    if (canonical && sitemapUrls.has(canonical)) {
      errors.push(`${path}: noindex URL appears in sitemap`);
    }
  } else {
    if (hreflangCount !== 2 && hreflangCount !== 4) {
      errors.push(`${path}: expected 2 (en-only) or 4 (3-locale) hreflang links, found ${hreflangCount}`);
    }
    if (canonical && !sitemapUrls.has(canonical)) {
      errors.push(`${path}: indexable page missing from sitemap (${canonical})`);
    }
    for (const [, lang, target] of hreflangs) {
      allHreflangTargets.push({ source: path, lang, target });
    }
  }

  if (canonical && canonicals.has(canonical))
    errors.push(`${path}: duplicate canonical ${canonical}`);
  if (canonical) canonicals.add(canonical);
  if (canonical) pageCanonicals.add(canonical);

  const locale = get(/<html lang="([^"]*)"/);
  if (locale && canonical && !canonical.includes(`/${locale}/`)) {
    errors.push(`${path}: canonical does not match page locale`);
  }
  for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    if (locale && /https:\/\/aniimodex\.com\/(dex|guide|tools)\//.test(match[1])) {
      errors.push(`${path}: JSON-LD contains a locale-less internal URL`);
    }
    if (/"@type"\s*:\s*"FAQPage"/.test(match[1])) {
      errors.push(`${path}: deprecated auto-generated FAQPage JSON-LD must not be emitted`);
    }
  }
}

for (const { source, lang, target } of allHreflangTargets) {
  if (noindexCanonicals.has(target)) {
    errors.push(`${source}: hreflang (${lang}) points to noindex URL ${target}`);
  }
}

for (const url of sitemapUrls) {
  if (!pageCanonicals.has(url)) errors.push(`sitemap URL has no matching built page: ${url}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const indexableCount = pages.length - noindexCanonicals.size;
console.log(
  `SEO audit passed: ${pages.length} built pages, ${indexableCount} indexable pages == ${sitemapUrls.size} sitemap URLs (100% parity, 0 hreflang->noindex conflicts).`
);
