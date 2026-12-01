/** Published fixed-offset schedules; not live availability or an account claim API. */
export const deadlineServers = [
  {id:'apac',name:'APAC',offset:8,zone:'UTC+8'},
  {id:'europe',name:'Europe',offset:0,zone:'UTC+0'},
  {id:'americas',name:'Americas',offset:-4,zone:'UTC−4'},
] as const;
type Localized = readonly [string,string,string];
export type EventDeadline = {
  id:string; title:Localized; task:Localized; href:string; source:string;
  start?:string; end:string; clock:'server'|'global';
  /** 03:59 / 23:59 includes that minute; 12:00 / 14:00 is an exact cutoff. */
  inclusiveMinute?:boolean;
};
const part2='https://www.aniimo.com/newslist/detail/100244';
const nov26='https://www.aniimo.com/newslist/detail/100312';
const tracker='/guide/aniimo-prismana-event-tracker';
export const eventDeadlines: EventDeadline[] = [
  {id:'carnival',title:['Carnival · Student I','嘉年华 · Student I','嘉年華 · Student I'],task:['Check event-page claims and the separate free Shop > Pack gift.','核对活动页领奖及另列的Shop > Pack免费礼包。','核對活動頁領獎及另列的Shop > Pack免費禮包。'],start:'2026-11-27T14:00',end:'2026-12-01T12:00',clock:'server',href:tracker,source:nov26},
  {id:'home',title:['Home Resource Exchange','家园Resource Exchange','家園Resource Exchange'],task:['Compare actual shortages, prices and remaining limits before exchanging.','兑换前核对实际缺口、价格及剩余限购。','兌換前核對實際缺口、價格及剩餘限購。'],start:'2026-11-27T04:00',end:'2026-12-02T03:59',inclusiveMinute:true,clock:'server',href:'/guide/aniimo-rv-homeland-guide',source:nov26},
  {id:'photo',title:['Photo / ecology phase 3','摄影／生态第三期','攝影／生態第三期'],task:['Photo: Student II; ecology: Student I. Check the phase target and unclaimed rewards.','摄影Student II，生态Student I；核对本期目标及未领奖项。','攝影Student II，生態Student I；核對本期目標及未領獎項。'],start:'2026-11-27T04:00',end:'2026-12-04T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'forms',title:['Four-form return · Student II','四形态返场 · Student II','四形態返場 · Student II'],task:['Choose Pouchwisp, Royalby, Jeburst or Glameep by missing form and announced region.','按缺项和公告地区选择Pouchwisp、Royalby、Jeburst或Glameep。','按缺項和公告地區選擇Pouchwisp、Royalby、Jeburst或Glameep。'],start:'2026-11-30T04:00',end:'2026-12-07T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'egg',title:['Egg Heist collectible rate-up ends','夺蛋藏品掉率加成截止','奪蛋藏品掉率加成截止'],task:['Check missing collectibles; the specified Team Mode rate-up is not a guaranteed missing drop.','核对藏品缺项；指定Team Mode掉率加成不保证掉缺项。','核對藏品缺項；指定Team Mode掉率加成不保證掉缺項。'],end:'2026-12-09T23:59',inclusiveMinute:true,clock:'server',href:'/guide/aniimo-egg-heist',source:nov26},
  {id:'tidal',title:['Tidal Treasures · Student I','Tidal Treasures · Student I','Tidal Treasures · Student I'],task:['Check accumulated login days and unlocked claims; no catch-up rule is verified.','核对累计登录天数与已解锁奖励；未确认补签规则。','核對累計登入天數與已解鎖獎勵；未確認補簽規則。'],end:'2026-12-10T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'handbook',title:['Companion Handbook claims','Companion Handbook领奖','Companion Handbook領獎'],task:['Check level and each edition’s unlocked rewards; paid activation and free Standard are separate.','按等级及版本核对已解锁奖励；付费激活与免费Standard分开。','按等級及版本核對已解鎖獎勵；付費啟用與免費Standard分開。'],end:'2026-12-10T07:59+08:00',inclusiveMinute:true,clock:'global',href:'/guide/is-aniimo-free-to-play',source:part2},
  {id:'registration',title:['S2 registration','S2版本预约','S2版本預約'],task:['Complete official registration and check the chosen character; this is not the reward delivery deadline.','完成官方预约并核对选定角色；此项不是奖励发放截止。','完成官方預約並核對選定角色；此項不是獎勵發放截止。'],end:'2026-12-10T14:00+08:00',clock:'global',href:'/guide/aniimo-pre-registration',source:'https://www.aniimo.com/newslist/detail/100342'},
  {id:'glamour',title:['Glamour Star phase 3 · Student II','Glamour Star第三期 · Student II','Glamour Star第三期 · Student II'],task:['Starts December 4 at 04:00 server time. Check the actual theme before choosing Aniimo and Accessories.','各服12月4日04:00开始；选伊莫和Accessories前查看实际主题。','各服12月4日04:00開始；選伊莫和Accessories前查看實際主題。'],start:'2026-12-04T04:00',end:'2026-12-11T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'gracewing',title:['Gracewing reset window','Gracewing重置窗口','Gracewing重置視窗'],task:['Check individual eligibility and refund preview before deciding; separate from expired Whirlbite.','决定前核对个体资格和返还预览；与已截止Whirlbite分开。','決定前核對個體資格和返還預覽；與已截止Whirlbite分開。'],end:'2026-12-11T04:00+08:00',clock:'global',href:'/guide/aniimo-launch-checklist-known-issues',source:nov26},
  {id:'jaguaraun',title:['Jaguaraun · Student I','Jaguaraun · Student I','Jaguaraun · Student I'],task:['Check investigation progress, offering recipe and vendor stock; S2 launch does not automatically cancel this window.','核对调查进度、供奉配方及商人库存；S2开启不自动取消此窗口。','核對調查進度、供奉配方及商人庫存；S2開啟不自動取消此視窗。'],end:'2026-12-17T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:nov26},
];
export function deadlineInstant(value:string, clock:EventDeadline['clock'], offset:number) {
  return clock === 'global' ? Date.parse(value) : Date.parse(`${value}:00Z`) - offset * 3600000;
}
export function deadlineEnd(item:EventDeadline, offset:number) {
  return deadlineInstant(item.end,item.clock,offset) + (item.inclusiveMinute ? 60000 : 0);
}
export function deadlineStatus(item:EventDeadline,offset:number,now:number) {
  if (!Number.isFinite(now)) return 'unknown';
  if (now >= deadlineEnd(item,offset)) return 'ended';
  if (item.start && now < deadlineInstant(item.start,item.clock,offset)) return 'upcoming';
  return 'before-end';
}
export function deadlineClock(item:EventDeadline,offset:number) {
  return new Date(deadlineInstant(item.end,item.clock,offset)+offset*3600000).toISOString().slice(0,16).replace('T',' ');
}
export function orderedDeadlines(offset:number,now:number) {
  return [...eventDeadlines].sort((a,b)=>{
    const endedA=deadlineStatus(a,offset,now)==='ended';
    const endedB=deadlineStatus(b,offset,now)==='ended';
    return Number(endedA)-Number(endedB) || deadlineEnd(a,offset)-deadlineEnd(b,offset);
  });
}
export function deadlineText(value:Localized,locale:string) {return value[locale==='en'?0:locale==='zh-Hant'?2:1];}
