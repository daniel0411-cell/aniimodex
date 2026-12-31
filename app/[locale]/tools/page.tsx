import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { localizedLanguages } from '@/lib/i18n-metadata';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aniimodex.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tools' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const siteName = meta('siteName');
  const title = `${t('title')} | ${siteName}`;
  const description = t('subtitle');

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/tools/`,
      languages: localizedLanguages('/tools/'),
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/${locale}/tools/`,
      title,
      description,
      images: [{ url: `${SITE_URL}/images/site-share.webp`, width: 1200, height: 624, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/images/site-share.webp`],
    },
  };
}

export default async function ToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('tools');
  const tb = await getTranslations('breadcrumb');

  const tools = [
    {
      href: '/tools/twine',
      icon: '🔗',
      titleKey: 'twineTitle',
      descKey: 'twineDesc',
      tagsKey: 'twineTags',
      tone: 'border-secondary bg-emerald-50/70',
    },
    {
      href: '/tools/type-chart',
      icon: '⚔',
      titleKey: 'typeChartTitle',
      descKey: 'typeChartDesc',
      tagsKey: 'typeChartTags',
      tone: 'border-primary bg-sky-50/70',
    },
    {
      href: '/tools/catch',
      icon: '📡',
      titleKey: 'catchTitle',
      descKey: 'catchDesc',
      tagsKey: 'catchTags',
      tone: 'border-accent bg-rose-50/70',
    },
    {
      href: '/tools/team-builder',
      icon: '🛡️',
      titleKey: 'teamBuilderTitle',
      descKey: 'teamBuilderDesc',
      tagsKey: 'teamBuilderTags',
      tone: 'border-purple-500 bg-purple-50/70',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Breadcrumb items={[{ label: tb('tools') }]} />

      <header className="max-w-2xl space-y-2 border-b border-ink-border pb-5">
        <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">{t('title')}</h1>
        <p className="text-sm text-text-secondary sm:text-base">{t('subtitle')}</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className={`group rounded-md border-t-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-card-hover ${tool.tone}`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-md bg-white/80 text-2xl shadow-sm">
                {tool.icon}
              </span>
              <span className="text-text-muted transition-all group-hover:translate-x-1 group-hover:text-primary-light">
                →
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-text-primary transition-colors group-hover:text-primary-light">
              {t(tool.titleKey)}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{t(tool.descKey)}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(t.raw(tool.tagsKey) as string[]).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink-border bg-ink-soft px-2 py-0.5 text-xs text-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </section>

      <section className="rounded-lg border border-ink-border bg-white p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-bold text-text-primary">
          {locale === 'en'
            ? 'Which Aniimo Tool Should You Use First?'
            : locale === 'zh-Hant'
              ? '四款工具怎麼選？依實戰目標快速對應'
              : '四款工具怎么选？按实战目标快速对应'}
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          {locale === 'en'
            ? 'All four calculators run directly on the 94 verified Season 2 Basic Form records and official probability disclosures. Pick the workflow below that matches your current goal:'
            : locale === 'zh-Hant'
              ? '四款工具皆直接串接 94 筆已核驗官方基礎形態圖鑑與官方捕捉機率公示，依你目前的遊玩階段選擇對應入口：'
              : '四款工具均直接对接 94 条已核验官方基础形态图鉴与官方捕捉概率公示，按你当前的游玩阶段选择对应入口：'}
        </p>
        <div className="overflow-x-auto rounded border border-ink-border">
          <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
            <thead className="bg-ink-card text-primary-light">
              <tr>
                <th className="px-3 py-2 font-semibold">{locale === 'en' ? 'Player Goal' : locale === 'zh-Hant' ? '實戰目標' : '实战目标'}</th>
                <th className="px-3 py-2 font-semibold">{locale === 'en' ? 'Recommended Tool' : locale === 'zh-Hant' ? '對應工具' : '对应工具'}</th>
                <th className="px-3 py-2 font-semibold">{locale === 'en' ? 'What It Solves' : locale === 'zh-Hant' ? '解決什麼問題' : '解决什么问题'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-border">
              <tr>
                <td className="px-3 py-2 font-medium text-text-primary">{locale === 'en' ? 'Open-world traversal & exploration' : locale === 'zh-Hant' ? '大世界跑圖與地形探索' : '大世界跑图与地形探索'}</td>
                <td className="px-3 py-2 font-semibold"><Link href="/tools/twine" className="text-primary-light hover:underline">{t('twineTitle')}</Link></td>
                <td className="px-3 py-2 text-text-secondary">{locale === 'en' ? 'Filter Aniimo by Fly, Swim, Tunnel, High Jump, Glide, or Gust and spot multi-mobility slot savers.' : locale === 'zh-Hant' ? '依飛行、游泳、掘地、高跳、滑翔等移動能力篩選，並找出具備雙能力省格子的伊莫。' : '按飞行、游泳、掘地、高跳、滑翔等移动能力筛选，并找出具备双能力省格子的伊莫。'}</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium text-text-primary">{locale === 'en' ? 'Boss counters & dual-type weaknesses' : locale === 'zh-Hant' ? 'Boss 剋制與雙屬性弱點速查' : 'Boss 克制与双属性弱点速查'}</td>
                <td className="px-3 py-2 font-semibold"><Link href="/tools/type-chart" className="text-primary-light hover:underline">{t('typeChartTitle')}</Link></td>
                <td className="px-3 py-2 text-text-secondary">{locale === 'en' ? 'Compute combined 9-element multipliers (including dual-element resistance cancellation) for any target.' : locale === 'zh-Hant' ? '即時計算九大元素攻防倍率與雙屬性抵銷結果，並支援直接帶入任意伊莫。' : '实时计算九大元素攻防倍率与双属性抵消结果，并支持直接带入任意伊莫。'}</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium text-text-primary">{locale === 'en' ? 'Before spending Aniipod Ultra / Cubes' : locale === 'zh-Hant' ? '消耗高級捕捉球前估算機率' : '消耗高级捕捉球前估算概率'}</td>
                <td className="px-3 py-2 font-semibold"><Link href="/tools/catch" className="text-primary-light hover:underline">{t('catchTitle')}</Link></td>
                <td className="px-3 py-2 text-text-secondary">{locale === 'en' ? 'Compare official field, battle, and boss (6% × cube) formulas across cube tiers, backstrike, and level gaps.' : locale === 'zh-Hant' ? '對照官方大世界、戰鬥中與 Boss（6% × 球倍率）公式，避免在低機率時浪費稀有球。' : '对照官方大世界、战斗中与 Boss（6% × 球倍率）公式，避免在低概率时浪费稀有球。'}</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium text-text-primary">{locale === 'en' ? '4-slot Egg Heist & Interlink parties' : locale === 'zh-Hant' ? '奪蛋與 Interlink 四人編隊平衡' : '夺蛋与 Interlink 四人编队平衡'}</td>
                <td className="px-3 py-2 font-semibold"><Link href="/tools/team-builder" className="text-primary-light hover:underline">{t('teamBuilderTitle')}</Link></td>
                <td className="px-3 py-2 text-text-secondary">{locale === 'en' ? 'Audit shared elemental weaknesses, BREAK/DPS/Sustain balance, and compare top BST & dual-element candidates.' : locale === 'zh-Hant' ? '檢查全隊共同屬性弱點、破韌／輸出／續航配置，並對照各定位高屬性與雙屬性代表。' : '检查全队共同属性弱点、破韧/输出/续航配置，并对照各定位高属性与双属性代表。'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-ink-border pt-6">
        <h2 className="text-lg font-bold text-text-primary">{t('databaseTitle')}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-text-secondary">{t('databaseDesc')}</p>
        <nav
          className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary-light"
          aria-label={t('databaseTitle')}
        >
          <Link href="/dex">{t('browseDex')} →</Link>
          <Link href="/evolutions">{t('browseEvolutions')} →</Link>
          <Link href="/locations">{t('browseLocations')} →</Link>
          <Link href="/abilities">{t('browseAbilities')} →</Link>
        </nav>
      </section>
    </div>
  );
}
