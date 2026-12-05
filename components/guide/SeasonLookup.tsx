'use client';
import { useId, useState } from 'react';
import {
  seasonLookupRecords,
  seasonLookup,
  seasonLookupText,
  type SeasonLookupKind,
} from '@/data/season-lookup';
export default function SeasonLookup({ kind, locale }: { kind: SeasonLookupKind; locale: string }) {
  const id = useId();
  const [selected, setSelected] = useState('');
  const t = (en: string, zh: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : zh;
  const record = seasonLookup(kind, selected);
  const title =
    kind === 'egg'
      ? t('Look up an old egg or box', '查询旧蛋或箱子', '查詢舊蛋或箱子')
      : kind === 'rank'
        ? t('Look up your S2 starting rank', '查询S2起始段位', '查詢S2起始段位')
        : t('Find your Home inventory action', '查询家园库存操作', '查詢家園庫存操作');
  return (
    <section
      data-testid={`season-lookup-${kind}`}
      className="my-5 min-w-0 space-y-3 rounded border border-ink-border bg-white p-4"
    >
      <label htmlFor={id} className="block font-semibold">
        {title}
      </label>
      <select
        id={id}
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="block w-full min-w-0 max-w-full rounded border border-ink-border bg-white p-2 text-sm"
      >
        <option value="">{t('Choose an exact match', '选择准确条目', '選擇準確條目')}</option>
        {seasonLookupRecords[kind].map((row) => (
          <option key={row.id} value={row.id}>
            {seasonLookupText(row.label, locale)}
          </option>
        ))}
        <option value="unknown">
          {t('Not listed / unsure', '未列出／不确定', '未列出／不確定')}
        </option>
      </select>
      <p
        aria-live="polite"
        data-testid={`season-result-${kind}`}
        className="break-words text-sm leading-7"
      >
        {record
          ? (kind === 'rank' ? t('S2 starting rank: ', 'S2起始段位：', 'S2起始段位：') : '') +
            seasonLookupText(record.result, locale)
          : t(
              'No matching rule selected. Do not apply a similar item’s rule; compare the full in-game name with the official notice.',
              '尚未选中对应规则。不要套用相似道具规则，请把游戏内全名与公告核对。',
              '尚未選中對應規則。不要套用相似道具規則，請把遊戲內全名與公告核對。'
            )}
      </p>
      {kind === 'rank' && (
        <p className="text-xs leading-6 text-text-secondary">
          {t(
            'Use the final S1 rank, not your highest-ever rank. Settlement closes the mode December 10 06:30 UTC+8 / December 9 22:30 UTC+0 / 18:30 UTC−4. Qualified unclaimed S1 rank rewards are mailed after the update. This lookup does not calculate stars or climb rewards.',
            '使用S1最终段位，不是历史最高段位。结算关闭为12月10日06:30 UTC+8／12月9日22:30 UTC+0／18:30 UTC−4。已达成未领S1段位奖更新后邮件发放；本查询不计算星数或冲段奖励。',
            '使用S1最終段位，不是歷史最高段位。結算關閉為12月10日06:30 UTC+8／12月9日22:30 UTC+0／18:30 UTC−4。已達成未領S1段位獎更新後郵件發放；本查詢不計算星數或衝段獎勵。'
          )}
        </p>
      )}
      <a
        className="text-xs underline"
        href="https://www.aniimo.com/newslist/detail/100359"
        target="_blank"
        rel="noreferrer"
      >
        {t(
          'December 3 official handoff rules · read December 5',
          '12月3日官方交接规则 · 12月5日核对',
          '12月3日官方交接規則 · 12月5日核對'
        )}{' '}
        ↗
      </a>
    </section>
  );
}
