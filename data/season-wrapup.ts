import type { LaunchGuideBlock as B } from './launch-guides';

export const wrapupGuideSlugs = ['aniimo-prismana-event-tracker','aniimo-egg-heist','aniimo-rv-homeland-guide','aniimo-harvest-gathering-farm-guide','is-aniimo-free-to-play','aniimo-holo-battle-interlink'] as const;
export function getSeasonWrapupBlocks(locale: string, slug: string): B[] {
  const t=(en:string,hans:string,hant:string)=>locale==='en'?en:locale==='zh-Hant'?hant:hans;
  const h=(en:string,hans:string,hant:string):B=>({t:'h',c:t(en,hans,hant)});
  const p=(en:string,hans:string,hant:string):B=>({t:'p',c:t(en,hans,hant)});
  const table=(rows:string[][]):B=>({t:'table',head:[t('Item / action','物品／操作','物品／操作'),t('Published handoff','公告交接规则','公告交接規則')],rows});
  const clock:B={t:'table',head:[t('Milestone','节点','節點'),'UTC+8','UTC+0','UTC−4'],rows:[
    [t('Egg Heist closes / rank settles','夺蛋关闭／段位结算','奪蛋關閉／段位結算'),'2026-12-10 06:30','2026-12-09 22:30','2026-12-09 18:30'],
    [t('S1 ends','S1结束','S1結束'),'2026-12-10 07:00','2026-12-09 23:00','2026-12-09 19:00'],
  ]};
  const source:B={t:'link',href:'https://www.aniimo.com/newslist/detail/100359',c:t('December 3 official S1 wrap-up — read December 4; overrides older closeout assumptions','12月3日官方S1收尾公告——12月4日核对，替代旧收尾推测','12月3日官方S1收尾公告——12月4日核對，替代舊收尾推測')};
  const rewards:B[]=[
    h('Claim now or wait for mail? The mode matters','现在领取还是等邮件？不同玩法分别看','現在領取還是等郵件？不同玩法分別看'),
    table([
      ['Holo-Battle Sim',t('Unclaimed previous-period rewards become unavailable at S1 end. Claim them before the screen closes; no automatic mail is promised.','S1结束后，上期未领奖励不再可得；界面关闭前领取，公告未承诺自动补发邮件。','S1結束後，上期未領獎勵不再可得；介面關閉前領取，公告未承諾自動補發郵件。')],
      ['Holo-Battle Interlink',t('Screen closes at S1 end and reopens in S2; unclaimed previous-period rewards are mailed. This is different from Sim.','S1结束界面关闭，S2重开；上期未领奖励通过邮件发放，与Sim不同。','S1結束介面關閉，S2重開；上期未領獎勵透過郵件發放，與Sim不同。')],
      [t('Companion Handbook / Season Achievement','伙伴手册／赛季成就','夥伴手冊／賽季成就'),t('Finish objectives by S1 end. Already qualified but unclaimed rewards are mailed; this does not complete unfinished objectives or grant unactivated paid-track rewards.','S1结束前完成目标；已达成但未领的奖励邮件发放，不替你补做未完成目标，也不等于获得未激活付费轨奖励。','S1結束前完成目標；已達成但未領的獎勵郵件發放，不替你補做未完成目標，也不等於取得未啟用付費軌獎勵。')],
      [t('Existing season mail','现有赛季邮件','現有賽季郵件'),t('Some S1 mail expires at season end. Open attached rewards before expiry; automatic settlement mail does not preserve every old message.','部分S1邮件在赛季结束时过期，请先领取附件；自动结算邮件不能保住所有旧邮件。','部分S1郵件在賽季結束時過期，請先領取附件；自動結算郵件不能保住所有舊郵件。')],
    ]),
  ];
  const home:B[]=[
    h('Home season handoff: keep, convert, finish or lose','家园赛季交接：保留、转换、完成或移除','家園賽季交接：保留、轉換、完成或移除'),
    table([
      ['Wonder Sugar Crystals',t('Convert into items exchangeable for next-season Mutated Crops; the notice does not publish a numeric conversion rate.','转为可兑换下赛季变异作物的物品，公告未给数值换算比例。','轉為可兌換下賽季變異作物的物品，公告未給數值換算比例。')],
      ['Magic Pumpkin Seeds / Memory Lanternfruit Seeds / Weird Jelly Beans',t('Convert to Home Coin at a stated-but-unspecified rate. Do not calculate proceeds from guessed rates.','按比例转为Home Coin，但公告未公布具体比例，不用猜测倍率计算收益。','按比例轉為Home Coin，但公告未公布具體比例，不用猜測倍率計算收益。')],
      [t('Obtained crops / Mutated Crops','已获得作物／变异作物','已取得作物／變異作物'),t('Carry over. Season-exclusive production already in progress can finish its current cycle, then stops; this is not permission to begin unlimited new cycles.','保留；已在生长或加工的赛季限定产品可完成当前周期，之后停止，不代表还能无限开启新周期。','保留；已在生長或加工的賽季限定產品可完成目前週期，之後停止，不代表還能無限開啟新週期。')],
      [t('Unsubmitted season orders','未提交赛季订单','未提交賽季訂單'),t('Removed after wrap-up. Compare actual readiness and required materials before spending just to finish an order.','收尾后移除；按实际完成条件和所需材料判断，不为清单盲目消耗资源。','收尾後移除；按實際完成條件和所需材料判斷，不為清單盲目消耗資源。')],
      ['Nighttime Gathering',t('Contribution and unclaimed event rewards are mailed. December 1 separately shortens the turn-in cooldown; it gives no exact new seconds.','贡献与未领活动奖励邮件发放；12月1日另列缩短交付冷却，未给新秒数。','貢獻與未領活動獎勵郵件發放；12月1日另列縮短交付冷卻，未給新秒數。')],
      ['Night of Wonders Set / Batshadow Pumpkin',t('Obtained furniture stays; the related exchanges close at S1 end. Redeem wanted furniture before closure; do not treat the earlier Resource Exchange window as the whole Home season.','已获得家具保留，相关兑换随S1结束关闭；想换的家具提前处理，不能把较早Resource Exchange截止当整个家园赛季结束。','已取得家具保留，相關兌換隨S1結束關閉；想換的家具提前處理，不能把較早Resource Exchange截止當整個家園賽季結束。')],
    ]),
    p('November 27 lists Fast-Growing Agave failing to mutate as fixed. It gives no new mutation rate or universal compensation; compare the exact crop and current client result before discarding seeds or restarting a production plan.','11月27日列出Fast-Growing Agave无法变异的修复，未给新变异率或通用补偿；先核对准确作物与当前版本结果，不为排查就丢弃种子或重做生产计划。','11月27日列出Fast-Growing Agave無法變異的修正，未給新變異率或通用補償；先核對準確作物與目前版本結果，不為排查就丟棄種子或重做生產計畫。'),
    p('No S2 crop growth times, recipe costs, contribution formula or optimal layout is established by this wrap-up. Preserve your inventory list and inspect the new event rules before planting for a new-season goal.','本收尾公告未给S2作物生长时间、配方费用、贡献公式或最优布局；保留库存清单，按新活动规则再为新目标种植。','本收尾公告未給S2作物生長時間、配方費用、貢獻公式或最佳布局；保留庫存清單，按新活動規則再為新目標種植。'),
    {t:'link',href:'https://www.aniimo.com/newslist/detail/100275',c:t('Current fixes: December 1 turn-in cooldown; November 27 Fast-Growing Agave mutation','近期修复：12月1日交付冷却、11月27日Fast-Growing Agave变异','近期修正：12月1日交付冷卻、11月27日Fast-Growing Agave變異')},
  ];
  let result:B[]=[];
  if(slug==='aniimo-prismana-event-tracker')result=[
    h('S1 final actions: the December 3 notice changes the old deadlines','S1最后操作：12月3日公告更新了旧截止','S1最後操作：12月3日公告更新了舊截止'),clock,
    p('Each row is one global instant. S2 opens after December 10 maintenance, with no exact completion hour supplied here. Do not plan the last Egg Heist run or Handbook action using the older 07:59 schedule; use the earlier explicit mode/season closure above. S2 registration at 14:00 UTC+8 remains a separate deadline.','每行均为同一全球瞬间。S2在12月10日维护后开放，本公告未给准确结束时刻；夺蛋最后一局和手册操作不要继续按旧07:59排期，应按上方更早的明确关闭时间。S2预约14:00 UTC+8仍是独立截止。','每行均為同一全球瞬間。S2在12月10日維護後開放，本公告未給準確結束時刻；奪蛋最後一局和手冊操作不要繼續按舊07:59排期，應按上方更早的明確關閉時間。S2預約14:00 UTC+8仍是獨立截止。'),
    ...rewards,{t:'link',href:'/guide/aniimo-egg-heist',c:t('Tickets, eggs, currency and rank: confirmed carryover','门票、旧蛋、货币与段位：已确认继承','門票、舊蛋、貨幣與段位：已確認繼承')},
  ];
  if(slug==='aniimo-egg-heist')result=[
    h('S2 carryover confirmed: sort assets before spending','S2继承已确认：消耗前先分清资产','S2繼承已確認：消耗前先分清資產'),clock,
    table([
      [t('Equipment, chips, keys and tickets','装备、芯片、钥匙和门票','裝備、晶片、鑰匙和門票'),t('Obtained items remain usable. No need to spend a ticket merely because S2 is approaching; expiry-specific tooltips still need checking.','已获得物品可继续使用，不必只因S2临近就消耗门票；个别道具有效期仍要核对提示。','已取得物品可繼續使用，不必只因S2臨近就消耗門票；個別道具有效期仍要核對提示。')],
      ['Eggshell Coin / Prismana Shell Shard',t('Carry over. Eggshell Coin can upgrade S2 Talents; carried shards can buy Mysterious Prismana Eggs. Do not extend this to every unnamed currency.','保留；Eggshell Coin可升级S2天赋，保留碎片可购买Mysterious Prismana Eggs；不能推广到所有未点名货币。','保留；Eggshell Coin可升級S2天賦，保留碎片可購買Mysterious Prismana Eggs；不能推廣到所有未點名貨幣。')],
      [t('Collectibles and Ancient Relics','藏品与Ancient Relics','藏品與Ancient Relics'),t('Keep and use/sell under S2 rules. S1 collectibles stop dropping in regular play; later limited events and an S3 permanent method are announced. Duplicate-to-box exchange is a later S2 update, not day-one access.','保留，按S2规则使用／出售。S1藏品不再常规掉落，公告后续限时活动及S3常驻途径；重复藏品换箱是S2后续更新，不能说首日可用。','保留，按S2規則使用／出售。S1藏品不再常規掉落，公告後續限時活動及S3常駐途徑；重複藏品換箱是S2後續更新，不能說首日可用。')],
      [t('Collectible blind/selection boxes','藏品盲盒／自选箱','藏品盲盒／自選箱'),t('Carry over and can open, but S1 boxes do not contain newly added S2 collectibles. Saving a S1 box does not expand that pool.','保留并可开启，但S1箱不含S2新增藏品；囤S1箱不能扩充这类奖励池。','保留並可開啟，但S1箱不含S2新增藏品；囤S1箱不能擴充這類獎勵池。')],
      ['Umbral Aniimo Eggs / Mysterious Prismana Eggs / Mystery Egg Boxes',t('Carry over and can yield S1/S2 Aniimo excluding season exclusives. These are not collectible boxes; do not extend this pool rule to every unnamed egg.','保留，可获得S1／S2伊莫但排除赛季限定；与藏品箱不同，不能推广到所有未点名蛋。','保留，可取得S1／S2伊莫但排除賽季限定；與藏品箱不同，不能推廣到所有未點名蛋。')],
      [t('Talents and upgrade materials','天赋与升级材料','天賦與升級材料'),t('All S1 Talents reset. Old Blue/Purple/Gold Essence and Honeyglow Starine stay sellable; S2 Talents use appropriate new-season materials plus Eggshell Coin.','S1天赋全部重置；旧Blue／Purple／Gold Essence与Honeyglow Starine保留并可卖，但S2升级须用对应新赛季材料及Eggshell Coin。','S1天賦全部重設；舊Blue／Purple／Gold Essence與Honeyglow Starine保留並可賣，但S2升級須用對應新賽季材料及Eggshell Coin。')],
    ]),
    h('Final S1 rank maps to a new starting rank','S1最终段位对应S2起始段位','S1最終段位對應S2起始段位'),
    {t:'table',head:['S1','S2'],rows:[['Pro Egg Snatcher I–IV / Rising Egg Scout I–III / Rookie Egg Hunter I–III','Rookie Egg Hunter III'],['Expert Egg Raider I–V / Elite Egg Seeker I–IV','Rising Egg Scout III'],['Egg Emperor / Egg Heist Master I–V','Pro Egg Snatcher IV']]},
    p('Already qualified, unclaimed S1 rank rewards are mailed after the update. S2 adds Season Record. Team Mode keeps existing maps with S2 loot and adds new content; fair PVP ends this test round and closes. No full-release date is supplied.','已达成但未领的S1段位奖励更新后邮件发放，S2增加Season Record。Team Mode保留旧地图并掉S2物资，另增新内容；公平PVP本轮测试结束关闭，未给正式重开日期。','已達成但未領的S1段位獎勵更新後郵件發放，S2增加Season Record。Team Mode保留舊地圖並掉S2物資，另增新內容；公平PVP本輪測試結束關閉，未給正式重開日期。'),
  ];
  if(slug==='aniimo-rv-homeland-guide'||slug==='aniimo-harvest-gathering-farm-guide')result=[clock,...home];
  if(slug==='aniimo-holo-battle-interlink')result=[h('Before S1 closes: Sim and Interlink have different reward handling','S1结束前：Sim与Interlink未领奖励处理不同','S1結束前：Sim與Interlink未領獎勵處理不同'),clock,...rewards];
  if(slug==='is-aniimo-free-to-play')result=[
    h('Season-end reward budget: claim, convert or keep','赛季末奖励预算：领取、转换或保留','賽季末獎勵預算：領取、轉換或保留'),clock,...rewards,
    table([
      ['Windchaser Stamps',t('Unused stamps automatically convert 1:2000 to Credits by mail at S2 start. Wisptis Scythe leaves the Stamp Shop at S1 end; no return date is given. Compare wanted stock before closure, not a generic spend-everything rule.','S2开始时未用印章按1:2000转Credits并邮件发放；Wisptis Scythe随S1结束下架，未给返场日。先看需要的库存，不是笼统要求全部花光。','S2開始時未用印章按1:2000轉Credits並郵件發放；Wisptis Scythe隨S1結束下架，未給返場日。先看需要的庫存，不是籠統要求全部花光。')],
      [t('Unactivated Advanced / Collector items','未激活Advanced／Collector道具','未啟用Advanced／Collector道具'),t('Purchased or gifted unused activation items stay in Inventory, do not expire and remain usable in the new version. This does not preserve old Handbook EXP or unlock rewards for an edition you never activated.','已购买或受赠但未用的激活道具保留在库存、不过期，可在新版本使用；不代表旧手册经验保留，也不让未激活版本自动获得奖励。','已購買或受贈但未用的啟用道具保留在庫存、不過期，可在新版本使用；不代表舊手冊經驗保留，也不讓未啟用版本自動取得獎勵。')],
    ]),
  ];
  return result.length?[...result,source,{t:'link',href:'https://www.aniimo.com/en/version-reservation?activity_entry_source=official',c:t('Official S2 registration remains a separate action','官方S2预约仍为独立操作','官方S2預約仍為獨立操作')}]:[];
}

