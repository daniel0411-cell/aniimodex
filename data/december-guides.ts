import type { LaunchGuide, LaunchGuideBlock as B } from './launch-guides';
const text = (locale: string) => (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

export function getDecemberBlocks(locale: string, slug: string): B[] {
  const t = text(locale);
  if (slug === 'aniimo-prismana-event-tracker') return [
    {t:'h',c:t('December 4: Glamour opens; photo/ecology closeout is separate','12月4日：Glamour换期，摄影／生态收尾分开看','12月4日：Glamour換期，攝影／生態收尾分開看')},
    {t:'p',c:t('The published phase-3 photo/ecology window has ended on all three announced server clocks. Glamour Star phase 3 is scheduled December 4 04:00–December 11 03:59 per server, Student II. Confirm the actual theme in the panel; this site has not verified it. Also check the newer S1 closure below instead of assuming an older activity end date guarantees access after the season closes.','公告摄影／生态第三期窗口在三个已公布服务器时钟均已结束。Glamour Star第三期排期为各服12月4日04:00至12月11日03:59，要求Student II；实际主题请查面板，本站尚未核验。还要对照下方最新S1关闭时间，不能以旧活动排期保证赛季结束后仍可进入。','公告攝影／生態第三期視窗在三個已公布伺服器時鐘均已結束。Glamour Star第三期排期為各服12月4日04:00至12月11日03:59，要求Student II；實際主題請查面板，本站尚未核驗。還要對照下方最新S1關閉時間，不能以舊活動排期保證賽季結束後仍可進入。')},
    {t:'table',head:[t('Check before repeating','重复前核对','重複前核對'),t('Why it matters','作用','作用')],rows:[
      [t('Phase, theme and Student II','期数、主题与Student II','期數、主題與Student II'),t('The announcement scores the match between the current theme, chosen Aniimo and Accessories. An old phase outfit is not a verified answer for this phase.','公告按当前主题与所选伊莫、Accessories匹配度评分，旧一期搭配不是本期已验证答案。','公告按目前主題與所選伊莫、Accessories符合度評分，舊一期搭配不是本期已驗證答案。')],
      [t('Threshold reached versus reward claimed','达到分数与领过奖励分开','達到分數與領過獎勵分開'),t('Repeat entries are allowed, but each reward can be claimed only once per phase. Check your displayed score and claim state before another entry; no exact winning combination or score threshold is verified here.','每期可重复参赛，但各项奖励只领一次；再参赛前对照显示分数及领取状态，本站未核验必胜组合或具体分数门槛。','每期可重複參賽，但各項獎勵只領一次；再參賽前對照顯示分數及領取狀態，本站未核驗必勝組合或具體分數門檻。')],
    ]},
    {t:'link',href:'https://www.aniimo.com/newslist/detail/100244',c:t('October 27 official phase rules — reread December 4','10月27日官方换期规则——12月4日复核','10月27日官方換期規則——12月4日複核')},
    {t:'h',c:t('Choose your server: next deadlines and personal checks','选择服务器：下一截止与自查清单','選擇伺服器：下一截止與自查清單')},
    {t:'eventDeadlines'},
    {t:'link',href:'/guide/aniimo-forms-explained#prismana-troubleshooting',c:t('Nurture triggered but no Prismana? Check the world and map','培育触发后没找到Prismana？核对世界与地图','培育觸發後沒找到Prismana？核對世界與地圖')},
    {t:'link',href:'/guide/aniimo-co-dev-contest',c:t('Co-Dev contest: validate your entry before submitting','共创比赛：提交前核对完整投稿材料','共創比賽：提交前核對完整投稿材料')},
  ];
  if (slug === 'aniimo-egg-heist') return [
    {t:'h',c:t('Still missing an Iris or egg? Choose your next attempt','Iris或蛋藏品一直缺？先决定下一次怎么刷','Iris或蛋藏品一直缺？先決定下一次怎麼刷')},
    {t:'p',c:t('Start with the exact collection entry: full name, variant and stated source. A collectible egg, a hatchable egg and a Prismana encounter are different targets. Several rare rewards in one run do not tell you the chance of your missing item.','先打开收藏条目，确认全名、变体与所示来源。蛋形藏品、可孵化的蛋和Prismana遭遇是不同目标。一局出了多件稀有奖励，也不能据此推断指定缺项的掉率。','先打開收藏條目，確認全名、變體與所示來源。蛋形藏品、可孵化的蛋和Prismana遭遇是不同目標。一局出了多件稀有獎勵，也不能據此推斷指定缺項的掉率。')},
    {t:'table',head:[t('Missing-item check','补缺检查','補缺檢查'),t('Next action','下一步','下一步')],rows:[
      [t('Selection before randomness','先看自选，再考虑随机','先看自選，再考慮隨機'),t('Compare the exact missing entry with your unclaimed Egg Emperor 200-star selection list. If eligible and listed, selection can target that item. A weekly random box cannot promise the same result.','将缺项与未领取的Egg Emperor 200星自选清单对照。符合资格且目标在清单内时，自选能针对补缺；周商店随机箱不能承诺同样结果。','將缺項與未領取的Egg Emperor 200星自選清單對照。符合資格且目標在清單內時，自選能針對補缺；週商店隨機箱不能承諾同樣結果。')],
      ['Prismatic Iris · Dark',t('The November 26 notice explicitly adds it to Team Mode Chaos. “All difficulties” describes the rate-up scope; it is not proof this item drops at every difficulty.','11月26日公告明确将它加入Team Mode的Chaos。“全难度”指加成范围，不能证明该藏品在每个难度都掉。','11月26日公告明確將它加入Team Mode的Chaos。「全難度」指加成範圍，不能證明該藏品在每個難度都掉。')],
      [t('Another Iris, sword or collectible egg','其他Iris、剑或蛋藏品','其他Iris、劍或蛋藏品'),t('Check that entry’s source. Do not extend the Dark Iris rule to every variant or spend tickets on an unverified fixed room. A complete item-by-item pool is not established here.','查看该条目自己的来源。不要将Dark Iris规则推广到全部变体，或为未经核实的固定房间投入门票；这里尚未核实逐项完整掉落池。','查看該條目自己的來源。不要將Dark Iris規則推廣到全部變體，或為未經核實的固定房間投入門票；這裡尚未核實逐項完整掉落池。')],
      [t('Many drops, still no missing item','掉了很多，仍没补缺','掉了很多，仍沒補缺'),t('The +100% notice gives no individual-item probability or missing-item guarantee. It cannot establish a reliable run budget or show that the next run is due. Set your own ticket/time limit before farming.','+100%公告没有单件概率或补缺保底，不能据此算可靠所需局数，也不能认定下一局该出了。开刷前先定自己的门票与时间上限。','+100%公告沒有單件機率或補缺保底，不能據此算可靠所需局數，也不能認定下一局該出了。開刷前先定自己的門票與時間上限。')],
    ]},
    {t:'p',c:t('For a useful drop report, keep the full item/variant name, server time, Team Mode difficulty, chest versus defeated Umbral source, and clear map/reward evidence. Keep unsuccessful attempts too. A single room screenshot or a long dry streak does not establish a fixed location, an account bug or a hidden guarantee.','有用的掉落记录包含：物品全名／变体、服务器时间、Team Mode难度、宝箱或击败Umbral来源，以及清楚的地图／奖励证据；没有出货的尝试也要保留。单张房间截图或长期没掉，不能证明固定刷点、账号异常或隐藏保底。','有用的掉落紀錄包含：物品全名／變體、伺服器時間、Team Mode難度、寶箱或擊敗Umbral來源，以及清楚的地圖／獎勵證據；沒有出貨的嘗試也要保留。單張房間截圖或長期沒掉，不能證明固定刷點、帳號異常或隱藏保底。')},
    {t:'link',href:'https://www.aniimo.com/newslist/detail/100312',c:t('Official November 23 notice: rate-up and Dark Iris; checked December 1','官方11月23日公告：加成与Dark Iris，12月1日核对','官方11月23日公告：加成與Dark Iris，12月1日核對')},
  ];
  if (slug !== 'aniimo-forms-explained') return [];
  return [
    {t:'h',c:t('Nurture but no Prismana: which world should I check?','培育后没遇到Prismana：该查看哪个世界？','培育後沒遇到Prismana：該查看哪個世界？')},
    {t:'p',c:t('If Prismana Flow triggered while you were visiting another player, return to your own world and check its map. The October 27 official update explicitly places that spawned Prismana in your own world. Repeatedly searching the host’s world can miss this step. This is an announced mechanic, not our gameplay test.','如果在好友世界触发了Prismana Flow，先回自己的世界查看地图。10月27日官方更新明确说明，此时生成的Prismana在自己的世界；一直搜索房主世界可能漏掉这一步。这是公告机制说明，不是本站实机测试。','如果在好友世界觸發了Prismana Flow，先回自己的世界查看地圖。10月27日官方更新明確說明，此時生成的Prismana在自己的世界；一直搜尋房主世界可能漏掉這一步。這是公告機制說明，不是本站實機測試。')},
    ...prismanaProbabilityBlocks(locale),
    {t:'p',c:t('December 3 S1 wrap-up: accumulated regional Prismatic Energy and spawned but uncaught Prismana carry over across the season change. This is not a way to choose another species or recover spent energy. The wrap-up says S1 season-exclusive Prismana and Handbook-exclusive Aniimo are not obtainable during S2 and return in stages after S3. Read that general statement alongside the explicit S1 Exclusive Custom Prismana Egg gift in the December 3 preview, explained below; the gift does not confirm that normal spawns or every S1 exclusive return.','12月3日S1收尾公告确认：各地区累积Prismatic Energy及已生成但未捕获Prismana随赛季保留；这不是选其他物种或返还能量的方法。收尾公告称S1赛季限定Prismana与手册限定伊莫在S2不能获取、S3之后分批返场；这一通用说明应与下方12月3日预告明确公布的S1 Exclusive Custom Prismana Egg赠礼一起看，该赠礼不能证明常规生成或全部S1限定回归。','12月3日S1收尾公告確認：各地區累積Prismatic Energy及已生成但未捕獲Prismana隨賽季保留；這不是選其他物種或返還能量的方法。收尾公告稱S1賽季限定Prismana與手冊限定伊莫在S2不能取得、S3之後分批返場；這一通用說明應與下方12月3日預告明確公布的S1 Exclusive Custom Prismana Egg贈禮一起看，該贈禮不能證明常規生成或全部S1限定回歸。')},
    {t:'link',href:'https://www.aniimo.com/newslist/detail/100359',c:t('December 3 carryover and seasonal availability rules','12月3日继承与赛季获取规则','12月3日繼承與賽季取得規則')},

    {t:'table',head:[t('What happened?','遇到的情况','遇到的情況'),t('Next check','下一步检查','下一步檢查')],rows:[
      [t('Lucky / superLucky in another world','在别人世界触发Lucky／superLucky','在別人世界觸發Lucky／superLucky'),t('The added Prismatic Energy goes to your own world; a surge can spawn Prismana. Energy gain alone does not mean every action spawned one.','增加的Prismatic Energy归自己的世界；触发surge时有机会生成Prismana。获得能量不代表每次操作都已生成。','增加的Prismatic Energy歸自己的世界；觸發surge時有機會生成Prismana。獲得能量不代表每次操作都已生成。')],
      [t('Prismana Flow triggered elsewhere','在别人世界触发Prismana Flow','在別人世界觸發Prismana Flow'),t('The notice describes full energy or a Lucky / superLucky surge. Return home and inspect your own-world map before repeating Nurture.','公告列明满能量或Lucky／superLucky触发surge的情况；继续培育前，先回自己世界检查地图。','公告列明滿能量或Lucky／superLucky觸發surge的情況；繼續培育前，先回自己世界檢查地圖。')],
      [t('Following a limited-form event','正在追活动限定形态','正在追活動限定形態'),t('Check the target form, region, Student gate and your server’s window. The four-form return does not establish that every earlier weekend bonus repeats.','核对目标形态、地区、Student门槛及所在服窗口；四形态返场不证明先前所有周末增益重新生效。','核對目標形態、地區、Student門檻及所在服視窗；四形態返場不證明先前所有週末增益重新生效。')],
      [t('An encounter appeared but the catch failed','已经出现，但捕获失败','已經出現，但捕獲失敗'),t('Spawning and capture are different steps. Review the capture conditions; a spawn trigger is not a guaranteed catch.','生成与捕获是不同步骤。检查捕获条件；触发出现不等于必定捕获。','生成與捕獲是不同步驟。檢查捕獲條件；觸發出現不等於必定捕獲。')],
    ]},
    {t:'p',c:t('Do not plan around an unverified fixed Nurture count or a community percentage. If the expected map entry is still absent, record region, world owner, energy state, trigger text and server time for official support. No universal refresh timer or recovery method is established by this notice.','不要按未经核实的固定培育次数或社区概率规划资源。如果地图仍没有预期目标，记录地区、世界归属、能量状态、触发提示及服务器时间，交官方支持核对；本公告没有确认通用刷新时长或恢复方法。','不要按未經核實的固定培育次數或社群機率規劃資源。如果地圖仍沒有預期目標，記錄地區、世界歸屬、能量狀態、觸發提示及伺服器時間，交官方支援核對；本公告沒有確認通用重新整理時長或恢復方法。')},
    {t:'link',href:'/guide/aniimo-prismana-event-tracker#event-deadlines',c:t('Check the current published form windows by server','按服务器核对已公布形态窗口','按伺服器核對已公布形態視窗')},
    {t:'link',href:'/guide/aniimo-catching-guide',c:t('Capture conditions and model limits','捕获条件与模型限制','捕獲條件與模型限制')},
    {t:'h',c:t('Wrong limited form: Sparkling Cube or Ultra?','遇到非目标限定形态：用Sparkling Cube还是Ultra？','遇到非目標限定形態：用Sparkling Cube還是Ultra？')},
    {t:'p',c:t('Check the actual encounter before choosing a pod. In the published November 30 04:00–December 7 03:59 return on each server, Royalby is the announced limited Prismana in Wildwater Gorge / Sea of Flowers. If you wanted Thornblade but encountered Royalby, a different pod will not select a different species. The December 3 wrap-up now confirms regional energy and spawned, uncaught Prismana carry over across the season change; this is not a guarantee of an encounter at any later time or a way to refund spent energy.','选球前先确认实际遭遇。公告列出的11月30日04:00至12月7日03:59各服返场期间，Wildwater Gorge／Sea of Flowers对应限定Prismana是Royalby。如果想要Thornblade却遇到Royalby，换球不会变成选择其他物种。12月3日收尾公告已确认区域能量及已生成未捕获Prismana跨赛季保留；这不保证任何日后时刻都能遭遇，也不代表可返还已消耗能量。','選球前先確認實際遭遇。公告列出的11月30日04:00至12月7日03:59各服返場期間，Wildwater Gorge／Sea of Flowers對應限定Prismana是Royalby。如果想要Thornblade卻遇到Royalby，換球不會變成選擇其他物種。12月3日收尾公告已確認區域能量及已生成未捕獲Prismana跨賽季保留；這不保證任何日後時刻都能遭遇，也不代表可返還已消耗能量。')},
    {t:'table',head:[t('Goal for this encounter','这次遭遇的目标','這次遭遇的目標'),t('Resource decision','道具判断','道具判斷')],rows:[
      [t('Capture the encountered individual','捕获眼前个体','捕獲眼前個體'),t('The official capture table lists both Aniipod Ultra and Sparkling Cube as Guaranteed Success. For capture alone, Cube has no higher listed success than Ultra. Check item eligibility; the formula page separately notes scripted story outcomes.','官方捕获表将Aniipod Ultra与Sparkling Cube均列为Guaranteed Success。只求捕获时，Cube没有比Ultra更高的表列成功率。仍需核对道具是否可用；公式页另说明剧情可强制捕获结果。','官方捕獲表將Aniipod Ultra與Sparkling Cube均列為Guaranteed Success。只求捕獲時，Cube沒有比Ultra更高的表列成功率。仍需核對道具是否可用；公式頁另說明劇情可強制捕獲結果。')],
      [t('A particular Sparkling style','指定闪光样式','指定閃光樣式'),t('The current world-catch Cube column lists Type I–X at 9.9% each, Dazzling at 1%, Shadow at 0%. Guaranteed capture does not guarantee a chosen style. The Egg Heist egg column is different and must not be applied to a wild encounter.','当前披露中Cube野外捕获列为Type I–X各9.9%、Dazzling 1%、Shadow 0%。捕获必成不等于指定样式必得；夺蛋蛋的概率列不同，不能套到野外遭遇。','目前披露中Cube野外捕獲欄為Type I–X各9.9%、Dazzling 1%、Shadow 0%。捕獲必成不等於指定樣式必得；奪蛋蛋的機率欄不同，不能套到野外遭遇。')],
      [t('Already own this Sparkling form','已有同形态Sparkling','已有同形態Sparkling'),t('Name the extra result you want: another individual or another style. If neither matters, save the Cube for a target you value. This is a resource recommendation, not a claim that duplicates have no use or Cube guarantees better Potential.','先明确追加目标：第二只个体还是另一个样式。如果两者都不需要，可把Cube留给更重视的目标。这是资源建议，不代表重复个体毫无用途，也不代表Cube保证更好潜力。','先明確追加目標：第二隻個體還是另一個樣式。如果兩者都不需要，可把Cube留給更重視的目標。這是資源建議，不代表重複個體毫無用途，也不代表Cube保證更好潛力。')],
      [t('Use an ordinary pod','改用普通捕获球','改用普通捕獲球'),t('Compare region, stage, level difference and battle conditions in the calculator. Do not assume a basic pod guarantees Prismana capture. The tool estimates capture, not spawn identity or Sparkling style.','用计算器比较地区、阶段、等级差与战斗条件，不假定基础球捕Prismana必成。工具估算捕获，不预测生成形态或闪光样式。','用計算器比較地區、階段、等級差與戰鬥條件，不假定基礎球捕Prismana必成。工具估算捕獲，不預測生成形態或閃光樣式。')],
    ]},
    {t:'link',href:'https://www.aniimo.com/formula-multipliers',c:t('Official capture/style disclosure: checked December 1; no publication date displayed','官方捕获／样式披露：12月1日核对，页面未显示发布日期','官方捕獲／樣式披露：12月1日核對，頁面未顯示發布日期')},
    {t:'link',href:'/tools/catch',c:t('Compare ordinary-pod capture conditions','比较普通球捕获条件','比較普通球捕獲條件')},
  ];
}

export function getCoDevGuide(locale: string): LaunchGuide {
  const t = text(locale);
  const rules = 'https://www.aniimo.com/newslist/detail/100323';
  return {
    title:t('Aniimo Co-Dev Contest: Entry Checklist & Deadline','伊莫共创比赛：投稿检查清单与截止时间','伊莫共創比賽：投稿檢查清單與截止時間'),
    subtitle:t('Validate the official template, public post, form and process files before entering Round 2. Deadline: February 14, 2027, 23:59 UTC+8.','第二轮投稿前核对官方模板、公开帖、表单与过程文件；2027年2月14日23:59 UTC+8截止。','第二輪投稿前核對官方模板、公開貼文、表單與過程檔案；2027年2月14日23:59 UTC+8截止。'),
    tag:t('Creative participation','创作参与','創作參與'),
    lead:t('Posting fan art alone does not complete entry. The November 26 rules require a finished design on the provided template, a qualifying Facebook/X/Instagram post and registration through the designated Google Form. Use the checklist below before submitting; this guide does not submit or confirm acceptance for you.','只发布同人图不等于完成参赛。11月26日规则要求：用指定模板完成设计，在Facebook／X／Instagram发合格作品帖，再通过指定Google表单登记。提交前按下表逐项检查；本站不代投稿，也不能确认作品已获接纳。','只發布同人圖不等於完成參賽。11月26日規則要求：用指定模板完成設計，在Facebook／X／Instagram發合格作品貼文，再透過指定Google表單登記。提交前按下表逐項檢查；本站不代投稿，也不能確認作品已獲接納。'),
    body:[
      {t:'h',c:t('1. Prepare the complete submission package','1. 准备完整投稿材料','1. 準備完整投稿材料')},
      {t:'table',head:[t('Check','检查项','檢查項'),t('Pass condition','完成条件','完成條件'),t('Common omission','容易遗漏','容易遺漏')],rows:[
        [t('Finished design','成品设计','成品設計'),t('Official template; full-body Aniimo, name and concept; PNG/JPG, no larger than 10 MB.','使用官方模板；完整全身伊莫、名字及概念说明；PNG／JPG，不超过10 MB。','使用官方模板；完整全身伊莫、名字及概念說明；PNG／JPG，不超過10 MB。'),t('A public gallery image alone does not replace the template or form.','公开相册图片不能替代模板和表单。','公開相簿圖片不能替代模板和表單。')],
        [t('Creation evidence','创作过程','創作過程'),t('At least two documents from different stages: sketches, line art, color drafts, layer screenshots or traditional drawing photos. Keep original files/layers.','至少两份不同阶段材料：草图、线稿、色稿、图层截图或手绘过程照片；保留原文件及图层。','至少兩份不同階段材料：草圖、線稿、色稿、圖層截圖或手繪過程照片；保留原檔案及圖層。'),t('Two copies of the final image do not show two creation stages.','两份相同成品不能展示两个创作阶段。','兩份相同成品不能展示兩個創作階段。')],
        [t('Public post','公开作品帖','公開作品貼文'),t('Facebook, X or Instagram; finished design on template; include both #Aniimo and #AnAniimoIsBorn.','Facebook、X或Instagram；展示模板上的成品，并同时包含#Aniimo和#AnAniimoIsBorn。','Facebook、X或Instagram；展示模板上的成品，並同時包含#Aniimo和#AnAniimoIsBorn。'),t('A Reddit post alone is not one of the three listed entry platforms.','仅在Reddit发帖不属于列明的三个投稿平台。','僅在Reddit發文不屬於列明的三個投稿平台。')],
        [t('Form registration','表单登记','表單登記'),t('Submit matching design, process files, public-post link and required contact/UID information through the official form. Recheck every field.','在官方表单提交一致的作品、过程文件、作品帖链接及所需联系／UID信息，逐项复核。','在官方表單提交一致的作品、過程檔案、作品貼文連結及所需聯絡／UID資訊，逐項複核。'),t('The post and form must show the same design. Keep private contact details out of the public post.','发帖与表单作品须一致；私密联系资料不要贴到公开作品帖。','發文與表單作品須一致；私密聯絡資料不要貼到公開作品貼文。')],
        [t('File naming','文件命名','檔案命名'),'[Submitted Work] + Aniimo Name; [Creative Process] Aniimo Name + Number',t('Check the exact naming examples in the official rules before uploading.','上传前对照官方规则中的命名示例。','上傳前對照官方規則中的命名範例。')],
      ]},
      {t:'link',href:rules,c:t('Official rules: template download and designated entry form','官方完整规则：模板下载与指定投稿表单','官方完整規則：模板下載與指定投稿表單')},
      {t:'h',c:t('2. Originality and design eligibility','2. 原创性与设计范围','2. 原創性與設計範圍')},
      {t:'p',c:t('The rules require an entirely original, self-created design. AI-generated work, plagiarism and third-party IP elements are not accepted. The listed types are Fire, Water, Ice, Grass, Wind, Earth, Lightning or Dark; do not assume every game type is an accepted contest choice. The FAQ accepts traditional art photographed or scanned, and extra artwork alongside the required template.','规则要求完全原创、本人创作；不接受AI生成作品、抄袭或其他IP元素。列明可选元素为Fire、Water、Ice、Grass、Wind、Earth、Lightning、Dark，不能假定游戏中所有元素都可投稿。FAQ允许手绘拍照／扫描，也允许在必需模板之外补充作品。','規則要求完全原創、本人創作；不接受AI生成作品、抄襲或其他IP元素。列明可選元素為Fire、Water、Ice、Grass、Wind、Earth、Lightning、Dark，不能假定遊戲中所有元素都可投稿。FAQ允許手繪拍照／掃描，也允許在必需模板之外補充作品。')},
      {t:'p',c:t('The originality clause also restricts prior submissions/publication outside this contest. If reusing an older design, check the full rules with the organizer rather than assuming attribution makes it eligible. Regional eligibility is governed by the contest and General Campaign Terms; this guide does not establish worldwide eligibility.','原创条款还限制作品此前在其他活动或公开平台投稿／发布。若想用旧设计，应对照完整规则向主办方确认，署名不等于符合参赛资格。地区资格由比赛及General Campaign Terms决定，本站不能据此认定全球均可参加。','原創條款還限制作品此前在其他活動或公開平台投稿／發布。若想用舊設計，應對照完整規則向主辦方確認，署名不等於符合參賽資格。地區資格由比賽及General Campaign Terms決定，本站不能據此認定全球均可參加。')},
      {t:'h',c:t('3. Deadline, corrections and multiple entries','3. 截止、修改与多次投稿','3. 截止、修改與多次投稿')},
      {t:'table',head:[t('Milestone','节点','節點'),'UTC+8','UTC+0','UTC−4'],rows:[
        [t('Entry deadline','投稿截止','投稿截止'),'2027-02-14 23:59','2027-02-14 15:59','2027-02-14 11:59'],
      ]},
      {t:'p',c:t('These are conversions of one global deadline, not independent server cutoffs. The FAQ says a submitted entry cannot be edited, but you may submit another entry. Multiple entries are allowed; each participant may win only once across the three award categories. Similar designs may favor the earlier submission. Leave time to check the template and form before the final minute.','这是同一全球截止时刻的换算，不是各服分别截止。FAQ说明已提交作品不可编辑，但可以另投一份；允许多次投稿，同一参与者在三个奖项类别合计最多获奖一次。高度相似设计可能优先较早投稿。不要等到最后一分钟才检查模板与表单。','這是同一全球截止時刻的換算，不是各服分別截止。FAQ說明已提交作品不可編輯，但可以另投一份；允許多次投稿，同一參與者在三個獎項類別合計最多獲獎一次。高度相似設計可能優先較早投稿。不要等到最後一分鐘才檢查模板與表單。')},
      {t:'h',c:t('4. Read the license before submitting','4. 提交前阅读授权条款','4. 提交前閱讀授權條款')},
      {t:'p',c:t('Submission grants Pawprint Studio the non-exclusive, worldwide, royalty-free, perpetual, transferable license described in the rules, including use, modification, sharing and display in-game/on social media. Read the full contest rules and linked General Campaign Terms yourself before accepting. Selected Bond of Twining winners must also return the required consent form within 14 calendar days. Entry is not a guarantee that a design will enter the game.','提交会按规则授予Pawprint Studio非独占、全球、免版税、永久、可转让的许可，涵盖使用、修改、分享以及游戏内／社交平台展示等。接受前须自行阅读完整比赛规则及其链接的General Campaign Terms。Bond of Twining获选者还需在14个自然日内交回所需同意书；投稿不保证设计入游。','提交會按規則授予Pawprint Studio非獨佔、全球、免版稅、永久、可轉讓的許可，涵蓋使用、修改、分享以及遊戲內／社群平台展示等。接受前須自行閱讀完整比賽規則及其連結的General Campaign Terms。Bond of Twining獲選者還需在14個曆日內交回所需同意書；投稿不保證設計入遊。')},
      {t:'link',href:'https://www.aniimo.com/newslist/detail/100322',c:t('Official FAQ: editing, traditional art and entry questions','官方FAQ：修改、手绘与参赛问题','官方FAQ：修改、手繪與參賽問題')},
      {t:'h',c:t('5. Final check before you submit','5. 提交前最后自查','5. 提交前最後自查')},
      {t:'li',c:t('Design, template and public-post link match; both hashtags are present.','设计、模板和公开帖链接一致，两个标签齐全。','設計、模板和公開貼文連結一致，兩個標籤齊全。')},
      {t:'li',c:t('At least two process stages are attached; originals are preserved; final file meets format/size rules.','至少附两个过程阶段，原文件已保留，成品格式与大小符合要求。','至少附兩個過程階段，原檔案已保留，成品格式與大小符合要求。')},
      {t:'li',c:t('Eligibility and license have been read; private contact fields are correct; retain your submission record.','已阅读资格与授权条款，私密联系字段无误，并保留投稿记录。','已閱讀資格與授權條款，私密聯絡欄位無誤，並保留投稿紀錄。')},
    ],
  };
}

/** Scoped official disclosure, observed December 2; not a new patch date. */
export function pigmentProbabilityBlocks(locale: string): B[] {
  const t = text(locale);
  return [
    {t:'h',c:t('Ordinary Pigment: start with the current style','普通 Pigment：先看当前使用的样式','普通 Pigment：先看目前使用的樣式')},
    {t:'p',c:t('The current official disclosure publishes three Pigment tables. It excludes the style currently applied, not every style this individual has unlocked before. A return to an earlier unlocked style remains possible. Percentages below are rounded by the source; do not normalize them into new exact probabilities. On phones, swipe the table sideways to see all columns.','官方当前披露分三张 Pigment 表，排除当前使用样式，不是排除这个体以前解锁过的所有样式。仍可能回到先前解锁色。下列百分比由来源四舍五入，不要重新归一化成新的精确概率；手机可左右滑动表格查看全部列。','官方目前披露分三張 Pigment 表，排除目前使用樣式，不是排除這個體以前解鎖過的所有樣式。仍可能回到先前解鎖色。下列百分比由來源四捨五入，不要重新正規化成新的精確機率；手機可左右滑動表格查看全部欄。')},
    {t:'table',head:[t('Current style','当前样式','目前樣式'),t('Ordinary Type I–X outcome','普通 Type I–X 结果','普通 Type I–X 結果'),'Dazzling','Shadow'],rows:[
      [t('One ordinary Type I–X','某一普通 Type I–X','某一普通 Type I–X'),t('Current type 0.00%; each other ordinary type 10.99%','当前类型0.00%；其他普通类型各10.99%','目前類型0.00%；其他普通類型各10.99%'),'0.55%','0.55%'],
      ['Dazzling',t('Each ordinary type 9.95%','各普通类型9.95%','各普通類型9.95%'),'0.00%','0.50%'],
      ['Shadow',t('Each ordinary type 9.95%','各普通类型9.95%','各普通類型9.95%'),'0.50%','0.00%'],
    ]},
    {t:'h',c:t('Same goal, different operation: do not substitute item rules','目标相似，道具规则不能互换','目標相似，道具規則不能互換')},
    {t:'table',head:[t('Operation','操作','操作'),t('What is established','已确认范围','已確認範圍')],rows:[
      ['Hue Swap',t('Select a hue unlocked on this exact individual; uses the displayed Credits cost. No random roll is needed.','选择这个体已解锁的指定色，按界面消耗 Credits，不需要随机重洗。','選擇這個體已解鎖的指定色，按介面消耗 Credits，不需要隨機重洗。')],
      ['Sparkling Pigment',t('Random style using the starting-style table above. Previously unlocked outcomes can repeat; the announcement lists 2 Sigils for duplicates, not a Pigment refund.','按上表起始样式随机换色，可能重复先前解锁结果；公告列重复返还2枚 Sigil，不是退回 Pigment。','按上表起始樣式隨機換色，可能重複先前解鎖結果；公告列重複返還2枚 Sigil，不是退回 Pigment。')],
      ['Renewal Pigment',t('The November 26 notice says one Sparkling Pigment not already owned, excluding Shadow and Dazzling. This does not establish direct recoloring, exact-color selection or a form unlock. Check the actual item pool.','11月26日公告说获得1个尚未拥有的 Sparkling Pigment，排除 Shadow、Dazzling；不是已确认的直接换色、指定颜色自选或解锁形态，须核对实际道具池。','11月26日公告說取得1個尚未擁有的 Sparkling Pigment，排除 Shadow、Dazzling；不是已確認的直接換色、指定顏色自選或解鎖形態，須核對實際道具池。')],
      [t('Cube / Sigil','Cube／Sigil','Cube／Sigil'),t('Use their own source column. World capture, non-Heist eggs, Heist eggs and Sigil application are different rows of conditions; Pigment odds do not apply to them.','按各自来源栏核对。野外捕获、非夺蛋蛋、夺蛋蛋与 Sigil 使用条件不同，不能套用 Pigment 概率。','按各自來源欄核對。野外捕獲、非奪蛋蛋、奪蛋蛋與 Sigil 使用條件不同，不能套用 Pigment 機率。')],
    ]},
    {t:'p',c:t('These are disclosed single-operation outcomes, not a guaranteed number of attempts, a fixed budget or tested gameplay results. The old October announcement did not contain this table; use the current disclosure alongside its operation rules. No price or purchase recommendation is supplied.','以上为披露的单次操作结果，不保证若干次必得，也不是固定预算或实机测量。旧10月公告未包含此表，应结合当前概率页与原操作规则阅读；这里不提供价格或购买建议。','以上為披露的單次操作結果，不保證若干次必得，也不是固定預算或實機測量。舊10月公告未包含此表，應結合目前機率頁與原操作規則閱讀；這裡不提供價格或購買建議。')},
    {t:'link',href:'https://www.aniimo.com/formula-multipliers',c:t('Official Pigment/style disclosure — checked December 2, no revision date displayed','官方 Pigment／样式披露——12月2日核对，页面未显示修订日期','官方 Pigment／樣式披露——12月2日核對，頁面未顯示修訂日期')},
  ];
}

function prismanaProbabilityBlocks(locale: string): B[] {
  const t = text(locale);
  return [
    {t:'h',c:t('Four separate checks: Nurture, energy, lucky and capture','四个环节：培育、能量、lucky 与捕获','四個環節：培育、能量、lucky 與捕獲')},
    {t:'table',head:[t('System','环节','環節'),t('Official disclosure and next check','官方披露与下一步','官方披露與下一步')],rows:[
      [t('Nurture using Vein Essence','使用 Vein Essence 培育','使用 Vein Essence 培育'),t('Direct Prismana Flow trigger: 3%. This is not the capture chance, the chance of a particular form or a promise every fixed number of actions.','直接触发 Prismana Flow 为3%；不是捕获率、指定形态概率，也不代表固定若干次必出。','直接觸發 Prismana Flow 為3%；不是捕獲率、指定形態機率，也不代表固定若干次必出。')],
      [t('Energy progress','能量进度','能量進度'),t('Read your region/world energy and trigger message. A complete conversion between actions and energy, including regional conditions, is not verified here; we do not turn the displayed energy into a guaranteed action count.','核对地区／世界能量与触发提示。本站未确认包括地区条件在内的完整操作与能量换算，不能据显示能量保证固定操作次数。','核對地區／世界能量與觸發提示。本站未確認包括地區條件在內的完整操作與能量換算，不能據顯示能量保證固定操作次數。')],
      ['lucky / superlucky',t('Checks follow eligible successful catches after the required progress; superlucky is checked first. These are not Vein Essence Nurture attempts. Weekly trigger count changes the probability and guarantee threshold.','达到规定进度后，符合条件的成功捕获参与判定，先判 superlucky；这些判定次数不是 Vein Essence 培育次数。每周触发次数影响概率与保底门槛。','達到規定進度後，符合條件的成功捕獲參與判定，先判 superlucky；這些判定次數不是 Vein Essence 培育次數。每週觸發次數影響機率與保底門檻。')],
      [t('Catch the spawned Aniimo','捕获已出现目标','捕獲已出現目標'),t('Verify the encounter identity and separate capture conditions. A Flow trigger or lucky guarantee does not promise capture or a desired Sparkling style.','确认遭遇身份，再核对独立捕获条件；Flow 触发或 lucky 保底不保证捕获，也不保证想要的闪光样式。','確認遭遇身分，再核對獨立捕獲條件；Flow 觸發或 lucky 保底不保證捕獲，也不保證想要的閃光樣式。')],
    ]},
    {t:'h',c:t('Weekly lucky counters: count checks, not all catches','每周 lucky 计数：判定次数不等于全部捕获数','每週 lucky 計數：判定次數不等於全部捕獲數')},
    {t:'table',head:[t('Weekly trigger position','本周第几次触发','本週第幾次觸發'),t('Published base chance','披露基础概率','披露基礎機率'),t('Guarantee check threshold','保底判定门槛','保底判定門檻')],rows:[
      ['lucky · 1–10','1.00%','200'],['lucky · 11+','0.50%','400'],['superlucky · 1','0.20%','500'],['superlucky · 2','0.10%','1,000'],['superlucky · 3+','0.05%','3,000'],
    ]},
    {t:'p',c:t('Weekly trigger totals reset Monday 04:00 on each announced server offset (APAC UTC+8, Europe UTC+0, Americas UTC−4). Tumbler checks each successfully caught eligible individual separately; after lucky or superlucky triggers, remaining individuals in that same batch no longer enter checks or add to either guarantee counter. Do not treat one batch as one check, or every caught individual as a check regardless of the trigger. These are different systems from the disclosed 3% direct Flow trigger.','每周触发数量按公告各服偏移在周一04:00重置（亚太 UTC+8、欧洲 UTC+0、美洲 UTC−4）。Tumbler 对每个符合条件且成功捕获的个体单独判定；同批一旦触发 lucky 或 superlucky，剩余个体不再判定，也不累计两种保底。不能把整批当一次，也不能无视中途触发而把每只都算一次。这与披露的3%直接 Flow 触发是不同系统。','每週觸發數量按公告各服偏移在週一04:00重置（亞太 UTC+8、歐洲 UTC+0、美洲 UTC−4）。Tumbler 對每個符合條件且成功捕獲的個體單獨判定；同批一旦觸發 lucky 或 superlucky，剩餘個體不再判定，也不累計兩種保底。不能把整批當一次，也不能無視中途觸發而把每隻都算一次。這與披露的3%直接 Flow 觸發是不同系統。')},
    {t:'link',href:'https://www.aniimo.com/formula-multipliers',c:t('Official Nurture and lucky disclosure — checked December 2; no publication date shown','官方培育与 lucky 披露——12月2日核对，未显示发布日期','官方培育與 lucky 披露——12月2日核對，未顯示發布日期')},
  ];
}
