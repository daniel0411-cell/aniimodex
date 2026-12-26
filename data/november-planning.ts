/** December 26 S2 Part I editorial plan from primary announcements, not live client availability. */
export function getNovemberPlanningCards(locale: string) {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return [
    {
      date: '12/24 – 01/02 · Daily 18:00–23:59',
      title: t('Guess That Aniimo · final week to Jan 2', 'Guess That Aniimo · 每日答题至 1/2', 'Guess That Aniimo · 每日答題至 1/2'),
      action: t('Live in Astra at Central Plaza - Big Screen (Student I). Faster circle answers earn better rewards before Jan 2 23:59 per server.', '现已在 Astra 中央广场大屏开启（需 Student I），每日 18:00–23:59 循环答题，越快确认奖励越好，1/2 截止。', '現已在 Astra 中央廣場大螢幕開啟（需 Student I），每日 18:00–23:59 循環答題，越快確認獎勵越好，1/2 截止。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '12/21 – 12/27 → 12/28 Stashix',
      title: t('Jarfillary ends Sunday · Stashix opens Dec 28', 'Jarfillary 最后周末 · 12/28 轮换 Stashix', 'Jarfillary 最後週末 · 12/28 輪換 Stashix'),
      action: t('Jarfillary (Tidehaze Isle / Zephyrus Landbridge) runs through Dec 27; Monday Dec 28 04:00 switches to Stashix in Sunset Shoals & Argent Strait.', '本周 Jarfillary（Tidehaze Isle / Zephyrus Landbridge）将于明晚结束，12/28 周一 04:00 切换至 Sunset Shoals / Argent Strait 的 Stashix。', '本週 Jarfillary（Tidehaze Isle / Zephyrus Landbridge）將於明晚結束，12/28 週一 04:00 切換至 Sunset Shoals / Argent Strait 的 Stashix。'),
      href: '/guide/aniimo-forms-explained',
    },
    {
      date: '12/24 – 01/21 · Starfrost',
      title: t('Starfrost Invitation · 9 festive stages', 'Starfrost Invitation · 9 关节日切磋', 'Starfrost Invitation · 9 關節日切磋'),
      action: t('Challenge 9 festive Pathfinders in Astra (Student I). Clear all 9 on Advanced before Jan 21 07:59 UTC+8 for the exclusive Profile.', '在 Astra 挑战 9 关节日切磋（需 Student I），1/21 07:59 UTC+8 前全通进阶（Advanced）可获专属头像框/名片。', '在 Astra 挑戰 9 關節日切磋（需 Student I），1/21 07:59 UTC+8 前全通進階（Advanced）可獲專屬頭像框／名片。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '12/24 Live · Egg Heist',
      title: t('Snowfield Bouldus Alpha & Crystal Cavern', '夺蛋：雪原 Boss 与 Crystal Cavern 修复', '奪蛋：雪原 Boss 與 Crystal Cavern 修正'),
      action: t('Hunt Snowfield Bouldus Alpha, offer Legendary relics to Lucky Pouchwisp, and loot boosted Crystal Cavern chests (inaccessible areas fixed).', '击败 Snowfield Bouldus Alpha、向 Lucky Pouchwisp 献祭传说古物，并刷加量传说宝箱的 Crystal Cavern（卡死区域已修）。', '擊敗 Snowfield Bouldus Alpha、向 Lucky Pouchwisp 獻祭傳說古物，並刷加量傳說寶箱的 Crystal Cavern（卡死區域已修）。'),
      href: '/guide/aniimo-egg-heist',
    },
    {
      date: 'Daily 5 · 9.61%/day',
      title: t('Star-Crossed Tea Party probability table', 'Tea Party 潜力提升概率与期望天数', 'Tea Party 潛力提升機率與期望天數'),
      action: t('5 daily attempts at 2% each give a 9.61% daily chance for +1 Innate Potential (plus 50 Voxel Coins/day); see the expected-days breakdown.', '每日 5 次独立 2% 概率对应单日 9.61% 触发率（稳拿 50 币/日），查看单只刷满 +4 的期望天数表。', '每日 5 次獨立 2% 機率對應單日 9.61% 觸發率（穩拿 50 幣/日），查看單隻刷滿 +4 的期望天數表。'),
      href: '/guide/aniimo-prismana-potential-breeding-guide',
    },
    {
      date: '2027/02/14 · 23:59 UTC+8',
      title: t('Co-Dev contest · entry checklist', '共创比赛 · 投稿检查清单', '共創比賽 · 投稿檢查清單'),
      action: t('Template, qualifying public post and official form are all required. Prepare two creation stages and read originality/license terms before submitting.', '模板、合格公开帖和官方表单缺一不可。准备两份不同创作阶段材料，提交前阅读原创及授权条款。', '模板、合格公開貼文和官方表單缺一不可。準備兩份不同創作階段材料，提交前閱讀原創及授權條款。'),
      href: '/guide/aniimo-co-dev-contest',
    },
  ];
}
