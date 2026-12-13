import type { LaunchGuide, LaunchGuideBlock as B } from '@/data/launch-guides';

export function getS2FeaturedAniimoGuide(locale: string): LaunchGuide {
  const t = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  const h = (en: string, hans: string, hant: string): B => ({ t: 'h', c: t(en, hans, hant) });
  const p = (en: string, hans: string, hant: string): B => ({ t: 'p', c: t(en, hans, hant) });
  const li = (en: string, hans: string, hant: string): B => ({ t: 'li', c: t(en, hans, hant) });
  const link = (href: string, en: string, hans: string, hant: string): B => ({
    t: 'link',
    href,
    c: t(en, hans, hant),
  });

  return {
    title: t(
      'Season 2 Featured Aniimo: Frostwingel, Malevsera, Conchkid & Tempestra',
      'Season 2 焦点伊莫全解析：Frostwingel、Malevsera、Conchkid 与 Tempestra',
      'Season 2 焦點伊莫全解析：Frostwingel、Malevsera、Conchkid 與 Tempestra'
    ),
    subtitle: t(
      'Official Wiki attributes, combat roles, mobility abilities and S2 acquisition routes verified December 13, 2026.',
      '基于 2026 年 12 月 13 日核验的官方 Wiki 数值、战斗定位、移动能力与 S2 获取路径对照。',
      '基於 2026 年 12 月 13 日核驗的官方 Wiki 數值、戰鬥定位、移動能力與 S2 獲取路徑對照。'
    ),
    tag: t('S2 Spotlight', 'S2 焦点图鉴', 'S2 焦點圖鑑'),
    lead: t(
      'Season 2: Echoes of the Singing Sea introduces 69 new Aniimo additions and four Whisperwake Isles areas, with the official Wiki now listing 149 entries across 137 unique numbers. Below is a direct, evidence-backed comparison of the four headline S2 Aniimo—Frostwingel, Malevsera, Conchkid and Tempestra—based on their official Wiki pages and December S2 notices.',
      '《Season 2: Echoes of the Singing Sea》新增 69 项伊莫内容与 Whisperwake Isles 四大区域，官方 Wiki 索引已扩展至 149 条卡片（137 个独立编号）。以下依据 12 月 13 日直接核验的官方 Wiki 详情页与 S2 官方公告，完整对比四只核心焦点伊莫的数值、技能机制与获取途径。',
      '《Season 2: Echoes of the Singing Sea》新增 69 項伊莫內容與 Whisperwake Isles 四大區域，官方 Wiki 索引已擴展至 149 條卡片（137 個獨立編號）。以下依據 12 月 13 日直接核驗的官方 Wiki 詳情頁與 S2 官方公告，完整對比四隻核心焦點伊莫的數值、技能機制與獲取途徑。'
    ),
    body: [
      h(
        '1. Side-by-side comparison from official Wiki records',
        '1. 官方 Wiki 核心属性与定位横向对比',
        '1. 官方 Wiki 核心屬性與定位橫向對比'
      ),
      {
        t: 'table',
        head: [
          t('Aniimo (Wiki NO.)', '伊莫（Wiki 编号）', '伊莫（Wiki 編號）'),
          t('Element / Role', '元素 / 定位', '元素 / 定位'),
          t('Total (HP / BREAK / ATK / M.DEF / P.DEF / REGEN)', '总值（HP / BREAK / ATK / M.DEF / P.DEF / REGEN）', '總值（HP / BREAK / ATK / M.DEF / P.DEF / REGEN）'),
          t('Mobility / Habitat', '移动能力 / 栖息地', '移動能力 / 棲息地'),
          t('S2 Acquisition Route', 'S2 获取路径', 'S2 獲取路徑'),
        ],
        rows: [
          [
            'Frostwingel (NO.10008)',
            'Ice · DPS',
            '521 (93 / 50 / 129 / 89 / 60 / 100)',
            t('Fly Lv.2 · Habitat unlisted', 'Fly Lv.2 · 栖息地未列明', 'Fly Lv.2 · 棲息地未列明'),
            t(
              'Companion Handbook (Dec 10 – Jan 20; Advanced Edition grants Perfect Potential)',
              'Companion Handbook（12/10–1/20；高级版附带完美潜力）',
              'Companion Handbook（12/10–1/20；高級版附帶完美潛力）'
            ),
          ],
          [
            'Malevsera (NO.113)',
            'Ice · BREAK',
            '546 (99 / 106 / 84 / 98 / 70 / 89)',
            t('Mobility unlisted · Tidehaze Isle', '移动能力未列明 · Tidehaze Isle', '移動能力未列明 · Tidehaze Isle'),
            t(
              'Tidehaze Isle (Basic Form) & Season Achievement (Prismana Form, Dec 10 – Jan 20)',
              'Tidehaze Isle 栖息地（基础形态）与赛季成就（Prismana 形态，12/10–1/20）',
              'Tidehaze Isle 棲息地（基礎形態）與賽季成就（Prismana 形態，12/10–1/20）'
            ),
          ],
          [
            'Conchkid (NO.10009)',
            'Ice · Support',
            '523 (118 / 50 / 107 / 83 / 86 / 79)',
            t('Swim Lv.2 · Habitat unlisted', 'Swim Lv.2 · 栖息地未列明', 'Swim Lv.2 · 棲息地未列明'),
            t(
              'Starfrost Wishes (Dec 18 – Jan 20 · Starfrost - Shining Conchkid Egg)',
              'Starfrost Wishes（12/18–1/20 · 活动蛋奖励）',
              'Starfrost Wishes（12/18–1/20 · 活動蛋獎勵）'
            ),
          ],
          [
            'Tempestra (NO.10010 · Prismana)',
            'Water · DPS',
            '540 (110 / 60 / 130 / 77 / 60 / 103)',
            t('Swim Lv.3 · Habitat unlisted', 'Swim Lv.3 · 栖息地未列明', 'Swim Lv.3 · 棲息地未列明'),
            t(
              'Legendary Aniipod: Echoes of the Singing Sea (Dec 18 10:00 – Mar 4 07:59, Student I)',
              '传说活动「Echoes of the Singing Sea」（12/18 10:00 – 3/4 07:59，需 Student I）',
              '傳說活動「Echoes of the Singing Sea」（12/18 10:00 – 3/4 07:59，需 Student I）'
            ),
          ],
        ],
      },
      h(
        '2. Frostwingel (NO.10008): Ice DPS with Frostmark shields & Freeze control',
        '2. Frostwingel（NO.10008）：叠层护盾与冰冻控制的冰系主攻',
        '2. Frostwingel（NO.10008）：疊層護盾與冰凍控制的冰系主攻'
      ),
      p(
        'Frostwingel sits at 129 ATK and 100 REGEN with Fly Lv.2 mobility. Its trait Glacial Ward applies Frostmark on basic attacks (up to 30 stacks); skills detonate Frostmark and grant an 8s shield equal to 10% of ATK.',
        'Frostwingel 拥有 129 ATK 与 100 REGEN，并自带 Fly Lv.2 飞行能力。特性 Glacial Ward 在普攻命中时叠加 Frostmark（最高 30 层），释放技能可引爆标记并获得相当于 10% 攻击力的 8 秒护盾。',
        'Frostwingel 擁有 129 ATK 與 100 REGEN，並自帶 Fly Lv.2 飛行能力。特性 Glacial Ward 在普攻命中時疊加 Frostmark（最高 30 層），釋放技能可引爆標記並獲得相當於 10% 攻擊力的 8 秒護盾。'
      ),
      li(
        'Combat skills: Iceburst (Power 67, detonates 10 Frostscar stacks for 50% Might bonus area DMG), Whiteout (Power 110, 4s blizzard with 25% slow and 2.5s Freeze on first hit), Icicle Barrage (Power 60, +25% Ice Boost for 12s while firing spikes every 2s), and Chilling Light (Power 30, 12s Lockdown).',
        '战斗技能：Iceburst（威力 67，可引爆 10 层 Frostscar 造成 50% 额外范围伤）、Whiteout（威力 110，4 秒暴风雪附带 25% 减速与首次命中 2.5 秒【冰冻】）、Icicle Barrage（威力 60，12 秒 +25% 冰属性伤害并每 2 秒发射冰锥）、Chilling Light（威力 30，12 秒 Lockdown）。',
        '戰鬥技能：Iceburst（威力 67，可引爆 10 層 Frostscar 造成 50% 額外範圍傷）、Whiteout（威力 110，4 秒暴風雪附帶 25% 減速與首次命中 2.5 秒【冰凍】）、Icicle Barrage（威力 60，12 秒 +25% 冰屬性傷害並每 2 秒發射冰錐）、Chilling Light（威力 30，12 秒 Lockdown）。'
      ),
      li(
        'Innate Ultimate: Biting Squall (Power 170, Magic, 2s AoE with 50% slow and up to 10 Frostmark stacks). Note: Official Wiki shows 3 evolution slots (Lumin / Nova / Nova) without publishing pre-evolution names or wild habitats.',
        '先天技能：Biting Squall（威力 170，魔法伤害，2 秒范围攻击并减速 50%、最多叠加 10 层 Frostmark）。注意：Wiki 进化栏显示 Lumin / Nova / Nova 三阶槽位，但暂未公开前置形态名称与野外栖息地。',
        '先天技能：Biting Squall（威力 170，魔法傷害，2 秒範圍攻擊並減速 50%、最多疊加 10 層 Frostmark）。注意：Wiki 進化欄顯示 Lumin / Nova / Nova 三階槽位，但暫未公開前置形態名稱與野外棲息地。'
      ),
      h(
        '3. Malevsera (NO.113): High-BREAK Ice specialist & low-HP execution',
        '3. Malevsera（NO.113）：106 BREAK 破防手与低血线斩杀机制',
        '3. Malevsera（NO.113）：106 BREAK 破防手與低血線斬殺機制'
      ),
      p(
        'Malevsera has the highest stat total among the four (546, including 106 BREAK and 99 HP) and is the only one with a published S2 habitat on the Wiki: Tidehaze Isle. Its trait Vicious Streak grants up to +50% Break Efficiency based on missing HP (peaking at 50% HP).',
        'Malevsera 四维总值达 546（含 106 BREAK 与 99 HP），也是四只中唯一在官方 Wiki 明确列出 S2 栖息地的伊莫（Tidehaze Isle）。特性 Vicious Streak 会根据已损失生命值提供最高 50% 的破防效率加成（50% 血量时达到上限）。',
        'Malevsera 四維總值達 546（含 106 BREAK 與 99 HP），也是四隻中唯一在官方 Wiki 明確列出 S2 棲息地的伊莫（Tidehaze Isle）。特性 Vicious Streak 會根據已損失生命值提供最高 50% 的破防效率加成（50% 血量時達到上限）。'
      ),
      li(
        'Unmasked (Power 55, Physical): Enters Umbral state for +20% Ice Boost; casts above 50% HP consume 10% current HP (or shield first), synergizing directly with Vicious Streak. Ending Umbral deals AoE damage and grants a 7% Max HP shield.',
        'Unmasked（威力 55，物理）：进入 Umbral 状态获得 +20% 冰伤加成；血量高于 50% 时每次施法消耗 10% 当前生命（优先消耗护盾），主动与 Vicious Streak 联动；结束状态时造成范围伤害并获得 7% 最大生命护盾。',
        'Unmasked（威力 55，物理）：進入 Umbral 狀態獲得 +20% 冰傷加成；血量高於 50% 時每次施法消耗 10% 目前生命（優先消耗護盾），主動與 Vicious Streak 聯動；結束狀態時造成範圍傷害並獲得 7% 最大生命護盾。'
      ),
      li(
        'Fiend’s Verdict (Innate, Power 155, Physical): The final blow instantly finishes off targets below 10% HP (Alpha and Omega enemies are immune). Official Wiki lists both Basic Form and Seacliff/Prismana entries under NO.113, without a Mobility section.',
        'Fiend’s Verdict（先天大招，威力 155，物理）：最后一击可直接处决生命值低于 10% 的目标（Alpha 与 Omega 敌人免疫）。Wiki 在 NO.113 下同时列出了基础形态与 Seacliff/Prismana 形态，暂无移动能力条目。',
        'Fiend’s Verdict（先天大招，威力 155，物理）：最後一擊可直接處決生命值低於 10% 的目標（Alpha 與 Omega 敵人免疫）。Wiki 在 NO.113 下同時列出了基礎形態與 Seacliff/Prismana 形態，暫無移動能力條目。'
      ),
      h(
        '4. Conchkid (NO.10009): Shield-synergy Ice Support & healer',
        '4. Conchkid（NO.10009）：护盾联动治疗与全队冰伤增幅辅助',
        '4. Conchkid（NO.10009）：護盾聯動治療與全隊冰傷增幅輔助'
      ),
      p(
        'Conchkid brings 118 HP, Swim Lv.2 mobility, and two team-buff traits: Victory Cry (builds Fervor when allies lose HP 10 times, enhancing skills and granting an 8% Max HP shield) and Rallying Call (starts combat with 2 Momentum and regains Momentum whenever a party member gains a shield).',
        'Conchkid 拥有 118 高血量与 Swim Lv.2 游泳能力，具备双辅助特性：Victory Cry（全队累计掉血 10 次获得 Fervor 强化技能并套盾）与 Rallying Call（开局自带 2 层 Momentum，队友获得护盾时即可充能）。',
        'Conchkid 擁有 118 高血量與 Swim Lv.2 游泳能力，具備雙輔助特性：Victory Cry（全隊累計掉血 10 次獲得 Fervor 強化技能並套盾）與 Rallying Call（開局自帶 2 層 Momentum，隊友獲得護盾時即可充能）。'
      ),
      li(
        'Sound of Relief heals the entire team for 8% Max HP (13% at 2 Momentum), Sound the Charge adds +20% team Damage Amp for 20s (+16% Ice Boost at 2 Momentum), and Ultimate Winter’s Howl grants +16% team Ice Boost (+8% extra for shielded allies) for 30s—making Frostwingel + Malevsera + Conchkid a natural Ice-synergy trio on paper.',
        '技能组合：Sound of Relief 全队治疗 8% 最大生命（2 层 Momentum 提升至 13%）；Sound the Charge 提供 20 秒全队 +20% 伤害增幅（2 层 Momentum 额外加 16% 冰伤）；大招 Winter’s Howl 提供 30 秒 +16% 冰伤（带护盾队友再加 8%）。三者均带盾且吃冰伤加成，从纸面机制上天然契合。',
        '技能組合：Sound of Relief 全隊治療 8% 最大生命（2 層 Momentum 提升至 13%）；Sound the Charge 提供 20 秒全隊 +20% 傷害增幅（2 層 Momentum 額外加 16% 冰傷）；大招 Winter’s Howl 提供 30 秒 +16% 冰傷（帶護盾隊友再加 8%）。三者均帶盾且吃冰傷加成，從紙面機制上天然契合。'
      ),
      h(
        '5. Tempestra (NO.10010 · Prismana): Time-stop & Break-pause Water DPS',
        '5. Tempestra（NO.10010 · Prismana）：时停与延长 BREAK 窗口的水系核心',
        '5. Tempestra（NO.10010 · Prismana）：時停與延長 BREAK 視窗的水系核心'
      ),
      p(
        'Opening December 18 at 10:00 per server via Legendary Aniipod: Echoes of the Singing Sea (Student I), Tempestra features 130 ATK, 103 REGEN, Swim Lv.3 mobility, and trait Tidal Rhythm (fixed 20% Crit Rate, +40% Crit Damage).',
        'Tempestra 将于各服 12 月 18 日 10:00 随传说活动开启（需 Student I 前置）。Wiki 面板拥有 130 ATK、103 REGEN 与 Swim Lv.3 游泳能力，特性 Tidal Rhythm 锁定 20% 暴击率并附带 +40% 暴击伤害。',
        'Tempestra 將於各服 12 月 18 日 10:00 隨傳說活動開啟（需 Student I 前置）。Wiki 面板擁有 130 ATK、103 REGEN 與 Swim Lv.3 游泳能力，特性 Tidal Rhythm 鎖定 20% 暴擊率並附帶 +40% 暴擊傷害。'
      ),
      li(
        'A Solo to Remember (Power 60) pulls enemies together and records damage for 6s, dealing 35% of accumulated damage as True DMG when it ends. Hold the Note (Innate, Power 180) stops time for 2s, pauses the target’s Break state timer (once per Break), guarantees a critical hit, and extends On the Record by 2s.',
        '核心机制：A Solo to Remember（威力 60）聚怪并记录 6 秒伤害，结束时结算 35% 真实伤害；先天大招 Hold the Note（威力 180）时停 2 秒并暂停目标的 Break 状态计时器（每次 Break 限 1 次），必暴击且延长记录时间 2 秒——在高压 Boss 战或需要延长破防窗口进行捕获/爆发时极具战略价值。',
        '核心機制：A Solo to Remember（威力 60）聚怪並記錄 6 秒傷害，結束時結算 35% 真實傷害；先天大招 Hold the Note（威力 180）時停 2 秒並暫停目標的 Break 狀態計時器（每次 Break 限 1 次），必暴擊且延長記錄時間 2 秒——在高壓 Boss 戰或需要延長破防視窗進行捕獲／爆發時極具戰略價值。'
      ),
      link('/tools/type-chart', 'Check Ice & Water matchup multipliers', '打开克制表核对冰 / 水属性倍率', '打開剋制表核對冰／水屬性倍率'),
      link('/tools/twine', 'Compare existing Fly & Swim mobility users', '在 Twine 工具反查现有飞行 / 游泳伊莫', '在 Twine 工具反查現有飛行／游泳伊莫'),
      link('/guide/aniimo-prismana-event-tracker', 'Track Dec 10–18 S2 event windows & deadlines', '查看 12/10–12/18 S2 活动窗口与截止日', '查看 12/10–12/18 S2 活動視窗與截止日'),
      {
        t: 'quote',
        c: t(
          'Verified December 13, 2026 directly against official Wiki pages (NO.10008, NO.113, NO.10009, NO.10010) and the December 8 S2 update notice. Unlisted habitats, pre-evolution chains and in-game damage DPS tests remain unverified.',
          '数据于 2026 年 12 月 13 日直接核对自官方 Wiki（NO.10008 / 113 / 10009 / 10010）与 12 月 8 日 S2 更新公告。未列明的栖息地、前置进化链与实机伤害测试保持未知，不作猜测。',
          '數據於 2026 年 12 月 13 日直接核對自官方 Wiki（NO.10008 / 113 / 10009 / 10010）與 12 月 8 日 S2 更新公告。未列明的棲息地、前置進化鏈與實機傷害測試保持未知，不作猜測。'
        ),
      },
    ],
  };
}

