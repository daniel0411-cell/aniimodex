import {getDecemberPreviewBlocks} from '@/data/december-preview';
import {getDecember13UpdateBlocks} from '@/data/december-s2-content';
import SeasonLookup from '@/components/guide/SeasonLookup';
import { getSeasonWrapupBlocks, getCurrentFixBlocks } from '@/data/season-wrapup';
import { getDecemberBlocks } from '@/data/december-guides';
import { curateEggHeist, getExperienceTriage, type PlayerTaskBlock } from '@/data/player-task-guidance';
import EventDeadlines from '@/components/guide/EventDeadlines';
import { getSeasonTransitionBlocks } from '@/data/season-transition';
import { getNovember26Blocks } from '@/data/november-26-updates';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getGuideImage, getGuideFigureHeading, getGuidePreviewImage, imageMetadata } from '@/lib/editorial-images';
import EditorialFigure from '@/components/guide/EditorialFigure';
import { notFound } from 'next/navigation';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { localizedLanguages } from '@/lib/i18n-metadata';
import { isIndexableGuide } from '@/lib/index-policy';
import { getGuidePost, getPublishedGuidePosts } from '@/data/guides';
import { locales } from '@/i18n/routing';
import { sourceById } from '@/data/sources';
import { getLaunchGuide, getPracticalSupportBlocks, type LaunchGuideBlock } from '@/data/launch-guides';
import { formIndex } from '@/data/forms';
import { getAniimoByNumber, getAniimoByName } from '@/lib/aniimo';
import AniimoLinkList from '@/components/dex/AniimoLinkList';
import ElementGuideDirectory from '@/components/guide/ElementGuideDirectory';
import PublishedDataGuide from '@/components/guide/PublishedDataGuide';
import OfficialDownloadLinks from '@/components/guide/OfficialDownloadLinks';
import SnapshotNotice from '@/components/dex/SnapshotNotice';
import PrismanaSchedule from '@/components/guide/PrismanaSchedule';
import SparklingDecision from '@/components/guide/SparklingDecision';
import SparklingIllustrations from '@/components/guide/SparklingIllustrations';
import GuideAdPreview from '@/components/guide/GuideAdPreview';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aniimodex.com';
const SUPPORT_GUIDE_SLUGS = new Set([
  'aniimo-release-date',
  'aniimo-platforms',
  'how-to-download-aniimo',
  'aniimo-mobile',
  'aniimo-ps5',
  'aniimo-launch-time-preload',
  'aniimo-crossplay-cross-save',
  'aniimo-system-requirements',
  'is-aniimo-free-to-play',
]);

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getPublishedGuidePosts().map((post) => ({ locale, slug: post.slug }))
  );
}

