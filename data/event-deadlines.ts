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
const dec10='https://steamcommunity.com/games/4126040/announcements/detail/1851095567591655';
const tracker='/guide/aniimo-prismana-event-tracker';
export const eventDeadlines: EventDeadline[] = [
  {id:'carnival',title:['Carnival · Student I','嘉年华 · Student I','嘉年華 · Student I'],task:['Check event-page claims and the separate free Shop > Pack gift.','核对活动页领奖及另列的Shop > Pack免费礼包。','核對活動頁領獎及另列的Shop > Pack免費禮包。'],start:'2026-11-27T14:00',end:'2026-12-01T12:00',clock:'server',href:tracker,source:nov26},
  {id:'home',title:['Home Resource Exchange','家园Resource Exchange','家園Resource Exchange'],task:['Compare actual shortages, prices and remaining limits before exchanging.','兑换前核对实际缺口、价格及剩余限购。','兌換前核對實際缺口、價格及剩餘限購。'],start:'2026-11-27T04:00',end:'2026-12-02T03:59',inclusiveMinute:true,clock:'server',href:'/guide/aniimo-rv-homeland-guide',source:nov26},
  {id:'photo',title:['Photo / ecology phase 3','摄影／生态第三期','攝影／生態第三期'],task:['Photo: Student II; ecology: Student I. Check the phase target and unclaimed rewards.','摄影Student II，生态Student I；核对本期目标及未领奖项。','攝影Student II，生態Student I；核對本期目標及未領獎項。'],start:'2026-11-27T04:00',end:'2026-12-04T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'forms',title:['Four-form return · Student II','四形态返场 · Student II','四形態返場 · Student II'],task:['Choose Pouchwisp, Royalby, Jeburst or Glameep by missing form and announced region.','按缺项和公告地区选择Pouchwisp、Royalby、Jeburst或Glameep。','按缺項和公告地區選擇Pouchwisp、Royalby、Jeburst或Glameep。'],start:'2026-11-30T04:00',end:'2026-12-07T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'egg',title:['Egg Heist final run / rank settlement','夺蛋最后一局／段位结算','奪蛋最後一局／段位結算'],task:['December 3 wrap-up closes the mode at this global instant, earlier than the old rate-up deadline. Finish and settle before closure.','12月3日收尾公告明确此全球瞬间关闭玩法，早于旧加成截止；提前完成并结算。','12月3日收尾公告明確此全球瞬間關閉玩法，早於舊加成截止；提前完成並結算。'],end:'2026-12-10T06:30+08:00',clock:'global',href:'/guide/aniimo-egg-heist',source:'https://www.aniimo.com/newslist/detail/100359'},
  {id:'tidal',title:['Tidal Treasures · Student I','Tidal Treasures · Student I','Tidal Treasures · Student I'],task:['Check accumulated login days and unlocked claims; no catch-up rule is verified.','核对累计登录天数与已解锁奖励；未确认补签规则。','核對累計登入天數與已解鎖獎勵；未確認補簽規則。'],end:'2026-12-10T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'handbook',title:['Companion Handbook / S1 closes','Companion Handbook／S1结束','Companion Handbook／S1結束'],task:['The December 3 wrap-up says Handbook closes with S1, earlier than the old 07:59 notice. Finish missions first; qualified unclaimed rewards are mailed.','12月3日公告明确手册随S1结束关闭，早于旧07:59；先完成任务，已达成但未领的奖励邮件发放。','12月3日公告明確手冊隨S1結束關閉，早於舊07:59；先完成任務，已達成但未領的獎勵郵件發放。'],end:'2026-12-10T07:00+08:00',clock:'global',href:'/guide/is-aniimo-free-to-play',source:'https://www.aniimo.com/newslist/detail/100359'},
  {id:'sim',title:['Holo-Battle Sim unclaimed rewards','Holo-Battle Sim未领奖励','Holo-Battle Sim未領獎勵'],task:['Claim before S1 ends: Sim rewards are lost, while Interlink previous-period rewards are mailed.','S1结束前领取：Sim未领会失效，Interlink上期未领则邮件发放。','S1結束前領取：Sim未領會失效，Interlink上期未領則郵件發放。'],end:'2026-12-10T07:00+08:00',clock:'global',href:'/guide/aniimo-holo-battle-interlink',source:'https://www.aniimo.com/newslist/detail/100359'},
  {id:'registration',title:['S2 registration','S2版本预约','S2版本預約'],task:['Complete official registration and check the chosen character; this is not the reward delivery deadline.','完成官方预约并核对选定角色；此项不是奖励发放截止。','完成官方預約並核對選定角色；此項不是獎勵發放截止。'],end:'2026-12-10T14:00+08:00',clock:'global',href:'/guide/aniimo-pre-registration',source:'https://www.aniimo.com/newslist/detail/100342'},
  {id:'glamour',title:['Glamour Star phase 3 · Student II','Glamour Star第三期 · Student II','Glamour Star第三期 · Student II'],task:['Starts December 4 at 04:00 server time. Check the actual theme before choosing Aniimo and Accessories.','各服12月4日04:00开始；选伊莫和Accessories前查看实际主题。','各服12月4日04:00開始；選伊莫和Accessories前查看實際主題。'],start:'2026-12-04T04:00',end:'2026-12-11T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:part2},
  {id:'gracewing',title:['Gracewing reset window','Gracewing重置窗口','Gracewing重置視窗'],task:['Check individual eligibility and refund preview before deciding; separate from expired Whirlbite.','决定前核对个体资格和返还预览；与已截止Whirlbite分开。','決定前核對個體資格和返還預覽；與已截止Whirlbite分開。'],end:'2026-12-11T04:00+08:00',clock:'global',href:'/guide/aniimo-launch-checklist-known-issues',source:nov26},
  {id:'jaguaraun',title:['Jaguaraun · Student I','Jaguaraun · Student I','Jaguaraun · Student I'],task:['Check investigation progress, offering recipe and vendor stock; S2 launch does not automatically cancel this window.','核对调查进度、供奉配方及商人库存；S2开启不自动取消此窗口。','核對調查進度、供奉配方及商人庫存；S2開啟不自動取消此視窗。'],end:'2026-12-17T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:nov26},
  {id:'vein-abundance',title:['Vein Abundance · Student II','Vein Abundance · Student II','Vein Abundance · Student II'],task:['Follow weekly Monday 04:00 Prismana rotations and verify the active region pair in the event panel.','关注每周一04:00 Prismana轮换，并在活动面板核对当期开放区域。','關注每週一04:00 Prismana輪換，並在活動面板核對當期開放區域。'],start:'2026-12-11T04:00',end:'2027-01-18T03:59',inclusiveMinute:true,clock:'server',href:tracker,source:dec10},
  {id:'guess-that-aniimo',title:['Guess That Aniimo · Student I','Guess That Aniimo · Student I','Guess That Aniimo · Student I'],task:['Opens after Dec 24 update; daily 18:00–23:59 at Astra Central Plaza - Big Screen. Faster answers earn better rewards.','12月24日更新后开启，每日18:00–23:59在Astra中央广场大屏答题，越快确认奖励越好。','12月24日更新後開啟，每日18:00–23:59在Astra中央廣場大螢幕答題，越快確認獎勵越好。'],start:'2026-12-24T19:00+08:00',end:'2027-01-02T23:59',inclusiveMinute:true,clock:'server',href:tracker,source:'https://www.aniimo.com/newslist/detail/100411'},
  {id:'starfrost-invitation',title:['Starfrost Invitation · Student I','Starfrost Invitation · Student I','Starfrost Invitation · Student I'],task:['9 festive sparring stages unlock gradually after Dec 24 update; clear all 9 on Advanced for the exclusive Starfrost Festival Profile.','12月24日更新后逐步开放9关节日切磋关卡，全通进阶（Advanced）可获专属Starfrost Festival Profile。','12月24日更新後逐步開放9關節日切磋關卡，全通進階（Advanced）可獲專屬Starfrost Festival Profile。'],start:'2026-12-24T19:00+08:00',end:'2027-01-21T07:59+08:00',inclusiveMinute:true,clock:'global',href:tracker,source:'https://www.aniimo.com/newslist/detail/100411'},
  {id:'s2-mail-claim',title:['S2 registration character claim','S2预约创角领奖窗口','S2預約創角領獎視窗'],task:['Users without a character at S2 launch must create one and claim before this cutoff; each delivered mail expires after 7 days.','预约时未创角玩家需在此截止前创角领取；已发放的单封邮件7天过期。','預約時未創角玩家需在此截止前創角領取；已發放的單封郵件7天過期。'],start:'2026-12-10T19:00+08:00',end:'2027-01-21T14:00+08:00',clock:'global',href:'/guide/aniimo-pre-registration',source:'https://www.aniimo.com/en/version-reservation?activity_entry_source=official'},
  {id:'co-dev',title:['An Aniimo Is Born · Co-Dev contest','共创比赛 · An Aniimo Is Born','共創比賽 · An Aniimo Is Born'],task:['Submit template, qualifying public post with required hashtags and the official Google Form before the global cutoff.','在截止前完成模板、带指定标签的公开帖文以及官方Google表单提交。','在截止前完成模板、帶指定標籤的公開貼文以及官方Google表單提交。'],end:'2027-02-14T23:59+08:00',inclusiveMinute:true,clock:'global',href:'/guide/aniimo-co-dev-contest',source:'https://www.aniimo.com/newslist/detail/100323'},
  {id:'tempestra',title:['Tempestra · Student I','Tempestra · Student I','Tempestra · Student I'],task:['Opens December 18 at 10:00 per server with Legendary Aniipod: Echoes of the Singing Sea; verify event quests in-game.','各服12月18日10:00随传说音海活动开启，进入游戏核对具体前置与任务。','各服12月18日10:00隨傳說音海活動開啟，進入遊戲核對具體前置與任務。'],start:'2026-12-18T10:00',end:'2027-03-04T07:59',inclusiveMinute:true,clock:'server',href:'/guide/aniimo-catching-guide',source:dec10},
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