export function getDecember13UpdateBlocks(locale: string, slug: string): B[] {
  const t = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  const h = (en: string, hans: string, hant: string): B => ({ t: 'h', c: t(en, hans, hant) });
  const p = (en: string, hans: string, hant: string): B => ({ t: 'p', c: t(en, hans, hant) });
  const li = (en: string, hans: string, hant: string): B => ({ t: 'li', c: t(en, hans, hant) });
  const link = (href: string, en: string, hans: string, hant: string): B => ({
    t: 'link',
    href,
    c: t(en, hans, hant),
  });

  if (slug === 'aniimo-launch-checklist-known-issues') {
    return [
      h(
        'December 10 Known Issues & S2 Update Fixes (checked Dec 13)',
        '12 月 10 日最新已知问题与 S2 修复清单（12 月 13 日核对）',
        '12 月 10 日最新已知問題與 S2 修正清單（12 月 13 日核對）'
      ),
      p(
        'The official Known Issues & Fixes page updated December 10 lists three active issues under investigation and one PC stutter workaround, alongside the full S2 Part I fix notes.',
        '官方 12 月 10 日更新的《Known Issues & Fixes》页面列出了 3 项正在排查中的 S2 已知问题与 PC 卡顿应对方案，同时伴随 S2 Part I 完整修复清单。',
        '官方 12 月 10 日更新的《Known Issues & Fixes》頁面列出了 3 項正在排查中的 S2 已知問題與 PC 卡頓應對方案，同時伴隨 S2 Part I 完整修正清單。'
      ),
      {
        t: 'table',
        head: [
          t('Symptom / Area', '症状 / 范围', '症狀 / 範圍'),
          t('Current Status (Dec 10)', '当前状态（12/10）', '目前狀態（12/10）'),
          t('Recommended Check', '排查建议', '排查建議'),
        ],
        rows: [
          [
            t('Prawn Punch Hat (Curio Corner Shop)', 'Prawn Punch Hat（奇珍角商店）', 'Prawn Punch Hat（奇珍角商店）'),
            t('May fail to unlock after purchase; Polaris Institute will mail later.', '购买后可能未解锁；官方后续将通过邮件补发。', '購買後可能未解鎖；官方後續將透過郵件補發。'),
            t('Do not repurchase repeatedly; keep purchase record and wait for official mail.', '勿重复购买，保留购买记录等待官方补发邮件。', '勿重複購買，保留購買紀錄等待官方補發郵件。'),
          ],
          [
            t('Main screen left-side quest tracker', '主界面左侧任务追踪栏', '主畫面左側任務追蹤欄'),
            t('May get stuck or disappear in rare cases (investigating).', '极少数情况下可能卡住或消失（正在修复）。', '極少數情況下可能卡住或消失（正在修正）。'),
            t('Open the Log directly (now supports Astra / Home region filters).', '直接打开任务日志查看（现已支持 Astra / Home 区域筛选）。', '直接打開任務日誌查看（現已支援 Astra / Home 區域篩選）。'),
          ],
          [
            t('Icewind Coast & Frostbound Reaches wind FPS', 'Icewind Coast / Frostbound Reaches 地面风效掉帧', 'Icewind Coast / Frostbound Reaches 地面風效掉幀'),
            t('Ground-level wind effects in high-wind areas may render at low FPS on Android and PC.', 'Android 与 PC 端强风区域地面风效可能帧率偏低。', 'Android 與 PC 端強風區域地面風效可能幀率偏低。'),
            t('Lower environmental effects temporarily in affected zones until patched.', '在强风区域可临时调低画面特效等待后续优化。', '在強風區域可臨時調低畫面特效等待後續優化。'),
          ],
          [
            t('PC rare stutter', 'PC 端偶发卡顿', 'PC 端偶發卡頓'),
            t('Marked fixed in Dec 10 update; if it occurs, restart the game client.', '12 月 10 日公告标记已修复，若仍偶发建议重启客户端。', '12 月 10 日公告標記已修正，若仍偶發建議重啟客戶端。'),
            t('Restart client first; verify version is updated post-S2 maintenance.', '先重启客户端并确认已更新至 S2 维护后版本。', '先重啟客戶端並確認已更新至 S2 維護後版本。'),
          ],
        ],
      },
      li(
        'S2 system & mobile/console fixes (100398): Fixed egg-hatch black screen, mobile catch-mode touch issues, iQOO Neo9 freezes, MatePad HarmonyOS fog, PS5 teleport white screen, and Quick Twine temporary Party cleanup on teleport or Party switch.',
        'S2 专项修复（100398）：已修复孵蛋黑屏、移动端捕获触控失灵、iQOO Neo9 卡死、MatePad 鸿蒙雾效异常、PS5 传送白屏，以及 Quick Twine 临时队伍在传送或切队时的清理逻辑。',
        'S2 專項修正（100398）：已修正孵蛋黑屏、行動端捕獲觸控失靈、iQOO Neo9 卡死、MatePad 鴻蒙霧效異常、PS5 傳送白屏，以及 Quick Twine 臨時隊伍在傳送或切隊時的清理邏輯。'
      ),
      link('https://www.aniimo.com/newslist/detail/100275', 'Official Known Issues & Fixes (Dec 10)', '官方 Known Issues & Fixes（12 月 10 日）', '官方 Known Issues & Fixes（12 月 10 日）'),
      link('https://www.aniimo.com/newslist/detail/100398', 'S2 Dec 10 Update — Full Fixes & Improvements', 'S2 12 月 10 日更新完整修复说明', 'S2 12 月 10 日更新完整修正說明'),
    ];
  }

  if (slug === 'aniimo-catching-guide') {
    return [
      h(
        'S2 Aniipod Ultra Rework & BINI #9 Rare Alerts (Dec 10 Update)',
        'S2 Aniipod Ultra 效果重做与 BINI #9 稀有预警升级',
        'S2 Aniipod Ultra 效果重做與 BINI #9 稀有預警升級'
      ),
      {
        t: 'table',
        head: [
          t('Item / Feature', '道具 / 功能', '道具 / 功能'),
          t('Before S2', 'S2 更新前', 'S2 更新前'),
          t('After S2 (Dec 10)', 'S2 更新后（12/10）', 'S2 更新後（12/10）'),
        ],
        rows: [
          [
            'Aniipod Ultra',
            t('Guaranteed catch + at least Elite Potential.', '必定捕获成功，且至少获得 Elite 潜力。', '必定捕獲成功，且至少獲得 Elite 潛力。'),
            t(
              'Guaranteed catch + at least 7 points of Innate Potential in recommended attributes, plus increased Perfect Potential chance via catching or hatching.',
              '必定捕获成功，且推荐属性先天潜力至少 7 点，同时提高通过捕获或孵化获得完美潜力的几率。',
              '必定捕獲成功，且推薦屬性先天潛力至少 7 點，同時提高透過捕獲或孵化獲得完美潛力的機率。'
            ),
          ],
          [
            'BINI #9 & Limited-edition safety',
            t('Standard rare alerts; manual favoriting required.', '基础稀有提示；需手动收藏。', '基礎稀有提示；需手動收藏。'),
            t('Improved rare Aniimo alert behavior on BINI #9; limited-edition Aniimo are auto-favorited on obtainment to prevent accidental release.', '升级 BINI #9 稀有伊莫预警表现；限定版伊莫获取时自动设为收藏以防误放生。', '升級 BINI #9 稀有伊莫預警表現；限定版伊莫獲取時自動設為收藏以防誤放生。'),
          ],
        ],
      },
      link('/guide/aniimo-s2-featured-aniimo', 'Compare Tempestra & S2 spotlight Aniimo before Dec 18', '12/18 前查看 Tempestra 等四只 S2 焦点伊莫数值', '12/18 前查看 Tempestra 等四隻 S2 焦點伊莫數值'),
    ];
  }

  if (slug === 'aniimo-platforms') {
    return [
      h(
        'S2 Platform Upgrades: Native macOS, Steam Deck & Console Motion Flight',
        'S2 平台新特性：原生 macOS、Steam Deck 认证与主机体感飞行',
        'S2 平台新特性：原生 macOS、Steam Deck 認證與主機體感飛行'
      ),
      li(
        'macOS & Steam Deck: The Steam version now runs natively on macOS (reducing main-scene UI module overhead by 30%) and has passed Steam Deck compatibility verification.',
        'macOS 与 Steam Deck：Steam 版现已原生支持 macOS 运行（主场景 UI 模块开销降低 30%），并已通过 Steam Deck 兼容性认证。',
        'macOS 與 Steam Deck：Steam 版現已原生支援 macOS 運行（主場景 UI 模組開銷降低 30%），並已通過 Steam Deck 相容性認證。'
      ),
      li(
        'PS5 & Xbox: Added DualSense motion-control flight ("Steering Wheel Mode" and "Flight Mode"), User Center account unlinking, two vibration modes, QSSR on PS5, upgraded PSSR on PS5 Pro, and FSR 4.1 on Xbox.',
        'PS5 与 Xbox：新增 DualSense 体感飞行（方向盘模式 / 飞行模式）、User Center 账号解绑、两种震动模式；画质支持 PS5 QSSR、PS5 Pro 升级版 PSSR 与 Xbox FSR 4.1。',
        'PS5 與 Xbox：新增 DualSense 體感飛行（方向盤模式 / 飛行模式）、User Center 帳號解綁、兩種震動模式；畫質支援 PS5 QSSR、PS5 Pro 升級版 PSSR 與 Xbox FSR 4.1。'
      ),
      li(
        'Mobile & Input: Added support for iPhone Duo and foldable Android/HarmonyOS devices, faster mobile package download/extraction, and a "Thai Keyboard Display" toggle under Controls > Key Bindings.',
        '移动端与输入：新增 iPhone Duo 与部分折叠屏 Android/HarmonyOS 适配、更快安装包解压；设置中新增泰语键盘键位提示开关。',
        '行動端與輸入：新增 iPhone Duo 與部分摺疊機 Android/HarmonyOS 適配、更快安裝包解壓；設定中新增泰語鍵盤按鍵提示開關。'
      ),
    ];
  }

  if (slug === 'aniimo-team-composition') {
    return [
      h(
        'S2 Combat & Roster Updates: Unlockable Slots, Quick-Switch & Ice Synergy',
        'S2 战斗与编队新机制：解锁编队槽位、快速切回与冰系联动',
        'S2 戰鬥與編隊新機制：解鎖編隊槽位、快速切回與冰系聯動'
      ),
      li(
        'Unlockable Battle Roster Slots & Quick-Switch: Spend Credits to unlock extra battle roster slots. In Holo-Battle Interlink and Operation: Egg Heist, casting a support Aniimo skill lets you cast your main Aniimo skill immediately to switch back.',
        '编队槽位与快速切回：现可消耗 Credits 解锁更多战斗编队槽位；在 Holo-Battle Interlink 与夺蛋模式中，使用辅助伊莫技能后可直接按主伊莫技能快速切回。',
        '編隊槽位與快速切回：現可消耗 Credits 解鎖更多戰鬥編隊槽位；在 Holo-Battle Interlink 與奪蛋模式中，使用輔助伊莫技能後可直接按主伊莫技能快速切回。'
      ),
      li(
        'Interruption Resistance Fixes: Gachapus (Bubble Barrage) and Jeburst (Jet Flight) now properly receive temporary interruption resistance during those skills.',
        '霸体/抗打断修复：Gachapus 使用 Bubble Barrage 与 Jeburst 使用 Jet Flight 期间现可正确获得临时抗打断效果。',
        '霸體/抗打斷修正：Gachapus 使用 Bubble Barrage 與 Jeburst 使用 Jet Flight 期間現可正確獲得臨時抗打斷效果。'
      ),
      link('/guide/aniimo-s2-featured-aniimo', 'Inspect Frostwingel + Malevsera + Conchkid Ice synergy details', '查看 Frostwingel + Malevsera + Conchkid 冰系机制对照', '查看 Frostwingel + Malevsera + Conchkid 冰系機制對照'),
    ];
  }

  if (slug === 'aniimo-prismana-event-tracker') {
    return [
      h(
        'Permanent Friendship Sparks & S2 Spotlight Directory',
        'Friendship Sparks 常驻化与 S2 焦点伊莫目录',
        'Friendship Sparks 常駐化與 S2 焦點伊莫目錄'
      ),
      p(
        'After the Meet Your Fire Companion event ends, Friendship Sparks becomes a permanent feature with existing streaks carried over (unlocking styles at 1, 7, 30, and 60 days: Spark of Hope, Flame of Warmth, Flame of Friendship, and Flame of Splendor, with a 7-day grace period).',
        'Meet Your Fire Companion 活动结束后，Friendship Sparks 将转为常驻功能并保留既有连胜天数（1 / 7 / 30 / 60 天分别解锁对应样式，含 7 天宽限期，可在聊天设置中隐藏图标）。',
        'Meet Your Fire Companion 活動結束後，Friendship Sparks 將轉為常駐功能並保留既有連勝天數（1 / 7 / 30 / 60 天分別解鎖對應樣式，含 7 天寬限期，可在聊天設定中隱藏圖示）。'
      ),
      link('/guide/aniimo-s2-featured-aniimo', 'Open S2 Spotlight Guide: Frostwingel, Malevsera, Conchkid & Tempestra', '打开 S2 四只焦点伊莫对比指南', '打開 S2 四隻焦點伊莫對比指南'),
    ];
  }

  return [];
}
