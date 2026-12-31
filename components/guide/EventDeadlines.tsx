'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {deadlineServers,deadlineStatus,deadlineClock,orderedDeadlines,deadlineText} from '@/data/event-deadlines';

export default function EventDeadlines({locale,compact=false}:{locale:string;compact?:boolean}) {
  const t=(en:string,hans:string,hant:string)=>locale==='en'?en:locale==='zh-Hant'?hant:hans;
  const [serverId,setServerId]=useState('apac');
  const [now,setNow]=useState<number>(NaN);
  const [checked,setChecked]=useState<Record<string,boolean>>({});
  useEffect(()=>{const tick=()=>setNow(Date.now());tick();const timer=setInterval(tick,30000);return()=>clearInterval(timer);},[]);
  const server=deadlineServers.find(s=>s.id===serverId)!;
  const ssrAnchor=compact&&!Number.isFinite(now)?Date.parse('2026-12-31T00:00:00+08:00'):now;
  const ordered=orderedDeadlines(server.offset,ssrAnchor);
  const pending=ordered.filter(e=>deadlineStatus(e,server.offset,ssrAnchor)!=='ended');
  const rows=compact?pending.slice(0,3):ordered;
  const labels={unknown:t('Check time','待核对时间','待核對時間'),upcoming:t('Not started','未开始','未開始'),'before-end':t('Before deadline','截止前','截止前'),ended:t('Ended','已截止','已截止')};
  return <section id={compact?'home-deadlines':'event-deadlines'} data-testid="event-deadlines" className="my-5 min-w-0 scroll-mt-24 space-y-3 rounded border border-ink-border bg-white p-4">
    <h3 className="text-lg font-semibold">{t('Next published deadlines','接下来哪些活动截止','接下來哪些活動截止')}</h3>
    <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">{t('Server','服务器','伺服器')}
      <select aria-label={t('Deadline server','活动截止服务器','活動截止伺服器')} className="max-w-full rounded border border-ink-border bg-white p-2" value={serverId} onChange={e=>setServerId(e.target.value)}>
        {deadlineServers.map(s=><option key={s.id} value={s.id}>{s.name} ({s.zone})</option>)}
      </select>
    </label>
    <p className="text-xs leading-5 text-text-secondary">{t('Dates are shown in the selected server clock. Status compares your device time with the published schedule; it does not verify live availability, eligibility or rewards. Check the game notice for changes.','日期按所选服务器时钟显示；状态用设备时间对照公告排期计算，不验证实时开放、资格或领奖。排期变化以游戏公告为准。','日期按所選伺服器時鐘顯示；狀態用裝置時間對照公告排期計算，不驗證即時開放、資格或領獎。排期變化以遊戲公告為準。')}</p>
    <p className="text-sm font-semibold" aria-live="polite" data-testid="next-deadline">{!Number.isFinite(now)?t('Calculating from device time…','正在按设备时间计算…','正在按裝置時間計算…'):pending.length?t('Nearest cutoff: ','最近截止：','最近截止：')+deadlineText(pending[0].title,locale)+' · '+deadlineClock(pending[0],server.offset)+' '+server.zone:t('All listed deadlines have passed; no later schedule is established here.','此处列明的截止均已过期，尚未确认更晚排期。','此處列明的截止均已過期，尚未確認更晚排期。')}</p>
    {!compact&&<p className="text-xs leading-5 text-text-secondary">{t('“Reviewed” is your session-only checklist, separate for each server; it is not a claim confirmation. 03:59/23:59 includes that minute; avoid waiting until the boundary.','“已自行核对”仅是本次页面会话的自查标记，按服务器分开，不代表已领奖。03:59／23:59包含该分钟，勿等到边界才操作。','「已自行核對」僅是本次頁面工作階段的自查標記，按伺服器分開，不代表已領獎。03:59／23:59包含該分鐘，勿等到邊界才操作。')}</p>}
    <ul className="space-y-3">
      {rows.map(item=>{const state=deadlineStatus(item,server.offset,now);const key=`${serverId}:${item.id}`;return <li key={item.id} data-deadline={item.id} data-status={state} className="min-w-0 border-t border-ink-border pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><Link className="font-semibold text-primary-light underline underline-offset-4" href={`/${locale}${item.href}/`}>{deadlineText(item.title,locale)}</Link><span className="text-xs text-text-secondary">{labels[state]}</span></div>
        <p className="mt-1 text-sm"><time>{deadlineClock(item,server.offset)}</time> {server.zone} · {item.clock==='global'?t('One global cutoff','全球统一截止','全球統一截止'):t('Server-local cutoff','各服截止','各服截止')}</p>
        <p className="mt-1 text-sm leading-6 text-text-secondary">{deadlineText(item.task,locale)}</p>
        {!compact&&<div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs"><label className="flex min-h-8 cursor-pointer items-center gap-2"><input type="checkbox" checked={!!checked[key]} onChange={e=>setChecked({...checked,[key]:e.target.checked})}/>{t('Reviewed by me','已自行核对','已自行核對')}</label><a className="self-center underline" href={item.source} target="_blank" rel="noreferrer">{t('Official schedule','官方排期','官方排期')} ↗</a></div>}
      </li>;})}
    </ul>
    {compact&&<Link className="inline-block text-sm font-semibold text-primary-light underline" href={`/${locale}/guide/aniimo-prismana-event-tracker/#event-deadlines`}>{t('All deadlines and personal checklist','全部截止与自查清单','全部截止與自查清單')} →</Link>}
  </section>;
}
