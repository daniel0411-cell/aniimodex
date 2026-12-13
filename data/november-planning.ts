/** December 12 S2 Part I editorial plan from primary announcements, not live client availability. */
export function getNovemberPlanningCards(locale: string) {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return [
    {
      date: '12/10 – 12/17 · Student I',
      title: t('Jaguaraun final week · check before Dec 17', 'Jaguaraun 最后一周 · 12/17 前核对', 'Jaguaraun 最後一週 · 12/17 前核對'),
      action: t('Ends December 17 at 03:59 per server. Finish investigation quests, offering recipe and vendor checks before the window closes.', '各服12月17日03:59截止。关闭前核对调查进度、供奉配方与商人库存。', '各服12月17日03:59截止。關閉前核對調查進度、供奉配方與商人庫存。'),
      href: '/guide/aniimo-prismana-event-tracker',
    },
    {
      date: '12/11 – 01/18 · Student II',
      title: t('Vein Abundance & Monday 04:00 rotations', 'Vein Abundance 与每周一 04:00 轮换', 'Vein Abundance 與每週一 04:00 輪換'),
      action: t('Live after S2 launch. Track weekly Monday 04:00 Prismana rotations, Whisperwake Isles areas and Field Research tasks.', 'S2开季后已开启。跟踪每周一04:00 Prismana轮换、Whisperwake Isles新区域与田野调查。', 'S2開季後已開啟。追蹤每週一04:00 Prismana輪換、Whisperwake Isles新區域與田野調查。'),
      href: '/guide/aniimo-forms-explained',
    },
    {
      date: '12/18 · 10:00',
      title: t('Tempestra & Conchkid · next opening', 'Tempestra 与 Conchkid · 12/18 开启', 'Tempestra 與 Conchkid · 12/18 開啟'),
      action: t('Tempestra (Dec 18 – Mar 4) and Conchkid Starfrost Wishes (Dec 18 – Jan 20) open next week. Prepare Student I prerequisites ahead of launch.', 'Tempestra（12/18–3/4）与Conchkid Starfrost Wishes（12/18–1/20）下周开启，提前确认Student I前置。', 'Tempestra（12/18–3/4）與Conchkid Starfrost Wishes（12/18–1/20）下週開啟，提前確認Student I前置。'),
      href: '/guide/aniimo-catching-guide',
    },
    {
      date: '12/10 – 01/20 · S2 Live',
      title: t('Year-End Gifts, Frostwingel & Malevsera', '年末三封邮件、Frostwingel 与 Malevsera', '年末三封郵件、Frostwingel 與 Malevsera'),
      action: t('Claim the Dec 10/11/12 Year-End Gift mails and check Companion Handbook (Frostwingel), Season Achievement (Malevsera) and Aniipod Ultra 7+ Potential.', '领取12/10–12/12三封年末赠礼邮件，核对手册Frostwingel、赛季成就Malevsera及Aniipod Ultra 7+潜力重做。', '領取12/10–12/12三封年末贈禮郵件，核對手冊Frostwingel、賽季成就Malevsera及Aniipod Ultra 7+潛力重做。'),
      href: '/guide/is-aniimo-free-to-play',
    },
    {
      date: '12/10 – 01/20 · S2 Home',
      title: t('Starfrost Ode, RV Lv.23–25 & Plot Codes', 'Starfrost Ode、房车25级与家园蓝图码', 'Starfrost Ode、房車25級與家園藍圖碼'),
      action: t('Check S1 Home inventory carryovers, Starfrost crops, facility locking and Plot Codes in the updated Homeland guide.', '查看S1家园库存继承反查、Starfrost作物、设施锁定与Plot Codes蓝图码说明。', '查看S1家園庫存繼承反查、Starfrost作物、設施鎖定與Plot Codes藍圖碼說明。'),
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
