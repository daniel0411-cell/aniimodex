import { Link } from '@/i18n/navigation';
import { ELEMENT_BADGE_CLASSES } from '@/lib/aniimo-ui';
import { getDexInsight } from '@/lib/dex-insights';
import { cn } from '@/lib/utils';

export default function DexInsightsPanel({
  number,
  locale,
  elementLabels,
  roleLabel,
}: {
  number: string;
  locale: string;
  elementLabels: Record<string, string>;
  roleLabel?: string;
}) {
  const insight = getDexInsight(number);
  if (!insight) return null;

  const t = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

  return (
    <section
      aria-labelledby="dex-insights-title"
      className="rounded-lg border border-sky-200 bg-sky-50/60 p-5 space-y-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-sky-200 pb-3">
        <div>
          <h2 id="dex-insights-title" className="text-lg font-bold text-text-primary">
            {t(
              'Stat Benchmark, Matchups & Kit Tags',
              '种族值分位、属性克制与机制标签',
              '種族值分位、屬性克制與機制標籤'
            )}
          </h2>
          <p className="mt-1 text-xs text-text-secondary">
            {t(
              `Derived across ${insight.totalEntries} verified Basic Form entries${roleLabel ? ` (${insight.roleCount} in ${roleLabel} role)` : ''}. Matchups reflect the community type chart.`,
              `基于当前 ${insight.totalEntries} 条基础形态数据自动计算${roleLabel ? `（同定位 ${roleLabel} 共 ${insight.roleCount} 只）` : ''}；属性倍率参考社区克制表。`,
              `基於目前 ${insight.totalEntries} 筆基礎形態資料自動計算${roleLabel ? `（同定位 ${roleLabel} 共 ${insight.roleCount} 隻）` : ''}；屬性倍率參考社群克制表。`
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-white px-3 py-1 text-primary-light border border-sky-200">
            {t('Base Total', '总种族值', '總種族值')}: {insight.bst}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900">
            #{insight.bstRank} / {insight.totalEntries} ({t(`Top ${insight.topPercent}%`, `前 ${insight.topPercent}%`, `前 ${insight.topPercent}%`)})
          </span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {insight.statRows.map((row) => {
          const pct = Math.min(100, Math.round((row.value / Math.max(1, row.maxInDataset)) * 100));
          const deltaStr = row.delta > 0 ? `+${row.delta}` : `${row.delta}`;
          return (
            <div key={row.name} className="rounded border border-sky-100 bg-white p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-text-primary">{row.name}</span>
                <span className="tabular-nums font-mono">
                  <strong className="text-sm text-text-primary">{row.value}</strong>{' '}
                  <span
                    className={cn(
                      'ml-1',
                      row.delta > 0
                        ? 'text-emerald-700'
                        : row.delta < 0
                          ? 'text-amber-700'
                          : 'text-text-muted'
                    )}
                  >
                    ({deltaStr} {t('vs role avg', '对比同定位均值', '對比同定位均值')} {row.roleAvg})
                  </span>
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={cn(
                    'h-full rounded-full',
                    row.delta >= 5 ? 'bg-emerald-500' : row.delta < -5 ? 'bg-amber-400' : 'bg-sky-500'
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 border-t border-sky-200 pt-4 sm:grid-cols-3 text-xs">
        <div>
          <p className="font-semibold text-text-primary">
            {t('Defensive Weaknesses', '受击弱点（被克制）', '受擊弱點（被克制）')}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {insight.weaknesses.length > 0 ? (
              insight.weaknesses.map(({ element, value }) => (
                <span
                  key={element}
                  className={cn('rounded border px-2 py-0.5 font-medium', ELEMENT_BADGE_CLASSES[element])}
                >
                  {elementLabels[element] ?? element} ×{value}
                </span>
              ))
            ) : (
              <span className="text-text-muted">{t('None listed', '无明显弱点', '無明顯弱點')}</span>
            )}
          </div>
        </div>

        <div>
          <p className="font-semibold text-text-primary">
            {t('Defensive Resistances', '受击抗性（减伤）', '受擊抗性（減傷）')}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {insight.resistances.length > 0 ? (
              insight.resistances.map(({ element, value }) => (
                <span
                  key={element}
                  className={cn('rounded border px-2 py-0.5 font-medium', ELEMENT_BADGE_CLASSES[element])}
                >
                  {elementLabels[element] ?? element} ×{value}
                </span>
              ))
            ) : (
              <span className="text-text-muted">{t('None listed', '无抗性减免', '無抗性減免')}</span>
            )}
          </div>
        </div>

        <div>
          <p className="font-semibold text-text-primary">
            {t('Offensive Advantage', '本系克制打击面', '本系克制打擊面')}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {insight.strongAgainst.length > 0 ? (
              insight.strongAgainst.map((element) => (
                <span
                  key={element}
                  className={cn('rounded border px-2 py-0.5 font-medium', ELEMENT_BADGE_CLASSES[element])}
                >
                  {elementLabels[element] ?? element}
                </span>
              ))
            ) : (
              <span className="text-text-muted">{t('Neutral', '常规打击', '常規打擊')}</span>
            )}
          </div>
        </div>
      </div>

      {insight.mechanicTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-sky-200 pt-3 text-xs">
          <span className="font-semibold text-text-secondary">
            {t('Detected Kit Mechanics:', '技能组核心机制：', '技能組核心機制：')}
          </span>
          {insight.mechanicTags.map((tag) => (
            <span
              key={tag.id}
              className="rounded-full border border-sky-200 bg-white px-2.5 py-0.5 font-medium text-text-primary"
            >
              {t(tag.en, tag.hans, tag.hant)}
            </span>
          ))}
          <Link
            href="/tools/team-builder"
            className="ml-auto font-semibold text-primary-light underline underline-offset-4"
          >
            {t('Test in Team Builder', '加入配队工具测试', '加入配隊工具測試')} →
          </Link>
        </div>
      )}
    </section>
  );
}
