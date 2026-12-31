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
        'Innate Ultimate: Biting Squall (Power 170, Magic, 2s AoE with 50% slow and up to 10 Frostmark stacks). Note: Official Wiki shows 3 evolution slots (Lumin / Nova / Nova) without publishing pre-evolution names or wild habitats. In the Dec 18 Egg Heist AMA, the team also confirmed a fix is in progress for Frostwingel’s core skill going underground and larger Aniimo navigating spike traps.',
        '先天技能：Biting Squall（威力 170，魔法伤害，2 秒范围攻击并减速 50%、最多叠加 10 层 Frostmark）。注意：Wiki 进化栏显示 Lumin / Nova / Nova 三阶槽位，但暂未公开前置形态名称与野外栖息地；12 月 18 日《Egg Heist AMA》已确认正在修复其核心技能钻地及大型伊莫过尖刺陷阱的问题。',
        '先天技能：Biting Squall（威力 170，魔法傷害，2 秒範圍攻擊並減速 50%、最多疊加 10 層 Frostmark）。注意：Wiki 進化欄顯示 Lumin / Nova / Nova 三階槽位，但暫未公開前置形態名稱與野外棲息地；12 月 18 日《Egg Heist AMA》已確認正在修正其核心技能鑽地及大型伊莫過尖刺陷阱的問題。'
      ),
      li(
        'Dec 23 Known Issues update (100275): Fixed an issue where the projectile from Frostwingel’s "Iceburst" could fail to deal damage in certain cases.',
        '12 月 23 日已知问题更新（100275）：已修复 Frostwingel 的「Iceburst」弹道在特定情况下未能正常造成伤害的问题。',
        '12 月 23 日已知問題更新（100275）：已修正 Frostwingel 的「Iceburst」彈道在特定情況下未能正常造成傷害的問題。'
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
      li(
        'Dec 17 update & Dev Feedback: Patch v1.2.4192295 reduced collision volumes for Malevsera (and Frostwingel) on uneven terrain. In Dev Feedback | Dec 17, the team acknowledged Malevsera’s current 100% Break Efficiency falls short of intended power and confirmed an upcoming adjustment plus ongoing shield tuning. Update: Dec 24 Update Notes (100411) formally fix incorrect BREAK multipliers for Malevsera’s skills and Ultimate.',
        '12 月 17 日最新动态：v1.2.4192295 补丁已缩小 Malevsera（及 Frostwingel）在地形上的碰撞体积；《Dev Feedback | Dec 17》官方明确表示 Malevsera 当前 100% Break Efficiency 低于预期强度，近期将调高并持续观察其护盾实战表现。最新进展：12 月 24 日更新公告（100411）已正式修复 Malevsera 技能与大招 BREAK 倍率错误。',
        '12 月 17 日最新動態：v1.2.4192295 補丁已縮小 Malevsera（及 Frostwingel）在地形上的碰撞體積；《Dev Feedback | Dec 17》官方明確表示 Malevsera 目前 100% Break Efficiency 低於預期強度，近期將調高並持續觀察其護盾實戰表現。最新進展：12 月 24 日更新公告（100411）已正式修正 Malevsera 技能與大招 BREAK 倍率錯誤。'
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
        'Available from December 18 at 10:00 per server via Legendary Aniipod: Echoes of the Singing Sea (Student I), Tempestra features 130 ATK, 103 REGEN, Swim Lv.3 mobility, and trait Tidal Rhythm (fixed 20% Crit Rate, +40% Crit Damage).',
        'Tempestra 于各服 12 月 18 日 10:00 随传说活动正式开启（需 Student I 前置）。Wiki 面板拥有 130 ATK、103 REGEN 与 Swim Lv.3 游泳能力，特性 Tidal Rhythm 锁定 20% 暴击率并附带 +40% 暴击伤害。',
        'Tempestra 於各服 12 月 18 日 10:00 隨傳說活動正式開啟（需 Student I 前置）。Wiki 面板擁有 130 ATK、103 REGEN 與 Swim Lv.3 游泳能力，特性 Tidal Rhythm 鎖定 20% 暴擊率並附帶 +40% 暴擊傷害。'
      ),
      li(
        'A Solo to Remember (Power 60) pulls enemies together and records damage for 6s, dealing 35% of accumulated damage as True DMG when it ends. Hold the Note (Innate, Power 180) stops time for 2s, pauses the target’s Break state timer (once per Break), guarantees a critical hit, and extends On the Record by 2s.',
        '核心机制：A Solo to Remember（威力 60）聚怪并记录 6 秒伤害，结束时结算 35% 真实伤害；先天大招 Hold the Note（威力 180）时停 2 秒并暂停目标的 Break 状态计时器（每次 Break 限 1 次），必暴击且延长记录时间 2 秒——在高压 Boss 战或需要延长破防窗口进行捕获/爆发时极具战略价值。',
        '核心機制：A Solo to Remember（威力 60）聚怪並記錄 6 秒傷害，結束時結算 35% 真實傷害；先天大招 Hold the Note（威力 180）時停 2 秒並暫停目標的 Break 狀態計時器（每次 Break 限 1 次），必暴擊且延長記錄時間 2 秒——在高壓 Boss 戰或需要延長破防視窗進行捕獲／爆發時極具戰略價值。'
      ),
      li(
        'Dec 23 Known Issues update (100275): Fixed an issue where Baleetle would still lose HP while under Tempestra’s time-stop effect.',
        '12 月 23 日已知问题更新（100275）：已修复 Baleetle 在 Tempestra 时停效果期间仍会掉血的异常。',
        '12 月 23 日已知問題更新（100275）：已修正 Baleetle 在 Tempestra 時停效果期間仍會掉血的異常。'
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

export function getS2WhisperwakeGuide(locale: string): LaunchGuide {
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
      'Whisperwake Isles & Season 2 Exploration Guide: Areas, Vein Abundance & Quick Twine',
      'Whisperwake Isles 与 S2 探索攻略：新区域、Vein Abundance 轮换与 Quick Twine',
      'Whisperwake Isles 與 S2 探索攻略：新區域、Vein Abundance 輪換與 Quick Twine'
    ),
    subtitle: t(
      'How to navigate the four Whisperwake Isles areas, Field Research, Monday 04:00 Prismana rotations and S2 mobility upgrades.',
      '整理 Whisperwake Isles 四大新区域、田野调查、每周一 04:00 Prismana 轮换与 S2 移动能力升级规则。',
      '整理 Whisperwake Isles 四大新區域、田野調查、每週一 04:00 Prismana 輪換與 S2 移動能力升級規則。'
    ),
    tag: t('S2 Exploration', 'S2 探索攻略', 'S2 探索攻略'),
    lead: t(
      'Season 2 Part I adds four Whisperwake Isles areas, 69 new Aniimo additions, Field Research: Investigate the Anomaly, and the Vein Abundance rotation window (December 11 04:00 – January 18 03:59 per server, Student II).',
      '《Season 2》第一阶段新增 Whisperwake Isles 四大区域、69 项伊莫内容、「Field Research: Investigate the Anomaly」田野调查以及 Vein Abundance 活动窗口（各服 12 月 11 日 04:00 – 1 月 18 日 03:59，需 Student II）。',
      '《Season 2》第一階段新增 Whisperwake Isles 四大區域、69 項伊莫內容、「Field Research: Investigate the Anomaly」田野調查以及 Vein Abundance 活動視窗（各服 12 月 11 日 04:00 – 1 月 18 日 03:59，需 Student II）。'
    ),
    body: [
      h(
        '1. Confirmed S2 regions & exploration tasks',
        '1. 已确认的 S2 新区域与探索任务',
        '1. 已確認的 S2 新區域與探索任務'
      ),
      {
        t: 'table',
        head: [
          t('System / Area', '系统 / 区域', '系統 / 區域'),
          t('Published S2 Scope', '已公布 S2 范围', '已公布 S2 範圍'),
          t('What Remains Unverified', '尚未公开边界', '尚未公開邊界'),
        ],
        rows: [
          [
            'Whisperwake Isles (4 areas)',
            t(
              'Listed as an official Wiki Region filter alongside Breezy Plains; Tidehaze Isle is confirmed as Malevsera (NO.113) habitat.',
              '官方 Wiki 地区筛选已独立列出 Whisperwake Isles；其中 Tidehaze Isle 已确认为 Malevsera（NO.113）栖息地。',
              '官方 Wiki 地區篩選已獨立列出 Whisperwake Isles；其中 Tidehaze Isle 已確認為 Malevsera（NO.113）棲息地。'
            ),
            t(
              'Full 4-area spawn tables and exact coordinates are not yet published on all Wiki cards.',
              '4 个子区域的完整刷新表与精确坐标尚未在全部 Wiki 词条补齐。',
              '4 個子區域的完整刷新表與精確座標尚未在全部 Wiki 詞條補齊。'
            ),
          ],
          [
            'Vein Abundance (Student II)',
            t(
              'Runs Dec 11 04:00 – Jan 18 03:59 per server with weekly Monday 04:00 Prismana rotations across paired regions.',
              '各服 12/11 04:00 – 1/18 03:59 进行，每周一 04:00 切换指定双区域 Prismana 轮换。',
              '各服 12/11 04:00 – 1/18 03:59 進行，每週一 04:00 切換指定雙區域 Prismana 輪換。'
            ),
            t(
              'Check the in-game event panel each Monday 04:00 for the active pair before farming.',
              '每周一 04:00 后以游戏内活动面板显示的当期双区域为准。',
              '每週一 04:00 後以遊戲內活動面板顯示的當期雙區域為準。'
            ),
          ],
          [
            'Field Research: Investigate the Anomaly',
            t(
              'S2 exploration quest line tied to the new anomaly progression and Whisperwake Isles discovery.',
              'S2 主打的异常调查任务线，关联 Whisperwake Isles 新区域探索。',
              'S2 主打的異常調查任務線，關聯 Whisperwake Isles 新區域探索。'
            ),
            t(
              'Exact step-by-step quest dialogue and reward quantities are not listed in the notice.',
              '公告未列出逐阶段任务对话与具体奖励数量。',
              '公告未列出逐階段任務對話與具體獎勵數量。'
            ),
          ],
        ],
      },
      h(
        '2. Quick Twine & S2 mobility upgrades for exploration',
        '2. 探索必备：Quick Twine 机制与 S2 移动能力升级',
        '2. 探索必備：Quick Twine 機制與 S2 移動能力升級'
      ),
      li(
        'Quick Twine temporary Party: In S2, assisting Aniimo summoned via Quick Twine join a separate temporary Party that clears automatically when you teleport scenes, switch Parties, or stop Twining—so you no longer need to disturb your main combat lineup just to cross water or cliffs.',
        'Quick Twine 独立临时队伍：S2 更新后，通过 Quick Twine 呼出的协助伊莫会进入独立的临时队伍，在场景传送、切换队伍或停止 Twine 时自动清空，不再打乱主力战斗编队。',
        'Quick Twine 獨立臨時隊伍：S2 更新後，透過 Quick Twine 呼出的協助伊莫會進入獨立的臨時隊伍，在場景傳送、切換隊伍或停止 Twine 時自動清空，不再打亂主力戰鬥編隊。'
      ),
      li(
        'Lv. 3 Flight & S2 Swim/Fly mobility: Ekrim and Hypnyto Prismana Forms were upgraded to Lv. 3 flight in the Dec 10 update. Among S2 spotlight Aniimo, Frostwingel carries Fly Lv.2, Conchkid carries Swim Lv.2, and Tempestra Prismana carries Swim Lv.3.',
        'Lv.3 飞行与 S2 水空机动：Ekrim 与 Hypnyto 的 Prismana 形态在 12 月 10 日升级为 Lv.3 飞行；S2 四只焦点伊莫中，Frostwingel 自带 Fly Lv.2、Conchkid 自带 Swim Lv.2、Tempestra Prismana 自带 Swim Lv.3。',
        'Lv.3 飛行與 S2 水空機動：Ekrim 與 Hypnyto 的 Prismana 形態在 12 月 10 日升級為 Lv.3 飛行；S2 四隻焦點伊莫中，Frostwingel 自帶 Fly Lv.2、Conchkid 自帶 Swim Lv.2、Tempestra Prismana 自帶 Swim Lv.3。'
      ),
      li(
        'Icewind Coast & Frostbound Reaches performance note: Official Dec 10 Known Issues warns that ground-level wind effects in high-wind areas can run at lower FPS on Android and PC; lower environmental effects temporarily if needed.',
        '强风区域帧率提示：12 月 10 日官方已知问题提示 Icewind Coast 与 Frostbound Reaches 强风区域地面风效在 Android 和 PC 上可能掉帧，建议必要时临时调低特效。',
        '強風區域幀率提示：12 月 10 日官方已知問題提示 Icewind Coast 與 Frostbound Reaches 強風區域地面風效在 Android 和 PC 上可能掉幀，建議必要時臨時調低特效。'
      ),
      link('/tools/twine', 'Open Twine Mobility Lookup', '打开 Twine 移动能力反查器', '打開 Twine 移動能力反查器'),
      link('/locations', 'Browse all published habitats & Prismana schedule', '查看全部已收录栖息地与轮换排期', '查看全部已收錄棲息地與輪換排期'),
      link('/guide/aniimo-s2-featured-aniimo', 'Compare Frostwingel, Malevsera, Conchkid & Tempestra', '对比 S2 四只焦点伊莫', '對比 S2 四隻焦點伊莫'),
      {
        t: 'quote',
        c: t(
          'Sources: Dec 8 S2 update notices (100386/100398), Dec 10 Known Issues (100275), and Official Wiki checked Dec 13, 2026.',
          '来源：12 月 8 日 S2 更新公告、12 月 10 日已知问题与 12 月 13 日核验的官方 Wiki。',
          '來源：12 月 8 日 S2 更新公告、12 月 10 日已知問題與 12 月 13 日核驗的官方 Wiki。'
        ),
      },
    ],
  };
}

