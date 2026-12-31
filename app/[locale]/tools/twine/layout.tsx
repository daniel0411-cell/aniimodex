import { getEditorialPreviewImage, imageMetadata } from '@/lib/editorial-images';
import { getTwineTraversalStandouts } from '@/lib/dex-insights';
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
  const t = await getTranslations({ locale, namespace: 'twineTool' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const siteName = meta('siteName');
  const title = `${t('title')} | ${siteName}`;
  const description = t('subtitle');
  const representative = getEditorialPreviewImage('twine', locale);

  return {
    title,
    description,
    robots: { 'max-image-preview': 'large', index: true, follow: true },
    alternates: {
      canonical: `${SITE_URL}/${locale}/tools/twine/`,
      languages: localizedLanguages('/tools/twine/'),
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/${locale}/tools/twine/`,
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

export default async function TwineLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const standouts = getTwineTraversalStandouts();
  const tr = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

  return (
    <div className="space-y-10">
      {children}
      {standouts.length > 0 && (
        <section className="rounded-lg border border-ink-border bg-white p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              {tr(
                'Slot-Saving Twine Picks: Multi-Mobility Aniimo',
                '节省探索格子的多移动能力伊莫速查表',
                '節省探索格子的多移動能力伊莫速查表'
              )}
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              {tr(
                'Aniimo with two or more published Pathfinding / Mobility abilities cover more terrain checks per roster slot.',
                '以下已核验基础形态同时具备 2 项及以上大世界移动/探索能力，适合压缩开荒跑图编队格子。',
                '以下已核驗基礎形態同時具備 2 項及以上大世界移動／探索能力，適合壓縮開荒跑圖編隊格子。'
              )}
            </p>
          </div>
          <div className="overflow-x-auto rounded border border-ink-border">
            <table className="w-full min-w-[480px] text-left text-xs sm:text-sm">
              <thead className="bg-ink-card text-primary-light">
                <tr>
                  <th className="px-3 py-2 font-semibold">Aniimo</th>
                  <th className="px-3 py-2 font-semibold">{tr('Elements / Role', '属性 / 定位', '屬性 / 定位')}</th>
                  <th className="px-3 py-2 font-semibold">{tr('Mobility Abilities', '移动能力组合', '移動能力組合')}</th>
                </tr>
              </thead>
              <tbody>
                {standouts.map((s) => (
                  <tr key={s.number} className="border-t border-ink-border">
                    <td className="px-3 py-2 font-semibold">
                      <Link href={`/dex/${s.number}`} className="text-primary-light hover:underline">
                        #{s.officialNumber} {locale === 'en' ? s.enName : s.name}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-text-secondary">
                      {s.elements.join(' / ')} · {s.role}
                    </td>
                    <td className="px-3 py-2 text-text-primary font-medium">
                      {s.abilities.join(' + ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