/** 文章正文块类型 */
type Block =
  | PlayerTaskBlock
  | { t: 'h3'; c: string }
  | { t: 'prismanaSchedule' | 'sparklingDecision' | 'eventDeadlines' }
  | {t:'seasonLookup';kind:'egg'|'rank'|'home'}
  | { t: 'link'; c: string; href: string }
  | { t: 'table'; head: string[]; rows: string[][] };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getGuidePost(slug);
  const t = await getTranslations({ locale, namespace: 'guide.posts' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const siteName = meta('siteName');

  if (!post || post.published === false) {
    return { title: siteName };
  }

  const launchGuide = getLaunchGuide(locale, post.slug);
  const title = `${launchGuide?.title ?? t(`${post.slug}.title`)} | ${siteName}`;
  const description = launchGuide?.subtitle ?? t(`${post.slug}.subtitle`);
  const path = `/guide/${slug}/`;
  const representative = getGuidePreviewImage(slug, locale);

  const indexable = isIndexableGuide(post.slug, Boolean(post.sourceIds?.length));

  return {
    title,
    description,
    robots: indexable
      ? { 'max-image-preview': 'large', index: true, follow: true }
      : { index: false, follow: true },
    alternates: {
      canonical: `${SITE_URL}/${locale}${path}`,
      ...(indexable ? { languages: localizedLanguages(path) } : {}),
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/${locale}${path}`,
      title,
      description,
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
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

export default async function GuidePostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getGuidePost(slug);
  const representative = getGuideImage(slug, locale);
  const preview = getGuidePreviewImage(slug, locale);
  const t = await getTranslations('guide');
  const tp = await getTranslations('guide.posts');
  const tg = await getTranslations('guide');
  const tb = await getTranslations('breadcrumb');
  const meta = await getTranslations('meta');
  const dataGuide = await getTranslations('publishedDataGuide');
  const siteName = meta('siteName');

  if (!post || post.published === false) notFound();

  // 文章标题与正文（正文为结构化块数组，直接从原始 messages 读取避免 next-intl 干扰）
  const launchGuide = getLaunchGuide(locale, post.slug);
  const title = launchGuide?.title ?? tp(`${post.slug}.title`);
  const subtitle = launchGuide?.subtitle ?? tp(`${post.slug}.subtitle`);
  const tag = launchGuide?.tag ?? tp(`${post.slug}.tag`);
  const lead = launchGuide?.lead ?? tp(`${post.slug}.lead`);
  const messages = await getMessages();
  const originalBody = post.dataTopic
    ? (['meaning', 'confirmed', 'unknown'] as const).flatMap((key) => [
        { t: 'h', c: tg(`dataTopics.${post.dataTopic}.${key}.heading`) },
        { t: 'p', c: tg(`dataTopics.${post.dataTopic}.${key}.content`) },
      ] as Block[])
    : (launchGuide?.body ?? messages.guide.posts[post.slug].body ?? []) as Block[];
  const practicalBlocks = getPracticalSupportBlocks(locale, post.slug);
  const previousBody = ['getting-started', 'is-aniimo-free-to-play', 'aniimo-catching-guide', 'aniimo-launch-checklist-known-issues', 'aniimo-egg-heist'].includes(post.slug)
    ? [...originalBody, ...practicalBlocks]
    : [...practicalBlocks, ...originalBody];
  const december = getDecemberBlocks(locale, post.slug);
  const previewBlocks = getDecemberPreviewBlocks(locale, post.slug);
  const wrapup = getSeasonWrapupBlocks(locale, post.slug);
  const season = wrapup.length ? wrapup : getSeasonTransitionBlocks(locale, post.slug);
  const november = getNovember26Blocks(locale, post.slug);
  const december13 = getDecember13UpdateBlocks(locale, post.slug);
  const currentFixes = getCurrentFixBlocks(locale, post.slug);
  const historyLabel =
    locale === 'en'
      ? 'Season 1 historical updates & patch archive'
      : locale === 'zh-Hant'
        ? '第一賽季歷史更新與補丁歸檔'
        : '第一赛季历史更新与补丁归档';

  let body: Block[];
  if (post.slug === 'aniimo-egg-heist') {
    body = curateEggHeist(
      locale,
      originalBody as LaunchGuideBlock[],
      practicalBlocks,
      december,
      november,
      [...previewBlocks, ...season],
      december13
    );
  } else if (post.slug === 'aniimo-launch-checklist-known-issues') {
    // originalBody already places active triage steps before `{ t: 'history' }` and S1 tables after it.
    body = [
      ...december13,
      ...originalBody,
      ...currentFixes,
      ...previewBlocks,
      ...december,
      ...season,
      ...november,
      ...practicalBlocks,
    ];
  } else if (
    [
      'aniimo-forms-explained',
      'aniimo-platforms',
      'aniimo-prismana-potential-breeding-guide',
      'aniimo-rv-homeland-guide',
      'aniimo-catching-guide',
      'aniimo-mobile',
      'aniimo-team-composition',
      'aniimo-progress-account-safety',
    ].includes(post.slug)
  ) {
    const activeDec =
      post.slug === 'aniimo-forms-explained'
        ? [...december, ...december13, ...previewBlocks]
        : [...december13, ...previewBlocks, ...december];
    const archivedS1 = [...currentFixes, ...season, ...november, ...practicalBlocks];
    body = [
      ...activeDec,
      ...originalBody,
      ...(archivedS1.length ? ([{ t: 'history', c: historyLabel }, ...archivedS1] as Block[]) : []),
    ];
  } else if (post.slug === 'is-aniimo-free-to-play') {
    const archivedS1 = [...currentFixes, ...season, ...november, ...practicalBlocks];
    body = [
      ...originalBody,
      ...december13,
      ...previewBlocks,
      ...december,
      ...(archivedS1.length ? ([{ t: 'history', c: historyLabel }, ...archivedS1] as Block[]) : []),
    ];
  } else if (post.slug === 'aniimo-prismana-event-tracker') {
    const carnivalHeading =
      locale === 'en'
        ? 'November 27 Carnival: claim free rewards before comparing spending tiers'
        : '11月27日嘉年华：先领免费，再看消费档位';
    const carnivalHeadingHant = '11月27日嘉年華：先領免費，再看消費檔位';
    const targetH = locale === 'zh-Hant' ? carnivalHeadingHant : carnivalHeading;
    const novIdx = november.findIndex((b) => b.t === 'h' && b.c === targetH);
    const novNext = novIdx >= 0 ? november.findIndex((b, i) => i > novIdx && b.t === 'h') : -1;
    const carnivalSection = novIdx >= 0 ? november.slice(novIdx, novNext < 0 ? undefined : novNext) : [];
    const restNov = novIdx >= 0 ? [...november.slice(0, novIdx), ...(novNext < 0 ? [] : november.slice(novNext))] : november;
    const archivedS1 = [...currentFixes, ...season, ...restNov, ...originalBody, ...practicalBlocks];
    body = [
      ...december13,
      ...previewBlocks,
      ...december,
      ...carnivalSection,
      ...(archivedS1.length ? ([{ t: 'history', c: historyLabel }, ...archivedS1] as Block[]) : []),
    ];
  } else if (['aniimo-version-1-1-update', 'aniimo-holo-battle-interlink', 'getting-started'].includes(post.slug)) {
    const archivedS1 = [...currentFixes, ...season, ...november, ...practicalBlocks];
    body = [
      ...(post.slug === 'aniimo-version-1-1-update' ? getExperienceTriage(locale) : []),
      ...december13,
      ...previewBlocks,
      ...december,
      ...originalBody,
      ...(archivedS1.length ? ([{ t: 'history', c: historyLabel }, ...archivedS1] as Block[]) : []),
    ];
  } else {
    body = [
      ...(post.slug === 'aniimo-version-1-1-update' ? getExperienceTriage(locale) : []),
      ...currentFixes,
      ...december13,
      ...previewBlocks,
      ...december,
      ...season,
      ...november,
      ...previousBody,
    ];
  }
  const historyStart = body.findIndex(block => block.t === 'history');
  const sources = (post.sourceIds ?? [])
    .map((sourceId) => sourceById.get(sourceId))
    .filter((source) => source !== undefined);
  const sourceCheckedAt = sources.reduce(
    (latest, source) => source.accessedAt > latest ? source.accessedAt : latest,
    ''
  );
  const outline = body
    .map((block, index) => (historyStart < 0 || index <= historyStart) && (block.t === 'h' || block.t === 'h3' || block.t === 'history') ? { index, id: block.t === 'history' ? 'patch-history' : post.slug === 'aniimo-forms-explained' && index === 0 ? 'prismana-troubleshooting' : `section-${index}`, label: block.c, level: block.t === 'h3' ? 'h3' : 'h' } : null)
    .filter((item) => item !== null);
  if (post.dataTopic && post.dataTopic !== 'elements') {
    outline.push({ index: body.length, id: 'published-data', label: dataGuide(`${post.dataTopic}Title`), level: 'h' });
  }

  // 相关工具：href → 翻译 key 映射
  const toolLinkKeys: Record<string, string> = {
    '/dex': 'browseDex',
    '/tools/twine': 'browseTwine',
    '/tools/type-chart': 'browseTypeChart',
    '/tools/catch': 'browseCatch',
  };
  const toolLinks = (post.relatedToolHrefs ?? []).map((href) => ({
    href,
    label: t(toolLinkKeys[href] ?? 'relatedTools'),
  }));

  // JSON-LD 结构化数据：Article + BreadcrumbList
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: title,
        description: subtitle,
        datePublished: post.date,
        dateModified: post.updatedAt ?? post.date,
        inLanguage: locale,
        image: preview ? { '@type': 'ImageObject', url: `${SITE_URL}${preview.src}`, width: preview.width, height: preview.height, caption: preview.alt } : undefined,
        mainEntityOfPage: `${SITE_URL}/${locale}/guide/${post.slug}/`,
        publisher: {
          '@type': 'Organization',
          name: siteName,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tb('home'),
            item: `${SITE_URL}/${locale}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: t('title'),
            item: `${SITE_URL}/${locale}/guide/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: title,
            item: `${SITE_URL}/${locale}/guide/${post.slug}/`,
          },
        ],
      },
    ],
  };

  // Keep task instructions ahead of screenshots; insert at the next section boundary.
  const figure = representative && !representative.src.includes('hue-reroll-editorial')
    ? <EditorialFigure key="representative-image" image={representative} locale={locale} /> : null;
  const nextSectionNumber = post.slug === 'aniimo-choose-by-mobility-role' ? '2' : '3';
  // Decision diagrams follow the first complete section, including its HTML
  // answer/checklist. Keep existing screenshot placements unchanged.
  const decisionDiagram = representative?.src.endsWith('-diagram.webp');
  const sectionIndices = body.flatMap((block, i) => block.t === 'h' ? [i] : []);
  const afterHeading = getGuideFigureHeading(slug, locale);
  const headingIndex = afterHeading ? body.findIndex(block => block.t === 'h' && block.c === afterHeading) : -1;
  if (afterHeading && headingIndex < 0) throw new Error(`Review image placement: ${slug}/${locale}`);
  const taskBoundary = sectionIndices.find(index => index > headingIndex) ?? -1;
  const figureIndex = afterHeading ? taskBoundary : decisionDiagram ? (sectionIndices[1] ?? -1) : post.dataTopic ? -1 : body.findIndex(block =>
    block.t === 'h' && new RegExp(`^${nextSectionNumber}[.、]`).test(block.c)
  );

  // 按段落渲染正文块
  const renderedBody: ReactNode[] = [];
  let historyRenderIndex = -1;
  let listBuffer: string[] = [];
  const flushList = (key: string) => {
    if (listBuffer.length) {
      renderedBody.push(
        <ul key={key} className="my-4 list-disc space-y-2 pl-5 text-text-primary">
          {listBuffer.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  body.forEach((block, i) => {
    if (block.t === 'li') {
      listBuffer.push(block.c);
      return;
    }
    flushList(`list-${i}`);
    if (i === figureIndex && figure) renderedBody.push(figure);
    if (block.t === 'history') {
      historyRenderIndex = renderedBody.length;
    } else if (block.t === 'h') {
      renderedBody.push(
        <h2 id={post.slug === 'aniimo-forms-explained' && i === 0 ? 'prismana-troubleshooting' : `section-${i}`} key={i} className="scroll-mt-24 mb-3 mt-8 text-xl font-bold text-text-primary">
          {block.c}
        </h2>
      );
    } else if (block.t === 'h3') {
      renderedBody.push(
        <h3 id={`section-${i}`} key={i} className="scroll-mt-24 mb-2 mt-6 text-lg font-semibold text-text-primary">
          {block.c}
        </h3>
      );
    } else if (block.t === 'seasonLookup') {
      renderedBody.push(<SeasonLookup key={i} locale={locale} kind={block.kind} />);
    } else if (block.t === 'eventDeadlines') {
      renderedBody.push(<EventDeadlines key={i} locale={locale} />);
    } else if (block.t === 'prismanaSchedule') {
      renderedBody.push(<PrismanaSchedule key={i} locale={locale} />);
    } else if (block.t === 'sparklingDecision') {
      renderedBody.push(
        <SparklingIllustrations key={`${i}-illustrations`} locale={locale} />,
        <SparklingDecision key={i} locale={locale} sourceUrl={sourceById.get('aniimo-s1-part-two-2026-10-27')!.url} />
      );
    } else if (block.t === 'link') {
      renderedBody.push(
        <p key={i} className="my-3 text-sm font-semibold text-primary-light">
          <Link href={block.href} className="underline underline-offset-4">{block.c} →</Link>
        </p>
      );
    } else if (block.t === 'p') {
      renderedBody.push(
        <p key={i} className="my-4 leading-relaxed text-text-primary">
          {block.c}
        </p>
      );
    } else if (block.t === 'quote') {
      renderedBody.push(
        <blockquote
          key={i}
          className="my-4 border-l-4 border-primary bg-ink-card px-4 py-3 text-sm italic text-text-primary"
        >
          {block.c}
        </blockquote>
      );
    } else if (block.t === 'table') {
      renderedBody.push(
        <div key={i} className="my-4 min-w-0">
        {['aniimo-egg-heist', 'aniimo-version-1-1-update', 'aniimo-catching-guide', 'aniimo-prismana-event-tracker', 'is-aniimo-free-to-play'].includes(post.slug) && <p className="mb-2 text-xs text-text-secondary md:hidden">{locale === 'en' ? 'Swipe the table sideways to read every column.' : locale === 'zh-Hant' ? '左右滑動表格可查看全部欄位。' : '左右滑动表格可查看全部列。'}</p>}
        <div className="overflow-x-auto rounded-lg border border-ink-border" role="region" aria-label={block.head.join(' / ')} tabIndex={0}>
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="bg-ink-card">
                {block.head.map((cell, ci) => (
                  <th key={ci} className="px-4 py-2 text-left font-semibold text-primary-light">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-t border-ink-border">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-2 text-text-primary">
                      {post.slug === 'aniimo-launch-watchlist' && ci === 0 && /^#\d+$/.test(cell) && getAniimoByName(row[1]) ? (
                        <Link href={`/dex/${getAniimoByName(row[1])!.number}`} className="font-semibold text-primary-light hover:underline">{cell}</Link>
                      ) : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      );
    }
  });
  flushList('list-end');
  if (figureIndex < 0 && figure) renderedBody.push(figure);
  const history = historyStart >= 0 ? body[historyStart] : undefined;
  if (history?.t === 'history' && historyRenderIndex >= 0) {
    const entries = renderedBody.splice(historyRenderIndex);
    renderedBody.push(
      <details id="patch-history" key="patch-history" className="scroll-mt-24 my-8 rounded-lg border border-ink-border p-4">
        <summary className="cursor-pointer font-semibold text-primary-light">{history.c}</summary>
        {entries}
      </details>
    );
  }

  return (
    <div className="space-y-6">
      {/* JSON-LD 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumb items={[{ label: t('title'), href: '/guide/' }, { label: title }]} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <article className="min-w-0">
        <header className="space-y-3 border-b border-ink-border pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge label={tag} />
            {post.element && <Badge label={post.element} element={post.element} />}
          </div>
          <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">{title}</h1>
          <p className="text-base text-text-muted">{subtitle}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
            <span>{t('pageUpdated', { date: post.updatedAt ?? post.date })}</span>
            {sourceCheckedAt && <span>{locale === 'en' ? `Most recent source check: ${sourceCheckedAt}` : locale === 'zh-Hant' ? `最近一次來源查閱：${sourceCheckedAt}` : `最近一次来源查阅：${sourceCheckedAt}`}</span>}
            <span>
              {post.readMinutes} {t('minRead')}
            </span>
          </div>
          {sources.length > 0 && (
            <div className="border-l-4 border-secondary bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
              <strong>{['aniimo-platforms', 'how-to-download-aniimo', 'aniimo-release-date'].includes(post.slug)
                ? locale === 'en' ? 'Download routes checked October 23; historical sources dated below' : locale === 'zh-Hant' ? '下載入口於 10 月 23 日核對；歷史來源日期見下方' : '下载入口于 10 月 23 日核对；历史来源日期见下方'
                : locale === 'en' ? 'Official sources and evidence limits' : locale === 'zh-Hant' ? '官方來源與證據範圍' : '官方来源与证据范围'}</strong>
              {!['aniimo-platforms', 'how-to-download-aniimo', 'aniimo-release-date'].includes(post.slug) && <span className="ml-2">{locale === 'en' ? 'Source dates and unresolved details are listed below; source references do not imply live-game testing.' : locale === 'zh-Hant' ? '各來源日期與未確認細節見下文；引用來源不代表實機測試。' : '各来源日期与未确认细节见下文；引用来源不代表实机测试。'}</span>}
            </div>
          )}
          {post.slug === 'aniimo-launch-time-preload' && (
            <div className="border-l-4 border-primary bg-sky-50 px-4 py-3 text-sm leading-6 text-sky-950">
              <strong>{locale === 'en' ? 'Historical search status:' : locale === 'zh-Hant' ? '歷史搜尋狀態：' : '历史搜索状态：'}</strong>{' '}
              {locale === 'en' ? 'Preload has ended. This URL is retained to answer older searches and now points players to current official downloads, platform availability and support.' : locale === 'zh-Hant' ? '預載已結束。本 URL 保留用於回答過往搜尋，現在引導至目前官方下載、平台可用狀態與支援。' : '预下载已结束。本 URL 保留用于回答过往搜索，现在引导至当前官方下载、平台可用状态与支持。'}
            </div>
          )}
          {post.slug === 'aniimo-crossplay-cross-save' && (
            <nav className="grid gap-2 border-y border-ink-border py-3 text-sm font-semibold text-primary-light sm:grid-cols-3" aria-label={locale === 'en' ? 'Crossplay next steps' : locale === 'zh-Hant' ? '跨平台下一步' : '跨平台下一步'}>
              <Link href="/guide/aniimo-platforms">{locale === 'en' ? 'Check platform availability' : locale === 'zh-Hant' ? '查看平台可用狀態' : '查看平台可用状态'} →</Link>
              <Link href="/guide/aniimo-multiplayer">{locale === 'en' ? 'Read multiplayer modes' : locale === 'zh-Hant' ? '查看多人模式' : '查看多人模式'} →</Link>
              <Link href="/guide/aniimo-progress-account-safety">{locale === 'en' ? 'Protect account progress' : locale === 'zh-Hant' ? '保護帳號進度' : '保护账号进度'} →</Link>
            </nav>
          )}
          <p className="mt-3 text-base leading-relaxed text-text-primary">{lead}</p>
        </header>

        {post.slug === 'aniimo-platforms' && (
          <section className="border-l-4 border-primary bg-sky-50 px-4 py-4 text-sm leading-6 text-sky-950" aria-labelledby="platform-answer">
            <h2 id="platform-answer" className="font-semibold">{tp('aniimo-platforms.answerTitle')}</h2>
            <p className="mt-1">{tp('aniimo-platforms.answerBody')}</p>
          </section>
        )}

        {['aniimo-platforms', 'how-to-download-aniimo'].includes(post.slug) && <OfficialDownloadLinks locale={locale} />}
        {post.dataTopic && <SnapshotNotice locale={locale} />}

        <div className="pt-2">{renderedBody}</div>

        {post.dataTopic === 'elements' && <ElementGuideDirectory locale={locale} />}
        {post.dataTopic && post.dataTopic !== 'elements' && <PublishedDataGuide locale={locale} topic={post.dataTopic} />}

        {post.slug === 'aniimo-forms-explained' && (
          <section className="mt-8 border-t border-ink-border pt-6">
            <h2 className="text-xl font-bold text-text-primary">
              {locale === 'en' ? 'Official Prismana and region form directory' : locale === 'zh-Hant' ? '官方 Prismana 與區域形態目錄' : '官方 Prismana 与区域形态目录'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              {locale === 'en' ? 'Members below come directly from the official Wiki morphology snapshot. A listed form name does not establish stat, element or ability differences.' : locale === 'zh-Hant' ? '以下成員直接來自官方 Wiki 形態快照。列出形態名不代表已確認屬性、元素或能力差異。' : '以下成员直接来自官方 Wiki 形态快照。列出形态名不代表已确认属性、元素或能力差异。'}
            </p>
            <div className="mt-5 space-y-5">
              {formIndex.filter((group) => group.kind !== 'basic').map((group) => {
                const members = group.numbers.map(getAniimoByNumber).filter((entry) => entry !== undefined);
                return (
                  <div key={group.name} className="border-t border-ink-border pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-semibold text-text-primary">{group.name}</h3>
                      <span className="text-xs text-text-muted">{members.length}</span>
                    </div>
                    <AniimoLinkList aniimos={members} />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {SUPPORT_GUIDE_SLUGS.has(post.slug) && (
          <nav className="mt-8 grid gap-3 border-y border-ink-border py-5 sm:grid-cols-2" aria-label={t('relatedArticles')}>
            <Link href="/guide/aniimo-launch-checklist-known-issues" className="border-l-4 border-accent bg-rose-50 px-4 py-3 text-sm font-semibold text-text-primary">
              {getLaunchGuide(locale, 'aniimo-launch-checklist-known-issues')!.title} <span className="text-primary-light">→</span>
            </Link>
            <Link href="/guide/is-aniimo-a-gacha-game" className="border-l-4 border-secondary bg-emerald-50 px-4 py-3 text-sm font-semibold text-text-primary">
              {tp('is-aniimo-a-gacha-game.title')} <span className="text-primary-light">→</span>
            </Link>
          </nav>
        )}

        {sources.length > 0 && (
          <section className="mt-8 border-t border-ink-border pt-6">
            <h2 id="official-sources" className="scroll-mt-24 text-lg font-bold text-text-primary">{t('officialSources')}</h2>
            <ul className="mt-3 space-y-3">
              {sources.map((source) => (
                <li key={source.id}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-primary-light hover:text-primary-hover"
                  >
                    {source.title} ↗
                  </a>
                  <p className="mt-1 text-xs leading-5 text-text-muted">{t('sourceChecked', { date: source.accessedAt })}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-8 border-t border-ink-border pt-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white shadow-sm">
              AD
            </div>
            <div>
              <h2 className="text-sm font-semibold text-text-primary">{t('authorTitle')}</h2>
              <p className="text-xs text-text-muted">{t('authorSubtitle')}</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-text-secondary">
            {t('authorBio')}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 border-t border-ink-border pt-3 text-xs font-semibold text-primary-light">
            <Link href="/guide/how-we-verify">{t('howWeVerify')} →</Link>
            <Link href="/about">{meta('siteName')} →</Link>
            <Link href="/contact">{locale === 'en' ? 'Contact Editorial' : locale === 'zh-Hant' ? '聯絡編輯部' : '联系编辑部'} →</Link>
          </div>
        </section>
        <GuideAdPreview locale={locale} slug={post.slug} />
      </article>
      {outline.length > 0 && (
        <aside className="lg:sticky lg:top-20">
          <details className="border-y border-ink-border py-3 lg:hidden"><summary className="cursor-pointer text-sm font-semibold text-text-primary">{t('tableOfContents')}</summary><nav className="mt-3 space-y-2">{outline.map((item) => <a key={item.index} href={`#${item.id}`} className="block text-sm text-primary-light">{item.label}</a>)}</nav></details>
          <nav className="hidden border-t border-ink-border lg:block"><p className="py-3 text-sm font-semibold text-text-primary">{t('tableOfContents')}</p>{outline.map((item) => <a key={item.index} href={`#${item.id}`} className={`block border-t border-ink-border py-2 text-xs text-text-secondary hover:text-primary-light ${item.level === 'h3' ? 'pl-3' : ''}`}>{item.label}</a>)}</nav>
        </aside>
      )}
      </div>

      {/* 相关工具 */}
      {toolLinks.length > 0 && (
        <section className="rounded-xl border border-ink-border bg-ink-card p-5">
          <h2 className="text-lg font-bold text-text-primary">{t('relatedTools')}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {toolLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-primary-light transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 相关文章 */}
      {post.relatedSlugs && post.relatedSlugs.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-text-primary">{t('relatedArticles')}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {post.relatedSlugs.map((relSlug) => {
              const rel = getGuidePost(relSlug);
              if (!rel || rel.published === false) return null;
              const relatedLaunchGuide = getLaunchGuide(locale, rel.slug);
              return (
                <Link key={relSlug} href={`/guide/${relSlug}`} className="group">
                  <Card className="flex h-full flex-col" interactive>
                    <Badge label={relatedLaunchGuide ? relatedLaunchGuide.tag : tp(`${rel.slug}.tag`)} />
                    <h3 className="mt-3 font-semibold text-text-primary transition-colors group-hover:text-primary-light">
                      {relatedLaunchGuide ? relatedLaunchGuide.title : tp(`${rel.slug}.title`)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-text-muted">
                      {relatedLaunchGuide ? relatedLaunchGuide.subtitle : tp(`${rel.slug}.subtitle`)}
                    </p>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
