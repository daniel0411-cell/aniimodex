import { getEditorialPreviewImage, imageMetadata } from '@/lib/editorial-images';
import { getTeamBuilderBenchmarks } from '@/lib/dex-insights';
import { Link } from '@/i18n/navigation';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localizedLanguages } from '@/lib/i18n-metadata';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aniimodex.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'teamBuilder' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const siteName = meta('siteName');
  const title = `${t('title')} | ${siteName}`;
  const description = t('subtitle');
  const representative = getEditorialPreviewImage('team', locale);

  return {
    title,
    description,
    robots: { 'max-image-preview': 'large', index: true, follow: true },
    alternates: {
      canonical: `${SITE_URL}/${locale}/tools/team-builder/`,
      languages: localizedLanguages('/tools/team-builder/'),
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/${locale}/tools/team-builder/`,
      title,
      description,
      images: representative ? [imageMetadata(representative)] : [],
    },
    twitter: {
      card: representative ? 'summary_large_image' : 'summary',
      title,
      description,
      images: representative ? [imageMetadata(representative)] : [],
    },
  };
}

export default async function TeamBuilderLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { topDps, topBreakers, topSustain, dualElement } = getTeamBuilderBenchmarks();
  const tr = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

  return (
    <div className="space-y-10">
      {children}
      <section className="rounded-lg border border-ink-border bg-white p-5 sm:p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            {tr(
              'Party Building Quick Reference: Role Stat Leaders & Dual-Element Picks',
              '配队速查参考：各定位高属性代表与双属性覆盖候选',
              '配隊速查參考：各定位高屬性代表與雙屬性覆蓋候選'
            )}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {tr(
              'Computed from the 94 verified Basic Form records to help fill your 4-slot party with strong ATK, BREAK shield pressure, sustain, and multi-element coverage.',
              '基于当前 94 条已核验基础形态数据汇总，方便在 4 人编队中快速补齐主输出（ATK）、破韧手（BREAK）、续航辅助与双属性打击面。',
              '基於目前 94 筆已核驗基礎形態資料彙總，方便在 4 人編隊中快速補齊主輸出（ATK）、破韌手（BREAK）、續航輔助與雙屬性打擊面。'
            )}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 text-sm">
          <div className="rounded border border-ink-border p-4">
            <h3 className="font-semibold text-text-primary">
              {tr('Top ATK (DPS Role)', '高 ATK 主输出（DPS）', '高 ATK 主輸出（DPS）')}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs">
              {topDps.map((r) => (
                <li key={r.number} className="flex items-center justify-between gap-2">
                  <Link href={`/dex/${r.number}`} className="font-semibold text-primary-light hover:underline">
                    #{r.officialNumber} {locale === 'en' ? r.enName : r.name}
                  </Link>
                  <span className="font-mono text-text-secondary">ATK {r.atk} · BST {r.bst}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-ink-border p-4">
            <h3 className="font-semibold text-text-primary">
              {tr('Top BREAK (Breaker Role)', '高 BREAK 破韧手（Break）', '高 BREAK 破韌手（Break）')}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs">
              {topBreakers.map((r) => (
                <li key={r.number} className="flex items-center justify-between gap-2">
                  <Link href={`/dex/${r.number}`} className="font-semibold text-primary-light hover:underline">
                    #{r.officialNumber} {locale === 'en' ? r.enName : r.name}
                  </Link>
                  <span className="font-mono text-text-secondary">BRK {r.brk} · BST {r.bst}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-ink-border p-4">
            <h3 className="font-semibold text-text-primary">
              {tr('Top BST Sustain / Support', '高总值辅助与续航位', '高總值輔助與續航位')}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs">
              {topSustain.map((r) => (
                <li key={r.number} className="flex items-center justify-between gap-2">
                  <Link href={`/dex/${r.number}`} className="font-semibold text-primary-light hover:underline">
                    #{r.officialNumber} {locale === 'en' ? r.enName : r.name}
                  </Link>
                  <span className="font-mono text-text-secondary">{r.role} · BST {r.bst}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {dualElement.length > 0 && (
          <div className="border-t border-ink-border pt-4">
            <h3 className="text-sm font-semibold text-text-primary">
              {tr('Dual-Element Coverage Candidates', '双属性覆盖候选（节省编队格子）', '雙屬性覆蓋候選（節省編隊格子）')}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              {dualElement.map((r) => (
                <Link
                  key={r.number}
                  href={`/dex/${r.number}`}
                  className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 font-medium text-primary-light hover:bg-sky-100"
                >
                  #{r.officialNumber} {locale === 'en' ? r.enName : r.name} ({r.elements.join('/')})
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
