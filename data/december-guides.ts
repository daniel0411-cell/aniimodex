import type { LaunchGuide, LaunchGuideBlock as B } from './launch-guides';
const text = (locale: string) => (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;

export function getDecemberBlocks(locale: string, slug: string): B[] {
  const t = text(locale);
  if (slug === 'aniimo-prismana-event-tracker') return [
    {t:'h',c:t('Choose your server: next deadlines and personal checks','选择服务器：下一截止与自查清单','選擇伺服器：下一截止與自查清單')},
    {t:'eventDeadlines'},
    {t:'link',href:'/guide/aniimo-forms-explained#prismana-troubleshooting',c:t('Nurture triggered but no Prismana? Check the world and map','培育触发后没找到Prismana？核对世界与地图','培育觸發後沒找到Prismana？核對世界與地圖')},
    {t:'link',href:'/guide/aniimo-co-dev-contest',c:t('Co-Dev contest: validate your entry before submitting','共创比赛：提交前核对完整投稿材料','共創比賽：提交前核對完整投稿材料')},
  ];
  if (slug !== 'aniimo-forms-explained') return [];
  return [
    {t:'h',c:t('Nurture but no Prismana: which world should I check?','培育后没遇到Prismana：该查看哪个世界？','培育後沒遇到Prismana：該查看哪個世界？')},
    {t:'p',c:t('If Prismana Flow triggered while you were visiting another player, return to your own world and check its map. The October 27 official update explicitly places that spawned Prismana in your own world. Repeatedly searching the host’s world can miss this step. This is an announced mechanic, not our gameplay test.','如果在好友世界触发了Prismana Flow，先回自己的世界查看地图。10月27日官方更新明确说明，此时生成的Prismana在自己的世界；一直搜索房主世界可能漏掉这一步。这是公告机制说明，不是本站实机测试。','如果在好友世界觸發了Prismana Flow，先回自己的世界查看地圖。10月27日官方更新明確說明，此時生成的Prismana在自己的世界；一直搜尋房主世界可能漏掉這一步。這是公告機制說明，不是本站實機測試。')},
    {t:'table',head:[t('What happened?','遇到的情况','遇到的情況'),t('Next check','下一步检查','下一步檢查')],rows:[
      [t('Lucky / superLucky in another world','在别人世界触发Lucky／superLucky','在別人世界觸發Lucky／superLucky'),t('The added Prismatic Energy goes to your own world; a surge can spawn Prismana. Energy gain alone does not mean every action spawned one.','增加的Prismatic Energy归自己的世界；触发surge时有机会生成Prismana。获得能量不代表每次操作都已生成。','增加的Prismatic Energy歸自己的世界；觸發surge時有機會生成Prismana。獲得能量不代表每次操作都已生成。')],
      [t('Prismana Flow triggered elsewhere','在别人世界触发Prismana Flow','在別人世界觸發Prismana Flow'),t('The notice describes full energy or a Lucky / superLucky surge. Return home and inspect your own-world map before repeating Nurture.','公告列明满能量或Lucky／superLucky触发surge的情况；继续培育前，先回自己世界检查地图。','公告列明滿能量或Lucky／superLucky觸發surge的情況；繼續培育前，先回自己世界檢查地圖。')],
      [t('Following a limited-form event','正在追活动限定形态','正在追活動限定形態'),t('Check the target form, region, Student gate and your server’s window. The four-form return does not establish that every earlier weekend bonus repeats.','核对目标形态、地区、Student门槛及所在服窗口；四形态返场不证明先前所有周末增益重新生效。','核對目標形態、地區、Student門檻及所在服視窗；四形態返場不證明先前所有週末增益重新生效。')],
      [t('An encounter appeared but the catch failed','已经出现，但捕获失败','已經出現，但捕獲失敗'),t('Spawning and capture are different steps. Review the capture conditions; a spawn trigger is not a guaranteed catch.','生成与捕获是不同步骤。检查捕获条件；触发出现不等于必定捕获。','生成與捕獲是不同步驟。檢查捕獲條件；觸發出現不等於必定捕獲。')],
    ]},
    {t:'p',c:t('Do not plan around an unverified fixed Nurture count or a community percentage. If the expected map entry is still absent, record region, world owner, energy state, trigger text and server time for official support. No universal refresh timer or recovery method is established by this notice.','不要按未经核实的固定培育次数或社区概率规划资源。如果地图仍没有预期目标，记录地区、世界归属、能量状态、触发提示及服务器时间，交官方支持核对；本公告没有确认通用刷新时长或恢复方法。','不要按未經核實的固定培育次數或社群機率規劃資源。如果地圖仍沒有預期目標，記錄地區、世界歸屬、能量狀態、觸發提示及伺服器時間，交官方支援核對；本公告沒有確認通用重新整理時長或恢復方法。')},
    {t:'link',href:'/guide/aniimo-prismana-event-tracker#event-deadlines',c:t('Check the current published form windows by server','按服务器核对已公布形态窗口','按伺服器核對已公布形態視窗')},
    {t:'link',href:'/guide/aniimo-catching-guide',c:t('Capture conditions and model limits','捕获条件与模型限制','捕獲條件與模型限制')},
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
