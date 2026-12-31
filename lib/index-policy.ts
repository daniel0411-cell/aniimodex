import detailsSnapshot from '@/data/current-wiki-details.json';
import type { OfficialAniimoDetail } from '@/data/aniimo-details';
import { dexReadingNotes } from '@/data/dex-reading-notes';
import { buildUrl } from '@/lib/i18n-metadata';
import { locales, defaultLocale } from '@/i18n/routing';

/**
 * Guides excluded from search indexing (expired S1 / pre-launch / site-meta / overlapping intent).
 * Pages remain accessible with `noindex, follow` so internal links and bookmarks never 404.
 */
export const NOINDEX_GUIDE_SLUGS = new Set<string>([
  'aniimo-launch-watchlist',
  'aniimo-release-date',
  'aniimo-co-dev-contest',
  'aniimo-harvest-gathering-farm-guide',
  'aniimo-dev-dispatch-roadmap',
  'official-aniimo-dex-status',
  'aniimo-choose-by-mobility-role',
  'aniimo-roles-explained',
  'aniimo-habitats-locations',
  'aniimo-evolution-system',
  'aniimo-mobility-abilities',
]);

/**
 * High-demand or newly verified English Dex entries explicitly protected for indexing.
 */
export const PROTECTED_EN_DEX_NUMBERS = new Set<string>([
  '001',
  '002',
  '005',
  '007',
  '011',
  '083',
  '089',
  'wiki-300301-022',
  'wiki-300301-008',
  'wiki-300301-028',
  'wiki-1000-10007',
  'wiki-1000-10006',
  'wiki-300301-111',
  'wiki-1000-10004',
]);

/**
 * Whitelist for non-English Dex detail pages once their descriptions, traits, and skills
 * are 100% localized (preventing mixed-language thin shells in Google's index).
 */
export const LOCALIZED_DEX_WHITELIST = new Set<string>([]);

const details = detailsSnapshot.details as OfficialAniimoDetail[];
const detailByNumber = new Map(details.map((d) => [d.number, d]));

export function isRichDexDetail(number: string): boolean {
  if (PROTECTED_EN_DEX_NUMBERS.has(number) || Boolean(dexReadingNotes[number])) {
    return true;
  }
  const detail = detailByNumber.get(number);
  if (!detail) return false;
  const hasCoreStats = (detail.attributes?.length ?? 0) === 6 && detail.skills.length >= 4;
  const hasContext =
    detail.habitats.length > 0 ||
    detail.mobility.length > 0 ||
    (detail.evolutionPublished !== false && detail.evolution.children.length > 0);
  return hasCoreStats && hasContext;
}

export function isIndexableDex(number: string, locale: string, archived?: boolean): boolean {
  if (archived) return false;
  if (!isRichDexDetail(number)) return false;
  if (locale === 'en') return true;
  return LOCALIZED_DEX_WHITELIST.has(`${locale}:${number}`);
}

export function getIndexableDexLocales(number: string, archived?: boolean): string[] {
  return locales.filter((l) => isIndexableDex(number, l, archived));
}

export function dexAlternatesLanguages(
  number: string,
  locale: string,
  archived?: boolean
): Record<string, string> | undefined {
  if (!isIndexableDex(number, locale, archived)) return undefined;
  const activeLocales = getIndexableDexLocales(number, archived);
  if (activeLocales.length === 0) return undefined;
  const path = `/dex/${number}/`;
  const languages: Record<string, string> = {};
  for (const l of activeLocales) {
    languages[l] = buildUrl(l, path);
  }
  languages['x-default'] = buildUrl(
    activeLocales.includes(defaultLocale) ? defaultLocale : activeLocales[0],
    path
  );
  return languages;
}

export function isIndexableGuide(slug: string, hasSources: boolean): boolean {
  if (!hasSources) return false;
  return !NOINDEX_GUIDE_SLUGS.has(slug);
}
