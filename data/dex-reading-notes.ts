// Curated interpretations of dated Basic Form evidence, not gameplay tests.
type ReadingNote = { question: string; answer: string; section: 'skills' | 'traits' | 'evolution' | 'mobility' | 'habitats' };
export const dexReadingNotes: Record<string, Record<string, ReadingNote[]>> = {
  'wiki-1000-10007': {
    en: [
      { question: 'How do you reach Overcharge?', answer: 'Thunderstorm needs 20 stacks for a 10s Overcharge. Thunder Rush Claw grants 4 stacks on a hit; Thunder Rush Call grants 10. The combat skill Thundercloud Surge instead enables Basic Attack hits to grant 1 stack for 10s. Check current stacks and hit conditions; this is not a guaranteed rotation or time to fill.', section: 'traits' },
      { question: 'Are Overcharged Basic Attacks free?', answer: 'ATK lists Cost 0, but the trait separately charges 3 Energy for qualifying thundercloud explosions at 0.5s intervals during Overcharge. Do not treat the zero-cost ATK as free enhanced damage or turn the interval into guaranteed DPS. Check remaining Energy before planning the window.', section: 'skills' },
      { question: 'What changes when a skill is cast in Overcharge?', answer: 'Blink Strike adds 15s Lockdown on hit only when cast in Overcharge; Thunder Rush Claw is treated as Basic Attack Damage in that state. Check the state before the cast rather than ranking skills by Power alone. Neither condition establishes a universal best build.', section: 'skills' },
    ],
    'zh-Hans': [
      { question: '如何进入 Overcharge？', answer: 'Thunderstorm 满20层后进入持续10秒的 Overcharge。Thunder Rush Claw 命中获得4层，Thunder Rush Call 获得10层；战斗技能 Thundercloud Surge 则在10秒内让命中的普攻获得1层。先看当前层数与命中条件，不能据此认定必定按固定循环或时间蓄满。', section: 'traits' },
      { question: '强化普攻不消耗能量吗？', answer: 'ATK 标注 Cost 0，但特性另规定 Overcharge 期间符合条件的雷云爆炸按0.5秒间隔消耗3 Energy。不能把零消耗 ATK 等同于免费强化伤害，也不能把间隔换算成保证 DPS；安排强化窗口前先检查剩余能量。', section: 'skills' },
      { question: '强化状态下施技有什么变化？', answer: 'Blink Strike 仅在 Overcharge 状态施放时，对命中目标附加15秒 Lockdown；Thunder Rush Claw 在该状态下按普攻伤害处理。比较技能前应核对施放时状态，不能只按 Power 排名，也不能据此推出通用最优配装。', section: 'skills' },
    ],
    'zh-Hant': [
      { question: '如何進入 Overcharge？', answer: 'Thunderstorm 滿20層後進入持續10秒的 Overcharge。Thunder Rush Claw 命中獲得4層，Thunder Rush Call 獲得10層；戰鬥技能 Thundercloud Surge 則在10秒內讓命中的普攻獲得1層。先看目前層數與命中條件，不能據此認定必定按固定循環或時間蓄滿。', section: 'traits' },
      { question: '強化普攻不消耗能量嗎？', answer: 'ATK 標註 Cost 0，但特性另規定 Overcharge 期間符合條件的雷雲爆炸按0.5秒間隔消耗3 Energy。不能把零消耗 ATK 等同於免費強化傷害，也不能把間隔換算成保證 DPS；安排強化視窗前先檢查剩餘能量。', section: 'skills' },
      { question: '強化狀態下施技有什麼變化？', answer: 'Blink Strike 僅在 Overcharge 狀態施放時，對命中目標附加15秒 Lockdown；Thunder Rush Claw 在該狀態下按普攻傷害處理。比較技能前應核對施放時狀態，不能只按 Power 排名，也不能據此推出通用最優配裝。', section: 'skills' },
    ],
  },
  'wiki-300301-022': {
    en: [
      {question: 'Which allies benefit from the healing and domain?', answer: 'Queen’s Blessing names Wind-type allies and scales with 9% of the caster’s Max HP. Royal Pressure needs the switched-in Wind-type Aniimo to use a skill. Check your next ally’s element before planning this support; the text does not establish healing for every element.', section: 'skills'},
      {question: 'Does a 0.5s interval guarantee repeated damage?', answer: 'Royal Pressure lasts 20s and limits triggers to no more than one per 0.5s. That is a minimum interval between qualifying triggers, not automatic damage every 0.5s. The switch, skill and target-range conditions still matter; this alone cannot establish DPS.', section: 'skills'},
      {question: 'Is the listed habitat the whole Prismana event area?', answer: 'The Basic Form page lists Wildwater Gorge. The dated Prismana announcement separately lists Wildwater Gorge and Sea of Flowers for November 9–16 on each server clock. Use the event calendar for that form and window; neither source gives an exact spawn coordinate or encounter probability.', section: 'habitats'},
    ],
    'zh-Hans': [
      {question: '治疗和领域收益适用于哪些队友？', answer: 'Queen’s Blessing 指定风系队友，治疗量按施放者最大 HP 的9%计算；Royal Pressure 要求切入的风系伊莫使用技能。安排辅助前先核对下一位队友的元素，不能据此认为所有元素都能获得治疗。', section: 'skills'},
      {question: '0.5秒间隔代表自动连续伤害吗？', answer: 'Royal Pressure 持续20秒，触发间隔不少于0.5秒。这是符合条件的两次触发之间的最短间隔，不是每0.5秒自动造成伤害。切换、施技和目标范围条件仍需满足，仅凭这些文字不能计算 DPS。', section: 'skills'},
      {question: '基础栖息地等于整个 Prismana 活动区域吗？', answer: '基础形态页面列出 Wildwater Gorge；Prismana 公告另列11月9日至16日各服务器时钟下的 Wildwater Gorge 和 Sea of Flowers。查活动形态应使用活动日历；两份来源都没有给出精确坐标或遭遇概率。', section: 'habitats'},
    ],
    'zh-Hant': [
      {question: '治療和領域收益適用於哪些隊友？', answer: 'Queen’s Blessing 指定風系隊友，治療量按施放者最大 HP 的9%計算；Royal Pressure 要求切入的風系伊莫使用技能。安排輔助前先核對下一位隊友的元素，不能據此認為所有元素都能獲得治療。', section: 'skills'},
      {question: '0.5秒間隔代表自動連續傷害嗎？', answer: 'Royal Pressure 持續20秒，觸發間隔不少於0.5秒。這是符合條件的兩次觸發之間的最短間隔，不是每0.5秒自動造成傷害。切換、施技和目標範圍條件仍需滿足，僅憑這些文字不能計算 DPS。', section: 'skills'},
      {question: '基礎棲息地等於整個 Prismana 活動區域嗎？', answer: '基礎形態頁面列出 Wildwater Gorge；Prismana 公告另列11月9日至16日各伺服器時鐘下的 Wildwater Gorge 和 Sea of Flowers。查活動形態應使用活動日曆；兩份來源都沒有給出精確座標或遭遇機率。', section: 'habitats'},
    ],
  },
  'wiki-300301-008': {
    en: [
      {question: 'When does Coin Boost restore Energy?', answer: 'The mark lasts 20s. During that window, the marked target must enter Break or be defeated, then the mark transfers to another nearby target and restores 16 Energy to the applier. The trigger is limited to once every 15s. Check for a nearby transfer target; casting a zero-cost mark alone does not guarantee an immediate refund.', section: 'skills'},
      {question: 'How does party composition affect the trait?', answer: 'Each Dark-type party member raises the whole party’s Energy Regeneration Rate by 4% during battle. This is a rate benefit conditioned on party elements, not an immediate 4 Energy grant. Compare the intended party before assuming a maximum; the text does not specify a complete stacking model.', section: 'traits'},
      {question: 'Which control effect fits the encounter?', answer: 'Gold-Siphon Nali pulls targets in a frontal fan and slows them by 20% for 8s. High-Roller Toss instead applies Charm to nearby targets for 3s. Inspect range and control type before choosing; different Power values do not establish which is better for every encounter.', section: 'skills'},
    ],
    'zh-Hans': [
      {question: 'Coin Boost 什么时候回能？', answer: '标记持续20秒，期间被标记目标须进入 Break 或被击败，随后标记转移至附近另一目标，为施加者恢复16 Energy；最多每15秒触发一次。使用前应确认附近有可转移目标，零消耗施加标记本身不代表立即返能。', section: 'skills'},
      {question: '队伍构成如何影响特性？', answer: '战斗中每位暗系成员使全队 Energy 恢复速率提高4%。这是按队伍元素触发的速率收益，不是立即获得4 Energy。先对照计划中的队伍，不把假设的最大值当默认；文字也没有提供完整叠加模型。', section: 'traits'},
      {question: '哪种控制效果更符合当前遭遇？', answer: 'Gold-Siphon Nali 拉拢前方扇形内的目标并减速20%，持续8秒；High-Roller Toss 则对附近目标施加3秒 Charm。选择前先比较范围和控制类型，Power 不同不能证明某个技能在所有战斗中更好。', section: 'skills'},
    ],
    'zh-Hant': [
      {question: 'Coin Boost 什麼時候回能？', answer: '標記持續20秒，期間被標記目標須進入 Break 或被擊敗，隨後標記轉移至附近另一目標，為施加者恢復16 Energy；最多每15秒觸發一次。使用前應確認附近有可轉移目標，零消耗施加標記本身不代表立即返能。', section: 'skills'},
      {question: '隊伍構成如何影響特性？', answer: '戰鬥中每位暗系成員使全隊 Energy 恢復速率提高4%。這是按隊伍元素觸發的速率收益，不是立即獲得4 Energy。先對照計畫中的隊伍，不把假設的最大值當預設；文字也沒有提供完整疊加模型。', section: 'traits'},
      {question: '哪種控制效果更符合目前遭遇？', answer: 'Gold-Siphon Nali 拉攏前方扇形內的目標並減速20%，持續8秒；High-Roller Toss 則對附近目標施加3秒 Charm。選擇前先比較範圍和控制類型，Power 不同不能證明某個技能在所有戰鬥中更好。', section: 'skills'},
    ],
  },
  'wiki-300301-028': {
    en: [
      {question: 'What should follow a skill or Ultimate?', answer: 'Turbo Boost grants one stack after a skill or Ultimate and enhances the next Basic Attack with additional damage and BREAK. Only two stacks can exist. Check stored stacks before another cast; the entry does not prove that repeated skills without Basic Attacks preserve every potential benefit.', section: 'traits'},
      {question: 'Why compare the three spin skills beyond Power?', answer: 'All three list Cost 10 and Power 15, but Aqua Wing Spin reduces Water resistance by 15% for 20s, Gale-Wing Spin removes 5 Energy, and Darkwing Spin reduces healing received by 70% for 15s. Match the debuff to the encounter rather than ranking identical Power values.', section: 'skills'},
      {question: 'Does Jet Flight prove a traversal route?', answer: 'Skyward Torrent is an Innate combat skill: Jet Flight lasts up to 8s and also ends after 15 hits received. Pathfinding separately lists Fly Lv.2 and Swim Lv.2 without route or stamina details. Use those records for different questions; the combat state does not verify a waterfall route.', section: 'mobility'},
    ],
    'zh-Hans': [
      {question: '技能或终极技之后应关注什么？', answer: 'Turbo Boost 在技能或终极技后获得1层，强化下一次普攻的伤害与 BREAK，最多储存2层。继续施技前先检查层数；条目不能证明只连续用技能、不接普攻也能保留每次潜在收益。', section: 'traits'},
      {question: '三个旋转技能为什么不能只看 Power？', answer: '三者都列出消耗10、Power 15，但 Aqua Wing Spin 降低水抗15%持续20秒，Gale-Wing Spin 扣除5 Energy，Darkwing Spin 降低受治疗70%持续15秒。应按遭遇需要选择减益，不能用相同的 Power 排出高低。', section: 'skills'},
      {question: 'Jet Flight 能证明探索路线可行吗？', answer: 'Skyward Torrent 属于固有战斗技能：Jet Flight 最多持续8秒，受击15次也会结束。Pathfinding 另列 Fly Lv.2 和 Swim Lv.2，但没有路线或体力说明。两种记录回答不同问题，战斗状态不能验证瀑布通行路线。', section: 'mobility'},
    ],
    'zh-Hant': [
      {question: '技能或終極技之後應關注什麼？', answer: 'Turbo Boost 在技能或終極技後獲得1層，強化下一次普攻的傷害與 BREAK，最多儲存2層。繼續施技前先檢查層數；條目不能證明只連續用技能、不接普攻也能保留每次潛在收益。', section: 'traits'},
      {question: '三個旋轉技能為什麼不能只看 Power？', answer: '三者都列出消耗10、Power 15，但 Aqua Wing Spin 降低水抗15%持續20秒，Gale-Wing Spin 扣除5 Energy，Darkwing Spin 降低受治療70%持續15秒。應按遭遇需要選擇減益，不能用相同的 Power 排出高低。', section: 'skills'},
      {question: 'Jet Flight 能證明探索路線可行嗎？', answer: 'Skyward Torrent 屬於固有戰鬥技能：Jet Flight 最多持續8秒，受擊15次也會結束。Pathfinding 另列 Fly Lv.2 和 Swim Lv.2，但沒有路線或體力說明。兩種記錄回答不同問題，戰鬥狀態不能驗證瀑布通行路線。', section: 'mobility'},
    ],
  },
  '089': {
    en: [
      {question: 'When is the next skill enhanced?', answer: 'Bubble Energy gains 1 every 4s in battle and 3 when skills damage a target; 10 enters Energy Full and enhances the next skill. Check the current state before choosing a support cast. The text does not establish per-hit counting for multi-target attacks or a guaranteed time to fill.', section: 'traits'},
      {question: 'What changes between the two shield skills?', answer: 'Baa Bubble Wave grants allies along its path a 10s shield based on 7% of the caster’s Max HP, or 14% in Energy Full. Dark Tide Wave Assault instead siphons existing target shields at 50%, or 80% when enhanced. Inspect ally positioning versus enemy shields; the latter is not a guaranteed Max-HP shield.', section: 'skills'},
      {question: 'Can the healing be converted to healing per second?', answer: 'Ripples of Floating Duckweed lists 12% of the caster’s Max HP and 24% healing on Grass-type Aniimo in Energy Full, but the source ends the duration phrase with “over 6” without a unit. Keep that duration unresolved and do not calculate HPS. The Grass condition also means 24% is not the default for every ally.', section: 'skills'},
    ],
    'zh-Hans': [
      {question: '下一次技能什么时候会强化？', answer: '战斗中 Bubble Energy 每4秒获得1点，技能伤害目标时获得3点；积累10点进入 Energy Full，强化下一次技能。施放辅助前先确认当前状态；文字没有确认多目标攻击按每段计数，也不能得出必定蓄满的时间。', section: 'traits'},
      {question: '两种护盾技能有什么关键区别？', answer: 'Baa Bubble Wave 为路径上的队友提供持续10秒、相当于施放者最大 HP 7%的护盾，Energy Full 下为14%。Dark Tide Wave Assault 则吸取目标已有护盾的50%，强化后80%。前者要看队友站位，后者要看敌方已有护盾，不能把后者视为保底的最大 HP 护盾。', section: 'skills'},
      {question: '治疗数值能换算成每秒治疗量吗？', answer: 'Ripples of Floating Duckweed 列出施放者最大 HP 的12%，Energy Full 下对草系伊莫治疗提高至24%，但来源持续时间只写到“over 6”，缺少单位。因此持续时间保持未确认，不计算每秒治疗；24%也受草系条件限制，不是所有队友的默认收益。', section: 'skills'},
    ],
    'zh-Hant': [
      {question: '下一次技能什麼時候會強化？', answer: '戰鬥中 Bubble Energy 每4秒獲得1點，技能傷害目標時獲得3點；累積10點進入 Energy Full，強化下一次技能。施放輔助前先確認目前狀態；文字沒有確認多目標攻擊按每段計數，也不能得出必定蓄滿的時間。', section: 'traits'},
      {question: '兩種護盾技能有什麼關鍵區別？', answer: 'Baa Bubble Wave 為路徑上的隊友提供持續10秒、相當於施放者最大 HP 7%的護盾，Energy Full 下為14%。Dark Tide Wave Assault 則吸取目標已有護盾的50%，強化後80%。前者要看隊友站位，後者要看敵方已有護盾，不能把後者視為保底的最大 HP 護盾。', section: 'skills'},
      {question: '治療數值能換算成每秒治療量嗎？', answer: 'Ripples of Floating Duckweed 列出施放者最大 HP 的12%，Energy Full 下對草系伊莫治療提高至24%，但來源持續時間只寫到「over 6」，缺少單位。因此持續時間保持未確認，不計算每秒治療；24%也受草系條件限制，不是所有隊友的預設收益。', section: 'skills'},
    ],
  },
  '008': {
    en: [
      { question: 'Does Take Off make flight a safe default?', answer: 'Take Off enters a Flying state to evade attacks from ground enemies, but the same description says incoming damage increases while airborne. Check which attacks the encounter actually uses before staying aloft. This is not evidence of invulnerability, unlimited flight or a route that can cross every gap.', section: 'mobility' },
      { question: 'Who receives the Band Member EP benefit?', answer: 'On an Aniimo switch in battle, Band Member restores 20 EP to the next Chirpi family member switched in, at most once every 20s. The family condition matters: it is not a 20 EP refund to any teammate or on every skill cast. Check the intended next member before planning around the switch.', section: 'traits' },
      { question: 'Leaf Tornado, Tornado or Water Tornado?', answer: 'All three descriptions pull enemies toward a vortex. Leaf Tornado adds a puddle-absorption condition for extra damage; Water Tornado deducts 4 Energy per hit from the target. The plain Tornado description does not list either extra effect. Choose the effect to inspect rather than treating listed Power as proof of a better option or assuming a puddle is always present.', section: 'skills' },
    ],
    'zh-Hans': [
      { question: 'Take Off 能让空中状态一直安全吗？', answer: 'Take Off 进入 Flying 状态以躲避地面敌人的攻击，但同一描述也说明滞空时承受伤害增加。持续留在空中前，先核对当前遭遇实际使用哪些攻击；这不能证明无敌、无限飞行或所有地形都能通过。', section: 'mobility' },
      { question: 'Band Member 的 EP 收益给谁？', answer: '战斗中切换伊莫时，Band Member 为下一个切入的 Chirpi 家族成员恢复20 EP，最多每20秒触发一次。关键是家族与切换条件，不是任意队友都返还20 EP，也不是每次施放技能都触发。规划切换前，先核对下一位成员。', section: 'traits' },
      { question: 'Leaf Tornado、Tornado 和 Water Tornado 怎么比较？', answer: '三者都描述把敌人拉向漩涡中心。Leaf Tornado 的额外伤害要求吸收附近水洼；Water Tornado 则每次命中扣除目标4 Energy，普通 Tornado 没有列出这两种附加效果。先选择需要核对的功能，不能只按 Power 判断优劣，也不能假设场上必有水洼。', section: 'skills' },
    ],
    'zh-Hant': [
      { question: 'Take Off 能讓空中狀態一直安全嗎？', answer: 'Take Off 進入 Flying 狀態以躲避地面敵人的攻擊，但同一描述也說明滯空時承受傷害增加。持續留在空中前，先核對目前遭遇實際使用哪些攻擊；這不能證明無敵、無限飛行或所有地形都能通過。', section: 'mobility' },
      { question: 'Band Member 的 EP 收益給誰？', answer: '戰鬥中切換伊莫時，Band Member 為下一個切入的 Chirpi 家族成員恢復20 EP，最多每20秒觸發一次。關鍵是家族與切換條件，不是任意隊友都返還20 EP，也不是每次施放技能都觸發。規劃切換前，先核對下一位成員。', section: 'traits' },
      { question: 'Leaf Tornado、Tornado 和 Water Tornado 怎麼比較？', answer: '三者都描述把敵人拉向漩渦中心。Leaf Tornado 的額外傷害要求吸收附近水窪；Water Tornado 則每次命中扣除目標4 Energy，普通 Tornado 沒有列出這兩種附加效果。先選擇需要核對的功能，不能只按 Power 判斷優劣，也不能假設場上必有水窪。', section: 'skills' },
    ],
  },
  '019': {
    en: [
      { question: 'When is Shrouded in Mist available?', answer: 'The trait enters Shrouded in Mist after 4 basic attacks; casting a skill consumes the state to enhance that skill. Check whether the state is active before the intended cast. The wording does not establish that every cast is enhanced, that the counter survives switching, or that a timed rotation is guaranteed.', section: 'traits' },
      { question: 'What changes for Cloud Shield under Mist?', answer: 'The ordinary shield lists absorption up to 15% max HP and 15% lower stamina consumption for 20s. Under Shrouded in Mist, the description instead lists 18% absorption and 18% lower stamina consumption for 30s. This changes a defensive window, not a permanent HP increase; the snapshot does not establish stacking or refresh rules.', section: 'skills' },
      { question: 'Is Cloudwalk the same as Tromber’s Take Off?', answer: 'Cloudwalk says it floats freely among clouds. Take Off separately names a Flying state and increased incoming damage while airborne. Do not transfer that combat-state tradeoff to Cloudwalk from the animation or family name. Inspect the actual mobility description for your task; no flight duration, stamina budget or verified terrain route is supplied here.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '什么时候能使用 Shrouded in Mist？', answer: '特性在4次普攻后进入 Shrouded in Mist，施放技能会消耗该状态来强化该技能。准备使用目标技能前，应先确认状态已生效；描述不能证明每次技能都强化、切换后计数保留或固定时间循环必定成立。', section: 'traits' },
      { question: 'Cloud Shield 在雾中状态下有什么变化？', answer: '普通护盾列出最多吸收15%最大 HP 的伤害，并降低15%体力消耗，持续20秒；Shrouded in Mist 下改为18%吸收、降低18%体力消耗，持续30秒。这是防护窗口变化，不是永久增加 HP；快照没有确认叠加或刷新规则。', section: 'skills' },
      { question: 'Cloudwalk 与 Tromber 的 Take Off 相同吗？', answer: 'Cloudwalk 只描述在云层间自由漂浮；Take Off 则明确列出 Flying 状态和滞空承伤增加。不能因为动作或家族名称就把后者的战斗状态代价套到 Cloudwalk。应按实际移动说明判断任务；这里没有确认飞行时长、体力预算或可复现的地形路线。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '什麼時候能使用 Shrouded in Mist？', answer: '特性在4次普攻後進入 Shrouded in Mist，施放技能會消耗該狀態來強化該技能。準備使用目標技能前，應先確認狀態已生效；描述不能證明每次技能都強化、切換後計數保留或固定時間循環必定成立。', section: 'traits' },
      { question: 'Cloud Shield 在霧中狀態下有什麼變化？', answer: '普通護盾列出最多吸收15%最大 HP 的傷害，並降低15%體力消耗，持續20秒；Shrouded in Mist 下改為18%吸收、降低18%體力消耗，持續30秒。這是防護窗口變化，不是永久增加 HP；快照沒有確認疊加或刷新規則。', section: 'skills' },
      { question: 'Cloudwalk 與 Tromber 的 Take Off 相同嗎？', answer: 'Cloudwalk 只描述在雲層間自由漂浮；Take Off 則明確列出 Flying 狀態和滯空承傷增加。不能因為動作或家族名稱就把後者的戰鬥狀態代價套到 Cloudwalk。應按實際移動說明判斷任務；這裡沒有確認飛行時長、體力預算或可重現的地形路線。', section: 'mobility' },
    ],
  },
  '020': {
    en: [
      { question: 'Why are Nightmare duration and control duration different?', answer: 'Counting Sheep lets the next skill apply 1 Drowsiness stack every 10s; 3 stacks cause Nightmare for 20s. The same trait lists only 3s of movement/skill control and says damage removes the control effect. A 20s Nightmare label therefore does not establish a 20s stun, nor prove how other debuffs behave after the control breaks.', section: 'traits' },
      { question: 'What should I inspect before Nightmare Devourer?', answer: 'The skill first restores 5% HP to this Aniimo and nearby allies, then absorbs nearby Nightmare statuses. Each absorbed status increases healing by 2%, up to 3 stacks. Check whether suitable nearby statuses exist rather than treating the maximum as the default. A Support label alone would not establish this healing effect; the individual skill text does.', section: 'skills' },
      { question: 'Can I inherit Turbo’s mobility or location from the family?', answer: 'The Nimbi tree places Dreaple and Turbo on separate branches. Turbo lists Cloudwalk and Nimbus Fields; Dreaple lists neither mobility nor a habitat in this snapshot. The shared family confirms a relationship, not the same ability or a confirmed Dreaple spawn. Use the current official entry before committing to a location search.', section: 'evolution' },
    ],
    'zh-Hans': [
      { question: '为什么 Nightmare 持续时间不等于控制时间？', answer: 'Counting Sheep 每10秒让下一个技能施加1层 Drowsiness，3层触发持续20秒的 Nightmare。同一特性只列出3秒的移动与施技控制，并说明受到伤害会解除控制。因此20秒 Nightmare 不等于20秒眩晕，也不能由此确认控制解除后其他减益的行为。', section: 'traits' },
      { question: '使用 Nightmare Devourer 前该核对什么？', answer: '技能先为自身与附近队友恢复5% HP，再吸收附近的 Nightmare；每吸收一个状态提高2%治疗，最多3层。应先确认附近是否有符合条件的状态，不把上限当作默认治疗量。Support 标签本身不能证明治疗能力，具体技能描述才提供这项依据。', section: 'skills' },
      { question: '能从同家族推断 Turbo 的移动能力或地点吗？', answer: 'Nimbi 进化树把 Dreaple 与 Turbo 列为不同分支。Turbo 记载 Cloudwalk 与 Nimbus Fields，Dreaple 在此快照却没有移动能力或栖息地字段。共享家族只能确认关系，不能确认同能力或 Dreaple 出现点；投入地点搜索前先核对当前官方条目。', section: 'evolution' },
    ],
    'zh-Hant': [
      { question: '為什麼 Nightmare 持續時間不等於控制時間？', answer: 'Counting Sheep 每10秒讓下一個技能施加1層 Drowsiness，3層觸發持續20秒的 Nightmare。同一特性只列出3秒的移動與施技控制，並說明受到傷害會解除控制。因此20秒 Nightmare 不等於20秒暈眩，也不能由此確認控制解除後其他減益的行為。', section: 'traits' },
      { question: '使用 Nightmare Devourer 前該核對什麼？', answer: '技能先為自身與附近隊友恢復5% HP，再吸收附近的 Nightmare；每吸收一個狀態提高2%治療，最多3層。應先確認附近是否有符合條件的狀態，不把上限當作預設治療量。Support 標籤本身不能證明治療能力，具體技能描述才提供這項依據。', section: 'skills' },
      { question: '能從同家族推斷 Turbo 的移動能力或地點嗎？', answer: 'Nimbi 進化樹把 Dreaple 與 Turbo 列為不同分支。Turbo 記載 Cloudwalk 與 Nimbus Fields，Dreaple 在此快照卻沒有移動能力或棲息地欄位。共享家族只能確認關係，不能確認同能力或 Dreaple 出現點；投入地點搜尋前先核對目前官方條目。', section: 'evolution' },
    ],
  },
  '001': {
    en: [
      { question: 'Fire Kick or Pebble Kick: what changes after a dodge?', answer: 'Both descriptions condition their extra effect on successfully dodging an attack. Fire Kick lists a 20% damage increase for 20s; Pebble Kick instead applies Lockdown for 8s. Choose which effect you need to inspect, then confirm the dodge trigger in your client. Their listed Power values alone do not establish a better damage option.', section: 'skills' },
      { question: 'How is this different from Inferlupa?', answer: 'Emberpup ties Scorching Flames to elementally countered targets; Inferlupa ties Full Energy to 8 basic attacks before an enhanced skill. This is a matchup condition versus an attack-count condition, not a higher/lower strength ranking. The family tree connects them through Flameruff but does not supply evolution requirements.', section: 'traits' },
      { question: 'Does Hustle replace a traversal ability?', answer: 'Hustle increases movement speed by spending stamina. Its description does not establish gliding, swimming or unlimited sprinting. For a route requiring a specific traversal action, use the ability directory to find a record explicitly documenting that action rather than choosing on movement speed alone.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: 'Fire Kick 和 Pebble Kick：闪避后该看什么差异？', answer: '两段描述都把额外效果绑定到成功闪避攻击。Fire Kick 列出持续20秒的20%伤害提升，Pebble Kick 则施加8秒 Lockdown。先决定要核对哪种效果，再在客户端确认闪避触发；不能仅凭列出的 Power 数值判定哪个伤害更好。', section: 'skills' },
      { question: '它与 Inferlupa 的触发思路有什么不同？', answer: 'Emberpup 的 Scorching Flames 要求目标受到元素克制；Inferlupa 的 Full Energy 则要求先进行8次普攻再强化技能。这是对局条件与攻击计数条件的差异，不是强弱排名。进化树通过 Flameruff 连接两者，但没有给出进化所需条件。', section: 'traits' },
      { question: 'Hustle 能代替专项探索能力吗？', answer: 'Hustle 的说明是消耗体力提高移动速度，没有确认滑翔、游泳或无限冲刺。如果路线需要特定通行操作，应在能力目录寻找明确记载该操作的条目，而不是只按移动速度选择。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: 'Fire Kick 和 Pebble Kick：閃避後該看什麼差異？', answer: '兩段描述都把額外效果綁定到成功閃避攻擊。Fire Kick 列出持續20秒的20%傷害提升，Pebble Kick 則施加8秒 Lockdown。先決定要核對哪種效果，再於客戶端確認閃避觸發；不能僅憑列出的 Power 數值判定哪個傷害更好。', section: 'skills' },
      { question: '它與 Inferlupa 的觸發思路有何不同？', answer: 'Emberpup 的 Scorching Flames 要求目標受到元素剋制；Inferlupa 的 Full Energy 則要求先進行8次普攻再強化技能。這是對局條件與攻擊計數條件的差異，不是強弱排名。進化樹透過 Flameruff 連接兩者，但沒有給出進化所需條件。', section: 'traits' },
      { question: 'Hustle 能代替專項探索能力嗎？', answer: 'Hustle 的說明是消耗體力提高移動速度，沒有確認滑翔、游泳或無限衝刺。如果路線需要特定通行操作，應在能力目錄尋找明確記載該操作的條目，而不是只按移動速度選擇。', section: 'mobility' },
    ],
  },
  '004': {
    en: [
      { question: 'What should I check before spending Full Energy?', answer: 'The trait requires 8 basic attacks in battle and enhances the next skill, whose damage is treated as basic attack damage. The important check is whether Full Energy is active before that skill, not whether a skill has the largest listed Power. This snapshot does not establish counter persistence, reset behavior or a timed rotation.', section: 'traits' },
      { question: 'Which enhanced effect matches the task?', answer: 'Crossfire lists up to 9 hits and a 45% Might increase during Full Energy; Unbroken Flameruff Spirit changes from 5 to 7 ricochets and describes a stacking BREAK-efficiency effect. These answer different questions: repeated hits versus ricochets and BREAK support. Neither text proves that every hit lands or establishes DPS.', section: 'skills' },
      { question: 'Can the family tree tell me where to obtain it?', answer: 'The tree places Inferlupa and Scorchhowl on separate branches after Flameruff. It does not establish the item, level or quest for either branch. Inferlupa has no habitat listed in this snapshot, so do not reuse Emberpup locations as confirmed Inferlupa spawns.', section: 'evolution' },
    ],
    'zh-Hans': [
      { question: '消耗 Full Energy 前应该确认什么？', answer: '特性要求在战斗中进行8次普攻，随后强化下一个技能，并将该技能的伤害视作普攻伤害。关键是施放前是否已进入 Full Energy，而不是哪个技能列出的 Power 最大。当前快照没有确认计数保留、重置行为或按秒执行的循环。', section: 'traits' },
      { question: '哪种强化效果更符合当前任务？', answer: 'Crossfire 列出最多9段命中，并在 Full Energy 期间提升45% Might；Unbroken Flameruff Spirit 则从5次弹射变为7次，同时描述可叠加的 BREAK 效率效果。前者关注多段命中，后者关注弹射和 BREAK 辅助；两段说明都不能证明每段必定命中，也不能直接得出 DPS。', section: 'skills' },
      { question: '能从进化树推断获取地点吗？', answer: '进化树把 Inferlupa 与 Scorchhowl 列为 Flameruff 之后的不同分支，却没有给出分支所需道具、等级或任务。此快照没有列出 Inferlupa 的栖息地，不能把 Emberpup 的地点直接当作已确认的 Inferlupa 出现点。', section: 'evolution' },
    ],
    'zh-Hant': [
      { question: '消耗 Full Energy 前應該確認什麼？', answer: '特性要求在戰鬥中進行8次普攻，隨後強化下一個技能，並將該技能的傷害視作普攻傷害。關鍵是施放前是否已進入 Full Energy，而不是哪個技能列出的 Power 最大。目前快照沒有確認計數保留、重置行為或按秒執行的循環。', section: 'traits' },
      { question: '哪種強化效果更符合目前任務？', answer: 'Crossfire 列出最多9段命中，並在 Full Energy 期間提升45% Might；Unbroken Flameruff Spirit 則從5次彈射變為7次，同時描述可疊加的 BREAK 效率效果。前者關注多段命中，後者關注彈射和 BREAK 輔助；兩段說明都不能證明每段必定命中，也不能直接得出 DPS。', section: 'skills' },
      { question: '能從進化樹推斷取得地點嗎？', answer: '進化樹把 Inferlupa 與 Scorchhowl 列為 Flameruff 之後的不同分支，卻沒有給出分支所需道具、等級或任務。此快照沒有列出 Inferlupa 的棲息地，不能把 Emberpup 的地點直接當作已確認的 Inferlupa 出現點。', section: 'evolution' },
    ],
  },
  '005': {
    en: [
      { question: 'What is the useful window after a skill?', answer: 'Grand Sorcerer adds damage equal to 6 Might to basic attack hits for 5s after a skill. Inspect this as a skill-to-basic-attack window, not a permanent increase to the ATK attribute. The text does not establish how repeated skill uses stack or refresh it; confirm that behavior before planning a rotation.', section: 'traits' },
      { question: 'What must happen for Star Glide to improve EP recovery?', answer: 'The condition is hitting the same target 3 times, granting 10% increased EP recovery rate for 10s. Hitting three different targets is not the stated trigger, and recovery rate is not an immediate EP refund. Check repeated hits on one target rather than assuming every cast gives the recovery benefit.', section: 'skills' },
      { question: 'Does the word Glide confirm an exploration ability?', answer: 'Star Glide appears in the combat skill list. The mobility list is empty, so the combat animation does not establish an exploration glide. For crossing a gap, look for a documented mobility ability. Empty data is not proof that Celestis has no mobility in the live game.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '施放技能后应关注哪个收益窗口？', answer: 'Grand Sorcerer 在使用技能后的5秒内，让普攻命中附加相当于6 Might 的伤害。应把它理解为技能后接普攻的时间窗口，而不是 ATK 属性永久增加。描述没有确认连续用技能时能否叠加或刷新，安排循环前需要在客户端核对。', section: 'traits' },
      { question: 'Star Glide 提升 EP 恢复需要什么条件？', answer: '条件是命中同一目标3次，随后 EP 恢复速率提高10%，持续10秒。命中三个不同目标不是文字记载的触发方式，恢复速率也不等于立即返还 EP。应确认同目标连续命中，而不是假设每次施放都有恢复收益。', section: 'skills' },
      { question: '技能名称里的 Glide 能证明探索滑翔吗？', answer: 'Star Glide 位于战斗技能列表，移动能力列表则为空，因此战斗动作不能证明具备探索滑翔。需要跨越地形时，应寻找有明确移动能力记载的候选；资料为空也不证明 Celestis 在当前游戏中完全没有移动能力。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '施放技能後應關注哪個收益窗口？', answer: 'Grand Sorcerer 在使用技能後的5秒內，讓普攻命中附加相當於6 Might 的傷害。應把它理解為技能後接普攻的時間窗口，而不是 ATK 屬性永久增加。描述沒有確認連續用技能時能否疊加或刷新，安排循環前需要於客戶端核對。', section: 'traits' },
      { question: 'Star Glide 提升 EP 恢復需要什麼條件？', answer: '條件是命中同一目標3次，隨後 EP 恢復速率提高10%，持續10秒。命中三個不同目標不是文字記載的觸發方式，恢復速率也不等於立即返還 EP。應確認同目標連續命中，而不是假設每次施放都有恢復收益。', section: 'skills' },
      { question: '技能名稱裡的 Glide 能證明探索滑翔嗎？', answer: 'Star Glide 位於戰鬥技能列表，移動能力列表則為空，因此戰鬥動作不能證明具備探索滑翔。需要跨越地形時，應尋找有明確移動能力記載的候選；資料為空也不證明 Celestis 在目前遊戲中完全沒有移動能力。', section: 'mobility' },
    ],
  },
  '083': {
    en: [
      { question: 'How do Power Surge and Charged Geyser sustain Energy?', answer: 'Power Surge refunds 4 EP whenever Besauce casts a skill while below 20 EP. Charged Geyser separately restores 15 Energy immediately plus 0.8 Energy/s for 12s (9.6 over time, 24.6 total). Time low-EP casts before refilling above 20 EP to trigger the 4 EP refund.', section: 'traits' },
      { question: 'Why pair Besauce with a Lightning main DPS?', answer: 'Innate skill Electric Dance Frenzy creates a music space that lowers hit targets’ Lightning resistance by 24% for 30s. That 30s debuff window aligns well with swapping back to a primary Lightning attacker.', section: 'skills' },
      { question: 'Are habitats or mobility abilities listed on the Wiki?', answer: 'The Basic Form Wiki record does not currently list habitats or open-world mobility abilities for Besauce (#082). Check the in-game Aniilog for live spawn tracking.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: 'Power Surge 与 Charged Geyser 如何联动回能？', answer: '特性 Power Surge 在低于 20 EP 施放技能时返还 4 EP；战斗技能 Charged Geyser 则立即回复 15 Energy，并在 12 秒内每秒回复 0.8 Energy（共 24.6）。先在低 EP 区间触发 4 EP 返还、再抬升能量线更贴合条件。', section: 'traits' },
      { question: '为什么适合搭配雷系主 C？', answer: '固有技 Electric Dance Frenzy 生成独立音乐空间造成伤害，并使目标雷属性抗性降低 24%，持续长达 30 秒，覆盖切回雷系主输出手的爆发窗口。', section: 'skills' },
      { question: '官方页面是否标注了栖息地与移动能力？', answer: '当前官方基础形态记录暂未列出 Besauce（#082）的栖息地与探索移动能力，具体分布请以游戏内图鉴追踪为准。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: 'Power Surge 與 Charged Geyser 如何聯動回能？', answer: '特性 Power Surge 在低於 20 EP 施放技能時返還 4 EP；戰鬥技能 Charged Geyser 則立即回復 15 Energy，並在 12 秒內每秒回復 0.8 Energy（共 24.6）。先在低 EP 區間觸發 4 EP 返還、再抬升能量線更貼合條件。', section: 'traits' },
      { question: '為什麼適合搭配雷系主 C？', answer: '固有技 Electric Dance Frenzy 生成獨立音樂空間造成傷害，並使目標雷屬性抗性降低 24%，持續長達 30 秒，覆蓋切回雷系主輸出手的爆發視窗。', section: 'skills' },
      { question: '官方頁面是否標註了棲息地與移動能力？', answer: '目前官方基礎形態記錄暫未列出 Besauce（#082）的棲息地與探索移動能力，具體分佈請以遊戲內圖鑑追蹤為準。', section: 'habitats' },
    ],
  },
  'wiki-1000-10006': {
    en: [
      { question: 'What is the fastest way to place 3 Refracting Feathers?', answer: 'Refracted Feather Array caps at 3 feathers (+6% Crit Rate each, up to +18%), and Basic Attacks drop at most 1 feather every 3s. Featherblade Chase and Gleamwing Chase drop feathers on both sides of the target immediately, while Gleamwing Chase also removes caster debuffs.', section: 'traits' },
      { question: 'How does Dazzling Prismglare form the closed array?', answer: 'Dazzling Prismglare requires 3 Refracting Feathers on the field to relocate them around the target and link beams into an 8s closed array dealing 9 Might every 0.3s along its boundary. Gale Bind (12s Lockdown) and Bewinged Kaleido-Eye (8m pull + 3s Confused) help keep targets on that edge.', section: 'skills' },
      { question: 'What does Gust provide outside battle?', answer: 'Mobility lists Gust, creating a rectangular wind field lasting 5s.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '如何快速铺满 3 枚折射羽（Refracting Feather）？', answer: '特性最多同时存在 3 枚羽毛（每枚提升 6% 暴击率，满层 +18%），仅靠普攻每 3 秒最多掉落 1 枚。使用 Featherblade Chase 或带驱散自身的 Gleamwing Chase 可直接在锁定目标左右两侧落羽，更快凑齐 3 枚上限。', section: 'traits' },
      { question: 'Dazzling Prismglare 闭合羽阵需要什么前置条件？', answer: '场上必须已有 3 枚羽毛，Dazzling Prismglare 才会将它们重定位至目标周围并连线形成持续 8 秒的闭合阵（边缘每 0.3 秒造成 9 Might 伤害）；配合 Gale Bind（12 秒定身）或 Bewinged Kaleido-Eye（8 米聚怪 + 3 秒混乱）更容易命中边缘。', section: 'skills' },
      { question: '大世界探索提供什么移动能力？', answer: '移动能力栏列出 Gust，可拍翼生成持续 5 秒的矩形风场。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '如何快速鋪滿 3 枚折射羽（Refracting Feather）？', answer: '特性最多同時存在 3 枚羽毛（每枚提升 6% 暴擊率，滿層 +18%），僅靠普攻每 3 秒最多掉落 1 枚。使用 Featherblade Chase 或帶驅散自身的 Gleamwing Chase 可直接在鎖定目標左右兩側落羽，更快湊齊 3 枚上限。', section: 'traits' },
      { question: 'Dazzling Prismglare 閉合羽陣需要什麼前置條件？', answer: '場上必須已有 3 枚羽毛，Dazzling Prismglare 才會將它們重定位至目標周圍並連線形成持續 8 秒的閉合陣（邊緣每 0.3 秒造成 9 Might 傷害）；配合 Gale Bind（12 秒定身）或 Bewinged Kaleido-Eye（8 公尺聚怪 + 3 秒混亂）更容易命中邊緣。', section: 'skills' },
      { question: '大世界探索提供什麼移動能力？', answer: '移動能力欄列出 Gust，可拍翼生成持續 5 秒的矩形風場。', section: 'mobility' },
    ],
  },
  'wiki-300301-111': {
    en: [
      { question: 'How do you shortcut the 8 Shadow stacks on Heart Spike?', answer: 'Heart Spike normally builds 1 Shadow stack per Crit up to 8 stacks for an enhanced 45 Might Tail Hook that heals 3% of lost HP. Landing a Crit on the second slam of Shadow Avatar immediately grants all 8 stacks, and distance raises its Crit Rate bonus up to +30% (stacking well after Shadow Wing Slash’s +35% Crit Rate for 20s).', section: 'traits' },
      { question: 'How does Ekrim support the team’s Break window?', answer: 'As a Dark BREAK specialist (542 BST), Ekrim’s Innate skill Honor Among Thieves steals 20% BREAK Efficiency from hit targets for 20s, while Flamewing Slash applies a 20s Lockdown and Guilty Hook pulls non-Alpha enemies forward.', section: 'skills' },
      { question: 'Where is Ekrim’s published habitat?', answer: 'The official Basic Form record lists Cloudreach Falls.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: '如何快速叠满 Heart Spike 的 8 层暗影（Shadow）？', answer: '常规每次暴击叠 1 层，满 8 层强化下次普攻（45 Might 伤害并回复已损失生命值的 3%）。若先开 Shadow Wing Slash（20 秒内 +35% 暴击率），再用 Shadow Avatar 二段砸地触发暴击（距离越远额外暴击率越高，最高 +30%），可直接一次性叠满 8 层。', section: 'traits' },
      { question: '作为暗系破韧手（BREAK）有哪些核心控制与削韧手段？', answer: '固有技 Honor Among Thieves 可偷取目标 20% 破韧效率持续 20 秒；配合 Flamewing Slash 的 20 秒定身（Lockdown）以及 Guilty Hook 对非首领目标的钩爪拉拽，兼具削韧与控场。', section: 'skills' },
      { question: '官方记录的栖息地在哪里？', answer: '官方基础形态页面列出栖息地为 Cloudreach Falls。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: '如何快速疊滿 Heart Spike 的 8 層暗影（Shadow）？', answer: '常規每次暴擊疊 1 層，滿 8 層強化下次普攻（45 Might 傷害並回復已損失生命值的 3%）。若先開 Shadow Wing Slash（20 秒內 +35% 暴擊率），再用 Shadow Avatar 二段砸地觸發暴擊（距離越遠額外暴擊率越高，最高 +30%），可直接一次性疊滿 8 層。', section: 'traits' },
      { question: '作為暗系破韌手（BREAK）有哪些核心控制與削韌手段？', answer: '固有技 Honor Among Thieves 可偷取目標 20% 破韌效率持續 20 秒；配合 Flamewing Slash 的 20 秒定身（Lockdown）以及 Guilty Hook 對非首領目標的鉤爪拉拽，兼具削韌與控場。', section: 'skills' },
      { question: '官方記錄的棲息地在哪裡？', answer: '官方基礎形態頁面列出棲息地為 Cloudreach Falls。', section: 'habitats' },
    ],
  },
  'wiki-1000-10004': {
    en: [
      { question: 'Which skills keep Elastic Burst active vs consume it?', answer: 'The Wiki labels the 4-stack state [Bounce Burst] in Elastic Potential and [Elastic Burst] across skills (also granted instantly by Innate skill Bouncy). Spring Thrust (+30% caster DMG for 20s) and Hop Dash (instant uncharged 6s Paralysis) check for the state without consuming it, whereas the 3rd hit of Tail Flick Combo consumes it for +80% Might bonus damage—cast your non-consuming buffs first.', section: 'skills' },
      { question: 'When should you charge Hop Dash?', answer: 'Outside the burst state, holding Hop Dash to full charge increases range, adds +50% damage, and applies 6s Paralysis. While the burst state is active, even an uncharged tap inflicts Paralysis.', section: 'traits' },
      { question: 'What mobility utility does Hoptail bring?', answer: 'Hoptail provides High Jump for vertical open-world traversal alongside dual Wind / Lightning element coverage.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '施放顺序上哪些技能保留爆发态、哪个技能会消耗它？', answer: '特性满 4 层或施放固有技 Bouncy 可直接进入爆发态（官方特性写作 Bounce Burst，技能文本写作 Elastic Burst）。Spring Thrust（获得 20 秒 +30% 增伤）与 Hop Dash（无需蓄力直接附加 6 秒麻痹）只判定状态而不消耗；Tail Flick Combo 第三段则会消耗该状态打出 80% Might 额外伤害，因此应先开增伤/麻痹再打三段收尾。', section: 'skills' },
      { question: 'Hop Dash 什么时候需要长按蓄力？', answer: '非爆发态下蓄满可扩大距离、提升 50% 伤害并附加 6 秒麻痹；处于爆发态时点按即可附加麻痹，长按则侧重拿满 +50% 蓄力增伤与距离。', section: 'traits' },
      { question: '探索与配队上有什么双栖价值？', answer: '提供大世界垂直探索常用的 High Jump（高跳），同时具备风 / 雷双属性打击面。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '施放順序上哪些技能保留爆發態、哪個技能會消耗它？', answer: '特性滿 4 層或施放固有技 Bouncy 可直接進入爆發態（官方特性寫作 Bounce Burst，技能文本寫作 Elastic Burst）。Spring Thrust（獲得 20 秒 +30% 增傷）與 Hop Dash（無需蓄力直接附加 6 秒麻痺）只判定狀態而不消耗；Tail Flick Combo 第三段則會消耗該狀態打出 80% Might 額外傷害，因此應先開增傷／麻痺再打三段收尾。', section: 'skills' },
      { question: 'Hop Dash 什麼時候需要長按蓄力？', answer: '非爆發態下蓄滿可擴大距離、提升 50% 傷害並附加 6 秒麻痺；處於爆發態時點按即可附加麻痺，長按則側重拿滿 +50% 蓄力增傷與距離。', section: 'traits' },
      { question: '探索與配隊上有什麼雙棲價值？', answer: '提供大世界垂直探索常用的 High Jump（高跳），同時具備風／雷雙屬性打擊面。', section: 'mobility' },
    ],
  },
  '010': {
    en: [
      { question: 'How do you activate Victory Concerto’s +40% BREAK efficiency?', answer: 'Victory Concerto grants +40% BREAK efficiency while shielded, and Gale Guard grants a 20s shield (10% max HP base, scaling +10% per hit taken in stance up to +100%). Open with Gale Guard before your BREAK window, then trigger BREAK to play Concerto and cut team stamina cost by 30%.', section: 'traits' },
      { question: 'Which tornado skill fits different encounters?', answer: 'Leaf Tornado absorbs nearby puddles for +100% extra damage (pairs well with Water puddle creators), Water Tornado deducts 4 Energy per hit, and Pause Gust pulls enemies along two converging whirlwinds. Ceasefire Drum separately gives allies 35% damage reduction for 7s.', section: 'skills' },
      { question: 'Where is Tubster’s published habitat?', answer: 'The official Basic Form record lists The Argent Strait; no open-world mobility ability is listed.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: '如何触发特性 Victory Concerto 的 +40% 破韧效率？', answer: '特性要求处于护盾状态才能获得 +40% BREAK 效率。先施放 Gale Guard 获得持续 20 秒的护盾（基础 10% 最大生命，防御姿态受击每次 +10% 最高 +100%），再打破韧即可触发 Concerto 使全队体力消耗降低 30%。', section: 'traits' },
      { question: '几个龙卷技能分别适合什么场景？', answer: 'Leaf Tornado 可吸收附近水洼造成 +100% 额外伤害（适合搭档造水洼队友）；Water Tornado 每次命中扣除目标 4 点能量；Pause Gust 双旋风交汇聚怪爆炸；固有技 Ceasefire Drum 则提供 7 秒 35% 全队减伤领域。', section: 'skills' },
      { question: '官方标注的栖息地在哪里？', answer: '官方基础形态记录列出栖息地为 The Argent Strait，暂未列出大世界移动能力。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: '如何觸發特性 Victory Concerto 的 +40% 破韌效率？', answer: '特性要求處於護盾狀態才能獲得 +40% BREAK 效率。先施放 Gale Guard 獲得持續 20 秒的護盾（基礎 10% 最大生命，防禦姿態受擊每次 +10% 最高 +100%），再打破韌即可觸發 Concerto 使全隊體力消耗降低 30%。', section: 'traits' },
      { question: '幾個龍捲技能分別適合什麼場景？', answer: 'Leaf Tornado 可吸收附近水窪造成 +100% 額外傷害（適合搭檔造水窪隊友）；Water Tornado 每次命中扣除目標 4 點能量；Pause Gust 雙旋風交匯聚怪爆炸；固有技 Ceasefire Drum 則提供 7 秒 35% 全隊減傷領域。', section: 'skills' },
      { question: '官方標註的棲息地在哪裡？', answer: '官方基礎形態記錄列出棲息地為 The Argent Strait，暫未列出大世界移動能力。', section: 'habitats' },
    ],
  },
  '053': {
    en: [
      { question: 'How do Appeal and Hydro Roll stack BREAK efficiency?', answer: 'Appeal grants +30% BREAK efficiency for 15s (20s CD) on entering battle when an opposite-sex Susuta family member is in the party. Hydro Roll separately absorbs nearby water environments for +30% BREAK efficiency for 15s—pair with Water Cannon / Water Cannonade puddles when fighting away from natural water.', section: 'traits' },
      { question: 'What makes Splash Shield valuable in multi-hit combos?', answer: 'Splash Shield provides an 8% max HP Water Shield for 15s and adds one extra instance of skill damage per skill hit (0.5s trigger interval), turning sustained hits into steady extra output.', section: 'skills' },
      { question: 'Where can Panpanta be found?', answer: 'The Basic Form Wiki record lists Echoback Landing as its habitat.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: 'Appeal 与 Hydro Roll 如何叠加破韧效率？', answer: '队伍中有异性 Susuta 家族成员时，入战触发 Appeal 获得 15 秒 +30% BREAK 效率（冷却 20 秒）；在有水环境或用 Water Cannon / Water Cannonade 制造水洼后施放 Hydro Roll，可再获 15 秒 +30% BREAK 效率。', section: 'traits' },
      { question: 'Splash Shield 在技能循环中的核心价值是什么？', answer: '除 15 秒 8% 最大生命护盾外，护盾存续期间每次技能命中还会额外附加一段技能伤害（触发间隔 0.5 秒），适合衔接高频命中技能。', section: 'skills' },
      { question: '官方记录的栖息地在哪里？', answer: '基础形态官方记录列出栖息地为 Echoback Landing。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: 'Appeal 與 Hydro Roll 如何疊加破韌效率？', answer: '隊伍中有異性 Susuta 家族成員時，入戰觸發 Appeal 獲得 15 秒 +30% BREAK 效率（冷卻 20 秒）；在有水環境或用 Water Cannon / Water Cannonade 製造水窪後施放 Hydro Roll，可再獲 15 秒 +30% BREAK 效率。', section: 'traits' },
      { question: 'Splash Shield 在技能循環中的核心價值是什麼？', answer: '除 15 秒 8% 最大生命護盾外，護盾存續期間每次技能命中還會額外附加一段技能傷害（觸發間隔 0.5 秒），適合銜接高頻命中技能。', section: 'skills' },
      { question: '官方記錄的棲息地在哪裡？', answer: '基礎形態官方記錄列出棲息地為 Echoback Landing。', section: 'habitats' },
    ],
  },
  '067': {
    en: [
      { question: 'How do Counter Strike and Wind Counter synergize?', answer: 'Counter Strike grants +25% BREAK efficiency for 10s whenever Helgon is attacked. Timing Wind Counter (+30% damage reduction) right as an enemy hits adds another +20% BREAK efficiency for 10s and stuns the attacker for 1.5s.', section: 'traits' },
      { question: 'How do you stay durable while fishing for counters?', answer: 'Wind Tackle grants 15% damage reduction for 10s and knocks back small targets, bridging the gap between Wind Counter windows before finishing with Skyfall.', section: 'skills' },
      { question: 'What habitat and mobility are published for Helgon?', answer: 'Official Basic Form records list Russet Highlands as its habitat and Bilateral as its mobility ability.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: 'Counter Strike 与 Wind Counter 如何联动破韧？', answer: '受击即触发特性 Counter Strike（10 秒 +25% BREAK 效率）；若在敌人攻击瞬间施放 Wind Counter（30% 减伤并反击），可额外叠加 10 秒 +20% BREAK 效率并眩晕目标 1.5 秒。', section: 'traits' },
      { question: '反击空窗期如何维持坦度？', answer: '可用 Wind Tackle 获取 10 秒 15% 减伤并击退小型目标，在两轮反击之间衔接，最后用固有技 Skyfall 砸地收尾。', section: 'skills' },
      { question: '栖息地与移动能力记录是什么？', answer: '官方基础形态列出栖息地为 Russet Highlands，移动能力为 Bilateral。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: 'Counter Strike 與 Wind Counter 如何聯動破韌？', answer: '受擊即觸發特性 Counter Strike（10 秒 +25% BREAK 效率）；若在敵人攻擊瞬間施放 Wind Counter（30% 減傷並反擊），可額外疊加 10 秒 +20% BREAK 效率並暈眩目標 1.5 秒。', section: 'traits' },
      { question: '反擊空窗期如何維持坦度？', answer: '可用 Wind Tackle 取得 10 秒 15% 減傷並擊退小型目標，在兩輪反擊之間銜接，最後用固有技 Skyfall 砸地收尾。', section: 'skills' },
      { question: '棲息地與移動能力記錄是什麼？', answer: '官方基礎形態列出棲息地為 Russet Highlands，移動能力為 Bilateral。', section: 'mobility' },
    ],
  },
  '075': {
    en: [
      { question: 'Why is Tunneling central to Minespine’s BREAK output?', answer: 'Earth Affinity allows Minespine to cast skills while in the Tunneling state and deal +20% extra BREAK. Pair Tunneling with sustained multi-hit Seismic Wave (8s) or piercing Earth Spikes.', section: 'traits' },
      { question: 'How do Seismic Wave and Meteors differ?', answer: 'Seismic Wave deals continuous AoE shockwaves every second for 8s, whereas Innate skill Meteors bursts all stored mineral energy overhead for concentrated AoE impact.', section: 'skills' },
      { question: 'What traversal utility does Minespine offer?', answer: 'Mobility lists Tunnel for underground traversal; Basic Form habitats are not currently listed on the Wiki.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '为什么掘地状态（Tunneling）对 Minespine 破韧最关键？', answer: '特性 Earth Affinity 允许它在掘地期间直接施放技能，并额外造成 20% BREAK，非常适合在掘地态下衔接持续 8 秒的 Seismic Wave 或穿透型 Earth Spikes。', section: 'traits' },
      { question: 'Seismic Wave 与 Meteors 在输出节奏上有什么区别？', answer: 'Seismic Wave 偏持续压制（8 秒内每秒释放冲击波），固有技 Meteors 则是将背部矿物能量倾泻至空中砸落的范围爆发。', section: 'skills' },
      { question: '大世界移动能力与栖息地状态？', answer: '移动能力为 Tunnel（掘地）；当前官方基础形态页面暂未列出栖息地。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '為什麼掘地狀態（Tunneling）對 Minespine 破韌最關鍵？', answer: '特性 Earth Affinity 允許它在掘地期間直接施放技能，並額外造成 20% BREAK，非常適合在掘地態下銜接持續 8 秒的 Seismic Wave 或穿透型 Earth Spikes。', section: 'traits' },
      { question: 'Seismic Wave 與 Meteors 在輸出節奏上有什麼區別？', answer: 'Seismic Wave 偏持續壓制（8 秒內每秒釋放衝擊波），固有技 Meteors 則是將背部礦物能量傾瀉至空中砸落的範圍爆發。', section: 'skills' },
      { question: '大世界移動能力與棲息地狀態？', answer: '移動能力為 Tunnel（掘地）；目前官方基礎形態頁面暫未列出棲息地。', section: 'mobility' },
    ],
  },
  '017': {
    en: [
      { question: 'How does Leafy generate grass fields for its kit?', answer: 'Off-field trait Power of Nature spawns grass under a teammate after they cast 3 skills, and Cyclone of Leaves generates a 20s grassland around Leafy. Both set up Vitality Blooms and Vine Entanglement.', section: 'traits' },
      { question: 'What buffs and control require standing on grass?', answer: 'Vitality Blooms restores 2.4 EP/s to Grass teammates for 12s and upgrades nearby grass to restore 1% HP/s; Vine Entanglement stuns enemies standing on grass for 3s. Lotus Bloom separately heals the whole team for 15% of Leafy’s max HP and grants +15% Grass Enhancement for 30s.', section: 'skills' },
      { question: 'Where is Leafy’s published habitat?', answer: 'The Basic Form Wiki page lists The Mistwoods.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: 'Leafy 如何稳定铺设草地触发技能联动？', answer: '后台特性 Power of Nature 会在队友施放 3 次技能后于其脚下生成草地；登场后施放 Cyclone of Leaves 也可在周围生成持续 20 秒的草地，为后续技能铺场。', section: 'traits' },
      { question: '哪些回复与控制依赖草地条件？', answer: 'Vitality Blooms 为范围内草系队友提供 12 秒每秒 2.4 EP 回复，并将周围草地升级为每秒 1% 生命回复；Vine Entanglement 对站在草地上的敌人附加 3 秒眩晕；固有技 Lotus Bloom 则全队瞬抬 15% 最大生命并提供 30 秒 +15% 草系增伤。', section: 'skills' },
      { question: '官方记录的栖息地在哪里？', answer: '基础形态官方页面列出栖息地为 The Mistwoods。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: 'Leafy 如何穩定鋪設草地觸發技能聯動？', answer: '後台特性 Power of Nature 會在隊友施放 3 次技能後於其腳下生成草地；登場後施放 Cyclone of Leaves 也可在周圍生成持續 20 秒的草地，為後續技能鋪場。', section: 'traits' },
      { question: '哪些回復與控制依賴草地條件？', answer: 'Vitality Blooms 為範圍內草系隊友提供 12 秒每秒 2.4 EP 回復，並將周圍草地升級為每秒 1% 生命回復；Vine Entanglement 對站在草地上的敵人附加 3 秒暈眩；固有技 Lotus Bloom 則全隊瞬抬 15% 最大生命並提供 30 秒 +15% 草系增傷。', section: 'skills' },
      { question: '官方記錄的棲息地在哪裡？', answer: '基礎形態官方頁面列出棲息地為 The Mistwoods。', section: 'habitats' },
    ],
  },
  '052': {
    en: [
      { question: 'How do you maximize Surge healing and Dark Tide mitigation?', answer: 'Both Surge (4% max HP base team heal) and Dark Tide (15% BREAK damage reduction for 20s) absorb up to 4 puddles within 10m to multiply healing or add stacks. Cast Surf first—it creates 4 puddles in one skill.', section: 'skills' },
      { question: 'How do Radiant Charm and Sea in Wrath boost Water teams?', answer: 'Radiant Charm passively grants +16% Water damage to opposite-sex teammates, and Innate skill Sea in Wrath adds +20% Water damage for the whole team for 30s.', section: 'traits' },
      { question: 'Are habitats or mobility listed for Piopiota?', answer: 'Neither habitats nor mobility abilities are currently listed on the official Basic Form Wiki entry.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: '如何吃满 Surge 治疗与 Dark Tide 减伤的水洼加成？', answer: 'Surge（基础全队 4% 最大生命治疗）与 Dark Tide（20 秒 15% 破韧减伤）在 10 米内均可吸收最多 4 个水洼翻倍/叠层。实战中先放 Surf 即可一次性制造 4 个水洼直接吃满。', section: 'skills' },
      { question: '对水系队伍的增伤手段有哪些？', answer: '特性 Radiant Charm 为队内异性伊莫常驻提供 +16% 水属性伤害；固有技 Sea in Wrath 另为全队附加 30 秒 +20% 水属性增伤。', section: 'traits' },
      { question: '官方是否标注了栖息地与移动能力？', answer: '当前官方基础形态记录暂未列出栖息地与大世界移动能力。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: '如何吃滿 Surge 治療與 Dark Tide 減傷的水窪加成？', answer: 'Surge（基礎全隊 4% 最大生命治療）與 Dark Tide（20 秒 15% 破韌減傷）在 10 公尺內均可吸收最多 4 個水窪翻倍／疊層。實戰中先放 Surf 即可一次性製造 4 個水窪直接吃滿。', section: 'skills' },
      { question: '對水系隊伍的增傷手段有哪些？', answer: '特性 Radiant Charm 為隊內異性伊莫常駐提供 +16% 水屬性傷害；固有技 Sea in Wrath 另為全隊附加 30 秒 +20% 水屬性增傷。', section: 'traits' },
      { question: '官方是否標註了棲息地與移動能力？', answer: '目前官方基礎形態記錄暫未列出棲息地與大世界移動能力。', section: 'habitats' },
    ],
  },
  '080': {
    en: [
      { question: 'How does Arc Surge stack with Spotlight Moment and Self-Destruction?', answer: 'Arc Surge grants +12% Lightning damage for 20s to teammates who receive Luminelle’s skill buffs. Spotlight Moment gives Lightning teammates +27% Basic Attack DMG and +16% BREAK efficiency for 20s, while Self-Destruction creates a 30s electric field granting +20% Lightning damage.', section: 'traits' },
      { question: 'Which channeled beam fits your team?', answer: 'Healing Impact heals any ally in range (2% HP/s) and cleanses self after 3s; Lightning Discharge heals Lightning allies (2% HP/s); Water Rush steals up to 2 Energy/s while healing Water allies (2% HP/s).', section: 'skills' },
      { question: 'Where is Luminelle found and what mobility does it have?', answer: 'Official Basic Form records list Tideblossom Coast as habitat and Glow as mobility.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: 'Arc Surge 如何与 Spotlight Moment、Self-Destruction 叠乘雷系增益？', answer: '特性 Arc Surge 使获得 Luminelle 技能增益的队友额外获得 20 秒 +12% 雷伤；Spotlight Moment 为雷系队友提供 20 秒 +27% 普攻伤害与 +16% 破韧效率；固有技 Self-Destruction 生成 30 秒 +20% 雷伤电场。', section: 'traits' },
      { question: '三条引导光束怎么按队伍属性挑选？', answer: 'Healing Impact 通用治疗全队（2% HP/秒，引导 3 秒驱散自身负面）；Lightning Discharge 专治雷系队友；Water Rush 专治水系队友且每秒偷取敌人 2 点能量。', section: 'skills' },
      { question: '栖息地与移动能力是什么？', answer: '官方基础形态列出栖息地为 Tideblossom Coast，移动能力为 Glow。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: 'Arc Surge 如何與 Spotlight Moment、Self-Destruction 疊乘雷系增益？', answer: '特性 Arc Surge 使獲得 Luminelle 技能增益的隊友額外獲得 20 秒 +12% 雷傷；Spotlight Moment 為雷系隊友提供 20 秒 +27% 普攻傷害與 +16% 破韌效率；固有技 Self-Destruction 生成 30 秒 +20% 雷傷電場。', section: 'traits' },
      { question: '三條引導光束怎麼按隊伍屬性挑選？', answer: 'Healing Impact 通用治療全隊（2% HP/秒，引導 3 秒驅散自身負面）；Lightning Discharge 專治雷系隊友；Water Rush 專治水系隊友且每秒偷取敵人 2 點能量。', section: 'skills' },
      { question: '棲息地與移動能力是什麼？', answer: '官方基礎形態列出棲息地為 Tideblossom Coast，移動能力為 Glow。', section: 'mobility' },
    ],
  },
  '047': {
    en: [
      { question: 'How many Ice Debuff stacks do Biting Wind and Frost Tail Strike need?', answer: 'Biting Wind grants +15% Crit Rate against targets with more than 5 stacks of Ice Debuff, while Frost Tail Strike can consume 10 stacks for +85% extra damage. Build stacks with Ice Strikes (5 stacks) and Boomerang Blade before cashing out.', section: 'traits' },
      { question: 'Why keep track of Boomerang Blade’s Energy drain?', answer: 'Boomerang Blade continuously consumes Energy while spinning to apply Ice Debuff stacks; press the skill again to recall it once you reach your target stack threshold.', section: 'skills' },
      { question: 'Where is Glynsera’s habitat and mobility?', answer: 'Official Basic Form data lists Beast Fang Ridge as habitat and Hustle as mobility.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: 'Biting Wind 与 Frost Tail Strike 分别需要多少层冰霜异常（Ice Debuff）？', answer: '目标超过 5 层 Ice Debuff 时触发特性 Biting Wind（+15% 暴击率）；达到 10 层时可用 Frost Tail Strike 消耗 10 层打出 +85% 额外爆发。建议先用 Ice Strikes（直接叠 5 层）与 Boomerang Blade 铺层再引爆。', section: 'traits' },
      { question: '使用 Boomerang Blade 时需要注意什么能耗机制？', answer: '冰刃在场旋转期间会持续消耗能量，叠够目标层数后再次按键收回，避免空转耗尽 EP。', section: 'skills' },
      { question: '栖息地与移动能力记录？', answer: '官方基础形态列出栖息地为 Beast Fang Ridge，移动能力为 Hustle。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: 'Biting Wind 與 Frost Tail Strike 分別需要多少層冰霜異常（Ice Debuff）？', answer: '目標超過 5 層 Ice Debuff 時觸發特性 Biting Wind（+15% 暴擊率）；達到 10 層時可用 Frost Tail Strike 消耗 10 層打出 +85% 額外爆發。建議先用 Ice Strikes（直接疊 5 層）與 Boomerang Blade 鋪層再引爆。', section: 'traits' },
      { question: '使用 Boomerang Blade 時需要注意什麼能耗機制？', answer: '冰刃在場旋轉期間會持續消耗能量，疊夠目標層數後再次按鍵收回，避免空轉耗盡 EP。', section: 'skills' },
      { question: '棲息地與移動能力記錄？', answer: '官方基礎形態列出棲息地為 Beast Fang Ridge，移動能力為 Hustle。', section: 'habitats' },
    ],
  },
  '003': {
    en: [
      { question: 'How do the three Kick skills differ on a successful dodge?', answer: 'All three grant brief invincibility and deal 120% damage on a dodge, but Fire Kick adds +20% DMG for 20s, Pebble Kick applies 8s Lockdown, and Lightning Kick applies 5s Paralysis. Match the kick to buffing vs crowd control.', section: 'skills' },
      { question: 'When should you dump EP with Burn Breaker?', answer: 'At max charge, Burn Breaker consumes all remaining EP and adds +30% extra damage for every extra 10 EP spent—pair it with Fire Kick’s 20s +20% damage buff and Scorching Flames (+25% damage vs countered elements).', section: 'traits' },
      { question: 'Where is Scorchhowl listed?', answer: 'Official Basic Form records list Beast Fang Ridge as habitat and Hustle as mobility.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: '三个踢技（Kick）在成功闪避后的收益区别是什么？', answer: '三者均带短暂无敌且闪避成功打 120% 伤害，但附加效果不同：Fire Kick 获 20 秒 +20% 增伤，Pebble Kick 附加 8 秒定身，Lightning Kick 附加 5 秒麻痹，按输出/控场需求选择。', section: 'skills' },
      { question: 'Burn Breaker 什么时候蓄满倾泻能量收益最高？', answer: '满蓄力会消耗全部剩余 EP，每额外消耗 10 EP 提升 30% 伤害；建议先用 Fire Kick 触发 20 秒增伤，并对特性 Scorching Flames（对克制目标 +25% 伤害）生效的目标高 EP 收割。', section: 'traits' },
      { question: '栖息地与移动能力记录？', answer: '官方基础形态列出栖息地为 Beast Fang Ridge，移动能力为 Hustle。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: '三個踢技（Kick）在成功閃避後的收益區別是什麼？', answer: '三者均帶短暫無敵且閃避成功打 120% 傷害，但附加效果不同：Fire Kick 獲 20 秒 +20% 增傷，Pebble Kick 附加 8 秒定身，Lightning Kick 附加 5 秒麻痺，按輸出／控場需求選擇。', section: 'skills' },
      { question: 'Burn Breaker 什麼時候蓄滿傾瀉能量收益最高？', answer: '滿蓄力會消耗全部剩餘 EP，每額外消耗 10 EP 提升 30% 傷害；建議先用 Fire Kick 觸發 20 秒增傷，並對特性 Scorching Flames（對克制目標 +25% 傷害）生效的目標高 EP 收割。', section: 'traits' },
      { question: '棲息地與移動能力記錄？', answer: '官方基礎形態列出棲息地為 Beast Fang Ridge，移動能力為 Hustle。', section: 'habitats' },
    ],
  },
  '009': {
    en: [
      { question: 'How do you keep Air Superiority (+20% Crit Rate) active?', answer: 'Holding either Scream Splitter (+30% DMG for 15s on multi-hit) or Lightning Splitter (5s Paralysis on multi-hit) automatically transitions Cornet into the Fly state right after casting, activating Air Superiority immediately.', section: 'traits' },
      { question: 'What is the difference between the three Tornado skills?', answer: 'Leaf Tornado absorbs puddles for +100% extra damage, Water Tornado drains 4 Energy per hit, and standard Tornado pulls targets inward. Equipping all three Movements also expands Avian Harmony Ensemble’s AoE.', section: 'skills' },
      { question: 'What habitat and mobility does Cornet have?', answer: 'Official Basic Form records list The Argent Strait as habitat and Take Off as mobility.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '如何无缝触发飞行态特性 Air Superiority（+20% 暴击率）？', answer: '长按施放 Scream Splitter（多段命中同一目标获 15 秒 +30% 增伤）或 Lightning Splitter（多段命中麻痹 5 秒），施放完毕会自动进入飞行状态，直接吃满 +20% 暴击率。', section: 'traits' },
      { question: '三类龙卷与固有技有哪些特殊联动？', answer: 'Leaf Tornado 吸水洼 +100% 伤害、Water Tornado 每次命中扣敌 4 点能量；此外若装备全部三项 Movement 技能，固有技 Avian Harmony Ensemble 的光束范围会扩大。', section: 'skills' },
      { question: '栖息地与移动能力记录？', answer: '官方基础形态列出栖息地为 The Argent Strait，移动能力为 Take Off。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '如何無縫觸發飛行態特性 Air Superiority（+20% 暴擊率）？', answer: '長按施放 Scream Splitter（多段命中同一目標獲 15 秒 +30% 增傷）或 Lightning Splitter（多段命中麻痺 5 秒），施放完畢會自動進入飛行狀態，直接吃滿 +20% 暴擊率。', section: 'traits' },
      { question: '三類龍捲與固有技有哪些特殊聯動？', answer: 'Leaf Tornado 吸水窪 +100% 傷害、Water Tornado 每次命中扣敵 4 點能量；此外若裝備全部三項 Movement 技能，固有技 Avian Harmony Ensemble 的光束範圍會擴大。', section: 'skills' },
      { question: '棲息地與移動能力記錄？', answer: '官方基礎形態列出棲息地為 The Argent Strait，移動能力為 Take Off。', section: 'mobility' },
    ],
  },
  '068': {
    en: [
      { question: 'How do you maintain Power of Fire (+30% DMG) while using Flaming Claws?', answer: 'Power of Fire requires more than 5 stacks of Fire Debuff, while both hits of Flaming Claws consume 2 stacks each (4 total) for +30% Might bonus damage. Open with Lava Breath or Hot Breath (each applies 8 stacks) so you stay above 5 stacks or quickly re-apply.', section: 'traits' },
      { question: 'How do Fiery Charge and Gale Charge differ?', answer: 'Both dive and end Fly when cast airborne; Fiery Charge grants a 5% max HP shield for 10s on hit, while Gale Charge reflects incoming flying projectiles during the rush.', section: 'skills' },
      { question: 'What mobility utility does Infergon provide?', answer: 'Mobility lists Bilateral; Basic Form habitats are not currently listed on the Wiki.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: '如何兼顾 Power of Fire（+30% 伤害）与 Flaming Claws 耗层？', answer: '特性要求目标高于 5 层火异常，而 Flaming Claws 两段各消耗 2 层（共耗 4 层）换取 30% Might 额外伤害。建议先用 Lava Breath 或固有技 Hot Breath（均一次性挂 8 层）起手再衔接两段爪击。', section: 'traits' },
      { question: 'Fiery Charge 与 Gale Charge 怎么选？', answer: '两者在飞行中施放都会俯冲落地；Fiery Charge 命中提供 10 秒 5% 最大生命护盾，Gale Charge 则在冲锋期间反弹飞行投射物。', section: 'skills' },
      { question: '移动能力与栖息地状态？', answer: '移动能力为 Bilateral；当前官方基础形态页面暂未列出栖息地。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: '如何兼顧 Power of Fire（+30% 傷害）與 Flaming Claws 耗層？', answer: '特性要求目標高於 5 層火異常，而 Flaming Claws 兩段各消耗 2 層（共耗 4 層）換取 30% Might 額外傷害。建議先用 Lava Breath 或固有技 Hot Breath（均一次性掛 8 層）起手再銜接兩段爪擊。', section: 'traits' },
      { question: 'Fiery Charge 與 Gale Charge 怎麼選？', answer: '兩者在飛行中施放都會俯衝落地；Fiery Charge 命中提供 10 秒 5% 最大生命護盾，Gale Charge 則在衝鋒期間反彈飛行投射物。', section: 'skills' },
      { question: '移動能力與棲息地狀態？', answer: '移動能力為 Bilateral；目前官方基礎形態頁面暫未列出棲息地。', section: 'mobility' },
    ],
  },
  '025': {
    en: [
      { question: 'How do you trigger Stealth’s +30% BREAK efficiency fastest?', answer: 'Stealth builds Momentum up to 6 stacks on skill damage and doubles Momentum gain while tunneling, granting +30% BREAK efficiency for 20s at max stacks. Multi-hit skills like The Luminus Gust or Leaf Slash (5.5s) stack it quickly.', section: 'traits' },
      { question: 'What sets Charged Blow and Verdant Beam apart?', answer: 'Charged Blow allows moving while charging before delivering 2 quick swings, whereas Verdant Beam ramps its Might upward on consecutive hits along the camera aim line.', section: 'skills' },
      { question: 'Where is Shrubclaw found and what mobility does it carry?', answer: 'Official Basic Form records list Berylline Causeway as habitat and Tunnel as mobility.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: '如何最快叠满 Stealth 的 6 层 Momentum 获取 +30% 破韧效率？', answer: '技能造成伤害可叠 Momentum（掘地期间叠层翻倍），满 6 层获得 20 秒 +30% BREAK 效率；配合持续 5.5 秒的多段技能 The Luminus Gust 或 Leaf Slash 叠层最快。', section: 'traits' },
      { question: 'Charged Blow 与 Verdant Beam 的输出特点区别？', answer: 'Charged Blow 支持移动蓄力并快速挥击两段，灵活性高；Verdant Beam 沿镜头方向持续扫射，连续命中会逐步提升 Might。', section: 'skills' },
      { question: '栖息地与移动能力记录？', answer: '官方基础形态列出栖息地为 Berylline Causeway，移动能力为 Tunnel。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: '如何最快疊滿 Stealth 的 6 層 Momentum 取得 +30% 破韌效率？', answer: '技能造成傷害可疊 Momentum（掘地期間疊層翻倍），滿 6 層獲得 20 秒 +30% BREAK 效率；配合持續 5.5 秒的多段技能 The Luminus Gust 或 Leaf Slash 疊層最快。', section: 'traits' },
      { question: 'Charged Blow 與 Verdant Beam 的輸出特點區別？', answer: 'Charged Blow 支援移動蓄力並快速揮擊兩段，靈活性高；Verdant Beam 沿鏡頭方向持續掃射，連續命中會逐步提升 Might。', section: 'skills' },
      { question: '棲息地與移動能力記錄？', answer: '官方基礎形態列出棲息地為 Berylline Causeway，移動能力為 Tunnel。', section: 'habitats' },
    ],
  },
  '026': {
    en: [
      { question: 'How does Geoclaw activate Frostbite Sunder (+35% BREAK)?', answer: 'Frostbite Sunder adds +35% BREAK against targets with more than 5 stacks of Ice Debuff. Build stacks using Basic Attacks and Icy Gravel Dance’s moving Ice Storm before committing BREAK bursts.', section: 'traits' },
      { question: 'Which skills offer control and terrain utility?', answer: 'Ice Spikes can be cast while tunneling to freeze targets for 1s and dash out of the ground; Frost Slam creates a 5s ice wall in front.', section: 'skills' },
      { question: 'What mobility ability is published for Geoclaw?', answer: 'Mobility lists Tunnel; Basic Form habitats are not currently listed on the Wiki.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: 'Geoclaw 如何触发 Frostbite Sunder 的 +35% 破韧加成？', answer: '目标超过 5 层 Ice Debuff 时触发 +35% BREAK。普攻与移动冰暴 Icy Gravel Dance 都能持续叠层，叠满后再集中破韧。', section: 'traits' },
      { question: '技能组自带哪些控场与地形手段？', answer: 'Ice Spikes 可在掘地态直接施放并冻结目标 1 秒同时破土突进；Frost Slam 则在前方生成持续 5 秒的冰墙。', section: 'skills' },
      { question: '移动能力与栖息地状态？', answer: '移动能力为 Tunnel；当前官方基础形态页面暂未列出栖息地。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: 'Geoclaw 如何觸發 Frostbite Sunder 的 +35% 破韌加成？', answer: '目標超過 5 層 Ice Debuff 時觸發 +35% BREAK。普攻與移動冰暴 Icy Gravel Dance 都能持續疊層，疊滿後再集中破韌。', section: 'traits' },
      { question: '技能組自帶哪些控場與地形手段？', answer: 'Ice Spikes 可在掘地態直接施放並凍結目標 1 秒同時破土突進；Frost Slam 則在前方生成持續 5 秒的冰牆。', section: 'skills' },
      { question: '移動能力與棲息地狀態？', answer: '移動能力為 Tunnel；目前官方基礎形態頁面暫未列出棲息地。', section: 'mobility' },
    ],
  },
  'wiki-048': {
    en: [
      { question: 'How do Pinecone Marks feed Heavy Tail Strike vs Blazing Fist Barrage?', answer: 'Pinecone Bomb (and its Dark/Wind pinecone variants) applies the Pinecone Mark. Consuming that mark with Heavy Tail Strike adds +50% damage, launches, and stuns for 2.5s; consuming it with Blazing Fist Barrage empowers the next Basic Attack into Punch Rush (60 Might).', section: 'skills' },
      { question: 'Why weave a Basic Attack after every skill?', answer: 'Raging Fire turns the next Basic Attack within 10s of any skill into the final-hit strike with Might boosted from 4 to 25—weaving one Basic Attack between skills maximizes trait uptime.', section: 'traits' },
      { question: 'Where is Squashel’s published habitat?', answer: 'The official Basic Form record lists Blitzwood.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: '松果标记（Pinecone Mark）交给 Heavy Tail Strike 还是 Blazing Fist Barrage？', answer: '先用松果炸弹系列挂上【松果】标记：若需强控与击飞，用 Heavy Tail Strike 消耗标记（+50% 伤害并眩晕 2.5 秒）；若需爆发输出，用 Blazing Fist Barrage 消耗标记强化下次普攻为 60 Might 的 Punch Rush。', section: 'skills' },
      { question: '为什么技能之间建议穿插一次普攻？', answer: '特性 Raging Fire 会让施放技能后 10 秒内的下一次普攻直接打出末段攻击，且 Might 从 4 跃升至 25，技能穿插普攻收益极高。', section: 'traits' },
      { question: '官方记录的栖息地在哪里？', answer: '官方基础形态页面列出栖息地为 Blitzwood。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: '松果標記（Pinecone Mark）交給 Heavy Tail Strike 還是 Blazing Fist Barrage？', answer: '先用松果炸彈系列掛上【松果】標記：若需強控與擊飛，用 Heavy Tail Strike 消耗標記（+50% 傷害並暈眩 2.5 秒）；若需爆發輸出，用 Blazing Fist Barrage 消耗標記強化下次普攻為 60 Might 的 Punch Rush。', section: 'skills' },
      { question: '為什麼技能之間建議穿插一次普攻？', answer: '特性 Raging Fire 會讓施放技能後 10 秒內的下一次普攻直接打出末段攻擊，且 Might 從 4 躍升至 25，技能穿插普攻收益極高。', section: 'traits' },
      { question: '官方記錄的棲息地在哪裡？', answer: '官方基礎形態頁面列出棲息地為 Blitzwood。', section: 'habitats' },
    ],
  },
  '022': {
    en: [
      { question: 'How does Witchin counter enemy shields and healing?', answer: 'Malice Burst cuts enemy shield gains by 44% for 20s, while Oozing Malice cuts enemy healing received by 44% for 20s—making Witchin a specialized anti-sustain Regen pick.', section: 'skills' },
      { question: 'How do Prank and Euphoric Sonic Blast sustain EP?', answer: 'Every 18s, Prank makes the next skill apply 10s Curse so Dark Basic Attacks restore 0.4 EP per hit, while Euphoric Sonic Blast directly restores 10 Energy on cast.', section: 'traits' },
      { question: 'What habitat and mobility are published for Witchin?', answer: 'Official Basic Form records list The Mistwoods as habitat and Luminous Seed as mobility.', section: 'habitats' },
    ],
    'zh-Hans': [
      { question: 'Witchin 如何针对高护盾或高回复敌人？', answer: 'Malice Burst 使目标 20 秒内后续护盾量降低 44%，Oozing Malice 则使目标 20 秒内受治疗量降低 44%，是少见的双反制型回复/功能手。', section: 'skills' },
      { question: '能量回复循环怎么运作？', answer: '特性 Prank 每 18 秒使下个技能附加 10 秒诅咒（暗系普攻命中每次回 0.4 EP），搭配直接回复 10 Energy 的 Euphoric Sonic Blast 维持循环。', section: 'traits' },
      { question: '栖息地与移动能力记录？', answer: '官方基础形态列出栖息地为 The Mistwoods，移动能力为 Luminous Seed。', section: 'habitats' },
    ],
    'zh-Hant': [
      { question: 'Witchin 如何針對高護盾或高回復敵人？', answer: 'Malice Burst 使目標 20 秒內後續護盾量降低 44%，Oozing Malice 則使目標 20 秒內受治療量降低 44%，是少見的雙反制型回復／功能手。', section: 'skills' },
      { question: '能量回復循環怎麼運作？', answer: '特性 Prank 每 18 秒使下個技能附加 10 秒詛咒（暗系普攻命中每次回 0.4 EP），搭配直接回復 10 Energy 的 Euphoric Sonic Blast 維持循環。', section: 'traits' },
      { question: '棲息地與移動能力記錄？', answer: '官方基礎形態列出棲息地為 The Mistwoods，移動能力為 Luminous Seed。', section: 'habitats' },
    ],
  },
  '082': {
    en: [
      { question: 'How much EP can Bubbles restore at maximum stacks?', answer: 'Bubbles lasts 15s and stores up to 6 bubbles (1 per Water teammate skill inside the field, or filled instantly via Crazy Bubbles). Detonating all 6 restores 24 EP (4 EP each), plus +10 EP after absorbing a puddle created by trait Bubble (every 12s)—up to 34 EP in one burst.', section: 'skills' },
      { question: 'What team buffs and enemy debuffs does Erlath provide?', answer: 'Crazy Bubbles raises teammate Water damage by 16% for 30s; Here Comes the Bubble slows enemies by 15% and cuts their EP recovery by 20% while speeding up allies by 15%.', section: 'traits' },
      { question: 'Where is Erlath’s habitat and mobility?', answer: 'Official Basic Form records list Tideblossom Coast as habitat and Floaty Bubble as mobility.', section: 'mobility' },
    ],
    'zh-Hans': [
      { question: 'Bubbles 引爆满层最多能回多少 EP？', answer: '气泡场最多存 6 个气泡（队友在场内放水技能各生 1 个，或用固有技 Crazy Bubbles 直接秒造 6 个）；引爆每个回 4 EP（共 24 EP），若吸收特性 Bubble（每 12 秒）生成的水洼再额外回 10 EP，单轮最高 34 EP。', section: 'skills' },
      { question: '除了回能，Erlath 还提供哪些团队增益与干扰？', answer: 'Crazy Bubbles 附带 30 秒 +16% 全队水伤；Here Comes the Bubble 为范围队友提速 15%，同时降低敌人 15% 移速与 20% 能量恢复速率。', section: 'traits' },
      { question: '栖息地与移动能力记录？', answer: '官方基础形态列出栖息地为 Tideblossom Coast，移动能力为 Floaty Bubble。', section: 'mobility' },
    ],
    'zh-Hant': [
      { question: 'Bubbles 引爆滿層最多能回多少 EP？', answer: '氣泡場最多存 6 個氣泡（隊友在場內放水技能各生 1 個，或用固有技 Crazy Bubbles 直接秒造 6 個）；引爆每個回 4 EP（共 24 EP），若吸收特性 Bubble（每 12 秒）生成的水窪再額外回 10 EP，單輪最高 34 EP。', section: 'skills' },
      { question: '除了回能，Erlath 還提供哪些團隊增益與干擾？', answer: 'Crazy Bubbles 附帶 30 秒 +16% 全隊水傷；Here Comes the Bubble 為範圍隊友提速 15%，同時降低敵人 15% 移速與 20% 能量恢復速率。', section: 'traits' },
      { question: '棲息地與移動能力記錄？', answer: '官方基礎形態列出棲息地為 Tideblossom Coast，移動能力為 Floaty Bubble。', section: 'mobility' },
    ],
  },
};
