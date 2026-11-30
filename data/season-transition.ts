import type { LaunchGuide, LaunchGuideBlock as B } from './launch-guides';

const announcement = 'https://www.aniimo.com/newslist/detail/100342';
const reservation = 'https://www.aniimo.com/en/version-reservation?activity_entry_source=official';
const text = (locale: string) => (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

/** Source clocks are deliberately separate: S2 global cutoffs are not local-server resets. */
export const seasonTwoInstants = {
  registrationEnds: '2026-12-10T14:00:00+08:00',
  distributionStarts: '2026-12-10T19:00:00+08:00',
  distributionEnds: '2027-01-21T14:00:00+08:00',
} as const;

export function seasonTwoClock(instant: string, offset: number) {
  return new Date(Date.parse(instant) + offset * 3600000).toISOString().slice(0,16).replace('T',' ');
}
const clocks = (instant: string) => [8, 0, -4].map(offset => seasonTwoClock(instant, offset));

function registrationBlocks(locale: string): B[] {
  const t = text(locale);
  return [
    {t:'h', c:t('S2 registration and reward delivery: three different deadlines', 'S2预约与奖励到账：三种期限分开看', 'S2預約與獎勵到帳：三種期限分開看')},
    {t:'table', head:[t('Step', '阶段', '階段'), 'UTC+8', 'UTC+0', 'UTC−4'], rows:[
      [t('Registration closes', '预约截止', '預約截止'), ...clocks(seasonTwoInstants.registrationEnds)],
      [t('Distribution starts', '开始发放', '開始發放'), ...clocks(seasonTwoInstants.distributionStarts)],
      [t('Distribution ends', '发放截止', '發放截止'), ...clocks(seasonTwoInstants.distributionEnds)],
    ]},
    {t:'p', c:t('These rows are conversions of the same global instants in the reservation rules, not three independent server-local cutoffs. The announcement dates S2 to December 10; 19:00 UTC+8 is the stated start of reward distribution, not a guarantee that maintenance ends or every account receives mail at that minute.', '以上每行是预约条款中同一全球时刻的换算，不是三个服务器各自到点截止。公告确认S2于12月10日开启；19:00 UTC+8是奖励开始发放时间，不能据此保证维护结束时刻或所有账号在该分钟收到邮件。', '以上每行是預約條款中同一全球時刻的換算，不是三個伺服器各自到點截止。公告確認S2於12月10日開啟；19:00 UTC+8是獎勵開始發放時間，不能據此保證維護結束時刻或所有帳號在該分鐘收到郵件。')},
    {t:'h', c:t('How do I claim the S2 registration reward?', 'S2预约奖励怎么领取？', 'S2預約獎勵怎麼領取？')},
    {t:'p', c:t('Open the official S2 reservation page, sign in and complete version registration. Check the intended account and chosen character before confirming. The rules send rewards to that character’s in-game mailbox after the update. Claim the mail within its own 7-day expiry; the January distribution deadline does not keep an individual mail alive until January.', '打开官方S2预约页，登录并完成版本预约，确认前核对目标账号与选定角色。条款说明更新后奖励发往该角色游戏内邮箱；邮件有独立的7天有效期。发放期持续到1月，不代表某封邮件能一直留到1月再领。', '開啟官方S2預約頁，登入並完成版本預約，確認前核對目標帳號與選定角色。條款說明更新後獎勵發往該角色遊戲內信箱；郵件有獨立的7天有效期。發放期持續到1月，不代表某封郵件能一直留到1月再領。')},
    {t:'link',href:reservation,c:t('Open official S2 registration and Event Rules', '打开官方S2预约与 Event Rules', '開啟官方S2預約與 Event Rules')},
    {t:'h', c:t('No character yet, no mail, or the wrong account?', '没有角色、没收到邮件或账号不对怎么办？', '沒有角色、沒收到郵件或帳號不對怎麼辦？')},
    {t:'table',head:[t('Situation','情况','情況'),t('Next useful check','下一步核对','下一步核對')],rows:[
      [t('No character yet','尚未创建角色','尚未建立角色'),t('The rules require creating a character and claiming by January 21, 2027 (UTC+8); distribution ends at 14:00 that day. Still complete registration before December 10, 14:00 UTC+8. The later character deadline does not extend registration.', '条款要求在2027年1月21日（UTC+8）前建角并领取，当日14:00结束发放；仍应在12月10日14:00 UTC+8前完成预约。建角期限较晚不等于预约延长。','條款要求在2027年1月21日（UTC+8）前建角並領取，當日14:00結束發放；仍應在12月10日14:00 UTC+8前完成預約。建角期限較晚不等於預約延長。')],
      [t('No mail immediately after launch','开服后未立即收到邮件','開服後未立即收到郵件'),t('Delivery may be delayed by volume. Compare registration completion, chosen character and distribution window, then inspect that mailbox. No exact delivery SLA or universal resend policy is announced.', '官方提示大量发放可能延迟。核对预约完成状态、选定角色及发放窗口，再查对应邮箱；未公布精确到账时限或通用补发政策。','官方提示大量發放可能延遲。核對預約完成狀態、選定角色及發放視窗，再查對應信箱；未公布精確到帳時限或通用補發政策。')],
      [t('Character / account mismatch','角色／账号不符','角色／帳號不符'),t('Keep campaign name, registration confirmation, server, character and mail state for official private support. Do not unlink accounts to try to move a reward; reward transfer or cross-save entitlement is not established by these rules.', '保留活动名、预约确认、服务器、角色与邮件状态，交由官方私密支持核对。不要为迁移奖励先解绑账号；条款没有确认奖励转移或跨平台存档权益。','保留活動名、預約確認、伺服器、角色與郵件狀態，交由官方私密支援核對。不要為遷移獎勵先解綁帳號；條款沒有確認獎勵轉移或跨平台存檔權益。')],
    ]},
    {t:'p',c:t('The official page also contains a separate “Second Beta Rewards” section. Do not treat that label or September launch milestones as this S2 campaign’s eligibility or item list. We have not completed an account registration or verified personal delivery.', '官方页面还单列“Second Beta Rewards”。不要把这个栏目或9月首发里程碑当作本次S2预约的资格与道具清单。本站没有代预约或验证个人到账。','官方頁面還單列「Second Beta Rewards」。不要把這個欄目或9月首發里程碑當作本次S2預約的資格與道具清單。本站沒有代預約或驗證個人到帳。')},
  ];
}

function previewBlocks(locale: string): B[] {
  const t = text(locale);
  return [
    {t:'h',c:t('December 10 S2: what is announced, and what should I prepare?', '12月10日S2：已公布什么，现在准备什么？', '12月10日S2：已公布什麼，現在準備什麼？')},
    {t:'p',c:t('The November 27 announcement names Season 2 “Echoes of the Singing Sea” for December 10. Its reservation page is a preview, even where promotional text says “now open.” The following are announced content, not content we verified playable on November 30.', '11月27日公告确认S2“Echoes of the Singing Sea”于12月10日开启。预约页属于预告，即使宣传文案写“现已开放”，也不能视为11月30日已可游玩。下表是已公布内容，不是本站实机验证。','11月27日公告確認S2「Echoes of the Singing Sea」於12月10日開啟。預約頁屬於預告，即使宣傳文案寫「現已開放」，也不能視為11月30日已可遊玩。下表是已公布內容，不是本站實機驗證。')},
    {t:'table',head:[t('Announced content','已公布内容','已公布內容'),t('Practical preparation / boundary','现在可做与证据边界','現在可做與證據邊界')],rows:[
      [t('69 new Aniimo; Tempestra; event-limited Frostwingel, Conchkid and Prismana Malevsera','预告69只新伊莫；Tempestra；活动限定 Frostwingel、Conchkid、Prismana Malevsera','預告69隻新伊莫；Tempestra；活動限定 Frostwingel、Conchkid、Prismana Malevsera'),t('Make a collection watchlist. The preview does not provide a complete 69-entry roster, stats, offering materials or encounter coordinates; do not spend based on guessed builds. Tempestra is presented as Legendary, not a confirmed free registration grant.','可列收藏关注名单；预告未给完整69条名单、属性、供奉材料与遭遇坐标，不据猜测配装先消耗资源。Tempestra被介绍为Legendary，不是已确认的免费预约奖励。','可列收藏關注名單；預告未給完整69條名單、屬性、供奉材料與遭遇座標，不據猜測配裝先消耗資源。Tempestra被介紹為Legendary，不是已確認的免費預約獎勵。')],
      ['Sunset Shoals / Tidehaze Isle / Icewind Coast / Rimefrost Reach',t('Four named regions, plus A Joyful Gathering Place / An Ethereal Ode / Flames on the Icy Summit. Finish current progression goals; exact new-region level gates, prerequisites and routes await full rules.','预告四个区域及 A Joyful Gathering Place／An Ethereal Ode／Flames on the Icy Summit 剧情。可先处理现有成长目标；新区等级、前置与路线等待完整规则。','預告四個區域及 A Joyful Gathering Place／An Ethereal Ode／Flames on the Icy Summit 劇情。可先處理現有成長目標；新區等級、前置與路線等待完整規則。')],
      ['Operation: Egg Heist',t('New maps, collectibles and challenges announced. Audit S1 missing collectibles and claim state first; the preview gives no ticket, currency, rank or old-egg carryover rule.','预告新地图、藏品与挑战。先核对S1藏品缺项与领奖状态；预告没有给门票、货币、段位或旧蛋继承规则。','預告新地圖、藏品與挑戰。先核對S1藏品缺項與領獎狀態；預告沒有給門票、貨幣、段位或舊蛋繼承規則。')],
      ['Starfrost Wishes',t('Preview names a Starfrost - Shining Conchkid Egg, Sparkling Cube, avatars and profiles among event rewards. Wait for task gates, dates and claim conditions; these are not all registration rewards or an automatic login payout.','预告活动奖励包括 Starfrost - Shining Conchkid Egg、Sparkling Cube、头像与资料装饰。等待任务门槛、日期和领取条件，不能全部算作预约奖励或自动登录发放。','預告活動獎勵包括 Starfrost - Shining Conchkid Egg、Sparkling Cube、頭像與資料裝飾。等待任務門檻、日期和領取條件，不能全部算作預約獎勵或自動登入發放。')],
      ['Starfrost Carols · Frostpine / Gingerkin',t('Home preview names seasonal crops, a Starfrost Tree prepared with Park neighbors, furniture and vehicles. Check the new event panel before buying or planting; October crop bonuses and November contribution ratios are not confirmed S2 formulas.','家园预告季节作物、与Park邻居共同准备的Starfrost Tree、家具和载具。购买或种植前等新活动面板；10月作物加成和11月贡献倍率不能直接当S2公式。','家園預告季節作物、與Park鄰居共同準備的Starfrost Tree、家具和載具。購買或種植前等新活動面板；10月作物加成和11月貢獻倍率不能直接當S2公式。')],
    ]},
    {t:'link',href:'/guide/aniimo-pre-registration',c:t('S2 registration, chosen character and 7-day mail expiry','查看S2预约、选定角色与7天邮件期限','查看S2預約、選定角色與7天郵件期限')},
    {t:'link',href:announcement,c:t('Official S2 announcement — November 27; checked November 30','官方S2公告：11月27日发布，11月30日核对','官方S2公告：11月27日發布，11月30日核對')},
    {t:'link',href:reservation,c:t('Official preview tabs and Event Rules — checked November 30','官方预告各栏目与 Event Rules：11月30日核对','官方預告各欄目與 Event Rules：11月30日核對')},
  ];
}

export function applySeasonTransition(locale: string, slug: string, base: LaunchGuide | undefined): LaunchGuide | undefined {
  if (!base) return base;
  const t = text(locale);
  if (slug === 'aniimo-pre-registration') return {
    title:t('Aniimo S2 Pre-Registration: Deadline, Character & Mail Rewards','伊莫S2预约：截止时间、角色选择与邮件领奖','伊莫S2預約：截止時間、角色選擇與郵件領獎'),
    subtitle:t('Register by December 10, 14:00 UTC+8; separate distribution dates from each mail’s 7-day expiry.','12月10日14:00 UTC+8前预约，区分奖励发放期与每封邮件的7天有效期。','12月10日14:00 UTC+8前預約，區分獎勵發放期與每封郵件的7天有效期。'),
    tag:t('S2 registration','S2预约','S2預約'),
    lead:t('S2 version registration is open under the November 27 official rules. It is a new campaign, distinct from September launch and beta rewards. Register on the official page, verify the chosen character, then claim its in-game mail within 7 days of that mail.','依据11月27日官方规则，S2版本预约已开启。这是独立于9月首发和测试奖励的新活动。先在官方页面预约并核对选定角色，再按该角色收到邮件的7天有效期领取。','依據11月27日官方規則，S2版本預約已開啟。這是獨立於9月首發和測試獎勵的新活動。先在官方頁面預約並核對選定角色，再按該角色收到郵件的7天有效期領取。'),
    body:[...registrationBlocks(locale), {t:'link',href:announcement,c:t('Official November 27 announcement; rules checked November 30','官方11月27日公告；11月30日核对规则','官方11月27日公告；11月30日核對規則')}, ...base.body.filter(block => block.t !== 'quote')],
  };
  if (slug === 'aniimo-dev-dispatch-roadmap') return {...base,
    title:t('Aniimo S2 Preview & Roadmap: December 10 Preparation','伊莫S2预告与路线图：12月10日前准备清单','伊莫S2預告與路線圖：12月10日前準備清單'),
    subtitle:t('Confirmed S2 date, five preview topics and the remaining questions to check before spending resources.','S2日期、五类已公布内容，以及消耗资源前仍需确认的问题。','S2日期、五類已公布內容，以及消耗資源前仍需確認的問題。'),
    lead:t('S2 Echoes of the Singing Sea is announced for December 10. Use the current preview to plan collections, story and event tasks; keep historical developer plans below separate from confirmed live mechanics.','S2 Echoes of the Singing Sea 公告于12月10日开启。按当前预告规划收藏、剧情与活动任务；下方历史开发计划与已实装机制分开判断。','S2 Echoes of the Singing Sea 公告於12月10日開啟。按目前預告規劃收藏、劇情與活動任務；下方歷史開發計畫與已實裝機制分開判斷。'),
    body:[...previewBlocks(locale),...base.body]};
  return base;
}

export function getSeasonTransitionBlocks(locale: string, slug: string): B[] {
  const t = text(locale);
  const link = (href:string,c:string):B => ({t:'link',href,c});
  const roadmap = () => link('/guide/aniimo-dev-dispatch-roadmap',t('S2 preview: regions, Aniimo, winter and Home events','S2预告：区域、伊莫、冬季与家园活动','S2預告：區域、伊莫、冬季與家園活動'));
  const blocks: Record<string,B[]> = {
    'aniimo-prismana-event-tracker':[
      {t:'h',c:t('November 30 → December 10: choose the next deadline','11月30日至12月10日：按下一截止安排','11月30日至12月10日：按下一截止安排')},
      {t:'table',head:[t('Task / gate','任务／门槛','任務／門檻'),t('Announced end','公告截止','公告截止'),t('Useful action','优先操作','優先操作')],rows:[
        ['Carnival · Student I','12/01 12:00 · server',t('Claim event-page daily rewards and separately check Shop > Pack. Paid Starlight Echoes tiers use the same deadline; do not spend just to claim the free gift.','领取活动页每日奖励，另查 Shop > Pack。付费 Starlight Echoes 同时截止；免费礼包不要求为冲档位消费。','領取活動頁每日獎勵，另查 Shop > Pack。付費 Starlight Echoes 同時截止；免費禮包不要求為衝檔位消費。')],
        ['Home Shop','12/02 03:59 · server',t('Compare shortage, currency, price and remaining stock. No verified optimal basket.','按缺口、货币、价格和余量兑换，未核验最优购物篮。','按缺口、貨幣、價格和餘量兌換，未核驗最佳購物籃。')],
        [t('Photo / ecology phase 3','摄影／生态第三期','攝影／生態第三期'),'12/04 03:59 · server',t('Student II / I respectively. Match forms, reuse qualifying photos and compare unrecorded Index targets.','分别要求Student II／I；匹配形态，复用合格旧照片，优先比较Index未收录目标。','分別要求Student II／I；符合形態，重用合格舊照片，優先比較Index未收錄目標。')],
        ['Prismana ×4 · Student II','12/07 03:59 · server',t('Four-form return begins November 30 04:00: choose a missing form using the regional table below. This does not renew every weekend bonus.','11月30日04:00开始四形态返场，按下方地区表选缺项，不代表所有周末增益重置。','11月30日04:00開始四形態返場，按下方地區表選缺項，不代表所有週末增益重置。')],
        ['Glamour Star · Student II','12/04 04:00 → 12/11 03:59 · server',t('Upcoming phase 3: wait for the actual theme, then compare Aniimo and Accessories. Repeated entries are allowed but each reward is claimable once.', '第三期即将开始：等实际主题，再比较伊莫与Accessories；可重复参赛，但每项奖励只领一次。', '第三期即將開始：等實際主題，再比較伊莫與Accessories；可重複參賽，但每項獎勵只領一次。')],
        ['Tidal Treasures · Student I','12/10 03:59 · server',t('Check cumulative login days and already unlocked rewards. The 14-day track does not promise a new or returning account can complete it from November 30; no catch-up rule is verified.', '核对累计登录天数与已解锁奖励；14天奖励线不代表11月30日才开始的新／回归账号还能全领，未确认补签规则。', '核對累計登入天數與已解鎖獎勵；14天獎勵線不代表11月30日才開始的新／回歸帳號還能全領，未確認補簽規則。')],
        ['Companion Handbook','12/10 07:59 UTC+8 · global',t('December 9 23:59 UTC+0 / 19:59 UTC−4. Check level and claim state for each edition; free Standard does not include all Advanced rewards.', '欧洲12月9日23:59／美洲19:59；按版本核对等级和领奖状态，免费Standard不包含全部Advanced奖励。', '歐洲12月9日23:59／美洲19:59；按版本核對等級和領獎狀態，免費Standard不包含全部Advanced獎勵。')],
        ['Egg Heist Team Mode','12/09 23:59 · server',t('Specified collectible drop rates +100%; use the collection checklist, not an all-loot doubling assumption.','指定藏品掉率＋100%；按收藏清单补缺，不是全部战利品翻倍。','指定藏品掉率＋100%；按收藏清單補缺，不是全部戰利品翻倍。')],
        [t('S2 registration','S2预约','S2預約'),'12/10 14:00 UTC+8 · global',t('Complete version registration for the chosen character. This is one global cutoff, unlike the rows marked server.','为选定角色完成版本预约；这是全球统一截止，与标注server的各服时钟不同。','為選定角色完成版本預約；這是全球統一截止，與標註server的各服時鐘不同。')],
      ]},
      {t:'p',c:t('Server rows use Apac UTC+8 / Europe UTC+0 / Americas UTC−4. Carnival closes at Beijing December 1 12:00 / 20:00 / December 2 00:00 respectively. The Home Shop closes at Beijing December 2 03:59 / 11:59 / 15:59. A new season date does not cancel the separately announced Jaguaraun December 17 window. Whirlbite’s November 27 reset and Snapshots phase 3’s November 30 03:59 cutoff are historical once your server passes them; photo/ecology phase 3 is a separate activity.','server行按亚太UTC+8／欧洲UTC+0／美洲UTC−4。嘉年华换算北京时间分别12月1日12:00／20:00／12月2日00:00；家园商店为12月2日03:59／11:59／15:59。新赛季日期不自动取消Jaguaraun另列的12月17日窗口。Whirlbite的11月27日重置、Snapshots第三期的11月30日03:59在所在服过期后属于历史，不能混同仍在进行的摄影／生态第三期。','server行按亞太UTC+8／歐洲UTC+0／美洲UTC−4。嘉年華換算北京時間分別12月1日12:00／20:00／12月2日00:00；家園商店為12月2日03:59／11:59／15:59。新賽季日期不自動取消Jaguaraun另列的12月17日視窗。Whirlbite的11月27日重置、Snapshots第三期的11月30日03:59在所在服過期後屬於歷史，不能混同仍在進行的攝影／生態第三期。')},
      link('/guide/aniimo-pre-registration',t('S2 reservation and reward-mail checklist','S2预约与奖励邮件核对','S2預約與獎勵郵件核對')),
      link('/guide/aniimo-egg-heist',t('S1 collectible claim and S2 carryover limits','S1藏品领取与S2继承证据边界','S1藏品領取與S2繼承證據邊界')),
    ],
    'aniimo-egg-heist':[
      {t:'h',c:t('S1 collection closeout before S2: claim, compare, then decide','S2前的S1藏品收尾：先领奖，再比较缺项','S2前的S1藏品收尾：先領獎，再比較缺項')},
      {t:'table',head:[t('Check','核对项','核對項'),t('Decision','操作判断','操作判斷')],rows:[
        [t('200-star selection','200星自选','200星自選'),t('If eligible for the Egg Emperor 200-star gift, compare its actual list against missing S1 entries before choosing one. This is a rank reward, separate from random drops.','达到Egg Emperor 200星资格时，先将真实自选列表与S1缺项对照再选；这是段位奖励，与随机掉落分开。','達到Egg Emperor 200星資格時，先將真實自選清單與S1缺項對照再選；這是段位獎勵，與隨機掉落分開。')],
        [t('Random box / rate-up','盲盒／掉率加成','盲盒／掉率加成'),t('The weekly shop box requires Egg Emperor and is limited. Team Mode common/prized chest or Umbral collectible rates rise by 100% until December 9 23:59 per server; neither route guarantees the missing item.','每周商店盲盒要求Egg Emperor并限量；Team Mode宝箱或Umbral的普通／珍贵藏品掉率＋100%至各服12月9日23:59。两者都不保证缺项。','每週商店盲盒要求Egg Emperor並限量；Team Mode寶箱或Umbral的普通／珍貴藏品掉率＋100%至各服12月9日23:59。兩者都不保證缺項。')],
        [t('Save or spend for S2?','为S2留存还是消耗？','為S2留存還是消耗？'),t('The S2 preview confirms new maps, collectibles and challenges, but no persistence table for tickets, currencies, rank or existing eggs. Record balances and expiry tooltips; do not claim either guaranteed rollover or automatic deletion. Reruns are not a carryover policy.','S2预告确认新地图、藏品与挑战，但没有门票、货币、段位或已有蛋的保留表。记录余额与道具到期说明，不声称必定继承或自动清空；返场也不等于继承政策。','S2預告確認新地圖、藏品與挑戰，但沒有門票、貨幣、段位或已有蛋的保留表。記錄餘額與道具到期說明，不聲稱必定繼承或自動清空；返場也不等於繼承政策。')],
      ]},roadmap(),
    ],
    'aniimo-rv-homeland-guide':[
      {t:'h',c:t('Home handoff: finish November exchanges before planning Starfrost','家园交接：先处理11月兑换，再规划Starfrost','家園交接：先處理11月兌換，再規劃Starfrost')},
      {t:'p',c:t('Resource Exchange’s limited stock ends December 2 03:59 on each server. List your shortage, actual cost and remaining limit before exchanging. S2’s Starfrost Carols preview names Frostpine, Gingerkin, a Starfrost Tree with Park neighbors, seasonal furniture and vehicles. It does not establish crop timers, optimal layouts, Contribution ratios or whether every reward can be completed solo.','Resource Exchange限时库存于各服12月2日03:59结束；兑换前列实际缺口、成本和剩余限购。S2的Starfrost Carols预告Frostpine、Gingerkin、与Park邻居共同准备的Starfrost Tree、季节家具及载具，但没有给作物时长、最优布局、贡献倍率或所有奖励能否单人完成。','Resource Exchange限時庫存於各服12月2日03:59結束；兌換前列實際缺口、成本和剩餘限購。S2的Starfrost Carols預告Frostpine、Gingerkin、與Park鄰居共同準備的Starfrost Tree、季節家具及載具，但沒有給作物時長、最佳布局、貢獻倍率或所有獎勵能否單人完成。')},
      {t:'p',c:t('Keep November Nighttime Gathering’s personal track and 3× Comfort-to-Contribution explanation scoped to that event. Before the S2 event starts, check its entry requirement, crop source, personal versus Park tracks and claim deadlines rather than buying a guessed stockpile.','11月Nighttime Gathering的个人进度与Comfort转贡献3倍说明保留原活动范围。S2活动开始后，先核对入口门槛、种子来源、个人／Park进度和领奖期限，不按猜测囤货。','11月Nighttime Gathering的個人進度與Comfort轉貢獻3倍說明保留原活動範圍。S2活動開始後，先核對入口門檻、種子來源、個人／Park進度和領獎期限，不按猜測囤貨。')},roadmap(),
    ],
    'aniimo-harvest-gathering-farm-guide':[
      {t:'h',c:t('Winter farming preview: what changes, and what is still unknown?','冬季种植预告：已公布内容与开种前核对','冬季種植預告：已公布內容與開種前核對')},
      {t:'p',c:t('S2’s Starfrost Carols names Frostpine and Gingerkin as season-limited crops and a Park-neighbor Starfrost Tree activity. Treat this as a new event, not a rerun of October Harvest rules. Before planting, verify the live crop source, cost, growth timer, requested items, delivery destination and personal/Park reward tracks. The preview gives no yield multiplier, seed price, recipe or best field layout.','S2的Starfrost Carols点名季节作物Frostpine与Gingerkin，以及和Park邻居协作的Starfrost Tree活动。这是新活动，不套用10月丰收规则。种植前核对真实种子来源、成本、生长时间、需求物品、提交入口与个人／Park奖励线；预告未给产量倍率、种子价格、配方或最优田地布局。','S2的Starfrost Carols點名季節作物Frostpine與Gingerkin，以及和Park鄰居協作的Starfrost Tree活動。這是新活動，不套用10月豐收規則。種植前核對真實種子來源、成本、生長時間、需求物品、提交入口與個人／Park獎勵線；預告未給產量倍率、種子價格、配方或最佳田地布局。')},
      link('/guide/aniimo-rv-homeland-guide',t('Current Home exchanges and RV unlocks','当前家园兑换与RV解锁','目前家園兌換與RV解鎖')),roadmap(),
    ],
    'official-aniimo-dex-status':[
      {t:'h',c:t('S2 announces 69 new Aniimo; this is not 69 verified database records','S2预告69只新伊莫，不等于本站新增69条已核验记录','S2預告69隻新伊莫，不等於本站新增69條已核驗紀錄')},
      {t:'p',c:t('The official S2 page names Legendary Tempestra and event-limited Frostwingel, Conchkid and Prismana Malevsera. The “69 new Aniimo” headline is a preview count, not a complete Basic Form list. We cannot add it to this database’s count as a current full roster or assume each name is a separate Basic species. Stats, evolution, habitats, skill details and acquisition tasks need individual primary records before entering tools.','官方S2页面点名Legendary Tempestra，以及活动限定Frostwingel、Conchkid、Prismana Malevsera。“69只新伊莫”是预告总数，不是完整基础形态名单，不能直接加进本站统计当作当前全图鉴，也不能假设每个名字都是独立基础物种。属性、进化、栖息地、技能及获取任务需逐条一手资料，才能进入工具。','官方S2頁面點名Legendary Tempestra，以及活動限定Frostwingel、Conchkid、Prismana Malevsera。「69隻新伊莫」是預告總數，不是完整基礎形態名單，不能直接加進本站統計當作目前全圖鑑，也不能假設每個名字都是獨立基礎物種。屬性、進化、棲息地、技能及取得任務需逐條一手資料，才能進入工具。')},roadmap(),
    ],
    'is-aniimo-free-to-play':[
      {t:'h',c:t('Free claims before S2: which campaign am I claiming?','S2前免费领取：先确认是哪项活动','S2前免費領取：先確認是哪項活動')},
      {t:'p',c:t('Carnival ends December 1 at 12:00 on each server. Event-page daily rewards and the free Shop > Pack gift are separate from paid Starlight Echoes tiers; no spending is needed just to obtain that free pack. S2 version registration instead closes December 10, 14:00 UTC+8 globally and sends rewards to the chosen character after the update with a 7-day mail expiry. Do not mix either campaign with September launch or “Second Beta Rewards.”','嘉年华于各服12月1日12:00结束。活动页每日奖励、Shop > Pack免费礼包与付费Starlight Echoes档位分开；领取该免费礼包不需要为冲档消费。S2版本预约则在全球统一的12月10日14:00 UTC+8截止，更新后发往选定角色，邮件7天过期。两者都不要混同9月首发或“Second Beta Rewards”。','嘉年華於各服12月1日12:00結束。活動頁每日獎勵、Shop > Pack免費禮包與付費Starlight Echoes檔位分開；領取該免費禮包不需要為衝檔消費。S2版本預約則在全球統一的12月10日14:00 UTC+8截止，更新後發往選定角色，郵件7天過期。兩者都不要混同9月首發或「Second Beta Rewards」。')},
      {t:'h',c:t('Hypnyto Handbook before S2: claim the edition you actually own','S2前Hypnyto手册：按真实版本领取','S2前Hypnyto手冊：按真實版本領取')},
      {t:'p',c:t('The announced Handbook ends December 10 07:59 UTC+8 = December 9 23:59 UTC+0 = December 9 19:59 UTC−4. Compare level, unlocked rewards and claim state first. Standard is free and lists Hypnyto Egg, Random Perfect Aniimo Egg, Vein Essence, Sparkling Crystal and raising materials. Advanced needs separate activation and lists different rewards including Prismana Hypnyto Egg with Perfect Potential and Hypnyto Soul; Collector benefits are another tier. A listed edition reward is not proof that your current level unlocks it, and S2 registration is not a Handbook upgrade.', '公告手册截止为12月10日07:59 UTC+8＝12月9日23:59 UTC+0＝12月9日19:59 UTC−4。先核对等级、已解锁奖励及领取状态。免费Standard列有Hypnyto Egg、Random Perfect Aniimo Egg、Vein Essence、Sparkling Crystal与培养材料；Advanced需要另行激活，列有Prismana Hypnyto Egg with Perfect Potential与Hypnyto Soul等不同奖励，Collector又是另一档。版本清单不证明当前等级已解锁全部奖励，S2预约也不是手册升级。', '公告手冊截止為12月10日07:59 UTC+8＝12月9日23:59 UTC+0＝12月9日19:59 UTC−4。先核對等級、已解鎖獎勵及領取狀態。免費Standard列有Hypnyto Egg、Random Perfect Aniimo Egg、Vein Essence、Sparkling Crystal與培養材料；Advanced需要另行啟用，列有Prismana Hypnyto Egg with Perfect Potential與Hypnyto Soul等不同獎勵，Collector又是另一檔。版本清單不證明目前等級已解鎖全部獎勵，S2預約也不是手冊升級。')},
      link('https://www.aniimo.com/newslist/detail/100244',t('Official Handbook editions and deadline — rechecked November 30','官方手册版本与截止：11月30日复核','官方手冊版本與截止：11月30日複核')),
      link('/guide/aniimo-pre-registration',t('Registration and missing-mail checklist','预约与未到账核对清单','預約與未到帳核對清單')),
    ],
    'aniimo-launch-checklist-known-issues':[
      {t:'h',c:t('November 30 support triage: reward delivery is not a reset window','11月30日排查：奖励发放与重置窗口分开','11月30日排查：獎勵發放與重置視窗分開')},
      {t:'p',c:t('Whirlbite’s announced November 27 reset has elapsed on all three published server clocks; no extension is established. Gracewing has a separate global cutoff, December 10 20:00 UTC+0 = December 10 16:00 UTC−4 = December 11 04:00 UTC+8. S2 registration closes earlier on December 10 14:00 UTC+8. Check the correct individual’s eligibility and refund preview below; do not use one deadline for all three actions.','Whirlbite公告的11月27日重置在三个已公布服务器时钟均已到期，未确认延期。Gracewing另用全球统一截止：12月10日20:00 UTC+0＝12月10日16:00 UTC−4＝12月11日04:00 UTC+8。S2预约更早，在12月10日14:00 UTC+8截止。按下方说明核对个体资格及返还预览，不把三项操作套同一时间。','Whirlbite公告的11月27日重置在三個已公布伺服器時鐘均已到期，未確認延期。Gracewing另用全球統一截止：12月10日20:00 UTC+0＝12月10日16:00 UTC−4＝12月11日04:00 UTC+8。S2預約更早，在12月10日14:00 UTC+8截止。按下方說明核對個體資格及返還預覽，不把三項操作套同一時間。')},
      link('/guide/aniimo-pre-registration',t('S2 missing mail: chosen character, distribution and expiry','S2未到账：选定角色、发放期与邮件有效期','S2未到帳：選定角色、發放期與郵件有效期')),
    ],
  };
  const result = blocks[slug];
  return result ? [...result,link(reservation,t('S2 preview / rules checked November 30; announcement November 27','S2预告／规则11月30日核对；公告11月27日发布','S2預告／規則11月30日核對；公告11月27日發布'))] : [];
}