export function getCurrentFixBlocks(locale:string,slug:string):B[]{
 const t=(en:string,hans:string,hant:string)=>locale==='en'?en:locale==='zh-Hant'?hant:hans;
 if(slug!=='aniimo-launch-checklist-known-issues')return[];
 return[
  {t:'h',c:t('December 1 and November 27: match the exact corrected symptom','12月1日与11月27日：按具体修复症状复查','12月1日與11月27日：按具體修正症狀複查')},
  {t:'table',head:[t('Date / symptom','日期／症状','日期／症狀'),t('Announced scope and next check','公告范围与下一步','公告範圍與下一步')],rows:[
   ['12/01 · Song of Memory / Jack',t('Sometimes unable to interact with Jack is listed as fixed. Retry the same quest step after updating; record quest, action and version if it persists.','列出有时无法与Jack互动的修复；更新后复测同一步，仍失败记录任务、动作与版本。','列出有時無法與Jack互動的修正；更新後複測同一步，仍失敗記錄任務、動作與版本。')],
   ['12/01 · Lumin Marking: Dragon’s Vision',t('Completion failure is listed as fixed; do not treat this as every map-marker issue being resolved.','列出无法完成的修复，不代表所有地图标记异常均已解决。','列出無法完成的修正，不代表所有地圖標記異常均已解決。')],
   ['11/27 · Return to Idyll',t('Double-Cost Ticket (7 Days) from Daily Quests and Daily Quest refresh errors are listed as fixed. Compare the exact item and quest state; no compensation or universal refund promised.','列出Daily Quests所获Double-Cost Ticket (7 Days)无法使用及日常刷新异常的修复；核对准确道具与任务状态，未承诺补偿或通用退款。','列出Daily Quests所獲Double-Cost Ticket (7 Days)無法使用及日常重新整理異常的修正；核對準確道具與任務狀態，未承諾補償或通用退款。')],
   ['11/27 · Fast-Growing Agave / survey rewards',t('Agave failing to mutate and some Pathfinders unable to claim survey rewards are named. No mutation chance, universal lost-reward resend or extra claim period is given.','点名Agave无法变异及部分玩家无法领取调查奖励；未给变异概率、通用补发或额外领奖期。','點名Agave無法變異及部分玩家無法領取調查獎勵；未給變異機率、通用補發或額外領獎期。')],
   ['12/01 · Egg Heist / Nighttime Gathering',t('Fewer guards when uncovering a Prismatic Ancient Relic in a Sanctum; shorter turn-in cooldown. No exact guard count, timer or faster-farm result is established.','Sanctum揭开Prismatic Ancient Relic时守卫减少，Nighttime Gathering交付冷却缩短；未给守卫数量、秒数或速刷收益。','Sanctum揭開Prismatic Ancient Relic時守衛減少，Nighttime Gathering交付冷卻縮短；未給守衛數量、秒數或速刷收益。')],
  ]},
  {t:'p',c:t('Official rolling log published/updated December 2, with December 1 and November 27 body sections; read December 4. These are announcement claims, not our client tests or a live list of every remaining bug. Preserve the exact item/quest, server time, version and before/after evidence for unresolved reports.','滚动日志页面日期12月2日，正文按12月1日／11月27日分段，12月4日核对。以上是公告修复范围，不是本站客户端实测或完整实时故障清单；仍异常请保留准确道具／任务、服务器时间、版本和前后证据。','滾動日誌頁面日期12月2日，正文按12月1日／11月27日分段，12月4日核對。以上是公告修正範圍，不是本站用戶端實測或完整即時故障清單；仍異常請保留準確道具／任務、伺服器時間、版本和前後證據。')},
  {t:'link',href:'https://www.aniimo.com/newslist/detail/100275',c:t('Current official rolling log — checked December 4','官方滚动修复日志——12月4日核对','官方滾動修正日誌——12月4日核對')},
 ];
}
