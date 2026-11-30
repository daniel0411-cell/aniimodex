/** November 30 editorial plan from primary announcements, not live client availability. */
export function getNovemberPlanningCards(locale: string) {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return [
    {
      date: '12/10 · 14:00 UTC+8',
      title: t('S2 registration · chosen-character rewards', 'S2预约 · 选定角色领奖', 'S2預約 · 選定角色領獎'),
      action: t('One global cutoff: 06:00 UTC+0 / 02:00 UTC−4. Register on the official version page. Rewards go to the chosen character after the update; each mail expires after 7 days.', '全球统一截止：06:00 UTC+0／02:00 UTC−4。去官方版本页预约，更新后奖励发往选定角色；每封邮件7天过期。', '全球統一截止：06:00 UTC+0／02:00 UTC−4。去官方版本頁預約，更新後獎勵發往選定角色；每封郵件7天過期。'),
      href: '/guide/aniimo-pre-registration',
    },
    {
      date: '12/10 · S2 preview',
      title: t('Echoes of the Singing Sea · plan by task', 'Echoes of the Singing Sea · 按目标准备', 'Echoes of the Singing Sea · 按目標準備'),
      action: t('Review the announced Aniimo, four regions, Egg Heist changes and winter/Home events. Preview names do not establish a full roster, unlock requirements or S1 resource carryover.', '查看已预告伊莫、四个区域、夺蛋调整及冬季／家园活动；预告名称不能证明完整图鉴、解锁门槛或S1资源继承。', '查看已預告伊莫、四個區域、奪蛋調整及冬季／家園活動；預告名稱不能證明完整圖鑑、解鎖門檻或S1資源繼承。'),
      href: '/guide/aniimo-dev-dispatch-roadmap',
    },
    {
      date: '12/10 · 07:59 UTC+8',
      title: t('Companion Handbook · free vs paid claims', 'Companion Handbook · 免费与付费领奖分开', 'Companion Handbook · 免費與付費領獎分開'),
      action: t('One global end: December 9 23:59 UTC+0 / 19:59 UTC−4. Check your level and unclaimed Standard rewards separately from activated paid editions; S2 registration has a later, different cutoff.', '全球统一截止：欧洲12月9日23:59／美洲19:59。按等级核对Standard未领奖项，与已激活付费版本分开；S2预约在另一个更晚时刻截止。', '全球統一截止：歐洲12月9日23:59／美洲19:59。按等級核對Standard未領獎項，與已啟用付費版本分開；S2預約在另一個較晚時刻截止。'),
      href: '/guide/is-aniimo-free-to-play',
    },
    {
      date: '11/27 · 14:00 → 12/01 · 12:00',
      title: t('Carnival · free gift · Student I', '嘉年华 · 免费礼包 · Student I', '嘉年華 · 免費禮包 · Student I'),
      action: t('Corrected November 27 against the official notice: starts at 14:00 on each server, not 10:00. Claim event-page daily rewards separately from the free Shop > Pack gift; spending tiers are optional.', '11月27日依官网更正：各服14:00开始，不是10:00。活动页每日奖励与 Shop > Pack 免费礼包分开领取；累计消费档位另算。', '11月27日依官網更正：各服14:00開始，不是10:00。活動頁每日獎勵與 Shop > Pack 免費禮包分開領取；累計消費檔位另算。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '11/27 · 04:00 → 12/02 · 03:59',
      title: t('Home Shop · Resource Exchange', '家园商店 · Resource Exchange', '家園商店 · Resource Exchange'),
      action: t('Server clock. Check the item, currency, price and remaining limit before exchanging. This is separate from the free Carnival gift; the notice does not publish an optimal shopping list.', '各服时钟。兑换前核对物品、货币、价格和剩余限额；与嘉年华免费礼包分开，公告未给最优购买清单。', '各服時鐘。兌換前核對物品、貨幣、價格和剩餘限額；與嘉年華免費禮包分開，公告未給最佳購買清單。'),
      href: '/guide/aniimo-rv-homeland-guide',
    },
    {
      date: '11/26 update → 12/09 · 23:59',
      title: t('Egg Heist · collectible rate-up', 'Egg Heist · 藏品掉率加成', 'Egg Heist · 藏品掉率加成'),
      action: t('Team Mode all difficulties: specified common/prized collectible rates +100%. Compare the 200-star missing-item selection with random boxes; no guaranteed missing drop.', 'Team Mode 全难度：指定普通／珍贵藏品掉率＋100%。对照200星补缺自选与随机箱；加成不保证掉缺项。', 'Team Mode 全難度：指定普通／珍貴藏品掉率＋100%。對照200星補缺自選與隨機箱；加成不保證掉缺項。'),
      href: '/guide/aniimo-egg-heist',
    },
    {
      date: '12/10 · 20:00 UTC+0 = 12/11 · 04:00 UTC+8',
      title: t('Gracewing · reset decision', 'Gracewing · 重置判断', 'Gracewing · 重置判斷'),
      action: t('One global deadline, Americas December 10 16:00 UTC-4. Check pre-balance individual eligibility and lost progress before refunding; separate from Whirlbite.', '全球同一截止，美洲12月10日16:00 UTC-4。返还前核对调整前个体资格及撤销成长，不能套用 Whirlbite 时间。', '全球同一截止，美洲12月10日16:00 UTC-4。返還前核對調整前個體資格及撤銷成長，不能套用 Whirlbite 時間。'),
      href: '/guide/aniimo-launch-checklist-known-issues',
    },
    {
      date: '11/27 · 04:00 → 12/04 · 03:59',
      title: t('Photo / ecological phase 3', '摄影／生态调查第三期', '攝影／生態調查第三期'),
      action: t('Photo requires Student II; ecology requires Student I. Reuse eligible album photos; ecology targets absent from your Index award double first-survey points, while repeats add none.', '摄影要求 Student II，生态调查要求 Student I。可复用合格旧照片；生态名单中 Index 未收录目标首次积分翻倍，重复目标不增分。', '攝影要求 Student II，生態調查要求 Student I。可重用合格舊照片；生態名單中 Index 未收錄目標首次積分翻倍，重複目標不增分。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '11/26 update → 12/17 · 03:59',
      title: 'Jaguaraun · Student I',
      action: t('Fantasy Resonance opens after the November 26 update, ending at local server time. Daily 04:00 appearances; Companion catches can count. Finish investigation for the recipe, and designated round tasks for tokens redeemable for past recipes; inspect vendor stock.', 'Fantasy Resonance 延至11月26日更新后，按各服当地时间截止。每日04:00刷新，Companion 捕获可计入。完成调查拿配方，每轮指定任务拿代币兑换往期配方；核对商人实际库存。', 'Fantasy Resonance 延至11月26日更新後，按各服當地時間截止。每日04:00重新整理，Companion 捕獲可計入。完成調查拿配方，每輪指定任務拿代幣兌換往期配方；核對商人實際庫存。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '11/30 · 04:00 → 12/07 · 03:59',
      title: t('Four-form Prismana catch-up · Student II', 'Prismana 四形态补赶 · Student II', 'Prismana 四形態補趕 · Student II'),
      action: t('Choose a missing form and its region: Pouchwisp, Royalby, Jeburst or Glameep. Their announced return does not confirm a replay of every concentrated spawn or weekend bonus.', '按缺项选择 Pouchwisp、Royalby、Jeburst 或 Glameep 及对应地区；形态返场公告不等于全部集中刷新与周末增益重播。', '按缺項選擇 Pouchwisp、Royalby、Jeburst 或 Glameep 及對應地區；形態返場公告不等於全部集中重新整理與週末增益重播。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
  ];
}
