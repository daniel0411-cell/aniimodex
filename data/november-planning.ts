/** December 4 editorial plan from primary announcements, not live client availability. */
export function getNovemberPlanningCards(locale: string) {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return [
    {
      date: '12/10 · 06:30 → 07:00 UTC+8',
      title:t('S1 closes: claim before the right cutoff','S1关闭：分清领奖截止','S1關閉：分清領獎截止'),
      action:t('Egg Heist closes at 06:30, S1 at 07:00 Beijing time. Sim unclaimed rewards are lost; Interlink prior-period rewards are mailed. Check the updated item-by-item handoff.','北京时间06:30夺蛋关闭，07:00结束S1；Sim未领奖励失效，Interlink上期未领邮件发放。按更新后的逐项规则交接。','北京時間06:30奪蛋關閉，07:00結束S1；Sim未領獎勵失效，Interlink上期未領郵件發放。按更新後的逐項規則交接。'),
      href:'/guide/aniimo-prismana-event-tracker',
    },

    {
      date: '12/10 · 14:00 UTC+8',
      title: t('S2 registration · chosen-character rewards', 'S2预约 · 选定角色领奖', 'S2預約 · 選定角色領獎'),
      action: t('One global cutoff: 06:00 UTC+0 / 02:00 UTC−4. Register on the official version page. Rewards go to the chosen character after the update; each mail expires after 7 days.', '全球统一截止：06:00 UTC+0／02:00 UTC−4。去官方版本页预约，更新后奖励发往选定角色；每封邮件7天过期。', '全球統一截止：06:00 UTC+0／02:00 UTC−4。去官方版本頁預約，更新後獎勵發往選定角色；每封郵件7天過期。'),
      href: '/guide/aniimo-pre-registration',
    },
    {
      date: '12/10 · S2 preview',
      title: t('Echoes of the Singing Sea · plan by task', 'Echoes of the Singing Sea · 按目标准备', 'Echoes of the Singing Sea · 按目標準備'),
      action: t('Review the announced Aniimo, four regions, Egg Heist changes and winter/Home events. Preview names do not establish a full roster or unlock requirements; use the December 3 wrap-up for named S1 carryover.', '查看已预告伊莫、四个区域、夺蛋调整及冬季／家园活动；预告名称不能证明完整图鉴或解锁门槛；点名S1继承以12月3日收尾公告为准。', '查看已預告伊莫、四個區域、奪蛋調整及冬季／家園活動；預告名稱不能證明完整圖鑑或解鎖門檻；點名S1繼承以12月3日收尾公告為準。'),
      href: '/guide/aniimo-dev-dispatch-roadmap',
    },
    {
      date: '2027/02/14 · 23:59 UTC+8',
      title: t('Co-Dev contest · entry checklist', '共创比赛 · 投稿检查清单', '共創比賽 · 投稿檢查清單'),
      action: t('Template, qualifying public post and official form are all required. Prepare two creation stages and read originality/license terms before submitting.', '模板、合格公开帖和官方表单缺一不可。准备两份不同创作阶段材料，提交前阅读原创及授权条款。', '模板、合格公開貼文和官方表單缺一不可。準備兩份不同創作階段材料，提交前閱讀原創及授權條款。'),
      href: '/guide/aniimo-co-dev-contest',
    },
    {
      date: 'Prismana · troubleshooting',
      title: t('Nurture but no Prismana?', '培育后没找到Prismana？', '培育後沒找到Prismana？'),
      action: t('Triggered Prismana Flow in a friend’s world? Return to your own-world map. Separate energy gain, spawning and capture before repeating actions.', '在好友世界触发Prismana Flow后，先回自己的世界查地图；区分能量增长、生成与捕获，再决定是否重复操作。', '在好友世界觸發Prismana Flow後，先回自己的世界查地圖；區分能量增長、生成與捕獲，再決定是否重複操作。'),
      href: '/guide/aniimo-forms-explained#prismana-troubleshooting',
    },
  ];
}
