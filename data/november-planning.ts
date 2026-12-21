/** December 21 S2 Part I editorial plan from primary announcements, not live client availability. */
export function getNovemberPlanningCards(locale: string) {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return [
    {
      date: '12/24 · Maintenance & Events',
      title: t('Dec 24 update · Guess That Aniimo & Starfrost', '12/24 更新维护与两大新活动', '12/24 更新維護與兩大新活動'),
      action: t('Apac Dec 24 14:00–19:00 UTC+8 (Glimmer × 500). Opens Guess That Aniimo (to 1/2), Starfrost Invitation (to 1/21), and MiMo missed-call app.', '亚太 12/24 14:00–19:00 维护（补偿 500 Glimmer），上线答题活动（至 1/2）、9 关节日切磋（至 1/21）与 MiMo 回拨。', '亞太 12/24 14:00–19:00 維護（補償 500 Glimmer），上線答題活動（至 1/2）、9 關節日切磋（至 1/21）與 MiMo 回撥。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '12/21 – 12/27 · Student II',
      title: t('Jarfillary rotation · Tidehaze & Zephyrus', '本周轮换：Jarfillary（12/21–12/27）', '本週輪換：Jarfillary（12/21–12/27）'),
      action: t('Vein Abundance switched Monday 04:00 to Jarfillary in Tidehaze Isle & Zephyrus Landbridge. Next week switches Dec 28 to Stashix.', '周一 04:00 已切换为 Jarfillary（Tidehaze Isle 与 Zephyrus Landbridge），12/28 将轮换至 Stashix。', '週一 04:00 已切換為 Jarfillary（Tidehaze Isle 與 Zephyrus Landbridge），12/28 將輪換至 Stashix。'),
      href: '/guide/aniimo-forms-explained',
    },
    {
      date: '12/24 · Egg Heist',
      title: t('Crystal Cavern, Bouldus Alpha & Pouchwisp', '夺蛋：Crystal Cavern 宝箱与新 Boss', '奪蛋：Crystal Cavern 寶箱與新 Boss'),
      action: t('Dec 24 adds Snowfield Bouldus Alpha, Lucky Pouchwisp relic blessing, Nightmare+ Co-op, more Legendary chests and easier crystal walls.', '12/24 新增 Snowfield Bouldus Alpha、Lucky Pouchwisp 献祭祝福、Nightmare+ 多人撤离与水晶墙减阻。', '12/24 新增 Snowfield Bouldus Alpha、Lucky Pouchwisp 獻祭祝福、Nightmare+ 多人撤離與水晶牆減阻。'),
      href: '/guide/aniimo-egg-heist',
    },
    {
      date: '12/18 – 03/04 · Live Now',
      title: t('Tempestra, Conchkid & Malevsera BREAK fix', 'Tempestra、Conchkid 与 Malevsera 修复', 'Tempestra、Conchkid 與 Malevsera 修正'),
      action: t('Tempestra (to 3/4) & Conchkid (to 1/20) are live; Dec 24 fixes Malevsera’s incorrect skill/Ultimate BREAK multipliers.', 'Tempestra（至 3/4）与 Conchkid（至 1/20）进行中；12/24 正式修复 Malevsera 技能与大招 BREAK 倍率。', 'Tempestra（至 3/4）與 Conchkid（至 1/20）進行中；12/24 正式修正 Malevsera 技能與大招 BREAK 倍率。'),
      href: '/guide/aniimo-s2-featured-aniimo',
    },
    {
      date: '12/10 – 01/20 · S2 Home',
      title: t('Starfrost Ode, Hauling priority & Frostpine', '家园 Starfrost Ode 与 12/24 修复', '家園 Starfrost Ode 與 12/24 修正'),
      action: t('Dec 24 lowers Home Hauling priority, fixes Frostpine placement and season quests, and lets Photo Studio bring in Home Aniimo.', '12/24 下调家园搬运优先级、修复 Frostpine 放置与赛季任务，并支持 Photo Studio 带入家园伊莫。', '12/24 下調家園搬運優先級、修正 Frostpine 放置與賽季任務，並支援 Photo Studiowc 帶入家園伊莫。').replace('Photo Studiowc', 'Photo Studio'),
      href: '/guide/aniimo-rv-homeland-guide',
    },
    {
      date: '2027/02/14 · 23:59 UTC+8',
      title: t('Co-Dev contest · entry checklist', '共创比赛 · 投稿检查清单', '共創比賽 · 投稿檢查清單'),
      action: t('Template, qualifying public post and official form are all required. Prepare two creation stages and read originality/license terms before submitting.', '模板、合格公开帖和官方表单缺一不可。准备两份不同创作阶段材料，提交前阅读原创及授权条款。', '模板、合格公開貼文和官方表單缺一不可。準備兩份不同創作階段材料，提交前閱讀原創及授權條款。'),
      href: '/guide/aniimo-co-dev-contest',
    },
  ];
}
