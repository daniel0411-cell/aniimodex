/** December 19 S2 Part I editorial plan from primary announcements, not live client availability. */
export function getNovemberPlanningCards(locale: string) {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return [
    {
      date: '12/18 – 03/04 · Live Now',
      title: t('Tempestra & Conchkid · now open', 'Tempestra 与 Conchkid · 12/18 已开启', 'Tempestra 與 Conchkid · 12/18 已開啟'),
      action: t('Tempestra (Dec 18 – Mar 4, Student I) and Conchkid Starfrost Wishes (Dec 18 – Jan 20) are live. Check Wiki stats, skills and Swim mobility.', 'Tempestra（12/18–3/4，需 Student I）与 Conchkid 活动（12/18–1/20）已进入开放窗口，查看官方 Wiki 数值与技能。', 'Tempestra（12/18–3/4，需 Student I）與 Conchkid 活動（12/18–1/20）已進入開放視窗，查看官方 Wiki 數值與技能。'),
      href: '/guide/aniimo-s2-featured-aniimo',
    },
    {
      date: '12/18 AMA · Egg Heist',
      title: t('Egg Heist review · rescue & map changes', 'Egg Heist AMA：防掉装救援与地图提速', 'Egg Heist AMA：防掉裝救援與地圖提速'),
      action: t('Crystal walls removal, extra chests, Weekly/Teammate Rescue, Quick Appeals, Luck drop breakdown and shared boss/rare chests announced Dec 18.', '12/18 官方确认拆除新圣所水晶墙、增加宝箱、开发三大防掉装救援与 Luck 掉率明细，并修复变蛋按键。', '12/18 官方確認拆除新聖所水晶牆、增加寶箱、開發三大防掉裝救援與 Luck 掉率明細，並修正變蛋按鍵。'),
      href: '/guide/aniimo-egg-heist',
    },
    {
      date: 'Daily 5 · Potential',
      title: t('Star-Crossed Tea Party & Gold Crown', 'Star-Crossed Tea Party 与 Gold Crown 降本', 'Star-Crossed Tea Party 與 Gold Crown 降本'),
      action: t('2% chance per interaction (+1 lowest Innate Potential up to 10; max +1/day, +4 total; 50 Voxel Coins/day). Tier 6 Gold Crown cost reduction planned.', '每次互动 2% 概率使最低先天潜力 +1（上限 10，日 +1 / 累计 +4，日 50 币）；后续计划降低 Gold Crown 水晶消耗。', '每次互動 2% 機率使最低先天潛力 +1（上限 10，日 +1 / 累計 +4，日 50 幣）；後續計畫降低 Gold Crown 水晶消耗。'),
      href: '/guide/aniimo-prismana-potential-breeding-guide',
    },
    {
      date: '12/11 – 01/18 · Student II',
      title: t('Vein Abundance & Monday 04:00 rotations', 'Vein Abundance 与每周一 04:00 轮换', 'Vein Abundance 與每週一 04:00 輪換'),
      action: t('Track weekly Monday 04:00 Prismana rotations, Whisperwake Isles areas, Quick Twine temp Party and Field Research tasks.', '跟踪每周一 04:00 Prismana 轮换、Whisperwake Isles 新区域、Quick Twine 临时队伍与田野调查。', '追蹤每週一 04:00 Prismana 輪換、Whisperwake Isles 新區域、Quick Twine 臨時隊伍與田野調查。'),
      href: '/guide/aniimo-s2-whisperwake-isles-guide',
    },
    {
      date: '12/10 – 01/20 · S2 Home',
      title: t('Starfrost Ode, RV Lv.23–25 & Plot Codes', 'Starfrost Ode、房车 25 级与家园蓝图码', 'Starfrost Ode、房車 25 級與家園藍圖碼'),
      action: t('Check S1 Home inventory carryovers, Starfrost crops, facility locking and Plot Codes in the updated Homeland guide.', '查看 S1 家园库存继承反查、Starfrost 作物、设施锁定与 Plot Codes 蓝图码说明。', '查看 S1 家園庫存繼承反查、Starfrost 作物、設施鎖定與 Plot Codes 藍圖碼說明。'),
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
