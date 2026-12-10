import type { LaunchGuideBlock as B } from './launch-guides';

// Read the original twelve-image December 3 preview on December 5.
// Date ranges have no published clock in that artwork: do not manufacture UTC cutoffs.
export const decemberPreviewSlugs = [
  'aniimo-prismana-event-tracker',
  'aniimo-forms-explained',
  'aniimo-catching-guide',
  'is-aniimo-free-to-play',
  'aniimo-egg-heist',
  'aniimo-rv-homeland-guide',
  'aniimo-harvest-gathering-farm-guide',
  'aniimo-dev-dispatch-roadmap',
  'aniimo-platforms',
] as const;
export function getDecemberPreviewBlocks(locale: string, slug: string): B[] {
  const t = (en: string, zh: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : zh;
  const h = (en: string, zh: string, hant: string): B => ({ t: 'h', c: t(en, zh, hant) });
  const p = (en: string, zh: string, hant: string): B => ({ t: 'p', c: t(en, zh, hant) });
  const link = (href: string, en: string, zh: string, hant: string): B => ({
    t: 'link',
    href,
    c: t(en, zh, hant),
  });
  const source = link(
    'https://www.aniimo.com/newslist/detail/100372',
    'Official December 3 illustrated preview — read December 5',
    '官方12月3日图文预告——12月5日核对',
    '官方12月3日圖文預告——12月5日核對'
  );
  const dec8Source = link(
    'https://steamcommunity.com/games/4126040/announcements/detail/1851095567591655',
    'Official December 8 update notice (maintenance Dec 10) — read December 9',
    '官方12月8日维护更新公告（12月10日上线）——12月9日核对',
    '官方12月8日維護更新公告（12月10日上線）——12月9日核對'
  );
  const dateNote = p(
    'These are announced future windows, not live availability on December 5. The artwork gives dates without exact hours or timezone; January–March follow December into 2027. Check the in-game notice for eligibility and server cutoffs.',
    '以下是已公布的未来窗口，不是12月5日已开放内容。预告只给日期，未标准确时刻及时区；接续12月的1至3月为2027年。资格及各服截止须核对游戏公告。',
    '以下是已公布的未來視窗，不是12月5日已開放內容。預告只給日期，未標準確時刻及時區；接續12月的1至3月為2027年。資格及各服截止須核對遊戲公告。'
  );
  let blocks: B[] = [];
  if (slug === 'aniimo-prismana-event-tracker')
    blocks = [
      h(
        'S2 reward routes: plan around the correct opening day',
        'S2奖励路线：按真正开放日安排',
        'S2獎勵路線：按真正開放日安排'
      ),
      dateNote,
      {
        t: 'table',
        head: [
          t('Target', '目标', '目標'),
          t('Announced dates / source', '公告日期／来源', '公告日期／來源'),
          t('Check before spending', '消耗前核对', '消耗前核對'),
        ],
        rows: [
          [
            'Prismana Frostwingel',
            '2026-12-10 – 2027-01-20 · Companion Handbook',
            t(
              'The preview names the Handbook, but not its reward level or edition. Inspect the actual track before buying or treating it as a login egg.',
              '来源为手册，预告未给奖励等级及版本轨道；购买前先看实际轨道，不当登录蛋。',
              '來源為手冊，預告未給獎勵等級及版本軌道；購買前先看實際軌道，不當登入蛋。'
            ),
          ],
          [
            'Prismana Malevsera',
            '2026-12-10 – 2027-01-20 · Season Achievement',
            t(
              'Read the exact achievement objective and claim state. A generic form-unlock item is not evidence of achievement completion.',
              '查准确成就目标和领取状态；通用形态道具不能证明已完成成就。',
              '查準確成就目標和領取狀態；通用形態道具不能證明已完成成就。'
            ),
          ],
          [
            'Conchkid',
            '2026-12-18 – 2027-01-20 · Starfrost Wishes',
            t(
              'Starts later than S2. The preview names Starfrost - Shining Conchkid Egg; task counts and claim gates are not supplied.',
              '晚于S2开季；预告列Starfrost - Shining Conchkid Egg，未给任务次数和领奖门槛。',
              '晚於S2開季；預告列Starfrost - Shining Conchkid Egg，未給任務次數和領獎門檻。'
            ),
          ],
          [
            'Tempestra',
            '2026-12-18 – 2027-03-03 · Legendary Journey: Echoes of the Singing Sea',
            t(
              'Not a December 10 registration grant. Wait for the event’s encounter and crafting rules before committing materials.',
              '不是12月10日预约赠送；投入材料前等活动遭遇和制作规则。',
              '不是12月10日預約贈送；投入材料前等活動遭遇和製作規則。'
            ),
          ],
        ],
      },
      p(
        'For December 10, check the new Handbook and Season Achievement, then claim the separate Year-End Gift mail. For December 18, revisit Starfrost Wishes and the Legendary Journey. This separates two start dates instead of sending you to a missing event on launch day. Starfrost Wishes lists Gifts, Perks, Invitation, Greeting, Celebration and Guess That Aniimo; the poster does not establish a fastest completion order or individual reward requirements.',
        '12月10日先看新手册及赛季成就，再查独立的年末赠礼邮件；12月18日再看Starfrost Wishes与Legendary Journey。这样可避免开季首日寻找尚未开放的活动。Starfrost Wishes列Gifts、Perks、Invitation、Greeting、Celebration及Guess That Aniimo，但海报未给最快完成顺序和逐项领奖条件。',
        '12月10日先看新手冊及賽季成就，再查獨立的年末贈禮郵件；12月18日再看Starfrost Wishes與Legendary Journey。這樣可避免開季首日尋找尚未開放的活動。Starfrost Wishes列Gifts、Perks、Invitation、Greeting、Celebration及Guess That Aniimo，但海報未給最快完成順序和逐項領獎條件。'
      ),
      link(
        '/guide/is-aniimo-free-to-play',
        'Three Year-End Gifts versus registration rewards',
        '三份年末赠礼与预约奖励分开查',
        '三份年末贈禮與預約獎勵分開查'
      ),
      link(
        '/guide/aniimo-forms-explained',
        'S2 Prismana weeks and region pairs',
        'S2限定Prismana周次与地区对应',
        'S2限定Prismana週次與地區對應'
      ),
      h(
        'December 8 update notice: S2 maintenance windows, Handbook details & Tempestra schedule',
        '12月8日官方更新公告：S2维护时刻、手册细节与Tempestra排期',
        '12月8日官方更新公告：S2維護時刻、手冊細節與Tempestra排期'
      ),
      {
        t: 'table',
        head: [
          t('Item', '项目', '項目'),
          t('Confirmed in Dec 8 notice', '12月8日公告确认细节', '12月8日公告確認細節'),
        ],
        rows: [
          [
            t('Maintenance & Compensation', '停服维护与补偿', '停服維護與補償'),
            t(
              'Apac Dec 10 07:00–15:00 (UTC+8); Europe Dec 9 23:00–Dec 10 07:00 (UTC+0); Americas Dec 9 19:00–Dec 10 03:00 (UTC-4). Compensation: Glimmer ×500 (register before S3 update).',
              '亚太 12月10日 07:00–15:00 (UTC+8)；欧服 12月9日 23:00–12月10日 07:00 (UTC+0)；美服 12月9日 19:00–12月10日 03:00 (UTC-4)。补偿 Glimmer ×500（S3前注册可领）。',
              '亞太 12月10日 07:00–15:00 (UTC+8)；歐服 12月9日 23:00–12月10日 07:00 (UTC+0)；美服 12月9日 19:00–12月10日 03:00 (UTC-4)。補償 Glimmer ×500（S3前註冊可領）。'
            ),
          ],
          [
            'Tempestra & Overture',
            t(
              'Tempestra runs Dec 18 10:00 – Mar 4, 2027 07:59 per server (Student I). Overture of Singing Sea login runs until Jan 20 23:59 (UTC+0) / 19:59 (UTC-4) / Jan 21 07:59 (UTC+8).',
              'Tempestra 活动为各服 12月18日 10:00 – 2027年3月4日 07:59（需 Student I）。Overture of Singing Sea 累计登录至 1月20日 23:59 (UTC+0) / 19:59 (UTC-4) / 1月21日 07:59 (UTC+8)。',
              'Tempestra 活動為各服 12月18日 10:00 – 2027年3月4日 07:59（需 Student I）。Overture of Singing Sea 累計登入至 1月20日 23:59 (UTC+0) / 19:59 (UTC-4) / 1月21日 07:59 (UTC+8)。'
            ),
          ],
          [
            t('Companion Handbook (Frostwingel)', '伙伴手册（Frostwingel）', '夥伴手冊（Frostwingel）'),
            t(
              'Advanced Edition grants 1 Prismana Frostwingel (Perfect Potential) and 1 Frostwingel Soul (for evolution). Max Lv. 1000 (repeatable after Lv. 100); returns in Season 4 Home gameplay.',
              '高级版包含 1 只 Perfect 潜力的 Prismana Frostwingel 及进化用 Frostwingel Soul。上限 1000 级（100 级后循环奖励）；本期蛋将于第 4 赛季作为家园奖励回归。',
              '高級版包含 1 隻 Perfect 潛力的 Prismana Frostwingel 及進化用 Frostwingel Soul。上限 1000 級（100 級後循環獎勵）；本期蛋將於第 4 賽季作為家園獎勵回歸。'
            ),
          ],
        ],
      },
      dec8Source,
    ];
  if (slug === 'is-aniimo-free-to-play')
    blocks = [
      h(
        'Three Year-End Gifts: check mail on December 10–12',
        '三份年末赠礼：12月10至12日检查邮件',
        '三份年末贈禮：12月10至12日檢查郵件'
      ),
      dateNote,
      {
        t: 'table',
        head: [
          t('Announced day', '公告日期', '公告日期'),
          t('Gift contents', '赠礼内容', '贈禮內容'),
        ],
        rows: [
          [
            '2026-12-10 · Day 1',
            'S1 Exclusive Custom Prismana Egg ×1; Sparkling Cube ×1; Vein Essence ×10; Lightweave Ticket ×10',
          ],
          ['2026-12-11 · Day 2', 'Sparkling Pigment ×2; Vein Essence ×5; Lightweave Ticket ×5'],
          ['2026-12-12 · Day 3', 'Custom Outfit Pack ×1; Vein Essence ×5; Lightweave Ticket ×5'],
        ],
      },
      p(
        'The official preview calls these three Year-End Gift mails and says to log in to claim. Keep them separate from web pre-registration, Handbook progression and the overall Season 2 reward montage. The montage’s four Cubes are not four Cubes in the Day 1 mail; that mail explicitly lists one. No mail expiry, account-level gate or late-login catch-up rule is stated in this artwork. Open each actual mail, read its expiry and claim its attachment; do not assume the registration mail’s seven-day expiry applies.',
        '官方称其为三封Year-End Gift邮件，要求登录领取。它们与网页预约、手册进度及S2奖励总览分开。总览展示4个Cube，不等于首日邮件给4个；首日明确为1个。本图未给邮件到期、账号等级门槛及晚登录补领规则。逐封读实际邮件有效期并领取附件，不套用预约邮件的7天到期。',
        '官方稱其為三封Year-End Gift郵件，要求登入領取。它們與網頁預約、手冊進度及S2獎勵總覽分開。總覽展示4個Cube，不等於首日郵件給4個；首日明確為1個。本圖未給郵件到期、帳號等級門檻及晚登入補領規則。逐封讀實際郵件有效期並領取附件，不套用預約郵件的7天到期。'
      ),
      h(
        'Before opening the custom Prismana egg, compare the actual choices',
        '开自选Prismana蛋前：对照实际选择清单',
        '開自選Prismana蛋前：對照實際選擇清單'
      ),
      p(
        'First read the egg’s actual selection list and exact form names. Compare with your own collection, the team role you need, and the materials you can afford to invest. Preview artwork alone does not prove every S1 exclusive is selectable or reveal an individual’s Potential, Sparkling style or battle performance. If the list or result preview is unclear, keep the egg unopened while checking; no expiry or reroll opportunity is established here. There is no evidence-based universal best pick yet.',
        '先读蛋内实际自选清单和准确形态名，再对照你的已有收藏、队伍缺少的位置及能负担的培养材料。宣传图不能证明所有S1限定都能选，也未给个体Potential、闪耀样式或实战表现。清单或结果预览不清楚时，先不打开并核对；这里未确认过期或重选机会，目前没有有据可依的通用最优选择。',
        '先讀蛋內實際自選清單和準確形態名，再對照你的已有收藏、隊伍缺少的位置及能負擔的培養材料。宣傳圖不能證明所有S1限定都能選，也未給個體Potential、閃耀樣式或實戰表現。清單或結果預覽不清楚時，先不打開並核對；這裡未確認過期或重選機會，目前沒有有據可依的通用最佳選擇。'
      ),
      link(
        '/guide/aniimo-prismana-potential-breeding-guide',
        'Check Potential, Pigment and Cube rules before investing',
        '投入前分清Potential、Pigment与Cube规则',
        '投入前分清Potential、Pigment與Cube規則'
      ),
    ];
  if (slug === 'aniimo-forms-explained')
    blocks = [
      h(
        'S2 Prismana calendar: match the week and region',
        'S2 Prismana日历：周次和地区一起对照',
        'S2 Prismana日曆：週次和地區一起對照'
      ),
      dateNote,
      p(
        'The preview names ecosystem nurturing in Whisperwake Isles for Prismana Squashel, Eklue, Waval and Strean. It separately schedules season-exclusive forms during Vein Abundance in both Whisperwake Isles and Breezy Plains. These are different lists: seeing Eklue in a showcase is not proof it occupies a weekly exclusive slot.',
        '预告列在Whisperwake Isles生态培育吸引Prismana Squashel、Eklue、Waval、Strean；另列Vein Abundance期间在Whisperwake Isles及Breezy Plains出现的赛季限定。两张名单不能混用：展示Eklue不等于它占某周限定名额。',
        '預告列在Whisperwake Isles生態培育吸引Prismana Squashel、Eklue、Waval、Strean；另列Vein Abundance期間在Whisperwake Isles及Breezy Plains出現的賽季限定。兩張名單不能混用：展示Eklue不等於它佔某週限定名額。'
      ),
      {
        t: 'table',
        head: [
          t('Preview date range', '预告日期', '預告日期'),
          'Prismana',
          'Whisperwake Isles',
          'Breezy Plains',
        ],
        rows: [
          ['2026-12-14 – 12-20', 'Scrubbit', 'Rosy Mirelands', 'Nimbus Fields'],
          ['2026-12-21 – 12-27', 'Jarfillary', 'Tidehaze Isle', 'Zephyrus Landbridge'],
          ['2026-12-28 – 2027-01-03', 'Stashix', 'Sunset Shoals', 'Argent Strait'],
          ['2027-01-04 – 01-10', 'Stromp', 'Frostbound Reaches', 'Beast Fang Ridge'],
          [
            '2027-01-11 – 01-20',
            t(
              'Prismana Carnival; use its eventual roster',
              'Prismana Carnival，等实际名单',
              'Prismana Carnival，等實際名單'
            ),
            '—',
            '—',
          ],
        ],
      },
      p(
        'The poster also lists December 11–13 at Tidehaze Isle / Forest of Falling Stars without a clearly named exclusive in that row; do not assign a species to it. Before nurturing, match the current game notice’s date, target and one of the listed regions, then check your own-world energy and map. Region access gates, energy costs, rates and exact daily rollover are not supplied by this preview. Do not transfer S1 weekend multipliers into this schedule.',
        '海报另列12月11至13日Tidehaze Isle／Forest of Falling Stars，但该行未清楚点名限定物种，不为它指定伊莫。培育前把当前游戏公告日期、目标及所列地区一起核对，再查自己世界能量和地图。此预告未给地区准入、能量费用、概率或每日切换时刻；不沿用S1周末倍率。',
        '海報另列12月11至13日Tidehaze Isle／Forest of Falling Stars，但該行未清楚點名限定物種，不為它指定伊莫。培育前把目前遊戲公告日期、目標及所列地區一起核對，再查自己世界能量和地圖。此預告未給地區准入、能量費用、機率或每日切換時刻；不沿用S1週末倍率。'
      ),
      p(
        'S1 access warning: the wrap-up’s general seasonal unavailability statement must be read alongside the newer explicit Year-End Gift announcement for an S1 Exclusive Custom Prismana Egg. That named gift is not proof that normal S1 ecosystem spawns resume, that Hypnyto returns immediately, or that every S1 exclusive is in its choice list.',
        'S1获取提醒：收尾公告的通用赛季不可得说明，要和明确公布的年末S1 Exclusive Custom Prismana Egg一起看。该赠礼不能证明S1常规生态生成重开、Hypnyto立即返场，或所有S1限定都在自选池。',
        'S1取得提醒：收尾公告的通用賽季不可得說明，要和明確公布的年末S1 Exclusive Custom Prismana Egg一起看。該贈禮不能證明S1常規生態生成重開、Hypnyto立即返場，或所有S1限定都在自選池。'
      ),
      h(
        'December 8 update notice: exact Vein Abundance clocks & protection rules',
        '12月8日更新公告：Vein Abundance准确时刻与防误放生保护',
        '12月8日更新公告：Vein Abundance準確時刻與防誤放生保護'
      ),
      p(
        'The December 8 update notice confirms Vein Abundance runs December 11 04:00 – January 18, 2027 03:59 in each server timezone (Student II). Weekly rotations switch every Monday at 04:00 (for example, Scrubbit runs Dec 14 04:00 – Dec 21 03:59). Harvesting Veinfruit in the designated area adds +50% Prismatic Energy, and the first 3 Nurtures each weekend greatly boost Nova Stage appearance. Limited-edition Aniimo are also automatically marked as favorites on acquisition to prevent accidental release, and both Ekrim and Hypnyto Prismana Forms gain Lv. 3 flight.',
        '12月8日更新公告确认 Vein Abundance 活动整体为各服 12月11日 04:00 – 2027年1月18日 03:59（需 Student II），每周轮换均为周一 04:00 至次周一 03:59 切换（例如 Scrubbit 为 12月14日 04:00 – 12月21日 03:59）。在指定区域采集 Veinfruit 额外增加 50% Prismatic Energy，每周末前 3 次 Nurture 大幅提升 Nova 阶段出现率。此外，限定伊莫获取时将自动标为收藏以防误放生，Ekrim 与 Hypnyto 的 Prismana 形态均获得 Lv.3 飞行能力。',
        '12月8日更新公告確認 Vein Abundance 活動整體為各服 12月11日 04:00 – 2027年1月18日 03:59（需 Student II），每週輪換均為週一 04:00 至次週一 03:59 切換（例如 Scrubbit 為 12月14日 04:00 – 12月21日 03:59）。在指定區域採集 Veinfruit 額外增加 50% Prismatic Energy，每週末前 3 次 Nurture 大幅提升 Nova 階段出現率。此外，限定伊莫取得時將自動標為收藏以防誤放生，Ekrim 與 Hypnyto 的 Prismana 形態均獲得 Lv.3 飛行能力。'
      ),
      dec8Source,
    ];
  if (slug === 'aniimo-catching-guide')
    blocks = [
      h(
        'Tempestra starts later than S2: choose the right Legendary route',
        'Tempestra晚于S2开季：先分清传说路线',
        'Tempestra晚於S2開季：先分清傳說路線'
      ),
      dateNote,
      {
        t: 'table',
        head: [
          t('Goal', '目标', '目標'),
          t('Published route / next action', '已公布路线／下一步', '已公布路線／下一步'),
        ],
        rows: [
          ['Tempestra', '2026-12-18 – 2027-03-03 · Legendary Journey: Echoes of the Singing Sea'],
          [
            t('Returning Legendary event', '传说回归活动', '傳說回歸活動'),
            '2026-12-18 – 2027-03-03 · A Legendary Reunion',
          ],
          [
            t('Weekly research', '每周研究', '每週研究'),
            'Starts 2026-12-10 · Field Research: Investigate the Anomaly',
          ],
        ],
      },
      p(
        'If you log in on December 10 and cannot find Tempestra’s event, first compare the December 18 start instead of spending pods or treating it as a broken quest. The preview supplies an event name and window, not a location, required title, offering recipe or capture probability. Keep any claimed research materials identified by their actual tooltip until the detailed rules explain their use. Do not infer that research guarantees a Tempestra encounter.',
        '12月10日登录找不到Tempestra活动时，先核对12月18日开始这一点，不要先花球或认定任务坏了。预告只给活动名和窗口，没给坐标、称号门槛、供奉配方和捕获率。已领研究材料按准确提示保管，等细则说明用途；不推定研究必定触发Tempestra遭遇。',
        '12月10日登入找不到Tempestra活動時，先核對12月18日開始這一點，不要先花球或認定任務壞了。預告只給活動名和視窗，沒給座標、稱號門檻、供奉配方和捕獲率。已領研究材料按準確提示保管，等細則說明用途；不推定研究必定觸發Tempestra遭遇。'
      ),
      p(
        'The preview labels the returning event A Legendary Reunion, while the S1 wrap-up calls the Irisalis continuation Vow of Reunion. We retain both source names rather than assume identical entry screens. For saved Petals, unused named pods or an unlocked Rift, use the explicit four-progress checklist below; new event dates do not prove old crafting and shop screens stay open.',
        '预告将回归活动写为A Legendary Reunion，S1收尾公告将Irisalis接续写为Vow of Reunion。这里保留各自原名，不假设入口完全相同。已有Petals、未用点名球或已开Rift，按下方四进度清单处理；新活动日期不证明旧制作与商店入口持续开放。',
        '預告將回歸活動寫為A Legendary Reunion，S1收尾公告將Irisalis接續寫為Vow of Reunion。這裡保留各自原名，不假設入口完全相同。已有Petals、未用點名球或已開Rift，按下方四進度清單處理；新活動日期不證明舊製作與商店入口持續開放。'
      ),
      h(
        'December 8 update notice: Aniipod Ultra rework, Echoes Aniipod & Field Research',
        '12月8日更新公告：Aniipod Ultra 重做、赛季限定球与异常研究',
        '12月8日更新公告：Aniipod Ultra 重做、賽季限定球與異常研究'
      ),
      {
        t: 'table',
        head: [
          t('System / Item', '机制／道具', '機制／道具'),
          t('Confirmed S2 behavior (Dec 8 notice)', '12月8日公告确认实装规则', '12月8日公告確認實裝規則'),
        ],
        rows: [
          [
            'Aniipod Ultra',
            t(
              'Reworked: guarantees a successful catch with at least 7 Innate Potential points in the captured Aniimo’s recommended attributes (replacing the prior default Elite guarantee), and increases the chance of Perfect Potential via catching or hatching.',
              '效果重做：必抓成功，且捕获伊莫的推荐属性保底拥有至少 7 点先天潜力（替代原先的保底 Elite 潜力规则），同时提高捕获或孵蛋获得 Perfect 潜力的概率。',
              '效果重做：必抓成功，且捕獲伊莫的推薦屬性保底擁有至少 7 點先天潛力（替代原先的保底 Elite 潛力規則），同時提高捕獲或孵蛋獲得 Perfect 潛力的機率。'
            ),
          ],
          [
            'Legendary Aniipod: Echoes of the Singing Sea',
            t(
              'Crafted with Echoes of the Sea after crafting Legendary Aniipod: Tempestra. Guarantees catch, Perfect Innate Potential, Sparkling, and the exclusive season effect.',
              '制作 Legendary Aniipod: Tempestra 后可用 Echoes of the Sea 制作。必抓成功，且必定为 Perfect 先天潜力、Sparkling 状态并带有赛季专属特效。',
              '製作 Legendary Aniipod: Tempestra 後可用 Echoes of the Sea 製作。必抓成功，且必定為 Perfect 先天潛力、Sparkling 狀態並帶有賽季專屬特效。'
            ),
          ],
          [
            'Field Research: Investigate the Anomaly',
            t(
              'Permanent after update (Student I). Choose one area per week (cannot change until Monday 04:00 reset) to earn Legendary Tokens; caught Abnormal Aniimo have at least Elite Potential with higher Perfect odds.',
              '更新后常驻（需 Student I）。每周选定 1 个区域（周一 04:00 重置前不可更换）获取 Legendary Tokens；捕获的 Abnormal Aniimo 保底 Elite 潜力且提高 Perfect 概率。',
              '更新後常駐（需 Student I）。每週選定 1 個區域（週一 04:00 重置前不可更換）獲取 Legendary Tokens；捕獲的 Abnormal Aniimo 保底 Elite 潛力且提高 Perfect 機率。'
            ),
          ],
        ],
      },
      dec8Source,
    ];
  if (slug === 'aniimo-egg-heist')
    blocks = [
      h(
        'S2 Team Mode: new maps do not mean PVP is reopening',
        'S2 Team Mode：新地图不等于PVP重开',
        'S2 Team Mode：新地圖不等於PVP重開'
      ),
      dateNote,
      p(
        'The December 3 preview advertises Operation: Egg Heist for December 10–March 3, five new maps (showing Mineral Cavern) and seven new Collectibles. The wrap-up separately closes this round of PVP testing. Use Team Mode’s actual new-season difficulty and loot preview after maintenance; do not read the new-map poster as a PVP release date, seven guaranteed drops or a verified fastest farming route. Existing maps remain with S2 loot under the wrap-up rules.',
        '12月3日预告列Operation: Egg Heist为12月10日至3月3日，5张新地图（展示Mineral Cavern）、7件新藏品；收尾公告另明确本轮PVP测试结束关闭。维护后按Team Mode实际新赛季难度及物资预览选局，不把地图海报当PVP重开日、7件保底掉落或已验证速刷路线。旧地图依收尾规则保留并掉S2物资。',
        '12月3日預告列Operation: Egg Heist為12月10日至3月3日，5張新地圖（展示Mineral Cavern）、7件新藏品；收尾公告另明確本輪PVP測試結束關閉。維護後按Team Mode實際新賽季難度及物資預覽選局，不把地圖海報當PVP重開日、7件保底掉落或已驗證速刷路線。舊地圖依收尾規則保留並掉S2物資。'
      ),
      h(
        'December 8 update notice: Crystal Mine Cavern, Gear & Chip overhaul',
        '12月8日更新公告：Crystal Mine Cavern 退潮机制与装备／Chip 重做',
        '12月8日更新公告：Crystal Mine Cavern 退潮機制與裝備／Chip 重做'
      ),
      {
        t: 'table',
        head: [
          t('Egg Heist S2 change', 'S2 抢蛋机制改动', 'S2 搶蛋機制改動'),
          t('Confirmed detail (Dec 8 notice)', '12月8日公告确认细节', '12月8日公告確認細節'),
        ],
        rows: [
          [
            'Crystal Mine Cavern',
            t(
              'Sanctum starts flooded; offer Tidal Pearls at altars or defeat specific guards to speed up the receding tide, opening submerged paths and changing extraction routes.',
              '新圣所开局处于淹没状态；可在祭坛献祭 Tidal Pearls 或击败指定守卫加速退潮，随水位下降显露水下路径并改变撤离路线。',
              '新聖所開局處於淹沒狀態；可在祭壇獻祭 Tidal Pearls 或擊敗指定守衛加速退潮，隨水位下降顯露水下路徑並改變撤離路線。'
            ),
          ],
          [
            t('New Sanctum guards', '新圣所守卫机制', '新聖所守衛機制'),
            t(
              'Umbral Turbo summons Nimbi below 50% HP to slow Pathfinders. Umbral Malevsera burns its own HP to deal damage within 5m; player attacks cannot hurt it—keep it on-screen to stop it moving and let traps or other Umbral guards defeat it.',
              'Umbral Turbo 血量低于 50% 时召唤 Nimbi 减速。Umbral Malevsera 在 5 米内自损 HP 造成伤害且免疫玩家直接攻击，需将其保持在视野内阻止移动并借助陷阱或其他 Umbral 守卫击杀。',
              'Umbral Turbo 血量低於 50% 時召喚 Nimbi 減速。Umbral Malevsera 在 5 公尺內自損 HP 造成傷害且免疫玩家直接攻擊，需將其保持在視野內阻止移動並借助陷阱或其他 Umbral 守衛擊殺。'
            ),
          ],
          [
            t('Gear & Chips overhaul', '装备与 Chip 简化重做', '裝備與 Chip 簡化重做'),
            t(
              'New S2 gear rolls a random core attribute (DPS, BREAK, or Heal); S1 gear has no core attribute and stays usable. All Chips are simplified into Skill, DPS, and Survival (S1 Chips remain compatible). Egg Heist Shop switches to Low-Level Damage and Basic Capacity Expansion Chips.',
              'S2 新装备随机带一条核心属性（DPS、BREAK 或 Heal）；S1 旧装备无核心属性但仍可用。全部 Chip 简化为 Skill、DPS、Survival 三类（S1 旧 Chip 通用）。商店改售低阶伤害 Chip 与基础扩容 Chip。',
              'S2 新裝備隨機帶一條核心屬性（DPS、BREAK 或 Heal）；S1 舊裝備無核心屬性但仍可用。全部 Chip 簡化為 Skill、DPS、Survival 三類（S1 舊 Chip 通用）。商店改售低階傷害 Chip 與基礎擴容 Chip。'
            ),
          ],
          [
            t('Quality-of-life & quick switch', '便捷优化与快速切换', '便捷優化與快速切換'),
            t(
              'Ruins Aniimo Eggs can be sold directly from inventory for equal Prismana Shell Shards; corridor stone doors are greatly reduced; main Aniimo skills can follow support skills directly to switch back quickly.',
              'Ruins 伊莫蛋可直接在背包出售换取等量 Prismana Shell Shards；走廊石门数量大幅减少；辅助伊莫技能后可直接衔接主力技能快速切回。',
              'Ruins 伊莫蛋可直接在背包出售換取等量 Prismana Shell Shards；走廊石門數量大幅減少；輔助伊莫技能後可直接銜接主力技能快速切回。'
            ),
          ],
        ],
      },
      dec8Source,
    ];
  if (slug === 'aniimo-rv-homeland-guide')
    blocks = [
      h(
        'Starfrost Ode: prepare your Home without guessing new costs',
        'Starfrost Ode：准备家园，不猜新费用',
        'Starfrost Ode：準備家園，不猜新費用'
      ),
      dateNote,
      p(
        'The preview dates the Home event December 10–January 20 and shows three successive activities: Starwish Vote (prepare a Starfrost Tree with neighbors), Starfrost Trimming (decorate it), then Gifts of Joy. It also advertises 26 themed furniture items and a themed ride. This is a planning sequence, not a confirmed unlock recipe or a claim that all furniture is free.',
        '预告将家园活动列为12月10日至1月20日，展示先Starwish Vote（与邻居准备Starfrost Tree）、再Starfrost Trimming（装饰）、后Gifts of Joy的活动顺序，并展示26件主题家具与主题载具。这是准备顺序，不是已确认解锁配方，也不等于全部家具免费。',
        '預告將家園活動列為12月10日至1月20日，展示先Starwish Vote（與鄰居準備Starfrost Tree）、再Starfrost Trimming（裝飾）、後Gifts of Joy的活動順序，並展示26件主題家具與主題載具。這是準備順序，不是已確認解鎖配方，也不等於全部家具免費。'
      ),
      p(
        'Before the old season closes, separate obtained furniture from unredeemed shop options, submit only season orders you actually want to finish, and record products already growing or processing. After the update, inspect your Home mail and converted inventory first, then the neighborhood preparation objective. Do not spend old seeds expecting them to plant S2 crops or buy decorations before checking the actual exchange requirements. Use the category lookup below for the named S1 inventory rules.',
        '旧季关闭前，把已有家具和未兑换选项分开，只提交确实想完成的赛季订单，记录正在生长／加工的产品。更新后先核对家园邮件与转换库存，再看邻里准备目标。不把旧种子当S2种子使用，不在核对实际兑换条件前购买装饰。下方分类查询可核对已点名S1库存规则。',
        '舊季關閉前，把已有家具和未兌換選項分開，只提交確實想完成的賽季訂單，記錄正在生長／加工的產品。更新後先核對家園郵件與轉換庫存，再看鄰里準備目標。不把舊種子當S2種子使用，不在核對實際兌換條件前購買裝飾。下方分類查詢可核對已點名S1庫存規則。'
      ),
      h(
        'December 8 update notice: Starfrost Ode clocks, RV Lv. 23–25 & facility locking',
        '12月8日更新公告：Starfrost Ode 截止时间、房车 23–25 级与锁定设施',
        '12月8日更新公告：Starfrost Ode 截止時間、房車 23–25 級與鎖定設施'
      ),
      p(
        'The December 8 notice sets Starfrost Ode end times per server: January 20, 2027 23:59 (UTC+0) / 19:59 (UTC-4) / January 21 07:59 (UTC+8), requiring RV Lv. 10 and Act Seven: Festivals of Astra. Everyday Home updates unlock RV Lv. 23–25 with new formulas and orders, Plot Code layout sharing, automatic wall openings for snapped doors/windows, category filters (Building Materials / Furniture / All), and the ability to lock an Aniimo to a specific facility so it keeps working there.',
        '12月8日公告明确 Starfrost Ode 各服结束时间：欧服 2027年1月20日 23:59 (UTC+0)、美服 1月20日 19:59 (UTC-4)、亚太 1月21日 07:59 (UTC+8)，参与需 RV Lv.10 且完成 Act Seven: Festivals of Astra。常规家园新增房车 23–25 级及对应配方订单、Plot Code 布局代码分享、门窗吸附自动开墙洞、建材／家具分类模式，以及支持锁定伊莫在指定设施持续工作。',
        '12月8日公告明確 Starfrost Ode 各服結束時間：歐服 2027年1月20日 23:59 (UTC+0)、美服 1月20日 19:59 (UTC-4)、亞太 1月21日 07:59 (UTC+8)，參與需 RV Lv.10 且完成 Act Seven: Festivals of Astra。常規家園新增房車 23–25 級及對應配方訂單、Plot Code 佈局代碼分享、門窗吸附自動開牆洞、建材／家具分類模式，以及支援鎖定伊莫在指定設施持續工作。'
      ),
      dec8Source,
    ];
  if (slug === 'aniimo-harvest-gathering-farm-guide')
    blocks = [
      h(
        'S2 crops: distinguish the base crop from its mutation',
        'S2作物：普通作物与变异分别认',
        'S2作物：普通作物與變異分別認'
      ),
      dateNote,
      {
        t: 'table',
        head: [
          t('Base crop', '普通作物', '普通作物'),
          t('Preview labels as mutated', '预告标为变异', '預告標為變異'),
          t('Before planning a farm', '安排种植前', '安排種植前'),
        ],
        rows: [
          [
            'Frostpine',
            'Starfrost Tree',
            t(
              'Check the actual seed source, growth timer and order requirements after Starfrost Ode opens.',
              'Starfrost Ode开放后核对实际种子来源、生长时长及订单要求。',
              'Starfrost Ode開放後核對實際種子來源、生長時長及訂單要求。'
            ),
          ],
          [
            'Baby Ginger',
            'Candied Ginger',
            t(
              'Record the exact item name; do not assume the earlier Gingerkin promotional label is the seed or recipe name.',
              '记准确道具名，不假设旧预告Gingerkin就是种子或配方名称。',
              '記準確道具名，不假設舊預告Gingerkin就是種子或配方名稱。'
            ),
          ],
        ],
      },
      p(
        'The image labels Starfrost Tree and Candied Ginger MUTATED but publishes no mutation probability, yield, recipe cost or production timer. Keep separate notes for seeds, harvested crops and processed products: their carryover rules differ. A useful first-cycle record needs seed cost, start/end time, output and actual delivery reward; without those inputs there is no defensible best crop or profit-per-hour ranking. The S1 conversion rates also remain unspecified.',
        '图中将Starfrost Tree和Candied Ginger标为MUTATED，但未给变异概率、产量、配方费用或生产时长。种子、收获作物和加工产品分开记，继承规则不同。首周期有用记录应含种子成本、开始／结束时间、产出和实际交付奖励；缺这些输入，不能做可信的最优作物或每小时收益排名。S1转换比例也仍未公布。',
        '圖中將Starfrost Tree和Candied Ginger標為MUTATED，但未給變異機率、產量、配方費用或生產時長。種子、收穫作物和加工產品分開記，繼承規則不同。首週期有用紀錄應含種子成本、開始／結束時間、產出和實際交付獎勵；缺這些輸入，不能做可信的最佳作物或每小時收益排名。S1轉換比例也仍未公布。'
      ),
      p(
        'December 8 update notice additions: RV Lv. 23–25 orders and formulas are opening, you can now lock an Aniimo to a specific facility so it keeps working without wandering, Agave Syrup now uses Natural Mineral Spring instead of Plain Fresh Water, and sale prices / order rewards for Agave Syrup, Agave Drink, Candied Orange Blossoms, Orange Flower Syrup and Sugar Core Sweet Cone are increased.',
        '12月8日更新公告补充：开放房车 23–25 级配方与订单；支持锁定伊莫到指定设施持续工作；Agave Syrup 制作改用 Natural Mineral Spring（原为 Plain Fresh Water），并上调 Agave Syrup、Agave Drink、Candied Orange Blossoms、Orange Flower Syrup 与 Sugar Core Sweet Cone 的售价及订单奖励。',
        '12月8日更新公告補充：開放房車 23–25 級配方與訂單；支援鎖定伊莫到指定設施持續工作；Agave Syrup 製作改用 Natural Mineral Spring（原為 Plain Fresh Water），並上調 Agave Syrup、Agave Drink、Candied Orange Blossoms、Orange Flower Syrup 與 Sugar Core Sweet Cone 的售價及訂單獎勵。'
      ),
      dec8Source,
    ];
  if (slug === 'aniimo-dev-dispatch-roadmap')
    blocks = [
      h(
        'Returning for S2: what is confirmed, and what still needs a panel',
        'S2回归准备：哪些已确认，哪些要看实际面板',
        'S2回歸準備：哪些已確認，哪些要看實際面板'
      ),
      dateNote,
      p(
        'The preview says 69 new Aniimo and shows four new areas: Sunset Shoals, Tidehaze Isle, Icewind Coast and Frostbound Reaches. It names three stories: A Joyful Gathering Place, An Ethereal Ode and Flames on the Icy Summit. This does not establish 69 new base species, a complete numbered Dex, entry levels or travel routes. Do not choose a team from a promotional portrait alone; verified skills and form records are still needed.',
        '预告写69 new Aniimo，展示Sunset Shoals、Tidehaze Isle、Icewind Coast、Frostbound Reaches四区，以及A Joyful Gathering Place、An Ethereal Ode、Flames on the Icy Summit三段故事。这不证明新增69种基础物种，也不提供完整编号图鉴、入场等级或交通路线。不能只按宣传头像决定配队，仍需可核验技能和形态记录。',
        '預告寫69 new Aniimo，展示Sunset Shoals、Tidehaze Isle、Icewind Coast、Frostbound Reaches四區，以及A Joyful Gathering Place、An Ethereal Ode、Flames on the Icy Summit三段故事。這不證明新增69種基礎物種，也不提供完整編號圖鑑、入場等級或交通路線。不能只按宣傳頭像決定配隊，仍需可核驗技能和形態紀錄。'
      ),
      {
        t: 'table',
        head: [
          t('Your first question', '先解决的问题', '先解決的問題'),
          t('Useful next step', '下一步', '下一步'),
        ],
        rows: [
          [
            t('What can I claim without spending?', '不消费能领什么？', '不消費能領什麼？'),
            t(
              'Read the three dated Year-End Gift mails separately from registration and progression rewards.',
              '把三天年末邮件与预约、养成进度奖励分开核对。',
              '把三天年末郵件與預約、養成進度獎勵分開核對。'
            ),
          ],
          [
            t('Why can I not access the new area?', '为什么进不去新区？', '為什麼進不去新區？'),
            t(
              'Read the exact locked objective and compare character level, title assessment and prerequisite story; do not assume a universal level-60 gate.',
              '读准确锁定目标，分别核对角色等级、称号考核和前置剧情，不假定统一60级门槛。',
              '讀準確鎖定目標，分別核對角色等級、稱號考核和前置劇情，不假定統一60級門檻。'
            ),
          ],
          [
            t('What should I save before investing?', '投入前先留什么？', '投入前先留什麼？'),
            t(
              'Match named old eggs, keys, tickets and Home materials to the confirmed handoff rules; inspect the new target’s actual acquisition route.',
              '把旧蛋、钥匙、门票和家园材料按准确名称对照继承，再查新目标实际获取渠道。',
              '把舊蛋、鑰匙、門票和家園材料按準確名稱對照繼承，再查新目標實際取得管道。'
            ),
          ],
        ],
      },
      link(
        '/guide/aniimo-version-1-1-update',
        'Level, title, Handbook or Affinity: diagnose the right progression system',
        '等级、称号、手册或亲密度：先定位卡点系统',
        '等級、稱號、手冊或親密度：先定位卡點系統'
      ),
      link(
        '/guide/aniimo-prismana-event-tracker',
        'Plan target events by their announced opening day',
        '按实际公告开放日安排目标活动',
        '按實際公告開放日安排目標活動'
      ),
      link(
        '/guide/is-aniimo-free-to-play',
        'Year-End Gift contents and choice-egg checks',
        '年末赠礼内容与自选蛋检查',
        '年末贈禮內容與自選蛋檢查'
      ),
      p(
        'December 8 update notice: alongside the 69 new Aniimo additions and four Whisperwake Isles areas, S2 Part I adds native macOS Steam support, passes Steam Deck compatibility verification, introduces PS5/PS5 Pro/Xbox super resolution and DualSense motion flight, reworks Aniipod Ultra (7+ recommended Innate Potential), and simplifies Egg Heist gear/Chips.',
        '12月8日更新公告汇总：除 69 个新伊莫条目与 Whisperwake Isles 四个区域外，S2 第一部分还新增 Steam 版原生 macOS 支持、通过 Steam Deck 兼容性认证、加入 PS5/PS5 Pro/Xbox 超分辨率与 DualSense 体感飞行、重做 Aniipod Ultra（推荐属性保底 7+ 点）并简化抢蛋装备与 Chip。',
        '12月8日更新公告彙總：除 69 個新伊莫條目與 Whisperwake Isles 四個區域外，S2 第一部分還新增 Steam 版原生 macOS 支援、通過 Steam Deck 相容性認證、加入 PS5/PS5 Pro/Xbox 超解析度與 DualSense 體感飛行、重做 Aniipod Ultra（推薦屬性保底 7+ 點）並簡化搶蛋裝備與 Chip。'
      ),
      dec8Source,
    ];
  if (slug === 'aniimo-platforms') {
    return [
      h(
        'December 8 update notice: native macOS Steam support & Steam Deck verification',
        '12月8日更新公告：Steam 原生支持 macOS 与 Steam Deck 兼容认证',
        '12月8日更新公告：Steam 原生支援 macOS 與 Steam Deck 相容性認證'
      ),
      p(
        'The December 8 Season 2 update notice states that the Steam version now runs natively on macOS and has passed Steam Deck compatibility verification. It also adds QSSR super resolution on PS5, upgraded PSSR AI on PS5 Pro, FSR 4.1 on Xbox, DualSense motion-control flight, and a console User Center / account-unlinking shortcut. These changes are scheduled for the December 10 maintenance update and have not yet been independently tested after maintenance.',
        '12月8日 S2 更新公告宣布 Steam 版现已原生支持 macOS，并通过了 Steam Deck 兼容性认证；主机端同步新增 PS5 QSSR 超分、PS5 Pro 升级版 PSSR AI、Xbox FSR 4.1 超分、DualSense 体感飞行，以及 User Center 快捷入口与账号解绑选项。上述改动随 12月10日维护更新实装，尚未在开服后实机复测。',
        '12月8日 S2 更新公告宣布 Steam 版現已原生支援 macOS，並通過了 Steam Deck 相容性認證；主機端同步新增 PS5 QSSR 超分、PS5 Pro 升級版 PSSR AI、Xbox FSR 4.1 超分、DualSense 體感飛行，以及 User Center 捷徑與帳號解除綁定選項。上述改動隨 12月10日維護更新實裝，尚未在開服後實機複測。'
      ),
      dec8Source,
    ];
  }
  return blocks.length ? [...blocks, source] : [];
}
