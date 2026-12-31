import type { MetadataRoute } from 'next';
import { locales, defaultLocale } from '@/i18n/routing';
import { getPublishedGuidePosts } from '@/data/guides';
import { getAllAniimos } from '@/lib/aniimo';
import detailsSnapshot from '@/data/current-wiki-details.json';
import type { OfficialAniimoDetail } from '@/data/aniimo-details';
import {
  getIndexableDexLocales,
  isIndexableGuide,
} from '@/lib/index-policy';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aniimodex.com';
const details = detailsSnapshot.details as OfficialAniimoDetail[];

export function generateStaticParams() {
  return [{ __metadata_id__: [] }];
}

const STATIC_ROUTES: {
  path: string;
  lastModified: string;
  priority: number;
  changefreq?: MetadataRoute.Sitemap[number]['changeFrequency'];
}[] = [
  { path: '/', lastModified: '2026-12-31', priority: 1.0, changefreq: 'weekly' },
  { path: '/dex/', lastModified: '2026-12-26', priority: 0.9, changefreq: 'weekly' },
  { path: '/tools/', lastModified: '2026-12-31', priority: 0.85, changefreq: 'weekly' },
  { path: '/guide/', lastModified: '2026-12-31', priority: 0.8, changefreq: 'weekly' },
  { path: '/evolutions/', lastModified: '2026-11-09', priority: 0.85, changefreq: 'weekly' },
  { path: '/locations/', lastModified: '2026-12-26', priority: 0.85, changefreq: 'weekly' },
  { path: '/abilities/', lastModified: '2026-12-13', priority: 0.8, changefreq: 'weekly' },
  { path: '/tools/type-chart/', lastModified: '2026-11-09', priority: 0.85, changefreq: 'weekly' },
  { path: '/tools/catch/', lastModified: '2026-12-13', priority: 0.85, changefreq: 'weekly' },
  { path: '/tools/twine/', lastModified: '2026-12-31', priority: 0.85, changefreq: 'weekly' },
  { path: '/tools/team-builder/', lastModified: '2026-12-31', priority: 0.85, changefreq: 'weekly' },
  { path: '/about/', lastModified: '2026-09-23', priority: 0.5, changefreq: 'monthly' },
  { path: '/contact/', lastModified: '2026-10-24', priority: 0.5, changefreq: 'monthly' },
];

function buildUrlsForLocales(
  activeLocales: readonly string[],
  path: string,
  lastModified: string,
  priority: number,
  changefreq: MetadataRoute.Sitemap[number]['changeFrequency']
): MetadataRoute.Sitemap {
  if (activeLocales.length === 0) return [];
  const fullPath = path === '/' ? '/' : path;
  const languages: Record<string, string> = {};
  activeLocales.forEach((l) => {
    languages[l] = `${SITE_URL}/${l}${fullPath}`;
  });
  const fallback = activeLocales.includes(defaultLocale) ? defaultLocale : activeLocales[0];
  languages['x-default'] = `${SITE_URL}/${fallback}${fullPath}`;

  return activeLocales.map((locale) => ({
    url: `${SITE_URL}/${locale}${fullPath}`,
    lastModified,
    changeFrequency: changefreq,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls = STATIC_ROUTES.flatMap((route) =>
    buildUrlsForLocales(
      locales,
      route.path,
      route.lastModified,
      route.priority,
      route.changefreq ?? 'monthly'
    )
  );

  const guideUrls = getPublishedGuidePosts()
    .filter((post) => isIndexableGuide(post.slug, Boolean(post.sourceIds?.length)))
    .flatMap((post) =>
      buildUrlsForLocales(
        locales,
        `/guide/${post.slug}/`,
        post.updatedAt ?? post.date,
        0.8,
        'weekly'
      )
    );

  const dexUrls = getAllAniimos().flatMap((aniimo) => {
    const activeLocales = getIndexableDexLocales(aniimo.number, aniimo.archived);
    if (activeLocales.length === 0) return [];
    const detail = details.find((d) => d.number === aniimo.number);
    const lastModified = [detail?.checkedAt, detail?.habitatsCheckedAt, '2026-12-31']
      .filter((date): date is string => Boolean(date))
      .sort()
      .at(-1)!;
    return buildUrlsForLocales(
      activeLocales,
      `/dex/${aniimo.number}/`,
      lastModified,
      0.75,
      'weekly'
    );
  });

  return [...staticUrls, ...guideUrls, ...dexUrls];
}
