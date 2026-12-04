import type { LaunchGuideBlock as B } from './launch-guides';

export type PlayerTaskBlock = B | { t: 'history'; c: string };
const copy = (locale: string) => (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

// Reuse sourced facts, but give each answer one home instead of stacking updates.
function section(blocks: B[], heading: string): B[] {
  const start = blocks.findIndex(b => b.t === 'h' && b.c === heading);
  if (start < 0) throw new Error(`Missing curated guide section: ${heading}`);
  const next = blocks.findIndex((b, i) => i > start && b.t === 'h');
  return blocks.slice(start, next < 0 ? undefined : next);
}

export function curateEggHeist(locale: string, base: B[], practical: B[], december: B[], november: B[], season: B[]): PlayerTaskBlock[] {
  const t = copy(locale);
  const mode = section(base, t('1. Select the ruleset', '1. 先选规则组', '1. 先選規則組'));
  const finish = section(base, t('2. Understand the Giga-Egg finish condition', '2. 理解 Giga-Egg 终局判定', '2. 理解 Giga-Egg 終局判定'));
  const recovery = section(base, t('3. PVE recovery and collection checks', '3. PVE 恢复与收集检查', '3. PVE 恢復與收集檢查'));
  const equipment = section(november, t('Fair PVP: which equipment effects still matter?', '公平 PVP：哪些装备效果仍然生效？', '公平 PVP：哪些裝備效果仍然生效？'));
  const rewards = section(base, t('November 17 rewards: collectible choice or blind box?', '11月17日奖励：自选收藏品还是盲盒？', '11月17日獎勵：自選收藏品還是盲盒？'));
  const handling = section(base, t('Giga-Egg handling: separate delivered changes from plans', 'Giga-Egg 操作：区分已列调整与后续计划', 'Giga-Egg 操作：區分已列調整與後續計畫'));
  const oldFixHeading = t('Dated fixes: match a remaining symptom', '历史修复：按仍存在的症状排查', '歷史修正：按仍存在的症狀排查');
  const historyStart = base.findIndex(b => b.t === 'h' && b.c === oldFixHeading);
  if (historyStart < 0) throw new Error('Missing Egg Heist history boundary');
  return [
    ...mode,
    { t: 'h', c: t('2. Choose the target before spending a ticket', '2. 用门票前先选目标', '2. 用門票前先選目標') },
    { t: 'p', c: t('Choose one main goal: a hatchable egg, a missing collectible, or rank progress. Compare the selected difficulty’s reward preview and completion requirements. Rank entry, ticket cost and points are separate checks; playing with a lower-rank friend does not establish the points you will receive.', '先选一个主要目标：可孵化的蛋、缺少的藏品，或段位进度。对照所选难度的奖励预览和完成条件；组队准入、门票消耗和段位积分分别核对，与低段位朋友组队不能证明结算会获得多少积分。', '先選一個主要目標：可孵化的蛋、缺少的藏品，或段位進度。對照所選難度的獎勵預覽和完成條件；組隊准入、門票消耗和段位積分分別核對，與低段位朋友組隊不能證明結算會取得多少積分。') },
    ...december.slice(1),
    // Keep the exact rate-up scope once, beside the missing-item decision.
    {t:'p',c:t('The older November 26 notice gives +100% common/prized chest and Umbral collectible rates in Team Mode, not a guaranteed missing item. For your last run, the newer December 3 notice closes Egg Heist at December 10 06:30 UTC+8 / December 9 22:30 UTC+0 / 18:30 UTC−4; do not use the older rate-up end as permission to play after closure.','旧11月26日公告列Team Mode宝箱及Umbral普通／珍贵藏品掉率＋100%，不保证补缺；最后一局按新12月3日公告的北京时间12月10日06:30／欧洲12月9日22:30／美洲18:30关闭，不把旧加成截止当作关闭后仍可游玩的依据。','舊11月26日公告列Team Mode寶箱及Umbral普通／珍貴藏品掉率＋100%，不保證補缺；最後一局按新12月3日公告的北京時間12月10日06:30／歐洲12月9日22:30／美洲18:30關閉，不把舊加成截止當作關閉後仍可遊玩的依據。')},
    { t: 'h', c: t('3. Prepare equipment, recovery and a stopping point', '3. 准备装备、恢复资源和停止条件', '3. 準備裝備、恢復資源和停止條件') },
    ...equipment.filter(b => b.t === 'table'),
    { t: 'p', c: t('For PVE / Chaos, agree on the required objective, displayed time limit, keys and recovery budget before entering. Before an optional room, compare the remaining time and resources with that objective. An unknown reward is not guaranteed progress; no fastest Sanctum route or universal loadout has been tested here.', 'PVE／Chaos 入场前与队友约定必须完成的目标、面板时限、钥匙和恢复资源预算。进可选房间前，对照剩余时间与资源能否支撑原目标；未知奖励不计为必得进度。本站未实测最快 Sanctum 路线或通用配装。', 'PVE／Chaos 入場前與隊友約定必須完成的目標、面板時限、鑰匙和恢復資源預算。進可選房間前，對照剩餘時間與資源能否支撐原目標；未知獎勵不計為必得進度。本站未實測最快 Sanctum 路線或通用配裝。') },
    ...recovery.filter(b => b.t === 'li'),
    { t: 'p', c: t('In fair PVP, maintain Twine to build activation. At 100% or match end, the current Twine owner’s team wins; an earlier activation lead is not a secured win. November 17 limits Giga-Egg jumping and adds slight knockback when hit, so check current control rather than relying on an old jump route.', '公平 PVP 中维持 Twine 累积激活值；达到100%或比赛结束时，以当前 Twine 归属队伍判胜，前期领先不等于已赢。11月17日已列限制 Giga-Egg 跳跃、受击轻微击退，应重新确认操控，不直接沿用旧跳跃路线。', '公平 PVP 中維持 Twine 累積啟用值；達到100%或比賽結束時，以目前 Twine 歸屬隊伍判勝，前期領先不等於已贏。11月17日已列限制 Giga-Egg 跳躍、受擊輕微擊退，應重新確認操控，不直接沿用舊跳躍路線。') },
    { t: 'h', c: t('4. Check settlement, then claim the right reward', '4. 先查结算，再核对领取', '4. 先查結算，再核對領取') },
    { t: 'p', c: t('Fair PVP: each winning member receives one Giga-Egg, guaranteeing an Umbral Egg with a small chance of a Prismana Egg. Teams meeting an activation threshold can receive a Chest. The notice gives no numeric Prismana rate, Chest threshold or guaranteed collectible; do not apply these rewards to every PVE difficulty.', '公平 PVP：胜队每人1枚 Giga-Egg，保证 Umbral Egg，并有小概率 Prismana Egg；达到一定激活值的队伍可得 Chest。公告未给 Prismana 数值掉率、Chest 阈值或藏品保底，不将此奖励套用到所有 PVE 难度。', '公平 PVP：勝隊每人1枚 Giga-Egg，保證 Umbral Egg，並有小機率 Prismana Egg；達到一定啟用值的隊伍可得 Chest。公告未給 Prismana 數值掉率、Chest 門檻或藏品保底，不將此獎勵套用到所有 PVE 難度。') },
    ...rewards.slice(1),
    ...recovery.filter(b => b.t === 'p' || b.t === 'link'),
    { t: 'h', c: t('5. Diagnose the symptom before another run', '5. 再开一局前按症状排查', '5. 再開一局前按症狀排查') },
    {t:'p',c:t('December 1 rolling fix: fewer guards spawn when uncovering a Prismatic Ancient Relic in a Sanctum. November 27 also fixes incorrect mode messages. No exact guard count, location-specific drop chance or faster-run result is published; retry the exact symptom on the updated client rather than assuming a new guaranteed route.','12月1日滚动调整：Sanctum揭开Prismatic Ancient Relic时守卫减少；11月27日另修复玩法错误提示。未给具体守卫数、房间掉率或速刷结果，更新后按具体症状复测，不据此推定新保底路线。','12月1日滾動調整：Sanctum揭開Prismatic Ancient Relic時守衛減少；11月27日另修正玩法錯誤提示。未給具體守衛數、房間掉率或速刷結果，更新後按具體症狀複測，不據此推定新保底路線。')},
    { t: 'table', head: [t('Symptom', '症状', '症狀'), t('Next useful check', '下一步检查', '下一步檢查')], rows: [
      [t('Cannot enter', '不能入场', '不能入場'), t('Compare the selected ruleset, everyone’s level/title, current opening window and displayed ticket cost. Do not use the Chaos gate for fair PVP.', '核对所选规则组、全员等级／称号、当前开放时段和门票消耗；不用 Chaos 门槛判断公平 PVP。', '核對所選規則組、全員等級／稱號、目前開放時段和門票消耗；不用 Chaos 門檻判斷公平 PVP。')],
      [t('Settlement egg missing', '结算蛋没找到', '結算蛋沒找到'), t('Match the result’s exact egg and check Inventory Warehouse first. Preserve result, server time and inventory evidence if still missing; repeating the match is not a verified repair.', '先按结算中的准确蛋名检查 Inventory Warehouse；仍缺失则保留结算、服务器时间和库存证据。重打一局不是已确认的修复办法。', '先按結算中的準確蛋名檢查 Inventory Warehouse；仍缺失則保留結算、伺服器時間和庫存證據。重打一局不是已確認的修正辦法。')],
      [t('Rank / stars did not change as expected', '段位／星级变化不符预期', '段位／星級變化不符預期'), t('Compare the selected difficulty and result breakdown. Loot value and entry permission do not establish the rank formula. Record party ranks and the actual before/after values.', '对照难度和结算明细；物资价值和允许入场不能证明段位公式。记录队员段位及实际前后数值。', '對照難度和結算明細；物資價值和允許入場不能證明段位公式。記錄隊員段位及實際前後數值。')],
      [t('Door, Twine or control issue', '门、Twine或操控异常', '門、Twine或操控異常'), t('Update/restart, then reproduce the exact action once. Compare the dated fixes below; capture mode, difficulty, version and trigger if it persists. Historical fixes do not prove every similar symptom is resolved.', '更新重启后复测一次具体操作，对照下方历史修复；仍复现则记录模式、难度、版本与触发步骤。旧修复不能证明全部相似症状均已解决。', '更新重啟後複測一次具體操作，對照下方歷史修正；仍重現則記錄模式、難度、版本與觸發步驟。舊修正不能證明全部相似症狀均已解決。')],
    ] },
    { t: 'link', href: '/guide/aniimo-launch-checklist-known-issues', c: t('Prepare a useful official-support report', '整理可供官方排查的反馈', '整理可供官方排查的回報') },
    ...season,
    ...november.filter(b => b.t === 'link'),
    { t: 'quote', c: t('This is a curated reading workflow based on the dated official sources below, not a gameplay test. Exact item pools, numeric collectible rates, cross-rank scoring remain unverified; named S2 carryover now follows the December 3 notice.', '本页按下列有日期的官方来源整理操作顺序，不是实机测试；完整物品池、藏品数值掉率、跨段计分仍未核验；已点名的S2继承按12月3日公告。', '本頁按下列有日期的官方來源整理操作順序，不是實機測試；完整物品池、藏品數值掉率、跨段計分仍未核驗；已點名的S2繼承按12月3日公告。') },
    { t: 'history', c: t('Dated patches and older developer guidance', '历史补丁与较早开发者说明', '歷史補丁與較早開發者說明') },
    ...finish.slice(1, -1),
    ...handling,
    ...base.slice(historyStart + 1),
    ...practical,
  ];
}

export function getExperienceTriage(locale: string): B[] {
  const t = copy(locale);
  return [
    { t: 'h', c: t('EXP stopped: first identify the progress bar', '经验不涨：先确认是哪条进度', '經驗不漲：先確認是哪條進度') },
    { t: 'p', c: t('Read the exact panel name before repeating a farm or spending an item. Character EXP, an Aniimo’s level, title promotion, Companion Handbook EXP and individual Affinity have different rules. A limit in one system is not evidence of a limit in another.', '先读准确面板名称，再决定是否继续刷或消耗道具。角色经验、伊莫等级、称号晋升、伙伴手册经验和个体 Affinity 属于不同规则；一项受限不能证明其他系统也有相同上限。', '先讀準確面板名稱，再決定是否繼續刷或消耗道具。角色經驗、伊莫等級、稱號晉升、夥伴手冊經驗和個體 Affinity 屬於不同規則；一項受限不能證明其他系統也有相同上限。') },
    { t: 'table', head: [t('Which progress?', '哪条进度？', '哪條進度？'), t('Check before repeating', '重复操作前检查', '重複操作前檢查')], rows: [
      [t('Character EXP / level', '角色经验／等级', '角色經驗／等級'), t('Record current level, displayed cap and the source of the expected EXP. At level 65, check Trailblazer III for the announced 65→70 cap. These sources do not establish a universal daily character-EXP cap or a fastest farming route.', '记录当前等级、显示上限和预期经验来源。65级时核对 Trailblazer III 对应的65→70上限；这些来源没有确认角色通用每日经验上限或最快刷取路线。', '記錄目前等級、顯示上限和預期經驗來源。65級時核對 Trailblazer III 對應的65→70上限；這些來源沒有確認角色通用每日經驗上限或最快刷取路線。')],
      [t('Aniimo level / Ascension', '伊莫等级／Ascension', '伊莫等級／Ascension'), t('Select the exact individual. For 60→65 check Trailblazer II plus individual Ascension and its main-element Evolution Item; for 65→70 check Trailblazer III and the shown requirements. Opening a cap does not automatically level up the individual.', '选择准确个体。60→65核对 Trailblazer II、个体 Ascension 与主元素 Evolution Item；65→70核对 Trailblazer III 及面板要求。解锁上限不等于个体自动升级。', '選擇準確個體。60→65核對 Trailblazer II、個體 Ascension 與主元素 Evolution Item；65→70核對 Trailblazer III 及面板要求。解鎖上限不等於個體自動升級。')],
      [t('Title / story gate', '称号／剧情门槛', '稱號／劇情門檻'), t('Read the locked objective’s title and prerequisite story. Dr. Lewis contacts level-60+ characters for new assessments; reaching a level does not complete an assessment. Use the story/title checklist below; Potential Reset Card is not a promotion item.', '查看锁定目标要求的称号与前置剧情。角色60级以上由 Dr. Lewis 联系开启新考核，达到等级不等于通过考核。按下方剧情／称号清单排查，Potential Reset Card 不是晋升道具。', '查看鎖定目標要求的稱號與前置劇情。角色60級以上由 Dr. Lewis 聯絡開啟新考核，達到等級不等於通過考核。按下方劇情／稱號清單排查，Potential Reset Card 不是晉升道具。')],
      [t('Hypnyto Companion Handbook EXP', 'Hypnyto 伙伴手册经验', 'Hypnyto 夥伴手冊經驗'), t('Official rules explicitly say no weekly EXP cap. Check uncompleted weekly quests, available season quests and their prerequisites, then Institute Guide > Daily Activity. Each quest completes once; no available quest does not mean a weekly EXP cap. Check the handbook’s own end countdown.', '官方明确没有每周经验上限。检查未完成周任务、已开放赛季任务及前置，再查 Institute Guide > Daily Activity；每项任务仅完成一次。暂时没任务不等于碰到周经验上限，截止以本期手册倒计时为准。', '官方明確沒有每週經驗上限。檢查未完成週任務、已開放賽季任務及前置，再查 Institute Guide > Daily Activity；每項任務僅完成一次。暫時沒任務不等於碰到週經驗上限，截止以本期手冊倒數為準。')],
      [t('Individual Affinity, including Home placement', '个体 Affinity（含家园放置）', '個體 Affinity（含家園放置）'), t('Each Aniimo has daily and weekly Affinity gain limits. Compare the same individual and its limit display; exact caps/reset hours are not published in the November 12 notice. Do not apply the Handbook’s uncapped rule to Affinity or spend Star Up materials solely to test it.', '每只伊莫有每日、每周 Affinity 获得上限，核对同一个体及其上限显示。11月12日公告未给具体上限／重置时刻；不能把手册无周上限套到亲密度，也不只为排查而消耗升星材料。', '每隻伊莫有每日、每週 Affinity 獲得上限，核對同一個體及其上限顯示。11月12日公告未給具體上限／重設時刻；不能把手冊無週上限套到親密度，也不只為排查而消耗升星材料。')],
    ] },
    { t: 'p', c: t('If an eligible action still gives no progress, record the exact system, character title/level or Aniimo identity, before/after progress, task claim state, server time and client version. For Handbook catch-up, also note the target reward level and remaining quests; without a full EXP curve and remaining rewards, a guaranteed completion date cannot be calculated.', '符合条件的操作仍不涨时，记录系统名称、角色称号／等级或伊莫个体、前后进度、任务领取状态、服务器时间和客户端版本。手册补赶另记目标奖励等级与剩余任务；缺少完整经验曲线和剩余奖励量，不能保证何时做满。', '符合條件的操作仍不漲時，記錄系統名稱、角色稱號／等級或伊莫個體、前後進度、任務領取狀態、伺服器時間和客戶端版本。手冊補趕另記目標獎勵等級與剩餘任務；缺少完整經驗曲線和剩餘獎勵量，不能保證何時做滿。') },
    { t: 'link', href: '/guide/is-aniimo-free-to-play', c: t('Handbook reward tracks and server deadlines', '手册奖励轨道与各服截止', '手冊獎勵軌道與各服截止') },
    { t: 'link', href: '/guide/aniimo-rv-homeland-guide', c: t('Affinity activities and evidence limits', 'Affinity 活动方式与证据范围', 'Affinity 活動方式與證據範圍') },
    { t: 'link', href: 'https://www.aniimo.com/newslist/detail/100244', c: t('October 27 official growth / Handbook rules, reread December 2', '10月27日官方成长／手册规则，12月2日复核', '10月27日官方成長／手冊規則，12月2日複核') },
    { t: 'link', href: 'https://www.aniimo.com/newslist/detail/100298', c: t('November 9 notice for November 12: individual Affinity limits, reread December 2', '11月9日发布的11月12日公告：个体 Affinity 上限，12月2日复核', '11月9日發布的11月12日公告：個體 Affinity 上限，12月2日複核') },
  ];
}
