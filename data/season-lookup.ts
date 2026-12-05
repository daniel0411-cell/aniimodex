export type SeasonLookupKind = 'egg' | 'rank' | 'home';
type Text = [string, string, string];
export type SeasonLookupRecord = { id: string; label: Text; result: Text };
export const seasonLookupRecords: Record<SeasonLookupKind, SeasonLookupRecord[]> = {
  egg: [
    ...['Umbral Aniimo Eggs', 'Mysterious Prismana Eggs', 'Mystery Egg Boxes'].map((name, i) => ({
      id: `egg-${i}`,
      label: [name, name, name] as Text,
      result: [
        'Keep it. The December 3 notice allows these named S1 eggs/boxes to yield S1 or S2 Aniimo, excluding season exclusives. Waiting preserves this possibility, not a guaranteed new Aniimo or known probability. Read the actual pool before opening.',
        '可保留。12月3日公告允许这类点名S1蛋／箱获得S1或S2伊莫，排除赛季限定。等待只是保留可能性，不保证新伊莫，也无已知概率；开启前查实际池。',
        '可保留。12月3日公告允許這類點名S1蛋／箱取得S1或S2伊莫，排除賽季限定。等待只是保留可能性，不保證新伊莫，也無已知機率；開啟前查實際池。',
      ] as Text,
    })),
    ...['S1 Collectible Blind Box', 'S1 Collectible Selection Gift Box'].map((name, i) => ({
      id: `box-${i}`,
      label: [name, name, name] as Text,
      result: [
        'Keep/open under S2 rules, but the S1 collectible pool does not gain S2 collectibles. Saving this box will not solve a missing S2 collectible. This is a collectible container, not a hatchable Aniimo egg.',
        '可保留并在S2开启，但S1藏品池不增加S2藏品。囤此箱不能补S2藏品；它是藏品容器，不是可孵化伊莫蛋。',
        '可保留並在S2開啟，但S1藏品池不增加S2藏品。囤此箱不能補S2藏品；它是藏品容器，不是可孵化伊莫蛋。',
      ] as Text,
    })),
  ],
  rank: [
    ...[
      ['Rookie Egg Hunter', 3, 'Rookie Egg Hunter III'],
      ['Rising Egg Scout', 3, 'Rookie Egg Hunter III'],
      ['Pro Egg Snatcher', 4, 'Rookie Egg Hunter III'],
      ['Elite Egg Seeker', 4, 'Rising Egg Scout III'],
      ['Expert Egg Raider', 5, 'Rising Egg Scout III'],
      ['Egg Heist Master', 5, 'Pro Egg Snatcher IV'],
    ].flatMap(([name, count, target]) =>
      Array.from({ length: Number(count) }, (_, i) => ({
        id: `${name}-${i + 1}`,
        label: [
          `${name} ${['I', 'II', 'III', 'IV', 'V'][i]}`,
          `${name} ${['I', 'II', 'III', 'IV', 'V'][i]}`,
          `${name} ${['I', 'II', 'III', 'IV', 'V'][i]}`,
        ] as Text,
        result: [String(target), String(target), String(target)] as Text,
      }))
    ),
    {
      id: 'Egg Emperor',
      label: ['Egg Emperor', 'Egg Emperor', 'Egg Emperor'],
      result: ['Pro Egg Snatcher IV', 'Pro Egg Snatcher IV', 'Pro Egg Snatcher IV'],
    },
  ],
  home: [
    {
      id: 'crystals',
      label: ['Wonder Sugar Crystals', 'Wonder Sugar Crystals', 'Wonder Sugar Crystals'],
      result: [
        'Record the balance; it converts to items exchangeable for next-season Mutated Crops. Check the converted inventory after maintenance. No numeric rate is published, so do not compare a guessed payout with a purchase.',
        '记录余额；转换为可兑换下季变异作物的物品，维护后核对转换库存。没有数值倍率，不拿猜测收益与商店购买比较。',
        '記錄餘額；轉換為可兌換下季變異作物的物品，維護後核對轉換庫存。沒有數值倍率，不拿猜測收益與商店購買比較。',
      ],
    },
    {
      id: 'seeds',
      label: [
        'Magic Pumpkin Seeds / Memory Lanternfruit Seeds / Weird Jelly Beans',
        'Magic Pumpkin Seeds／Memory Lanternfruit Seeds／Weird Jelly Beans',
        'Magic Pumpkin Seeds／Memory Lanternfruit Seeds／Weird Jelly Beans',
      ],
      result: [
        'Record each exact item and quantity; these convert to Home Coin at an unspecified rate. Do not count them as S2 planting seeds. Check the actual conversion after the update.',
        '分别记录准确道具及数量；按未公布比例转Home Coin，不能计入S2待种种子。更新后核对实际转换结果。',
        '分別記錄準確道具及數量；按未公布比例轉Home Coin，不能計入S2待種種子。更新後核對實際轉換結果。',
      ],
    },
    {
      id: 'crops',
      label: ['Obtained crops / Mutated Crops', '已收获作物／变异作物', '已收穫作物／變異作物'],
      result: [
        'Keep obtained crops. Separate harvested inventory from seeds and unfinished products; seed conversion is not permission to delete harvested crops. New orders and crop values still need checking.',
        '已获得作物保留。收获库存、种子和未完成产品分开；种子转换不等于要清掉已收获作物，新订单及价值仍需核对。',
        '已取得作物保留。收穫庫存、種子和未完成產品分開；種子轉換不等於要清掉已收穫作物，新訂單及價值仍需核對。',
      ],
    },
    {
      id: 'production',
      label: [
        'Growing / processing season products',
        '正在生长／加工的赛季产品',
        '正在生長／加工的賽季產品',
      ],
      result: [
        'Record the active cycle and collect its output when ready. That current cycle can finish, then production stops; this does not establish that another S1 cycle can be started after closure.',
        '记录当前周期，完成后收取产出。允许完成当前周期，之后生产停止；不证明关闭后还能再开S1周期。',
        '記錄目前週期，完成後收取產出。允許完成目前週期，之後生產停止；不證明關閉後還能再開S1週期。',
      ],
    },
    {
      id: 'orders',
      label: ['Unsubmitted season orders', '未提交赛季订单', '未提交賽季訂單'],
      result: [
        'Compare required items with your inventory and decide whether the actual reward is worth finishing before S1 ends. Unsubmitted season orders are removed. Do not consume resources merely to clear this checklist.',
        '对照所需道具和库存，判断实际奖励是否值得在S1结束前完成。未交赛季订单移除；不为清单本身盲目花资源。',
        '對照所需道具和庫存，判斷實際獎勵是否值得在S1結束前完成。未交賽季訂單移除；不為清單本身盲目花資源。',
      ],
    },
    {
      id: 'furniture',
      label: [
        'Night of Wonders Set / Batshadow Pumpkin',
        'Night of Wonders Set／Batshadow Pumpkin',
        'Night of Wonders Set／Batshadow Pumpkin',
      ],
      result: [
        'Check owned furniture separately from wanted exchanges. Owned items stay; related redemption options close at S1 end. Redeem only what you want before that closure.',
        '已有家具与想换的家具分别看。已获得物品保留，相关兑换随S1关闭；想换的在关闭前按需处理。',
        '已有家具與想換的家具分別看。已取得物品保留，相關兌換隨S1關閉；想換的在關閉前按需處理。',
      ],
    },
    {
      id: 'gathering',
      label: [
        'Nighttime Gathering contribution / rewards',
        'Nighttime Gathering贡献／奖励',
        'Nighttime Gathering貢獻／獎勵',
      ],
      result: [
        'Record contribution and unclaimed rewards, then check the settlement mail. The notice promises mail for this event, not every Home item or every old mail attachment.',
        '记录贡献和未领奖励，随后查结算邮件。公告为此活动承诺邮件，不代表所有家园物品和旧邮件附件都自动保留。',
        '記錄貢獻和未領獎勵，隨後查結算郵件。公告為此活動承諾郵件，不代表所有家園物品和舊郵件附件都自動保留。',
      ],
    },
  ],
};
export function seasonLookup(kind: SeasonLookupKind, id: string) {
  return seasonLookupRecords[kind].find((row) => row.id === id);
}
export function seasonLookupText(value: Text, locale: string) {
  return value[locale === 'en' ? 0 : locale === 'zh-Hant' ? 2 : 1];
}
