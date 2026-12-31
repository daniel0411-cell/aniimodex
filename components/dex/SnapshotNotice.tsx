import { getCurrentWikiEntry } from '@/data/wiki-current-index';

export default function SnapshotNotice({ locale, name }: { locale: string; name?: string }) {
  const t = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  const current = name ? getCurrentWikiEntry(name) : undefined;
  const historical = Boolean(name && !current);

  if (historical) {
    return (
      <aside className="my-4 border-l-4 border-amber-500 bg-amber-50 px-4 py-2.5 text-xs leading-5 text-amber-950">
        <p>
          {t(
            'Archived 2026-08-30 Wiki record (not present in the current official roster).',
            '2026-08-30 早期 Wiki 历史归档记录（未出现在当前官方图鉴目录）。',
            '2026-08-30 早期 Wiki 歷史歸檔記錄（未出現在目前官方圖鑑目錄）。'
          )}{' '}
          <a
            href="https://wiki.aniimo.com/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline underline-offset-4"
          >
            {t('Official Wiki', '官方 Wiki', '官方 Wiki')} ↗
          </a>
        </p>
      </aside>
    );
  }

  return (
    <aside className="my-4 flex flex-wrap items-center justify-between gap-2 rounded border border-sky-200 bg-sky-50/70 px-3.5 py-2 text-xs text-sky-950">
      <span>
        {current
          ? t(
              `Official Basic Form data · Verified ${current.checkedAt}`,
              `官方基础形态数据 · 核验于 ${current.checkedAt}`,
              `官方基礎形態資料 · 核驗於 ${current.checkedAt}`
            )
          : t(
              'Official Basic Form directory (94 verified entries; alternate forms linked separately).',
              '官方基础形态目录（共 94 条已核验记录；其他形态提供官方外链）。',
              '官方基礎形態目錄（共 94 筆已核驗記錄；其他形態提供官方外鏈）。'
            )}
      </span>
      <a
        href={current?.url ?? 'https://wiki.aniimo.com/'}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-primary-light underline underline-offset-4"
      >
        {current
          ? t(
              `Official Wiki #${current.number} ↗`,
              `官方 Wiki #${current.number} ↗`,
              `官方 Wiki #${current.number} ↗`
            )
          : t('Official Wiki ↗', '官方 Wiki ↗', '官方 Wiki ↗')}
      </a>
    </aside>
  );
}