export function getS2AbilityTreeChipsGuide(locale: string): LaunchGuide {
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
      'Season 2 Ability Tree, Chip Simplification & Crystal Mine Cavern Guide',
      'Season 2 能力树、芯片三分类简化与 Crystal Mine Cavern 指南',
      'Season 2 能力樹、晶片三分類簡化與 Crystal Mine Cavern 指南'
    ),
    subtitle: t(
      'Understand the S2 three-category Chip rework, new Ability Tree materials, Crystal Mine Cavern receding tide and S2 relics.',
      '梳理 S2 芯片三大核心分类调整、能力树升级材料、Crystal Mine Cavern 退潮机制与 S2 新增古物。',
      '梳理 S2 晶片三大核心分類調整、能力樹升級材料、Crystal Mine Cavern 退潮機制與 S2 新增古物。'
    ),
    tag: t('S2 Systems', 'S2 机制与夺蛋', 'S2 機制與奪蛋'),
    lead: t(
      'Season 2 Part I overhauls Egg Heist and combat progression with a new Ability Tree, streamlined three-category Chips (Skill, DPS, Survival), S2 gear core attributes, and the Crystal Mine Cavern map.',
      '《Season 2》第一阶段对战斗养成与夺蛋玩法进行了核心重构：上线全新能力树（Ability Tree）、将芯片简化为 Skill / DPS / Survival 三大类，并推出带退潮机制的 Crystal Mine Cavern 圣所。',
      '《Season 2》第一階段對戰鬥養成與奪蛋玩法進行了核心重構：上線全新能力樹（Ability Tree）、將晶片簡化為 Skill / DPS / Survival 三大類，並推出帶退潮機制的 Crystal Mine Cavern 聖所。'
    ),
    body: [
      h(
        '1. Chip system simplification & S2 Ability Tree',
        '1. 芯片系统三分类简化与 S2 能力树',
        '1. 晶片系統三分類簡化與 S2 能力樹'
      ),
      {
        t: 'table',
        head: [
          t('System', '系统', '系統'),
          t('What Changed in S2 (Dec 10)', 'S2 变更内容（12/10）', 'S2 變更內容（12/10）'),
          t('Planning Takeaway', '配装与规划建议', '配裝與規劃建議'),
        ],
        rows: [
          [
            t('Chip Categories', '芯片分类', '晶片分類'),
            t(
              'All Chips are streamlined into three core categories: Skill, DPS, and Survival.',
              '所有芯片精简为三大核心分类：Skill（技能）、DPS（输出）、Survival（生存）。',
              '所有晶片精簡為三大核心分類：Skill（技能）、DPS（輸出）、Survival（生存）。'
            ),
            t(
              'Align Chip category with role: e.g. Skill/Survival for Support & BREAK units, DPS/Skill for main attackers; check S2 gear core attributes.',
              '按定位匹配分类：辅助与破防位优先核对 Skill/Survival，主攻位核对 DPS/Skill，并同步对照 S2 装备核心属性。',
              '按定位匹配分類：輔助與破防位優先核對 Skill/Survival，主攻位核對 DPS/Skill，並同步對照 S2 裝備核心屬性。'
            ),
          ],
          [
            t('Ability Tree & Talents', '能力树与天赋', '能力樹與天賦'),
            t(
              'New S2 Ability Tree requiring specific new upgrade materials to customize team, DPS, or Breaker performance.',
              '新增 S2 能力树与天赋分支，需使用新升级材料定制队伍、输出或破防表现。',
              '新增 S2 能力樹與天賦分支，需使用新升級材料定制隊伍、輸出或破防表現。'
            ),
            t(
              'S1 talents/ranks reset per the Dec 3 wrap-up; inspect your new S2 tree paths before spending scarce S2 upgrade materials.',
              'S1 天赋与段位已随 12 月 3 日收尾规则重置；投入稀有 S2 材料前先确认新能力树分支需求。',
              'S1 天賦與段位已隨 12 月 3 日收尾規則重置；投入稀有 S2 材料前先確認新能力樹分支需求。'
            ),
          ],
          [
            t('Holo-Battle & Egg Heist Switching', '战斗快速切回', '戰鬥快速切回'),
            t(
              'Using a support Aniimo’s skill now lets you press your main Aniimo’s skill immediately to switch back.',
              '使用辅助伊莫技能后，可直接释放主伊莫技能立即切回。',
              '使用輔助伊莫技能後，可直接釋放主伊莫技能立即切回。'
            ),
            t(
              'Speeds up DPS → Support → DPS buff windows without clunky manual swap delays.',
              '显著缩短「主攻 → 辅助挂盾/增益 → 切回主攻」的连招空档。',
              '顯著縮短「主攻 → 輔助掛盾/增益 → 切回主攻」的連招空檔。'
            ),
          ],
        ],
      },
      h(
        '2. Crystal Mine Cavern, receding tide & S2 relics',
        '2. Crystal Mine Cavern 退潮机制与 S2 新增古物',
        '2. Crystal Mine Cavern 退潮機制與 S2 新增古物'
      ),
      p(
        'Crystal Mine Cavern opens with a receding tide mechanic—the cavern is initially flooded upon exploration and gradually recedes—alongside new Umbral guards, reduced stone door counts in Sanctum corridors, and inventory Ruins egg sales.',
        '新圣所「Crystal Mine Cavern」采用退潮机制（探索初期处于涨水淹没状态，随后潮水退去露出路径），并加入新 Umbral 守卫、减少圣所走廊石门数量，以及支持背包内直接出售 Ruins 蛋。',
        '新聖所「Crystal Mine Cavern」採用退潮機制（探索初期處於漲水淹沒狀態，隨後潮水退去露出路徑），並加入新 Umbral 守衛、減少聖所走廊石門數量，以及支援背包內直接出售 Ruins 蛋。'
      ),
      li(
        'New Prismatic Ancient Relics & Collectibles: Official S2 notes name five new Prismatic Ancient Relics—Howling Sculpture, Iridescent Crystal, Ancient Freeze Stone, Noble Scepter, and Tidal Stone—alongside 7 Collectibles across 5 Egg Heist maps and new Display Cases.',
        '新增棱彩古物与收集品：官方 S2 公告列出 5 件全新棱彩古物——Howling Sculpture、Iridescent Crystal、Ancient Freeze Stone、Noble Scepter 与 Tidal Stone，以及覆盖 5 张夺蛋地图的 7 件收集品与新展柜。',
        '新增稜彩古物與收集品：官方 S2 公告列出 5 件全新稜彩古物——Howling Sculpture、Iridescent Crystal、Ancient Freeze Stone、Noble Scepter 與 Tidal Stone，以及覆蓋 5 張奪蛋地圖的 7 件收集品與新展櫃。'
      ),
      li(
        'Season Challenges reset: Elemental Challenges and Elite Showdowns have reset for Season 2. Exact node-by-node Ability Tree material costs and drop percentages are not published in the notice.',
        '赛季挑战重置：S2 元素挑战与精英对决已重置刷新。公告未公布能力树各节点具体材料消耗与古物精确掉率，本站不作猜测。',
        '賽季挑戰重置：S2 元素挑戰與精英對決已重置刷新。公告未公布能力樹各節點具體材料消耗與古物精確掉率，本站不作猜測。'
      ),
      li(
        'Dec 18 Egg Heist AMA roadmap (100407): Crystal walls in the new Sanctums are being removed and extra chests added to speed up exploration; second-half Sanctums will be smaller. The Talents screen will add a Luck drop-rate breakdown, and boss/high-value chest loot is planned to become team-shared.',
        '12 月 18 日《Egg Heist AMA》调整计划（100407）：官方将移除新圣所中挡路的水晶墙并增加宝箱以提速，下半赛季圣所地图也将缩小；天赋面板将补全 Luck 掉率加成明细，Boss 掉落与高价值宝箱计划改为全队共享。',
        '12 月 18 日《Egg Heist AMA》調整計畫（100407）：官方將移除新聖所中擋路的水晶牆並增加寶箱以提速，下半賽季聖所地圖也將縮小；天賦面板將補全 Luck 掉率加成明細，Boss 掉落與高價值寶箱計畫改為全隊共享。'
      ),
      li(
        'Dec 24 Update live changes (100411): Crystal Cavern-themed Sanctums receive a limited-time significant increase in Legendary chests and reduced crystal wall movement impedance, alongside Snowfield Bouldus Alpha and Lucky Pouchwisp relic blessings.',
        '12 月 24 日更新实装（100411）：Crystal Cavern 主题圣所限时大幅增加传说宝箱数量并降低水晶墙对移动的阻挡，同时新增 Snowfield Bouldus Alpha 与 Lucky Pouchwisp 献祭祝福。',
        '12 月 24 日更新實裝（100411）：Crystal Cavern 主題聖所限時大幅增加傳說寶箱數量並降低水晶牆對移動的阻擋，同時新增 Snowfield Bouldus Alpha 與 Lucky Pouchwisp 獻祭祝福。'
      ),
      link('/guide/aniimo-egg-heist', 'Open Egg Heist Guide (S1→S2 carryover & rank lookup)', '打开夺蛋完整指南（含 S1→S2 继承与段位反查）', '打開奪蛋完整指南（含 S1→S2 繼承與段位反查）'),
      link('/tools/team-builder', 'Plan 4-slot party roles & elements', '打开 4 槽队伍规划工具', '打開 4 槽隊伍規劃工具'),
      link('/tools/type-chart', 'Check Elemental Challenge type matchups', '打开属性克制表应对元素挑战', '打開屬性剋制表應對元素挑戰'),
      {
        t: 'quote',
        c: t(
          'Sources: Dec 8 S2 update notices (100386/100398) and Dec 3 illustrated S2 preview (100372). Exact Chip stat rolls and node costs remain unverified.',
          '来源：12 月 8 日 S2 更新公告与 12 月 3 日图文预告。具体芯片词条数值与能力树节点消耗尚未公开。',
          '來源：12 月 8 日 S2 更新公告與 12 月 3 日圖文預告。具體晶片詞條數值與能力樹節點消耗尚未公開。'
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
      h(
        'Patches v1.2.4168523 (Dec 12) & v1.2.4192295 / Dev Feedback (Dec 17–18)',
        'v1.2.4168523（12/12）与 v1.2.4192295 / 开发者答疑（12/17–18）更新',
        'v1.2.4168523（12/12）與 v1.2.4192295 / 開發者答疑（12/17–18）更新'
      ),
      li(
        'v1.2.4192295 active known issues (Dec 17): In addition to Prawn Punch Hat and the left-side quest tracker, the notice adds two tracked bugs—Egg Heist Season Recap showing a mismatched rank (fix scheduled for a future update), and Companion Mode slot 1 seeing other Pathfinders’ feet slide.',
        'v1.2.4192295 新增追踪问题（12/17）：除 Prawn Punch Hat 与左侧任务追踪栏外，新增两项已知问题——Egg Heist 赛季回顾段位显示与实际不符（将在后续修复），以及同行模式 1 号位视角看到队友脚部滑步。',
        'v1.2.4192295 新增追蹤問題（12/17）：除 Prawn Punch Hat 與左側任務追蹤欄外，新增兩項已知問題——Egg Heist 賽季回顧段位顯示與實際不符（將在後續修正），以及同行模式 1 號位視角看到隊友腳部滑步。'
      ),
      li(
        'Dec 12–17 completed fixes: Resolved HarmonyOS OS-update black screens/freezes, abnormal GPU performance drops, Slumbering Treasure Jarley loop and extra NPCs, Face screen missing buttons, Title Promotion map markers, Iris Highland/Forest mobile models, Starfrost Tree offset, and Moondew Radish icon.',
        '12/12–17 已修复项：解决部分鸿蒙设备系统更新后黑屏/卡死、部分设备 GPU 性能异常下降、Slumbering Treasure 对话死循环与额外 NPC、捏脸按钮缺失、称号任务地图标记错误、Iris 移动端模型、Starfrost Tree 错位及 Moondew Radish 图标。',
        '12/12–17 已修正項：解決部分鴻蒙裝置系統更新後黑屏/卡死、部分裝置 GPU 效能異常下降、Slumbering Treasure 對話死循環與額外 NPC、捏臉按鈕缺失、稱號任務地圖標記錯誤、Iris 行動端模型、Starfrost Tree 錯位及 Moondew Radish 圖示。'
      ),
      li(
        'Dev Feedback | Dec 17 storage & launch checklist: If the game fails to launch, ensure at least 25 GB of free storage (30 GB recommended for major updates or reinstalls), close background apps, or clear cache and restart. Lita’s Pathfinder Challenge difficulty was lowered Dec 10 and does not block main story, title promotions, or new maps.',
        '《Dev Feedback | Dec 17》启动排查：若无法启动，官方建议保留至少 25 GB 可用空间（大更或重装建议 30 GB）、清理缓存并重启客户端；同时明确 Lita 考核已于 12/10 降低难度，且不卡主线、称号晋升或新地图解锁。',
        '《Dev Feedback | Dec 17》啟動排查：若無法啟動，官方建議保留至少 25 GB 可用空間（大更或重裝建議 30 GB）、清理快取並重啟客戶端；同時明確 Lita 考核已於 12/10 降低難度，且不卡主線、稱號晉升或新地圖解鎖。'
      ),
      li(
        'Known Issues & Fixes (Dec 23 update, 100275): Identified a Dimensity 7025-Ultra chipset loading-screen hang on select Android devices (urgent compatibility fix in progress). Fixed mobile Egg Heist Jump/Dash buttons missing after turning into an Egg, Captain Bug Tito Bloom map marker error, Frostwingel Iceburst no-damage bug, Crystal Cavern inaccessible areas, Court of Swirling Snow open-world placement, and Baleetle HP loss under Tempestra time-stop. Jarley Treasure Hunt dig sites on mobile remain temporarily disabled.',
        '12 月 23 日已知问题与修复（100275）：已定位部分安卓设备卡加载为天玑 Dimensity 7025-Ultra 芯片兼容问题（紧急修复中）；修复移动端夺蛋变蛋按键、Captain Bug Tito 挑战激活 Bloom 地图标记错误、Frostwingel「Iceburst」未造成伤害、Crystal Cavern 部分区域无法进入、Court of Swirling Snow 无法放置及 Baleetle 时停掉血。Jarley Treasure Hunt 移动端部分挖掘点暂仍关闭。',
        '12 月 23 日已知問題與修正（100275）：已定位部分安卓裝置卡載入為天璣 Dimensity 7025-Ultra 晶片相容問題（緊急修正中）；修正行動端奪蛋變蛋按鍵、Captain Bug Tito 挑戰啟動 Bloom 地圖標記錯誤、Frostwingel「Iceburst」未造成傷害、Crystal Cavern 部分區域無法進入、Court of Swirling Snow 無法放置及 Baleetle 時停掉血。Jarley Treasure Hunt 行動端部分挖掘點暫仍關閉。'
      ),
      li(
        'Sunset Shoals "To the Future" quest tip (100275): If stuck after "To the Future - The Present", obtain the clue "A Fossil Beneath the Vein Coral" to accept "To the Future - The End"; Vein Coral awakening requirements were also simplified.',
        'Sunset Shoals《To the Future》系列任务卡点提示（100275）：完成「To the Future - The Present」后，现可获取线索「A Fossil Beneath the Vein Coral」来接取「To the Future - The End」，且唤醒 Vein Coral 的条件已简化。',
        'Sunset Shoals《To the Future》系列任務卡點提示（100275）：完成「To the Future - The Present」後，現可取得線索「A Fossil Beneath the Vein Coral」來接取「To the Future - The End」，且喚醒 Vein Coral 的條件已簡化。'
      ),
      li(
        'Dec 24 Maintenance & System Fixes (100411): Server maintenance runs Dec 24 (Europe 06:00–11:00 UTC+0, Americas 02:00–07:00 UTC-4, Apac 14:00–19:00 UTC+8; Glimmer × 500 compensation). Adds the MiMo app (no NPC calls during Sim/Interlink/Egg Heist/Pathfinder Challenge), lowers "Catch and report 30 Aniimo" to catching 30 without reporting, fixes Whisperwake Ch.3 premature unlock, and attempts to fix the disappearing quest tracker.',
        '12 月 24 日维护与系统修复（100411）：维护时间（欧服 06:00–11:00 UTC+0、美服 02:00–07:00 UTC-4、亚太 14:00–19:00 UTC+8；补偿 Glimmer × 500）。新增 MiMo 通讯应用（战斗玩法不再弹 NPC 来电）、取消「捕获并汇报 30 只伊莫」的汇报步骤、修复 Whisperwake 第三章提前解锁并尝试修复主界面任务栏偶发消失。',
        '12 月 24 日維護與系統修正（100411）：維護時間（歐服 06:00–11:00 UTC+0、美服 02:00–07:00 UTC-4、亞太 14:00–19:00 UTC+8；補償 Glimmer × 500）。新增 MiMo 通訊應用（戰鬥玩法不再彈 NPC 來電）、取消「捕獲並回報 30 隻伊莫」的回報步驟、修正 Whisperwake 第三章提前解鎖並嘗試修正主畫面任務欄偶發消失。'
      ),
      h(
        'Patch v1.2.4263658 & Active Known Issues (Dec 29)',
        'v1.2.4263658 修复补丁与最新已知问题（12 月 29 日）',
        'v1.2.4263658 修正補丁與最新已知問題（12 月 29 日）'
      ),
      li(
        'Active Known Issues (Dec 29, 100275): Two issues are currently under investigation—(1) an issue temporarily preventing players from participating in Pathfinder Duel as usual, and (2) text in some interfaces appearing smaller than intended.',
        '当前待修复已知问题（12/29，100275）：官方正在排查两项新问题——（1）部分玩家暂时无法正常参与 Pathfinder Duel；（2）部分界面文字显示比预期偏小。',
        '目前待修正已知問題（12/29，100275）：官方正在排查兩項新問題——（1）部分玩家暫時無法正常參與 Pathfinder Duel；（2）部分介面文字顯示比預期偏小。'
      ),
      li(
        'Dec 29 Progression, Home & Map Fixes (v1.2.4263658): Fixed inability to earn the Prismatic Badge in Frostbound Reaches and Icewind Coast despite meeting area requirements; fixed Elite Training progress not updating after Part I of the "To the Future" Journey Quest series (re-logging updates progress); fixed missing Breezy Plains Teleport button in the sidebar when viewing from Whisperwake Isles; fixed Home blueprint application and Home Aniimo placement failures under certain conditions.',
        '12/29 进度、家园与地图修复（v1.2.4263658）：修复 Frostbound Reaches 与 Icewind Coast 达标却无法获得棱镜徽章（Prismatic Badge）；修复完成《To the Future》系列任务第一阶段后 Elite Training 进度未刷新（重新登录即可更新）；修复在 Whisperwake Isles 地图查看 Breezy Plains 时侧边栏缺失传送按钮；修复特定条件下家园蓝图无法应用与无法放置伊莫。',
        '12/29 進度、家園與地圖修正（v1.2.4263658）：修正 Frostbound Reaches 與 Icewind Coast 達標卻無法獲得稜鏡徽章（Prismatic Badge）；修正完成《To the Future》系列任務第一階段後 Elite Training 進度未刷新（重新登入即可更新）；修正在 Whisperwake Isles 地圖查看 Breezy Plains 時側邊欄缺失傳送按鈕；修正特定條件下家園藍圖無法套用與無法放置伊莫。'
      ),
      li(
        'Dec 29 Combat, Controls & UI Fixes (v1.2.4263658): Fixed Held Item Vanguard’s Whistle Gamma Stage Final Damage not applying; fixed Egg Heist Quick Ping auto-triggering tracking and team Quick Ping keybind changes; fixed PS5 controller Aniimo sorting stutter and selection state; fixed Profile Style Points 4-digit truncation, Snowfield Form Dewlop Aniilog image, Tempestra Ebbing Ballad Ultimate texture, and rare HP bar buff icons. Mobile optimization: moved the Quick Ping button.',
        '12/29 战斗、操作与界面修复（v1.2.4263658）：修复携带道具 Vanguard’s Whistle（Gamma Stage）终伤未生效；修复抢蛋大作战 Quick Ping 自动触发追踪与组队时无法改键；修复 PS5 手柄排序卡顿与选中状态异常；修复个人资料风格分仅显示前四位、Snowfield Form Dewlop 图鉴立绘、Tempestra 大招贴图及血条 Buff 图标异常。移动端优化：调整了 Quick Ping 按钮位置。',
        '12/29 戰鬥、操作與介面修正（v1.2.4263658）：修正攜帶道具 Vanguard’s Whistle（Gamma Stage）終傷未生效；修正搶蛋大作戰 Quick Ping 自動觸發追蹤與組隊時無法改鍵；修正 PS5 手把排序卡頓與選中狀態異常；修正個人資料風格分僅顯示前四位、Snowfield Form Dewlop 圖鑑立繪、Tempestra 大招貼圖及血條 Buff 圖示異常。行動端最佳化：調整了 Quick Ping 按鈕位置。'
      ),
      link('https://www.aniimo.com/newslist/detail/100275', 'Official Known Issues & Fixes (Dec 29)', '官方 Known Issues & Fixes（12 月 29 日更新）', '官方 Known Issues & Fixes（12 月 29 日更新）'),
      link('https://www.aniimo.com/newslist/detail/100411', 'Official December 24 Update Notes (Dec 21)', '官方 12 月 24 日更新公告（12 月 21 日发布）', '官方 12 月 24 日更新公告（12 月 21 日發布）'),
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
      li(
        'Dec 17 Dev Feedback (Lita & Malevsera): Lita’s Pathfinder Challenge was toned down Dec 10 and does not block main story, title promotions, or map unlocks. Separately, the team confirmed Malevsera’s current 100% Break Efficiency is below intended power and will be adjusted soon.',
        '12/17 开发者答疑（Lita 与 Malevsera）：Lita 的 Pathfinder Challenge 已于 12/10 下调难度，且不卡主线、称号晋升或新地图；官方同时确认 Malevsera 当前 100% 破防效率低于预期，近期将调优。',
        '12/17 開發者答疑（Lita 與 Malevsera）：Lita 的 Pathfinder Challenge 已於 12/10 下調難度，且不卡主線、稱號晉升或新地圖；官方同時確認 Malevsera 目前 100% 破防效率低於預期，近期將調優。'
      ),
      li(
        'Dec 24 Combat Fixes (100411): Fixed incorrect BREAK multipliers on Malevsera’s skills and Ultimate, Erlath’s "Bubbles" REGEN calculation, Streap’s "Thermal Pressure" buff disappearing on swap, and Prismana Form Stromp’s Paralysis duration/model.',
        '12 月 24 日战斗修复（100411）：正式修复 Malevsera 技能与大招 BREAK 倍率错误、Erlath「Bubbles」REGEN 计算异常、Streap 切换伊莫丢失「Thermal Pressure」增益，以及 Prismana Stromp 麻痹时长与模型问题。',
        '12 月 24 日戰鬥修正（100411）：正式修正 Malevsera 技能與大招 BREAK 倍率錯誤、Erlath「Bubbles」REGEN 計算異常、Streap 切換伊莫遺失「Thermal Pressure」增益，以及 Prismana Stromp 麻痺時長與模型問題。'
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
      p(
        'December 18 opening reminder: Tempestra (Legendary Journey: Echoes of the Singing Sea, Student I) and Starfrost Wishes (Shining Conchkid Egg) enter their announced opening window at 10:00 per server today.',
        '12 月 18 日开服提示：Tempestra 传说旅程（Echoes of the Singing Sea，需 Student I）与 Starfrost Wishes（Conchkid 活动）已于今日各服 10:00 进入官方公布的开放窗口。',
        '12 月 18 日開服提示：Tempestra 傳說旅程（Echoes of the Singing Sea，需 Student I）與 Starfrost Wishes（Conchkid 活動）已於今日各服 10:00 進入官方公布的開放視窗。'
      ),
      h(
        'Dec 24 New Events: Guess That Aniimo & Starfrost Invitation (100411)',
        '12 月 24 日新活动：Guess That Aniimo 与 Starfrost Invitation（100411）',
        '12 月 24 日新活動：Guess That Aniimo 與 Starfrost Invitation（100411）'
      ),
      {
        t: 'table',
        head: [
          t('Event (Gate)', '活动（门槛）', '活動（門檻）'),
          t('Window (Server / Global)', '开放时间（各服 / 全球）', '開放時間（各服 / 全球）'),
          t('Key Rules & Rewards', '核心玩法与奖励', '核心玩法與獎勵'),
        ],
        rows: [
          [
            'Guess That Aniimo (Student I)',
            t(
              'After Dec 24 update – 2027-01-02 23:59 (per server: UTC+0 / UTC-4 / UTC+8)',
              '12/24 更新后 – 2027-01-02 23:59（各服本地时间）',
              '12/24 更新後 – 2027-01-02 23:59（各服本地時間）'
            ),
            t(
              'Runs daily 18:00–23:59 on loop at Astra "Central Plaza - Big Screen". Identify the Aniimo in each image and step into the glowing circle; faster answers earn better rewards.',
              '每日 18:00–23:59 在 Astra 中央广场大屏循环开启。识别图片伊莫并站入对应光圈答题，越快确认奖励越丰厚。',
              '每日 18:00–23:59 在 Astra 中央廣場大螢幕循環開啟。識別圖片伊莫並站入對應光圈答題，越快確認獎勵越豐厚。'
            ),
          ],
          [
            'Starfrost Invitation (Student I)',
            t(
              'After Dec 24 update – 2027-01-21 07:59 UTC+8 (2027-01-20 23:59 UTC+0 / 19:59 UTC-4)',
              '12/24 更新后 – 2027-01-21 07:59 UTC+8（欧服 1/20 23:59 / 美服 1/20 19:59）',
              '12/24 更新後 – 2027-01-21 07:59 UTC+8（歐服 1/20 23:59 / 美服 1/20 19:59）'
            ),
            t(
              '9 festive Pathfinder sparring stages unlock gradually. Clear Common for First-Clear Rewards, then clear all 9 on Advanced for the exclusive Starfrost Festival Profile.',
              '9 关节日切磋关卡逐步开放，首通普通难度拿首通奖励，全通 9 关进阶（Advanced）难度可获专属 Starfrost Festival Profile。',
              '9 關節日切磋關卡逐步開放，首通普通難度拿首通獎勵，全通 9 關進階（Advanced）難度可獲專屬 Starfrost Festival Profile。'
            ),
          ],
        ],
      },
      link('https://www.aniimo.com/newslist/detail/100411', 'Official December 24 Update Notes (Dec 21)', '官方 12 月 24 日更新公告（12 月 21 日发布）', '官方 12 月 24 日更新公告（12 月 21 日發布）'),
    ];
  }

  if (slug === 'aniimo-prismana-potential-breeding-guide') {
    return [
      h(
        'Dev Feedback | Dec 17: Star-Crossed Tea Party Potential Rules & Gold Crown Cost Reduction',
        '12 月 17 日官方答疑：Star-Crossed Tea Party 潜力规则与 Gold Crown 降本计划',
        '12 月 17 日官方答疑：Star-Crossed Tea Party 潛力規則與 Gold Crown 降本計畫'
      ),
      {
        t: 'table',
        head: [
          t('Rule / Planned Change', '规则 / 计划调整', '規則 / 計畫調整'),
          t('Official Confirmed Details (Dec 17)', '12 月 17 日官方公布细则', '12 月 17 日官方公布細則'),
        ],
        rows: [
          [
            'Star-Crossed Tea Party Potential',
            t(
              '2% chance per interaction to raise the Aniimo’s lowest Innate Potential by +1 (fixed tie-break order; single stat cap: 10). Up to 5 attempts/day; each Aniimo can gain +1/day and +4 cumulative (shared with Tracing the Trail). Reaching daily/total caps or max stats still consumes attempts without boosting. Each 15s interaction also grants 10 Voxel Coins (up to 50/day).',
              '每次互动有 2% 概率使伊莫最低项先天潜力 +1（平局按固定顺序），单项上限 10 点。每日最多 5 次尝试；单只伊莫每日最多 +1、累计最多 +4（与 Tracing the Trail 等活动共享上限）。已达上限或满潜力后继续互动仍消耗每日次数。单次互动满 15 秒可获 10 Voxel Coins，每日上限 50 枚。',
              '每次互動有 2% 機率使伊莫最低項先天潛力 +1（平局按固定順序），單項上限 10 點。每日最多 5 次嘗試；單隻伊莫每日最多 +1、累計最多 +4（與 Tracing the Trail 等活動共享上限）。已達上限或滿潛力後繼續互動仍消耗每日次數。單次互動滿 15 秒可獲 10 Voxel Coins，每日上限 50 枚。'
            ),
          ],
          [
            'Gold Crown Phenomena Crystal Cost (Planned)',
            t(
              'A future update will reduce Stellar Tier 6 to Gold Crown cost to 1 Phenomena Crystal (down from 3), add a rollback to Tier 6, 6 Stars for Aniimo already upgraded, and introduce more crystal sources.',
              '后续更新将把 Stellar Tier 6 升至 Gold Crown 的消耗从 3 颗降为 1 颗 Phenomena Crystal，并为已升满的伊莫提供回退至 Tier 6、6 星的功能，同时增加水晶获取途径。',
              '後續更新將把 Stellar Tier 6 升至 Gold Crown 的消耗從 3 顆降為 1 顆 Phenomena Crystal，並為已升滿的伊莫提供回退至 Tier 6、6 星的功能，同時增加水晶取得途徑。'
            ),
          ],
          [
            'S1 Prismana Research Topics & Rerun (Planned)',
            t(
              'A future update will ensure every Prismana-capable Aniimo (excluding Legendaries) has matching Prismana research topics, and plans a rerun for S1-exclusive Prismana Aniimo.',
              '后续更新将为所有拥有 Prismana 形态的伊莫（传说伊莫除外）补齐对应 Prismana 研究主题，并计划为 S1 限定 Prismana 安排返场。',
              '後續更新將為所有擁有 Prismana 形態的伊莫（傳說伊莫除外）補齊對應 Prismana 研究主題，並計畫為 S1 限定 Prismana 安排返場。'
            ),
          ],
        ],
      },
      h(
        'Star-Crossed Tea Party Probability & Expected Days (Derived Math)',
        'Star-Crossed Tea Party 概率与期望天数速算（公式推导）',
        'Star-Crossed Tea Party 機率與期望天數速算（公式推導）'
      ),
      p(
        'Assuming independent 2% rolls per attempt with no undisclosed pity timer (capped at +1/day across 5 daily attempts):',
        '按单次 2% 独立概率且无未公开保底机制计算（每日最多 5 次、单日上限 +1）：',
        '按單次 2% 獨立機率且無未公開保底機制計算（每日最多 5 次、單日上限 +1）：'
      ),
      {
        t: 'table',
        head: [
          t('Milestone (5 attempts/day)', '目标里程碑（按每日 5 次）', '目標里程碑（按每日 5 次）'),
          t('Derived Probability / Expectation', '数学概率 / 期望天数', '數學機率 / 期望天數'),
          t('Practical Note', '实操参考', '實操參考'),
        ],
        rows: [
          [
            t('At least +1 in a single day', '单日至少触发 1 次（+1）', '單日至少觸發 1 次（+1）'),
            '9.61% (1 − 0.98⁵)',
            t('Even without a boost, 5 × 15s interactions yield 50 Voxel Coins/day.', '即使未触发潜力提升，每日 5 次满 15 秒仍稳拿 50 Voxel Coins。', '即使未觸發潛力提升，每日 5 次滿 15 秒仍穩拿 50 Voxel Coins。'),
          ],
          [
            t('50% cumulative chance for +1', '累计触发 1 次达到 50% 概率', '累計觸發 1 次達到 50% 機率'),
            t('~7 days (50.7%) · Mean: ~10.4 days', '约 7 天（50.7%）· 数学期望约 10.4 天', '約 7 天（50.7%）· 數學期望約 10.4 天'),
            t('Individual luck varies; switch to another Aniimo immediately once +1 hits for that day.', '单日一旦触发 +1，当天剩余次数应立刻换其他伊莫互动。', '單日一旦觸發 +1，當天剩餘次數應立刻換其他伊莫互動。'),
          ],
          [
            t('Full +4 cumulative cap on one Aniimo', '单只刷满累计 +4 上限', '單隻刷滿累計 +4 上限'),
            t('Mean: ~41.6 days (4 × 10.4 days)', '数学期望约 41.6 天（约 6 周）', '數學期望約 41.6 天（約 6 週）'),
            t('Shared with Tracing the Trail; check current cumulative count before spending attempts.', '与 Tracing the Trail 共享 +4 上限，互动前先核对已累计次数。', '與 Tracing the Trail 共享 +4 上限，互動前先核對已累計次數。'),
          ],
        ],
      },
    ];
  }

  if (slug === 'aniimo-egg-heist') {
    return [
      h(
        'Patches v1.2.4168523 (Dec 12) & v1.2.4192295 (Dec 17): Egg Heist Fixes & Recap Bug',
        '12 月 12–17 日抢蛋热修复与赛季回顾段位异常说明',
        '12 月 12–17 日搶蛋熱修正與賽季回顧段位異常說明'
      ),
      li(
        'Fixed in v1.2.4168523 & v1.2.4192295: Resolved cursor lock after closing treasure chests, Tempestra floating skill projectiles, wrong hatching egg models, chest/water displays on the new map, controller load-limit input issues, and significantly increased Ocean Resonance collectible value.',
        '已完成修复：解决关闭宝箱后光标锁死、Tempestra 技能弹道悬空、新 Prismana 蛋孵化模型错误、新地图宝箱与水体显示异常、新圣所手柄负载上限按键问题，并大幅提高了「Ocean Resonance」系列藏品价值。',
        '已完成修正：解決關閉寶箱後游標鎖死、Tempestra 技能彈道懸空、新 Prismana 蛋孵化模型錯誤、新地圖寶箱與水體顯示異常、新聖所手柄負載上限按鍵問題，並大幅提高了「Ocean Resonance」系列藏品價值。'
      ),
      li(
        'Known issue (Dec 17): The rank shown in the Egg Heist Season Recap may not match your actual rank; a fix is scheduled for a future update.',
        '已知问题（12/17）：Operation: Egg Heist 赛季回顾中显示的段位可能与实际段位不符，官方将在后续版本修复。',
        '已知問題（12/17）：Operation: Egg Heist 賽季回顧中顯示的段位可能與實際段位不符，官方將在後續版本修正。'
      ),
      h(
        'Dec 18 Egg Heist AMA Review (100407): Anti-Loss Rescue, Map Speedups & Loot Plan',
        '12 月 18 日《Egg Heist AMA》总结（100407）：防掉装救援、地图提速与收藏保底',
        '12 月 18 日《Egg Heist AMA》總結（100407）：防掉裝救援、地圖提速與收藏保底'
      ),
      li(
        'Anti-loss protection (3 planned features): Weekly Rescue (recover all lost loot from one run per week), Teammate Rescue (teammates pick up and return your lost gear/backpack without keeping any), and Quick Appeals (one-button recovery appeal for bug-caused run failures).',
        '防掉装三大救援机制（开发中）：Weekly Rescue（每周一次无条件找回全部掉落）、Teammate Rescue（队友拾取你的掉落并全额归还，队友无法私吞）与 Quick Appeals（因 Bug 导致失败可一键申诉找回）。',
        '防掉裝三大救援機制（開發中）：Weekly Rescue（每週一次無條件找回全部掉落）、Teammate Rescue（隊友拾取你的掉落並全額歸還，隊友無法私吞）與 Quick Appeals（因 Bug 導致失敗可一鍵申訴找回）。'
      ),
      li(
        'Map navigation & Frostwingel fixes: Crystal walls in new Sanctums are being removed with more chests added; overlay map, Sanctum exit hotkey, and extending Beginner auto-guide back to Egg Boat to higher difficulties are planned. Fixes for Frostwingel’s core skill going underground and spike traps are also in progress. Dec 18 mobile fix: Jump and Dash buttons after turning into an Egg are restored.',
        '地图导航与提速：新圣所将拆除挡路水晶墙并增加宝箱，后续计划加入半透明小地图、圣所出口指引快捷键与高难度自动回船导航，并修复 Frostwingel 技能钻地问题。12 月 18 日热修已恢复移动端变蛋后缺失的跳跃与冲刺按钮。',
        '地圖導航與提速：新聖所將拆除擋路水晶牆並增加寶箱，後續計畫加入半透明小地圖、聖所出口指引快捷鍵與高難度自動回船導航，並修正 Frostwingel 技能鑽地問題。12 月 18 日熱修已恢復行動端變蛋後缺失的跳躍與衝刺按鈕。'
      ),
      li(
        'Co-op drops, collectibles & permanent Cards: Boss drops and rare chests are planned to be team-shared; Luck drop-rate effects will be shown in Talents; bad luck protection and targeted Collectible events (starting with Starfrost Festival) plus future permanent Collectible Aniimo Cards with Display Cases are confirmed.',
        '共享掉落与永久收集卡：计划实装全队共享 Boss 掉落与高价值宝箱、天赋栏展示 Luck 掉率明细、强化防非酋保底、从 Starfrost Festival 起推出定向藏品活动，并在未来上线永久伊莫收集卡与专属展柜。',
        '共享掉落與永久收集卡：計畫實裝全隊共享 Boss 掉落與高價值寶箱、天賦欄展示 Luck 掉率明細、強化防非酋保底、從 Starfrost Festival 起推出定向藏品活動，並在未來上線永久伊莫收集卡與專屬展櫃。'
      ),
      link('https://www.aniimo.com/newslist/detail/100407', 'Official Aniimo AMA: Egg Heist Review (Dec 18)', '官方 Aniimo AMA: Egg Heist Review（12 月 18 日）', '官方 Aniimo AMA: Egg Heist Review（12 月 18 日）'),
      h(
        'Dec 24 Egg Heist Starfrost Event & Crystal Cavern Update (100411)',
        '12 月 24 日夺蛋 Starfrost 活动与 Crystal Cavern 减负（100411）',
        '12 月 24 日奪蛋 Starfrost 活動與 Crystal Cavern 減負（100411）'
      ),
      li(
        'Snowfield Bouldus Alpha & Lucky Pouchwisp: Defeat Snowfield Bouldus Alpha in the Sanctum for Gold-Plated Conches, Mystery Egg Boxes, and limited collectible "Collector’s Edition: Bubbles of Reverie - Joy". Offer Legendary Ancient Relics to Lucky Pouchwisp for a chest-bonus blessing.',
        'Snowfield Bouldus Alpha 与 Lucky Pouchwisp：击败圣所新增的 Snowfield Bouldus Alpha 限时挑战可获镀金海螺、神秘蛋盒及限定藏品「Collector’s Edition: Bubbles of Reverie - Joy」；向 Lucky Pouchwisp 献祭传说古物可获得开箱额外奖励祝福。',
        'Snowfield Bouldus Alpha 與 Lucky Pouchwisp：擊敗聖所新增的 Snowfield Bouldus Alpha 限時挑戰可獲鍍金海螺、神秘蛋盒及限定藏品「Collector’s Edition: Bubbles of Reverie - Joy」；向 Lucky Pouchwisp 獻祭傳說古物可獲得開箱額外獎勵祝福。'
      ),
      li(
        'Crystal Cavern event & Nightmare+ Co-op: Legendary chest counts in Crystal Cavern-themed Sanctums increase significantly during the event, and crystal walls impede movement less. Nightmare+ Co-op extraction goals reward Chaos Tickets, Mystery Egg Boxes, Urgent Equipment Resupply, Collectible Blind Boxes, and Glimmer. Dec 23 Known Issues (100275) also lists inaccessible Crystal Cavern areas as fixed.',
        'Crystal Cavern 与 Nightmare+ 合作挑战：活动期间 Crystal Cavern 传说宝箱大幅增加且水晶墙阻挡降低；组队完成 Nightmare 及以上难度累计撤离次数，可获 Chaos Tickets、神秘蛋盒、紧急装备补给、藏品盲盒与 Glimmer。12 月 23 日《Known Issues》（100275）另确认已修复 Crystal Cavern 部分区域无法进入的问题。',
        'Crystal Cavern 與 Nightmare+ 合作挑戰：活動期間 Crystal Cavern 傳說寶箱大幅增加且水晶牆阻擋降低；組隊完成 Nightmare 及以上難度累計撤離次數，可獲 Chaos Tickets、神秘蛋盒、緊急裝備補給、藏品盲盒與 Glimmer。12 月 23 日《Known Issues》（100275）另確認已修正 Crystal Cavern 部分區域無法進入的問題。'
      ),
    ];
  }

  if (slug === 'aniimo-rv-homeland-guide') {
    return [
      h(
        'Dec 24 Homeland & Photo Studio Updates (100411)',
        '12 月 24 日家园任务、搬运优先级与 Photo Studio 优化（100411）',
        '12 月 24 日家園任務、搬運優先級與 Photo Studio 優化（100411）'
      ),
      li(
        'Hauling priority & Build List: Lowered the priority of Hauling tasks for Aniimo in Home, improved Home Build List furniture/Aniimo display, and fixed standard Frostpine placement plus Home Season quest acceptance and reward claim notifications.',
        '搬运优先级与建造修复：下调家园伊莫搬运（Hauling）任务优先级、优化建造列表信息截断，并修复标准 Frostpine 无法放置、赛季任务无法接取与领奖状态错误。',
        '搬運優先級與建造修正：下調家園伊莫搬運（Hauling）任務優先級、最佳化建造列表資訊截斷，並修正標準 Frostpine 無法放置、賽季任務無法接取與領獎狀態錯誤。'
      ),
      li(
        'Rides, Select All & Photo Studio: Fixed missing Aniimo seats on Rides, Epic item Select All selling, controller multi-select mismatches, and added Home Aniimo support inside Photo Studio (plus Rename / Retake Cover for custom presets).',
        '载具、批量出售与摄影棚：修复部分坐骑缺少伊莫座位、全选出售漏选 Epic 物品与手柄多选异常；Photo Studio 现支持带入家园伊莫，自定义预设新增重命名与重拍封面。',
        '載具、批次出售與攝影棚：修正部分坐騎缺少伊莫座位、全選出售漏選 Epic 物品與手把多選異常；Photo Studio 現支援帶入家園伊莫，自訂預設新增重新命名與重拍封面。'
      ),
      link('https://www.aniimo.com/newslist/detail/100411', 'Official December 24 Update Notes (Dec 21)', '官方 12 月 24 日更新公告（12 月 21 日发布）', '官方 12 月 24 日更新公告（12 月 21 日發布）'),
    ];
  }

  if (slug === 'aniimo-mobile') {
    return [
      h(
        'Dev Feedback | Dec 17 & Known Issues (Dec 18): 60 FPS, Dimensity 7025-Ultra & Storage',
        '12 月 17–18 日移动端最新进展：60 FPS、天玑 7025-Ultra 排查与存储要求',
        '12 月 17–18 日行動端最新進展：60 FPS、天璣 7025-Ultra 排查與儲存要求'
      ),
      li(
        '60 FPS & Stutter Fixes: A 60 FPS option is now unlocked across all device tiers (adjust graphics/render scale to manage heat), first-use animation/skill stutters are reduced, and Xiaomi Mi 9 holds 45 FPS in open-world exploration. Egg Heist mobile load times and frame rates also received initial improvements.',
        '帧率与卡顿优化：现已向全机型开放 60 FPS 选项（高帧率发热明显，建议按硬件调节画质与渲染倍率）；首用动画/技能卡顿已缓解；官方举例 Xiaomi Mi 9 大世界可稳定 45 FPS，并初步缩短了移动端 Egg Heist 加载时间。',
        '幀率與卡頓優化：現已向全機型開放 60 FPS 選項（高幀率發熱明顯，建議按硬體調節畫質與渲染倍率）；首用動畫/技能卡頓已緩解；官方舉例 Xiaomi Mi 9 大世界可穩定 45 FPS，並初步縮短了行動端 Egg Heist 載入時間。'
      ),
      li(
        'Compatibility & Storage Checklist (Dec 18): v1.2.4192295 / Dec 18 updates resolved Android 9 crashes, Huawei shader freezes, HarmonyOS black screens, and mobile Egg Heist Jump/Dash buttons after turning into Eggs. An urgent fix is in progress for loading-screen hangs on Dimensity 7025-Ultra Android devices, and some mobile Jarley Treasure Hunt dig sites are temporarily disabled. Keep 25 GB free storage (30 GB recommended).',
        '兼容性与 12 月 18 日排查：近期已修复 Android 9 闪退、华为着色器卡死、鸿蒙黑屏与移动端夺蛋变蛋后缺失跳跃/冲刺按钮；官方正在加急修复天玑 Dimensity 7025-Ultra 机型卡加载问题，移动端 Jarley Treasure Hunt 部分挖掘点目前临时关闭。请至少预留 25 GB（大更/重装建议 30 GB）存储空间。',
        '相容性與 12 月 18 日排查：近期已修正 Android 9 閃退、華為著色器卡死、鴻蒙黑屏與行動端奪蛋變蛋後缺失跳躍/衝刺按鈕；官方正在加急修正天璣 Dimensity 7025-Ultra 機型卡載入問題，行動端 Jarley Treasure Hunt 部分挖掘點目前臨時關閉。請至少預留 25 GB（大更/重裝建議 30 GB）儲存空間。'
      ),
    ];
  }

  return [];
}
