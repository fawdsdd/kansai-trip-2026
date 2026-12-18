// 《橘光關西・九日漫遊日誌》核心靜態資料檔
// 純資料檔：修改文案、時間鎖或連結時請遵循 AGENTS.md 局部修補原則，並遞增 sw.js CACHE_VERSION。

window.JOURNEY_META = {
  title: "橘光關西・九日漫遊日誌",
  englishTitle: "Kansai Trip",
  subtitle: "Osaka · Kobe · Kyoto · 9 Days Journey",
  dateRange: "2026/12/22 – 2026/12/30",
  principleTitle: "任務體驗原則｜任務是邀請，不是命令",
  principleBody:
    "所有任務都以鼓勵探索、嘗試新事物和走出舒適圈為出發點；可以有小挑戰，也可以鼓勵你勇敢踏出第一步。只要環境安全、身體狀態合適，而且你願意，就值得試一次。若遇上不合適的情況、身體不舒服，或當天真的不想做，可以跳過或改用替代方式，不需要有罪惡感，也不會影響後續卡片或旅程進度。完成是額外的驚喜，不是衡量旅程好壞的標準。",
  notesGuideTitle: "關於寫信與今日日記",
  notesGuideBody:
    "這本手帳只負責陪你走過每一站，不會收集或上傳你的私人想法。遇到寫信、記錄瞬間或每晚睡前小題目時，隨時打開手機裡的「iPhone 備忘錄（Notes）」自由記下就好——想寫一句話或一整篇長日記，全都屬於你自己。",
  pwaGuideSteps: [
    "請使用 iPhone 內建的 Safari 瀏覽器開啟本頁（若從 WhatsApp／LINE 點入，請先按右下角 Safari 圖示跳出）。",
    "點擊底部中間的「分享（方框加向上箭頭）」按鈕。",
    "往下滑點選「加入主畫面」，再按右上角「新增」。",
    "出發前在香港先開一次，離線快取即會自動完成，在飛機上開飛航模式也能流暢翻閱！"
  ]
};

// 倒數等待隨機搞笑對話（每日關卡未解鎖時隨機出現，可點擊換一句）
window.COUNTDOWN_BANTER = [
  "喂唔好咁心急住啦，番多幾日工先啦！💼😂",
  "Are you looking forward a lot? 忍多幾日就飛得啦 ✈️🍊",
  "偷睇係唔會快啲到出發日㗎！乖乖返工儲多幾日旅遊氣場先～",
  "你而家係咪一邊扮做嘢一邊撳入嚟偷望？我見到㗎 👀",
  "Hold on little traveller! 護照拎咗出嚟未？eSIM 搞掂未？番多幾日工好快過！",
  "再撳落去道門都唔會提早開㗎～不過我可以認證你真係好期待 😌🍊",
  "今日份工作做完未先？做完就離關西嘅壽司又近一日啦 🍣",
  "距離擺脫早起鬧鐘（除咗某兩日 🙇🏻‍♀️）仲差少少時間，頂住呀！",
  "急乜鬼呀～慢慢倒數先係旅行前最開心嗰段時間嘛 ⏳💛",
  "Are you counting down every hour? 呢幾日記得錫住隻腳踝，留返力去關西行街同爬牆！",
  "溫馨提示：就算你每日撳 100 次，日本時間都唔會加速㗎哈哈 🕰️",
  "番多幾日工先啦～等你真正準備出發，呢頁就會乖乖自己打開㗎啦 ✈️",
  "仲未到日子喔！趁仲喺香港，不如先去『出發準備 Day 0』勾住行李止下癮？🎒",
  "Don't hurry, good things take time! 橘光關西已經幫你留好位，再等幾日就見面啦 🍊"
];

// 倒數頁橘貓彩蛋：每連續點擊橘貓插畫 5 次觸發主子傲嬌吐槽（9 句精選）
window.CAT_POKE_ROASTS = [
  "喂呀！唔好再篤本貓咪啦！我喺行李箱上面恰緊眼瞓，唔好阻住主子休息！😾💤",
  "喵？！你當我係木魚咁敲呀？本喵要瞓美容覺，出發前唔準再騷擾我！🐾",
  "本貓咪嚴正聲明：篤多幾下都唔會提早出發㗎，乖乖地番多陣工先啦！💼🐱",
  "哈囉？禮貌呢？本喵喺度幫你睇住個沙漏同粒柑，點解要係咁戳我個頭！🍊😾",
  "咪再摸啦咪再摸啦～我條頸巾都俾你整亂晒啦，快啲放手俾我瞓陣！🧣💤",
  "你係咪悶得滯呀？不如去執下 Day 0 行李好過係度騷擾一隻無辜嘅肥橘啦！😹",
  "再打搞本貓咪休息，下次開箱我淨係留條貓毛俾你做手信㗎！🐾✨",
  "喵嗚……本喵嘅耐性係有限嘅，除非你喺日本買條高級魚乾返嚟進貢，否則免談！🐟👑",
  "收手啦人類！你再篤落去，隻紙飛機都要俾你嚇到飛走喇，俾我靜靜地發陣呆好唔好！✈️😴"
];

// 隨行橘貓旅伴對話庫（全九日陪她同行；未解鎖日前只用 preTrip 絕不劇透，12/25 自動換聖誕裝講聖誕祝福！）
window.CAT_COMPANION_LINES = {
  preTrip: [
    "本橘貓已經跳咗上行李箱幫你霸好位！出發前記得去 Day 0 勾齊必需品呀 🧳🍊",
    "護照同行動電源放手提行李呀～仲有記得帶齊護踝同攀石鞋，本喵幫你睇住清單！🐾",
    "仲未出發唔好心急啦，呢幾日乖乖返工，本貓咪會一路陪你倒數去關西 ✈️💛"
  ],
  base: [
    "今日想去邊度漫步呀？記住呢九日冇成績表，行到攰就坐低飲杯熱茶 🍵🐾",
    "本橘貓已就位！有需要搵食或者計匯率，隨時去『命運美食卡』同『旅途小幫手』搵我 🍊",
    "行多咗路記得錫住隻腳踝呀，搭的士都係合法選項，本喵批准！🚕✨"
  ],
  oracle: [
    "肚餓啦？不如抽一張命運美食卡，睇下今日個天想你食乜好嘢 🍣🐾",
    "如果揀唔落手，轉下下面個餐廳輪盤都好過癮㗎！記得揀鹹食清爽系～😋",
    "獨遊最大嘅快樂就係想食咩就食咩，唔使遷就任何人！本喵支持你 🍜✨"
  ],
  kit: [
    "本喵係你嘅隨身小幫手！餐廳清單、地鐵圖、匯率計算機同天氣全部幫你袋好晒 🗺️🐾",
    "買手信唔使心算啦，直接打開日圓計算機按兩下就知幾多港幣 💴✨",
    "行街行到唔知食乜？點開『獨遊餐廳清單』揀個區即刻導航！🍜"
  ],
  christmas: [
    "🎄 Merry Christmas！本橘貓今日專登換咗聖誕冷衫同聖誕帽陪你過聖誕呀！🎅🐾",
    "聖誕快樂呀小旅人！睇下我件綠色雪花冷衫靚唔靚？今日盡情享受屬於你嘅神戶聖誕 ✨🎁",
    "冬日海邊風大記得包實頸巾同戴手套，暖呼呼咁睇今晚嘅無人機同煙花啦 ❄️🎆",
    "願你今日收集到最閃亮嘅冬夜燈火，同埋一份只屬於自己嘅浪漫聖誕回憶 🎄💛"
  ],
  day1: [
    "終於出發啦！香港機場記得睇《天使的禮物》飄雪聖誕樹先上機呀 ❄️✈️",
    "降落關西第一日唔使趕行程，放好行李慢慢感受日本冬日空氣就滿分 🍊🐾",
    "聽朝早出門，今晚記得順路去超市買定明早輕便早餐呀！🛒"
  ],
  day2: [
    "今日早起辛苦晒！上到旅遊巴放心靠窗恰一陣，本喵幫你睇住窗外海景 🌊🚌",
    "海風好舒服～影靚相之餘記得保暖，今晚返到大阪想食咩就隨心揀！🐾"
  ],
  day3: [
    "平安夜快樂 🎄 今日有好多小驚喜等住你，跟住卡片時間慢慢揭曉，千祈唔好急！✨",
    "冬天夜晚逛聖誕市集記得飲杯暖嘢、睇埋黑貓 Noel 光影表演（雖然本橘貓靚仔啲 😼）！"
  ],
  day4: [
    "🎄 Merry Christmas！本貓咪今日換咗聖誕裝陪你由神戶白天行到港邊煙花呀！🎅🎆",
    "北野異人館散步超有聖誕氣氛，海邊睇無人機同煙花前記得捏熱暖包呀 ❄️🧣",
    "今日記得搵友善路人幫你影張聖誕紀念照，影完本喵都要睇！📸✨"
  ],
  day5: [
    "大阪壓軸日超級 Chill！去爬牆前一定要徹底熱身同戴好護踝，安全落地最重要 🧗‍♀️🐾",
    "完攀記得慢慢 down-climb 呀～爬完順路去心齋橋轉返粒大阪紀念扭蛋！🎁"
  ],
  day6: [
    "歡迎來到京都！行千本鳥居唔使勉強登頂，冬日四點半山林會轉暗，行得舒服就夠 ⛩️🐾",
    "京都夜晚嘅燈籠小巷好有味道，搵間暖呼呼嘅店慶祝古都第一夜啦 🏮🍢"
  ],
  day7: [
    "嵐山自然醒萬歲！竹林晨光同渡月橋河風都好療癒，按自己節奏慢慢行就得 🎋🐾",
    "今晚去唔去夜爬完全隨你心情，留喺酒店攤抖一樣滿分 🤍"
  ],
  day8: [
    "宇治現刷無糖純抹茶配書本，聽落就超寫意！本喵陪你喺河畔發呆 🍵📖",
    "今晚記得收好大部分行李呀，明早退房寄放行李會輕鬆好多！🧳"
  ],
  day9: [
    "最後一日啦！清晨無人嘅清水寺同二年坂特別珍貴，慢慢踩住石板路同京都講再見 🌅🐾",
    "臨空城 12/30 提早 19:00 關門記得預好時間呀～回程機上見，滿載橘光平安返港 ✈️🍊"
  ]
};

// Day 0：香港出發前整備站（即時開放，不受 12/22 時間鎖限制）
window.DAY0_DATA = {
  title: "出發準備 Day 0",
  subtitle: "Pre-Flight Check · 香港出發前整備站",
  intro:
    "出發前幾天就可以先打開這個整備站，逐項打勾把行前雜事收妥。勾選紀錄會安靜保存在你的手機瀏覽器裡，不怕離線或重新整理。",
  carryOnReminder:
    "重要收納提醒：護照（Passport）及行動電源（Power Bank）必須放在隨身手提行李，不可放進寄艙行李。",
  completeBanner: "必要物品已確認 ✦ 嘩！竟然真係全部執齊晒！你今日已經暫時進化成 30% J 人，值得獎勵自己一杯無糖可樂 🥤",
  stampTitle: "出發前滿血整備",
  sections: [
    {
      id: "hk-tasks",
      title: "1. 必須在香港先搞掂",
      badge: "出發前必做",
      note: "出境後收不到香港短訊或較難補救的事項，建議起飛前逐一確認。",
      countsTowardCompulsory: false,
      items: [
        { id: "d0-hk-sim", label: "購買日本 SIM 卡／eSIM（eSIM 預先安裝設定檔、落地再開數據漫遊；實體 SIM 帶備卡針）", icon: "sim" },
        { id: "d0-hk-bike", label: "下載並登入 Bike Share Service App（在香港預先完成 SMS 驗證及綁定付款方式）", icon: "bike" },
        { id: "d0-hk-ic", label: "iPhone Wallet 加入電子 ICOCA 或 Suica 並先增值，過閘嘟機最省事", icon: "card" },
        { id: "d0-hk-vjw", label: "填好 Visit Japan Web 入境及海關申報，把 QR Code 截圖存進相簿離線出示", icon: "qr" },
        { id: "d0-hk-pwa", label: "用 iPhone Safari 將本網站「加入主畫面」，並先開啟一次完成離線快取", icon: "phone" },
        { id: "d0-hk-ins", label: "確認旅遊保險已生效且涵蓋室內抱石與休閒單車，將保單及緊急電話離線存檔", icon: "shield" },
        { id: "d0-hk-offline", label: "離線下載來回機票、兩間酒店確認資料及大阪／京都離線地圖與地址", icon: "map" },
        { id: "d0-hk-jpy", label: "兌換適量日圓現金（JPY），並確認信用卡／提款卡已開通海外使用", icon: "yen" }
      ]
    },
    {
      id: "compulsory",
      title: "2. 行李清單｜必需品 Compulsory",
      badge: "全部確認即亮燈",
      note: "只列出這趟旅程真正必要、漏帶會直接影響出行或已確定活動的物品。",
      countsTowardCompulsory: true,
      items: [
        { id: "d0-c-passport", label: "護照（Passport）· 放手提行李", icon: "passport" },
        { id: "d0-c-phone", label: "手機（Mobile Phone）", icon: "phone" },
        { id: "d0-c-powerbank", label: "行動電源（Portable Charger）· 必須放手提行李", icon: "battery" },
        { id: "d0-c-cable", label: "充電線及充電器（Charging Cable & Wall Charger）", icon: "plug" },
        { id: "d0-c-adapter", label: "日本旅行轉插（Travel Adapter · 兩腳扁插）", icon: "adapter" },
        { id: "d0-c-wallet", label: "銀包、信用卡／提款卡及少量日圓現金", icon: "yen" },
        { id: "d0-c-earphones", label: "耳機（Earphones）", icon: "earphones" },
        { id: "d0-c-shoes", label: "攀石鞋（Climbing Shoes）", icon: "climbing" },
        { id: "d0-c-ankle", label: "護踝（Ankle Support Cuff／Ankle Brace）", icon: "ankle" },
        { id: "d0-c-clothes", label: "內衣褲、襪及每日所需衣物（Underwear, Socks & Clothes）", icon: "clothes" },
        { id: "d0-c-meds", label: "個人固定服用藥物（如適用）", icon: "meds" },
        { id: "d0-c-glasses", label: "眼鏡／隱形眼鏡及相關用品（如適用）", icon: "glasses" }
      ]
    },
    {
      id: "optional",
      title: "3. 可選物品 Optional",
      badge: "按個人習慣增減",
      note: "Optional 項目不影響「必要物品已確認」狀態，完全按需要挑選。",
      countsTowardCompulsory: false,
      groups: [
        {
          groupTitle: "攀石及單車用品",
          items: [
            { id: "d0-o-gloves", label: "單車手套（Cycling Gloves）", icon: "bike" },
            { id: "d0-o-pants", label: "方便伸展的長褲、粉袋（如有）、指甲剪", icon: "climbing" },
            { id: "d0-o-tape", label: "彈性繃帶、肌內效貼布（Kinesiology Tape）等額外護踝用品", icon: "ankle" },
            { id: "d0-o-bottle", label: "水樽（Reusable Water Bottle）", icon: "bottle" }
          ]
        },
        {
          groupTitle: "衣物及保暖用品",
          items: [
            { id: "d0-o-warm", label: "防風手套、頸巾、暖包、厚襪", icon: "scarf" },
            { id: "d0-o-layer", label: "額外外套／中層衣物、睡衣", icon: "clothes" },
            { id: "d0-o-hat", label: "帽子／冷帽、太陽眼鏡", icon: "hat" }
          ]
        },
        {
          groupTitle: "洗漱及個人護理",
          items: [
            { id: "d0-o-toiletries", label: "牙刷、牙膏、洗面用品、護膚品及化妝品", icon: "sparkle" },
            { id: "d0-o-balm", label: "潤唇膏／潤手霜、防曬用品", icon: "sparkle" },
            { id: "d0-o-towel", label: "小毛巾、束髮圈、梳", icon: "towel" },
            { id: "d0-o-lens", label: "備用眼鏡／隱形眼鏡藥水及鏡盒（如適用）", icon: "glasses" }
          ]
        },
        {
          groupTitle: "日常及其他方便用品",
          items: [
            { id: "d0-o-bag", label: "輕便斜孭袋／細背囊、摺疊購物袋", icon: "bag" },
            { id: "d0-o-umbrella", label: "縮骨遮／輕便雨衣", icon: "umbrella" },
            { id: "d0-o-tissue", label: "紙巾、濕紙巾、酒精搓手液", icon: "sparkle" },
            { id: "d0-o-flight", label: "眼罩、耳塞、頸枕（按需要）", icon: "moon" },
            { id: "d0-o-zip", label: "密實袋／洗衣袋／污衣袋、防水袋（Waterproof Bag）", icon: "bag" },
            { id: "d0-o-kobo", label: "Kobo 電子書閱讀器（搭車或旅途慢讀好夥伴）", icon: "book" },
            { id: "d0-o-snack", label: "無糖零食或喉糖、膠布及常用非處方藥物（止痛／腸胃）", icon: "meds" }
          ]
        }
      ]
    }
  ]
};

// 全 9 日行程卡片（忠實還原 Notion 逐字稿，並優先套用第四節最新行程變更與防劇透規則）
window.DAYS_DATA = [
  // ===================== DAY 1 =====================
  {
    day: 1,
    date: "12月22日（二）",
    shortDate: "12/22",
    unlockAt: "2026-12-22T00:00:00+09:00",
    lockedHint: "12/22 00:00 JST 解鎖",
    title: "The Prologue: 把自己帶到遠方",
    lockedTitle: "第一頁 · 待啟程",
    quote: "Some journeys begin long before you reach your destination.",
    story:
      "你終於暫時離開熟悉的生活，把工作、責任和日常節奏留在香港。接下來九日，不用急著變得更有效率，也不用向誰證明甚麼。今天，先讓自己好好抵達。其他的事，等安頓下來再說。",
    photo: "./assets/days/day1.jpg",
    photoCaption: "UO686 · 雲層之上往關西出發",
    areaTag: "大阪",
    weather: [
      { label: "大阪市天氣", url: "https://tenki.jp/forecast/6/30/6200/27100/" }
    ],
    cards: [
      {
        id: "d1-c1",
        num: "01",
        timing: "Before Boarding",
        title: "The Last Look at Home",
        unlockAt: "2026-12-22T00:00:00+09:00",
        confirmPrompt: null,
        paragraphs: [
          "登機前，找一個位置，望一望香港。",
          "拍下出發前最後一張照片。可以是機場窗外、登機閘口、飛機，或者任何讓你覺得「我要出發了」的畫面。",
          "不用刻意擺姿勢，也不用寫感想。",
          "Keep this photo. 九日後再看看它。"
        ],
        nextHint: "望完香港、準備在機場大堂走走時，先翻開下一張看看登機前的聖誕小彩蛋！"
      },
      {
        id: "d1-angel",
        num: "02",
        timing: "At HKIA · 登機前聖誕小彩蛋",
        title: "A Gift Before Takeoff · 欣賞《天使的禮物》",
        confirmPrompt: "辦完登機手續走進機場大堂了嗎？登機前，先停下腳步看一眼今年的聖誕驚喜！",
        washiNote:
          "今年香港國際機場的聖誕佈置《天使的禮物》超受好評！遠看是夢幻雪景聖誕樹，走近會發現裡面藏著滿滿細緻的雪地人物小故事，還有從 Bear House 煙囪探出頭來的可愛北極熊和不停迴轉的旋轉木馬。",
        paragraphs: [
          "飛去關西展開九日獨遊之前，先留十分鐘給這份出發前的《天使的禮物》吧！"
        ],
        bullets: [
          "❄️ 每 10 分鐘一次浪漫飄雪：不妨稍微等一場飄雪，看看雪花飄落在閃亮聖誕樹與旋轉木馬之間的夢幻畫面。",
          "🐻‍❄️ 尋找煙囪裡的北極熊：走近一點慢慢欣賞雪地裡的小人物故事，別錯過從 Bear House 煙囪探頭出來的搞笑北極熊！",
          "📸 出發前的聖誕小紀念：多拍幾張喜歡的照片，帶著這份節日魔法登機飛往大阪。"
        ],
        nextHint: "看夠了飄雪與聖誕樹、登機坐定且飛機平穩起飛之後，再翻開下一張。"
      },
      {
        id: "d1-c2",
        num: "03",
        timing: "On the Flight",
        title: "A Letter to the Girl Who Comes Back",
        confirmPrompt: "已經在機艙坐好，準備開啟這段空中獨處時光了嗎？",
        paragraphs: [
          "給九日後的自己寫一封信。打開手機裡的 iPhone 備忘錄（Notes），安靜想一想："
        ],
        bullets: [
          "最近一次真正感到快樂，是甚麼時候？",
          "如果沒有人期待你做任何事，你想怎樣度過這九日？",
          "希望重新發現甚麼？",
          "九日後，希望帶著甚麼心情回家？"
        ],
        quoteBox: "最後在備忘錄寫下：「如果九日後的我仍然有點迷惘，我希望你記得＿＿＿。」\n不用分享。12月30日回程時再讀。",
        nextHint: "飛機落地關西機場、過完關領回行李，真正踏入日本的那一刻，再翻開下一張。"
      },
      {
        id: "d1-c3",
        num: "04",
        timing: "OPEN WHEN：你終於抵達日本",
        title: "TO BE OPENED AFTER ARRIVAL",
        isLetter: true,
        confirmPrompt: "雙腳已經正式踏上日本的土地了嗎？",
        paragraphs: [
          "親愛的自己：",
          "你做到了。",
          "可能你之前有很多猶豫，很多事情未完成，甚至有時候覺得生活好像一直在重複。",
          "但你現在真的來到了另一個地方。",
          "這九日不需要變得更好，不需要學會甚麼，也不需要證明自己可以獨立完成多少事情。",
          "你可以吃喜歡的壽司，可以在河邊發呆，可以跟陌生人聊天，也可以甚麼都不做。",
          "如果有一天行程不如預期，也沒有關係。",
          "旅行不是另一份工作。",
          "你已經值得享受這九日。",
          "— From the person who wanted you to take this trip."
        ],
        nextHint: "讀完這封信、深呼吸一口日本的冬日空氣後，馬上翻開下一張，展開今天的第一個小冒險。"
      },
      {
        id: "d1-c4",
        num: "05",
        timing: "Arriving in Japan",
        title: "Your First Moment & Your Only Destination",
        confirmPrompt: "準備好感受抵達日本的第一刻，並把今天的第一個目的地交給命運了嗎？",
        paragraphs: [
          "Part 1 · Your First Little Japanese Moment",
          "留意一件讓你突然覺得：「我真的來到日本了。」的微小瞬間——可能是日本人的說話聲、便利店的燈光、街角的小貓、車站廣播，或者一個陌生人的微笑。拍下來，在 iPhone 備忘錄補完這句：「我喜歡這個瞬間，因為＿＿＿。」",
          "Part 2 · Let a Local Lead the Way. Sometimes the best places are the ones we never planned to visit.",
          "由現在開始，無論是在往市區的路上、抵達住處附近，還是放好行李出門後，都可以找一位當地人問：「如果你今天只可以推薦一個地方給來日本旅行的人，你會推薦哪裡？」"
        ],
        missionTitle: "任務規則",
        missionSteps: [
          "最多可以詢問 3 個人，直到找到一個你覺得舒服、願意接受的推薦。",
          "如果對方看起來忙碌、不方便，或者你感到不自在，微笑道謝，繼續找下一位。",
          "從收到的推薦中，選擇一個地方，親自去看看。",
          "抵達後拍一張照片，記錄這個由陌生人帶你發現的地方。"
        ],
        bullets: [
          "🏮 大阪第一夜晚餐私心靈感（Optional）· Maruju Tenma（炉端 まるじゅう 天満店）：位於天神橋三丁目，從北濱搭堺筋線只需一站即達！主打鹿兒島食材的豪邁炭火爐端燒（地雞、現流地魚、現刨極薄柴魚片與約百種本格芋燒酎），設有適合一人小酌的吧台席，免預約亦可直接前往（週二 17:00–23:30，支援信用卡與交通 IC 卡；店內非全面禁菸，若對菸味敏感可再自行斟酌）。"
        ],
        maps: [
          { label: "Maruju Tenma（炉端 まるじゅう 天満店）", url: "https://www.google.com/maps/search/?api=1&query=%E7%82%89%E7%AB%AF+%E3%81%BE%E3%82%8B%E3%81%98%E3%82%85%E3%81%86+%E5%A4%A9%E6%BA%80%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E5%A4%A9%E7%A5%9E%E6%A9%8B3-9-18" }
        ],
        extraNote:
          "提前讓你看到這張卡，好讓你決定放好行李後想在房間賴多久、甚麼時候吃飯。這就是今天唯一必須去的地方。之後，整個城市都是你的。Feel free to wander, explore little streets, find a café, enjoy some sushi, or simply follow wherever your curiosity takes you. Today, let someone else choose the destination. Let yourself choose everything that comes after. 🍊",
        jpCards: [
          {
            buttonLabel: "需要日文提問卡請按這裡",
            title: "請當地人推薦今天的一個地方",
            jp: "すみません！今、大阪を旅行しています。\n今日ひとつだけおすすめするなら、どこが一番おすすめですか？",
            romaji: "Sumimasen! Ima, Ōsaka o ryokō shite imasu. Kyō hitotsu dake osusume suru nara, doko ga ichiban osusume desu ka?",
            zh: "不好意思！我現在正在大阪旅行。如果今天只可以推薦一個地方，你最推薦哪裡呢？"
          }
        ],
        nextHint: "決定好今天想去的地方與行程安排後，隨時都可以自主翻開下一張（有一個回房前的生活感小任務要先交給你）。"
      },
      {
        id: "d1-c5",
        num: "06",
        timing: "Before Heading Back",
        title: "A Quiet Supermarket Stop",
        confirmPrompt: "已經決定好今天的路線與安排，準備好看看這個生活感小任務了嗎？",
        washiNote:
          "日本的社區超市往往比景點更能看見日常：下班買菜的街坊、貼上折扣貼紙的熟食、當季水果與各式無糖茶飲。走進去逛個十分鐘，就像暫時搬進了這座城市。",
        paragraphs: [
          "在回住處之前，順路走進附近一間日本超市，替明早的自己挑選一份「輕便早餐」（方便攜帶、能簡單解決的就好）。",
          "因為明天需要非常早出門，趁今晚先準備好明早的能量補給，就不用一早手忙腳亂找吃的了。"
        ],
        nextHint: "帶著明早的早餐回到房間，洗好澡、換上舒服的衣服後，再翻開今晚最後一張卡。"
      },
      {
        id: "d1-c6",
        num: "07",
        timing: "After Your Bath",
        title: "End Today with Gratitude & A Tiny Confession",
        isBedtime: true,
        confirmPrompt: "洗好澡、換上舒服的衣服，準備進入今晚的睡前儀式了嗎？",
        quoteBox: "A good day doesn't have to be a perfect day.",
        paragraphs: [
          "01 — Three Things to Be Grateful For",
          "打開 iPhone 備忘錄，寫下今天值得感恩的三件小事。可以是一頓好吃的飯、一位友善的陌生人、一段漂亮的風景，甚至只是今天順利抵達日本。",
          "02 — A Tiny Apology & Prepare for Tomorrow",
          "感受到 P 人要跟住 J 人行程的痛苦了嗎？😂 策劃人先在這裡誠意十足地滑跪道歉一下 🙇🏻‍♀️ 明明知道你正在享受假期，竟然還要你早起……策劃人深知這是一項相當不人道的安排，甚至有可能觸犯《旅遊者人權公約》（如果真有這部法律的話）。",
          "但明天的風景實在太值得，唯有暫時犧牲一下被窩的溫柔。今晚記得早點休息、充好電，還有把明天需要的東西準備好。畢竟，明天有一場小小的冒險在等著你。至於策劃人的歉意……就用明天的美景慢慢補償你吧。🤍"
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        urgentAlert: {
          badge: "⏰ 策劃人超重要溫馨（？）警報",
          title: "聽朝 06:30 一定要準時踏出酒店門口！",
          body: "請務必幫自己預留足夠時間起身、梳洗、發呆，同埋撳熄至少三個貪睡鬧鐘——千祈唔好挑戰「06:25 彈起身出門」呢項極限運動！日本嘅車準時到好似瑞士鐘錶咁唔等人㗎，真係唔想聽朝見到你喺條街度望住車尾燈唱《海闊天空》😂 今晚記得較夠至少兩個鬧鐘，千祈唔好遲到呀！"
        },
        bedtimeChecklist: [
          { id: "d1-p1", label: "準備明天要穿的衣服（保暖防風外套、圍巾）", icon: "scarf" },
          { id: "d1-p2", label: "整理明天的背包：耳機、暖包及其他當日需要的輕便用品", icon: "bag" },
          { id: "d1-p3", label: "確認明早的輕便早餐（放了進雪櫃的話，明早記得別漏拿！）", icon: "bottle" },
          { id: "d1-p4", label: "檢查手機與行動電源電量，計好梳洗緩衝時間，較好至少兩個鬧鐘確保明早 06:30 準時踏出酒店門口！", icon: "moon" }
        ],
        weatherLinks: [
          { label: "查看所在地天氣（大阪市 · tenki.jp）", url: "https://tenki.jp/forecast/6/30/6200/27100/" }
        ],
        closingMessage:
          "You made it. 今天，你沒有需要完成甚麼偉大的事情。你只是離開了熟悉的地方，來到一個新的世界。好好休息吧。明天，還有很多美好的事情等著你。Goodnight, little traveller. 🍊",
        nextHint: "今日卡組已全部完成。今晚早點睡，明早 05:00 JST 後再回來開啟 Day 2，揭曉你的神秘目的地。"
      }
    ]
  },

  // ===================== DAY 2 =====================
  {
    day: 2,
    date: "12月23日（三）",
    shortDate: "12/23",
    unlockAt: "2026-12-23T05:00:00+09:00",
    lockedHint: "12/23 05:00 JST 解鎖神秘目的地",
    title: "Between Sea, Sky, and Mountain: 離開城市的一場冬日出走",
    lockedTitle: "第二頁 · 神秘清晨出走",
    quote: "Let the window frame the world for you today.",
    story:
      "今天把地圖、路線和車程暫時交給別人。帶著昨晚準備好的早餐出發，讓窗外的風景慢慢變換：從城市街景，到海灣邊的舟屋，再到松林與山谷裡的茅草村落。傍晚回到大阪後，整晚都留給你自己。",
    photo: "./assets/days/day2.jpg",
    photoCaption: "海之京都 · 浮在水面上的木造舟屋",
    areaTag: "海之京都",
    weather: [
      { label: "京都府宮津市", url: "https://tenki.jp/forecast/6/29/6120/26205/" },
      { label: "京都府南丹市", url: "https://tenki.jp/forecast/6/29/6110/26213/" }
    ],
    cards: [
      {
        id: "d2-c1",
        num: "01",
        timing: "05:00 JST · 🎁 禮物一揭曉",
        title: "A Journey Beyond the City",
        unlockAt: "2026-12-23T05:00:00+09:00",
        confirmPrompt: "早安，剛離開溫暖的被窩，準備好揭曉今天為甚麼要這麼早起了嗎？",
        paragraphs: [
          "早安，辛苦早起的旅人。現在揭曉送給你的第一份禮物：伊根灣遊船・天橋立・美山茅屋之里一日遊！",
          "早上 07:00 集合、07:15 出發（詳細集合點與乘車憑證會在 06:15 經 WhatsApp 準時傳給你；由北濱一帶搭堺筋線到日本橋只需兩個站，06:30 出門剛剛好）。出門前記得帶走昨晚買好的輕便早餐。"
        ],
        maps: [
          { label: "北濱站", url: "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%BF%B1%E9%A7%85&query_place_id=ChIJb1Yn-t3mAGARBsXSgWmm3iU" },
          { label: "日本橋站", url: "https://www.google.com/maps/search/?api=1&query=%E6%97%A5%E6%9C%AC%E6%A9%8B%E9%A7%85+%E5%A4%A7%E9%98%AA&query_place_id=ChIJa6lKL0DnAGARIymf-LMc-Pk" },
          { label: "蟹道樂道頓堀東店（集合地標）", url: "https://www.google.com/maps/search/?api=1&query=%E3%81%8B%E3%81%AB%E9%81%93%E6%A5%BD+%E9%81%93%E9%A0%93%E5%A0%80%E6%9D%B1%E5%BA%97&query_place_id=ChIJUyeDURXnAGARRMqVgORNmA0" }
        ],
        missionTitle: "沉浸式小任務",
        missionSteps: [
          "上車後找一個靠窗的位子坐定。開動前，記得先幫你的早餐拍張照經 WhatsApp 傳給我看看，讓我欣賞一下你昨晚在超市挑了甚麼好東西！",
          "吃完後看著清晨剛醒來的大阪街道慢慢退到身後，如果想補眠就安心戴上耳機睡一覺，醒來時，眼前就會變成大海。"
        ],
        nextHint: "巴士駛抵伊根海灣、準備踏上遊船甲板（約 10:00）時，再翻開下一張。"
      },
      {
        id: "d2-c2",
        num: "02",
        timing: "10:00 伊根灣遊船",
        title: "Floating Houses & Flying Crackers",
        confirmPrompt: "已經站上船身、吹到伊根灣的冬日海風了嗎？",
        washiNote:
          "伊根的「舟屋」一樓停泊漁船、二樓才是生活空間，整排木屋沿著海灣貼水而建。從海上回望，彷彿一座安靜地浮在水面上的小鎮。遊船上還有一個有趣的小傳統：拿著蝦味先，看看海上的常客會不會前來打招呼。",
        maps: [
          { label: "伊根灣觀光船", url: "https://www.google.com/maps/search/?api=1&query=%E4%BC%8A%E6%A0%B9%E6%B9%BE%E3%82%81%E3%81%90%E3%82%8A%E9%81%8A%E8%A6%A7%E8%88%B9&query_place_id=ChIJ5dKjhYaf_18RWgwkvOIyeZs" }
        ],
        missionTitle: "沉浸式小任務 — 「甲板上的 25 分鐘」",
        missionSteps: [
          "拿好隨團附送的那包蝦味先，走到甲板邊把餅乾輕輕拋向空中，看看成群海鷗在身邊俯衝接食的畫面（小提醒：偶爾會有身手敏捷的老鷹混在裡面，手拿餅乾時稍微留神就好！）。",
          "餵完之後，收起餅乾發呆 20 秒，安靜看一看岸邊那排古老的木造舟屋與冬日清澈的海水，把這幅只屬於海上的視角拍下來。"
        ],
        nextHint: "下船坐回巴士、前往下一個景點「天橋立・傘松公園」（約 11:00）時，再翻開下一張。"
      },
      {
        id: "d2-c3",
        num: "03",
        timing: "11:00 天橋立・傘松公園",
        title: "Upside-Down Sky & A Flying Wish",
        confirmPrompt: "準備好登上山頂，換一個角度看大海和天空了嗎？",
        washiNote:
          "天橋立是一條綿延 3.6 公里的松林沙洲，被譽為日本三景之一。登上傘松公園，可以把海灣與沙洲一併收進眼底；這裡還有兩個帶點童心的傳統——從胯下倒看風景，以及向圓環擲出許願瓦片。",
        maps: [
          { label: "天橋立・傘松公園", url: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E6%A9%8B%E7%AB%8B+%E5%82%98%E6%9D%BE%E5%85%AC%E5%9C%92&query_place_id=ChIJWUlXFmiX_18Rshlam6CbEN8" }
        ],
        missionTitle: "沉浸式小任務 — 「山頂三步曲」",
        missionSteps: [
          "選一種上山方式：如果天氣不錯又不太怕冷，推薦試試雙腳懸空的單人吊車，迎著山風慢慢升上去（想暖和點就搭纜車，完全隨心）。",
          "換個世界看風景：站上觀景台，試一次經典的「股のぞき（從胯下倒看）」，看看大海和天空上下顛倒後，那條沙洲是不是真的變成一條衝上雲霄的巨龍。",
          "擲出一個小願望：拿出隨團附送的小瓦片，在心裡默念一個小小的願望，用力朝山坡下的「智慧之輪」擲出去——有沒有穿過都不要緊，把願望交給冬天的山風就已經夠浪漫。"
        ],
        nextHint: "享用完午飯、乘車駛進連綿山谷，準備抵達「美山茅屋之里」（約 14:45）時，再翻開下一張。"
      },
      {
        id: "d2-c4",
        num: "04",
        timing: "14:45 美山茅屋之里",
        title: "A Little Something to Remember",
        confirmPrompt: "窗外已經開始出現尖尖的茅草屋頂與安靜的山谷了嗎？",
        washiNote:
          "美山茅屋之里（かやぶきの里）保留了數十棟傳統茅草屋頂民居，而且至今仍有居民在此生活。冬日午後走進村落小路，四周是清冷的草木氣息與安靜的山谷，像是不經意走進一本舊日繪本。",
        maps: [
          { label: "美山茅草屋之里", url: "https://www.google.com/maps/search/?api=1&query=%E7%BE%8E%E5%B1%B1%E3%81%8B%E3%82%84%E3%81%B6%E3%81%8D%E3%81%AE%E9%87%8C&query_place_id=ChIJj6DuIB_LAWARQYPR92HLa-Q" }
        ],
        quoteBox: "Not every beautiful place needs to be explored. Some are meant to be felt.",
        missionTitle: "沉浸式小任務",
        missionSteps: [
          "找一件今天最想帶走的回憶。可以是一張明信片、一份小紀念品，也可以只是一句想記住的話。",
          "找一間比較特別的茅草屋，在心裡替屋主編一個小故事（也許屋裡正燒著熱水，還養了一隻愛在屋簷下打盹的貓）。"
        ],
        nextHint: "告別美山坐上回程巴士，當車程進入尾聲、快要回到大阪市區（約 17:30）時，再翻開下一張。"
      },
      {
        id: "d2-c5",
        num: "05",
        timing: "Evening in Osaka · 18:00 心齋橋解散",
        title: "Your Evening, Your Choice",
        confirmPrompt: "一日遊即將結束，準備回到大阪市區，想好今晚想怎樣過了嗎？",
        paragraphs: [
          "辛苦啦！今天由清晨出發，走過海灣、松林和山谷，終於要回到大阪了。旅行團預計約 18:00 在心齋橋解散。",
          "今晚沒有預約餐廳，也沒有指定目的地——想在心齋橋附近找一間合眼緣的店吃晚餐（也可以打開底部「命運美食卡」或「旅途小幫手 → 獨遊餐廳清單」找靈感）、買點小吃，或者直接回酒店休息，都由你決定。",
          "如果一時未有頭緒，就跟著當下的心情走吧。今天已經看過很多風景，晚上不需要再完成任何任務。"
        ],
        bullets: [
          "🔥 順路回北濱／天滿晚餐靈感（Optional）· 備長炉端だいやめ 天満店：從心齋橋搭堺筋線往北濱回程再多坐一站就到天滿站旁！主打圍爐裏原始燒與備長炭爐端燒（招牌沙丁魚原始燒、鰹魚稻草燒、鮮魚刺身拼盤與炭烤肉類），設有獨遊吧台席且全場禁菸（週三 16:00–23:30，支援信用卡與 PayPay，不收交通 IC 卡）。"
        ],
        maps: [
          { label: "備長炉端だいやめ 天満店", url: "https://www.google.com/maps/search/?api=1&query=%E5%82%99%E9%95%B7%E7%82%89%E7%AB%AF%E3%81%A0%E3%81%84%E3%82%84%E3%82%81+%E5%A4%A9%E6%BA%80%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E5%A4%A9%E7%A5%9E%E6%A9%8B4-8-6" }
        ],
        extraNote:
          "小提醒：解散後可以直接由心齋橋開始晚上的安排，不必特意先回酒店。記得留意自己的體力與腳踝狀態，想早點休息也完全沒問題。\n明天早上的小提醒：明天 11:00 已經預約好北堀江的午餐。由酒店出發建議約 10:15 左右離開酒店，從容前往。",
        nextHint: "回到酒店、洗漱完並準備休息時，再翻開今晚最後一張卡。"
      },
      {
        id: "d2-c6",
        num: "06",
        timing: "Before Sleep",
        title: "A Quiet Night & A Little Preparation",
        isBedtime: true,
        confirmPrompt: "回到酒店了嗎？今晚可以慢慢放鬆，為明天留一點精神。",
        quoteBox: "Some days are full of scenery. Some evenings are simply for yourself.",
        paragraphs: [
          "01 — A Small Reflection（今日小回顧）",
          "今天有海、有山、有小村落。睡前打開 iPhone 備忘錄，挑一個最想記住的畫面，或者一個讓你會心微笑的小瞬間記下來。",
          "02 — Prepare for Tomorrow（明天的平安夜準備）",
          "明天早上已有安排好的午餐時段，午後也有特別的小安排。睡前只需簡單準備好以下幾樣："
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        bedtimeChecklist: [
          { id: "d2-p1", label: "銀包預留至少 ¥7,000 日圓現金（明天午餐只收現金，多預留少少 buffer）", icon: "yen" },
          { id: "d2-p2", label: "手機及行動電源充電，也可隨身準備 Kobo", icon: "battery" },
          { id: "d2-p3", label: "準備明天舒服、方便活動的保暖衣物", icon: "clothes" },
          { id: "d2-p4", label: "帶備自己的小毛巾及束髮圈（即使場地有提供浴巾，仍建議自備小毛巾作個人衛生用途）", icon: "towel" },
          { id: "d2-p5", label: "不用設太早的鬧鐘，但預留時間於約 10:15 離開酒店前往午餐地點", icon: "moon" }
        ],
        closingMessage:
          "今天你把自己交給了海風、山色和一整天的未知。今晚就把時間留給自己，明天再慢慢出發。Sleep well. Tomorrow can unfold one moment at a time. 🍊",
        nextHint: "今日卡組已全部完成。平安夜睡飽起床後，再回來開啟 Day 3。"
      }
    ]
  },

  // ===================== DAY 3 =====================
  {
    day: 3,
    date: "12月24日（四）",
    shortDate: "12/24",
    unlockAt: "2026-12-24T00:00:00+09:00",
    lockedHint: "12/24 00:00 JST 解鎖",
    title: "A Christmas Eve of Little Discoveries",
    lockedTitle: "第三頁 · 平安夜驚喜",
    quote: "A good meal, a little freedom, and a few surprises waiting along the way.",
    story:
      "平安夜不用急著開始。今天先享用一頓已經安排好的午餐，之後的午後留給你自己探索。傍晚有兩個特別安排，會在適當時候逐一揭曉；只要記住時間提示，其他就放心交給旅程吧。",
    photo: "./assets/days/day3.jpg",
    photoCaption: "平安夜 · 梅田冬夜燈火與小木屋",
    areaTag: "大阪・北堀江／梅田",
    weather: [
      { label: "大阪市北區", url: "https://tenki.jp/forecast/6/30/6200/27127/" },
      { label: "大阪市中央區", url: "https://tenki.jp/forecast/6/30/6200/27128/" }
    ],
    cards: [
      {
        id: "d3-c1",
        num: "01",
        timing: "11:00 Lunch & Free Afternoon",
        title: "A Little Feast Before Christmas",
        unlockAt: "2026-12-24T00:00:00+09:00",
        confirmPrompt: "早安，平安夜快樂！準備好先享用今日的午餐安排了嗎？",
        paragraphs: [
          "今日第一個約定是 11:00，已經替你預約好北堀江的「しゃぶ長（Shabucho Kitahorie）」一人吧台午餐套餐：頂級 A5 日本黑毛和牛壽喜燒，套餐 ¥4,800，包括甜品及軟飲。",
          "⚠️ 記得帶日圓現金！這家店只收現金，我建議你預留 ¥7,000，除了支付套餐，也有少少 buffer，不用擔心現金不夠。我會在 10:45 透過 WhatsApp 傳送訂位資料給你，方便你查看店名及地址。建議約 10:15 離開酒店，慢慢前往。",
          "關於這頓午餐：可能第一眼會覺得 ¥4,800 的午餐有點貴，所以我想先替你訂好這個套餐。希望你到時可以放心享受，慢慢品嚐好一點的食材和料理。偶爾對自己好一點，不需要覺得奢侈；我相信你吃完會覺得這頓值得的。🍊",
          "午餐之後至 14:15 是你的自由探索時間：想去中崎町逛逛復古小巷、咖啡店和小店也好（中崎町為 Optional，有興趣才去）；想留在梅田附近慢慢散步、逛街或找地方坐下來休息也好，都可以。",
          "📍 下午的固定時間（非常重要！）：請務必於 14:15 準時抵達「希爾頓廣場（大阪市北區梅田 1-8-16）」後，再打開下一張卡！在此之前，你可以自由安排自己的午後，不需要趕著完成任何事情。"
        ],
        maps: [
          { label: "しゃぶ長 北堀江店", url: "https://www.google.com/maps/search/?api=1&query=%E3%81%97%E3%82%83%E3%81%B6%E9%95%B7+%E5%8C%97%E5%A0%80%E6%B1%9F%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E8%A5%BF%E5%8C%BA%E5%8C%97%E5%A0%80%E6%B1%9F1-1-15" },
          { label: "中崎町（Optional）", url: "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%B4%8E%E7%94%BA+%E5%A4%A7%E9%98%AA&query_place_id=ChIJ5-ga8ZXmAGARLN8i60CFOcQ" },
          { label: "希爾頓廣場（14:15 抵達）", url: "https://www.google.com/maps/search/?api=1&query=%E3%83%92%E3%83%AB%E3%83%88%E3%83%B3%E3%83%97%E3%83%A9%E3%82%B6+%E6%A2%85%E7%94%B0&query_place_id=ChIJef0bUI3mAGARnylZGmy9mPA" }
        ],
        nextHint: "請於 14:15 抵達希爾頓廣場後，再打開下一張卡（12/24 14:15 JST 解鎖）。"
      },
      {
        id: "d3-c2",
        num: "02",
        timing: "14:15 JST · 🎁 平安夜驚喜一",
        title: "A Doorway to Somewhere Unexpected",
        unlockAt: "2026-12-24T14:15:00+09:00",
        confirmPrompt: "已經抵達希爾頓廣場，準備好揭曉今日下午第一個特別安排了嗎？",
        paragraphs: [
          "驚喜時間！請前往 Hilton Plaza East（希爾頓廣場東館）8 樓，參加已為你預約的「Horizon of Khufu（胡夫地平線）」沉浸式 VR 體驗！",
          "體驗時間：14:30–15:30（入場憑證會經 WhatsApp 傳給你）。請準時上樓報到及準備。",
          "這趟旅程會帶你走進四千五百年前的古埃及世界，暫時離開大阪的冬日街頭。好好享受這一小時的時空旅行吧。"
        ],
        missionTitle: "小任務 — 「記住一個嘩的瞬間」",
        missionSteps: [
          "體驗期間留意一個最令你驚訝或最有沉浸感的畫面。結束後不用急著寫心得，只要記住那一刻就好。"
        ],
        nextHint: "體驗結束、回到現代大阪後，再打開下一張卡，揭曉平安夜第二個驚喜。"
      },
      {
        id: "d3-c3",
        num: "03",
        timing: "After VR · 🎁 平安夜驚喜二",
        title: "Time to Slow Down & Warm Up",
        confirmPrompt: "剛完成一段穿越時空的體驗嗎？接下來，讓步調徹底慢下來。",
        paragraphs: [
          "第二個驚喜揭曉——接下來要去的是「Umekita Onsen REN Wellbeing Park（うめきた温泉 蓮）」！",
          "已經替你安排好溫泉及設施體驗，而且套票包含餐飲（憑證會經 WhatsApp 傳給你），所以不用急著另外找晚餐。",
          "你可以在館內慢慢浸浴、休息、讓雙腳與腳踝徹底放鬆，再享用套票包含的餐飲。建議留到大約 19:00，之後再出發去梅田藍天大廈的聖誕市集。"
        ],
        maps: [
          { label: "うめきた温泉 蓮 Wellbeing Park", url: "https://www.google.com/maps/search/?api=1&query=%E3%81%86%E3%82%81%E3%81%8D%E3%81%9F%E6%B8%A9%E6%B3%89+%E8%93%AE+Wellbeing+Park+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E5%A4%A7%E6%B7%B1%E7%94%BA5-54" }
        ],
        extraNote:
          "小提醒：按照現場設施規定使用各項設施，並預留時間更衣及整理。昨晚準備的自備小毛巾及束髮圈現在正好派上用場！若身體感到不適，就休息或提早離開，不需要勉強。",
        missionTitle: "沉浸式小任務 — 「把時間交給自己」",
        missionSteps: [
          "暫時放下手機，找一個舒服的角落好好休息。今天已經有足夠多的新鮮體驗，這一段不用再趕任何進度。"
        ],
        nextHint: "約 19:00 離開溫泉、準備前往梅田藍天大廈時，再翻開下一張卡。"
      },
      {
        id: "d3-c4",
        num: "04",
        timing: "Christmas Eve Night",
        title: "Under the Lights with Black Cat Noel",
        confirmPrompt: "準備好把平安夜的最後一段時間，留給冬夜的燈光了嗎？",
        paragraphs: [
          "由溫暖的室內時光走回冬夜，接下來去「梅田藍天大廈 Wonder Square 聖誕市集」。慢慢逛木屋攤位、欣賞巨型聖誕樹，也別錯過黑貓 Noel 的光影表演！"
        ],
        bullets: [
          "黑貓 Noel 光影表演（THE STARLIGHT TOWN）：17:00–21:30，每小時整點及半點演出，每場約 6 分鐘。",
          "聖誕市集：營業至 22:00；最後點餐時間約 21:30。",
          "巨型聖誕樹會持續亮燈至 23:00。",
          "🥩 梅田順路牛舌晚餐／宵夜提案 ① · 牛たん炭火焼 吉次 バルチカ03店（INOGATE 大阪 4F・營業至 23:00）：大阪在地最強正宗仙台炭烤厚切牛舌，商場開放式吧檯對獨遊零壓力，必試厚切牛舌定食＋半生炙燒牛舌。",
          "🥩 梅田順路牛舌提案 ② · 味の牛たん喜助 大阪うめきた店（Grand Front Osaka 南館 7F・營業至 22:00）：從藍天大廈走回大阪站剛好順路，50 年仙台老字號免預約安心備案，推薦特切厚烤牛舌定食。",
          "🥩 梅田順路牛舌提案 ③ · 立食焼肉 一穂 大阪駅前第二ビル店（營業至 23:00）：如果只剩一點胃口想解饞，一人專屬小烤爐可「1 片起單點」厚切蔥鹽牛舌根，零浪費又道地。",
          "🥩 梅田順路牛舌提案 ④ · 焼味尽 とくちゃん 新梅田食道街店（17:00–23:00）：想感受昭和老街酒場氣氛，設有吧檯席，必點豪邁切塊炭烤牛舌（專攻炭烤類與清爽小菜，避開炸物）。"
        ],
        extraNote:
          "小備忘：以上 4 間梅田炭烤牛舌皆屬完全自由選擇——如果剛在館內吃飽了就不用勉強，這幾間也全部已收進「旅途小幫手 › 獨遊餐廳清單」，大阪行程任何一天想吃都能隨時一鍵導航！",
        maps: [
          { label: "梅田藍天大廈 Wonder Square", url: "https://www.google.com/maps/search/?api=1&query=%E6%A2%85%E7%94%B0%E3%82%B9%E3%82%AB%E3%82%A4%E3%83%93%E3%83%AB&query_place_id=ChIJbyd0kIjmAGAR_crecCbjwlc" },
          { label: "Bandai 扭蛋梅田藍天 3F（順路）", url: "https://www.google.com/maps/search/?api=1&query=%E3%82%AC%E3%82%B7%E3%83%A3%E3%83%9D%E3%83%B3+%E6%A2%85%E7%94%B0%E3%82%B9%E3%82%AB%E3%82%A4%E3%83%93%E3%83%AB&query_place_id=ChIJc8kxAgDnAGARVd-jTP0mTZo" },
          { label: "牛たん炭火焼 吉次 バルチカ03店", url: "https://www.google.com/maps/search/?api=1&query=%E7%89%9B%E3%81%9F%E3%82%93%E7%82%AD%E7%81%AB%E7%84%BC+%E5%90%89%E6%AC%A1+%E3%83%90%E3%83%AB%E3%83%81%E3%82%AB03%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E6%A2%85%E7%94%B03-2-123" },
          { label: "味の牛たん喜助 大阪うめきた店", url: "https://www.google.com/maps/search/?api=1&query=%E5%91%B3%E3%81%AE%E7%89%9B%E3%81%9F%E3%82%93%E5%96%9C%E5%8A%A9+%E5%A4%A7%E9%98%AA%E3%81%86%E3%82%81%E3%81%8D%E3%81%9F%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E5%A4%A7%E6%B7%B1%E7%94%BA4-20" },
          { label: "立食焼肉 一穂 大阪駅前第二ビル店", url: "https://www.google.com/maps/search/?api=1&query=%E7%AB%8B%E9%A3%9F%E7%84%BC%E8%82%89+%E4%B8%80%E7%A9%82+%E5%A4%A7%E9%98%AA%E9%A7%85%E5%89%8D%E7%AC%AC%E4%BA%8C%E3%83%93%E3%83%AB%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E6%A2%85%E7%94%B01-2-2" },
          { label: "焼味尽 とくちゃん 新梅田食道街店", url: "https://www.google.com/maps/search/?api=1&query=%E7%84%BC%E5%91%B3%E5%B0%BD+%E3%81%A8%E3%81%8F%E3%81%A1%E3%82%83%E3%82%93+%E6%96%B0%E6%A2%85%E7%94%B0%E9%A3%9F%E9%81%93%E8%A1%97%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E5%8C%97%E5%8C%BA%E8%A7%92%E7%94%B0%E7%94%BA9-26" }
        ],
        missionTitle: "沉浸式小任務 — 「留一半給眼睛的平安夜」",
        missionSteps: [
          "找一個舒服的位置欣賞 Noel 的光影表演。拍下喜歡的片段後，試著放下手機，把剩下的時間留給眼睛。",
          "在木屋與燈串之間慢慢逛，看看有沒有想吃的小食或值得帶走的小紀念品。",
          "如果肚子還餓，可以按自己的喜好在市集吃點暖食，或順路挑上面一間梅田炭烤牛舌當平安夜宵夜！"
        ],
        nextHint: "回到住處、洗漱完並準備休息時，再翻開今晚最後一張卡。"
      },
      {
        id: "d3-c5",
        num: "05",
        timing: "After Your Bath",
        title: "A Little Christmas Reflection",
        isBedtime: true,
        confirmPrompt: "回到酒店、洗好熱水澡，準備替平安夜留下一點回憶了嗎？",
        quoteBox: "Some days are remembered not by how much we did, but by how they made us feel.",
        paragraphs: [
          "01 — Your Christmas Eve Moment（今日最喜歡的瞬間）",
          "今日由一頓和牛壽喜燒午餐開始，中間有自由探索，也有兩個意想不到的特別體驗，最後在聖誕燈光下結束。打開 iPhone 備忘錄，挑一個你最喜歡的片刻記下來——可以是一個畫面、一種味道，或者一個小細節。",
          "02 — A Small Message（給今天的自己）",
          "如果今日有一刻令你覺得「原來這樣也很好」，不妨寫低一句。沒有標準答案，也不用寫得完整。",
          "03 — Prepare for Tomorrow（明天的聖誕小準備）",
          "明天可以自然醒，白天完全由你自己安排節奏；但傍晚起會有戶外海風與低溫考驗。睡前簡單準備："
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        bedtimeChecklist: [
          { id: "d3-p1", label: "準備最強保暖防風外套、圍巾、手套、冷帽及暖包（最少 2 個）", icon: "scarf" },
          { id: "d3-p2", label: "手機及行動電源充飽電，明天傍晚起會有不少精彩拍照時刻", icon: "battery" },
          { id: "d3-p3", label: "確認交通 IC 卡餘額及少量現金", icon: "card" }
        ],
        closingMessage:
          "希望今天有一個瞬間，會在你日後想起大阪的時候，讓你再次微笑。謝謝你把這個平安夜交給自己，好好享受了它。Sleep well, and Merry Christmas. 🍊",
        nextHint: "明天自然醒後，再開啟 Day 4，揭曉你的聖誕節目的地。"
      }
    ]
  },

  // ===================== DAY 4 =====================
  {
    day: 4,
    date: "12月25日（五）",
    shortDate: "12/25",
    unlockAt: "2026-12-25T00:00:00+09:00",
    lockedHint: "12/25 00:00 JST 解鎖聖誕目的地",
    title: "Your Own Kobe Christmas: 由你編排的神戶聖誕",
    lockedTitle: "第四頁 · 聖誕海風之約",
    quote: "Half harbour breeze, half winter sparkle—design this Christmas at your own pace.",
    story:
      "聖誕快樂。今天的神戶沒有一條規定好的路線，白天就像一張留白的畫布：想看山、逛異人館、吃街頭小食，或在商店街慢慢閒逛，都可以由醒來後的心情決定。到了傍晚，再讓港口的燈光、無人機與煙花，替這個聖誕日添上一點閃亮。",
    photo: "./assets/days/day4.jpg",
    photoCaption: "神戶港 · 聖誕夜無人機與冬夜煙花",
    areaTag: "兵庫・神戶",
    weather: [
      { label: "神戶市中央區", url: "https://tenki.jp/forecast/6/31/6310/28110/" }
    ],
    cards: [
      {
        id: "d4-c1",
        num: "01",
        timing: "Morning · 自然醒",
        title: "Be Your Own Christmas Planner",
        unlockAt: "2026-12-25T00:00:00+09:00",
        confirmPrompt: "聖誕快樂！睡飽了嗎？準備好替自己設計今天的專屬神戶路線了嗎？",
        washiNote:
          "神戶是一座背山面海的港口城市，也是日本最早開港的地方之一。短短一段車程之間，可以遇見半山的歐式花園、百年異國建築、熱鬧的中華街與開闊的海港風景；不同街區各有自己的節奏，很適合留給即興探索。",
        paragraphs: [
          "今天白天完全由你作主！出門前或在搭車前往神戶的路上，可以先從下面四個靈感裡，按今天的心情挑一兩個（或隨緣串連）放進你的聖誕半日遊："
        ],
        bullets: [
          "🌿 神戶布引香草園（請先導航至「纜車山麓駅」）：搭空中纜車升上半空俯瞰整個神戶市景與港灣，山上花園在冬天更有清新的香草氣息與聖誕佈置（週五特別開放至 20:15）。",
          "🏡 北野異人館街：散步在帶著異國風情的斜坡街區，看看百年前留下的紅磚與木造洋館，像走進冬日歐洲小鎮。",
          "🏮 南京町：日本三大中華街之一，掛滿燈籠的街道與熱氣騰騰的攤檔特別有過節氣氛，很適合解決午餐與逛街頭小食。",
          "🛍️ 神戶元町商店街・三宮一帶：有頂蓋、不怕吹冷風的百年商店街與熱鬧商圈，隨時找間咖啡店坐坐或隨意尋寶都很舒服。"
        ],
        extraNote:
          "小時間錨點：只需預留大約「傍晚 16:00 日落前後」往神戶港海邊出發，準備迎接晚上的聖誕重頭戲就好！",
        maps: [
          { label: "布引香草園 纜車山麓駅（導航起點）", url: "https://www.google.com/maps/search/?api=1&query=Kobe+Nunobiki+Ropeway+Sanroku+Station&query_place_id=ChIJwZ0aVtyOAGAR064rfdPEXAQ" },
          { label: "神戶布引香草園 山頂園區", url: "https://www.google.com/maps/search/?api=1&query=Kobe+Nunobiki+Herb+Gardens&query_place_id=ChIJWapiVtGOAGARVY9nvX-kXII" },
          { label: "北野異人館街", url: "https://www.google.com/maps/search/?api=1&query=Kobe+Kitano+Ijinkan-Gai&query_place_id=ChIJT6cViuCOAGARegX_ORkvbs0" },
          { label: "南京町", url: "https://www.google.com/maps/search/?api=1&query=Nankinmachi+Kobe&query_place_id=ChIJkaqwvf2OAGARARl_1gEYbx0" },
          { label: "元町商店街", url: "https://www.google.com/maps/search/?api=1&query=Kobe+Motomachi+Shopping+Street&query_place_id=ChIJC7J7-PyOAGARJSdQxlEtDe8" },
          { label: "三宮", url: "https://www.google.com/maps/search/?api=1&query=Sannomiya+Kobe&query_place_id=ChIJs4NoJ_2OAGARtqDlkpcTrIs" }
        ],
        missionTitle: "沉浸式小任務 — 「三分鐘聖誕編劇」",
        missionSteps: [
          "出發前，憑直覺幫今天的自己選一個「主打關鍵字」（例如：空中看風景／異國散步／逛吃放空），決定第一站先去哪裡——剩下的，就留給走到街頭時的即興靈感吧。"
        ],
        nextHint: "抵達神戶、如果對北野異人館有興趣，可以先看看下一張的隱藏體驗靈感；或直接跳過繼續往下翻。"
      },
      {
        id: "d4-perfume",
        num: "02",
        timing: "Daytime Bonus · 北野異人館（Optional・自由選擇）",
        title: "A Scent of Kobe Christmas · 百年洋館訂製專屬香水",
        isOptional: true,
        confirmPrompt: "如果在北野異人館散步，想不想看看一個超冷門又浪漫的神戶聖誕隱藏體驗？（不去也完全沒問題！）",
        washiNote:
          "藏在北野異人館街裡的「香りの家 オランダ館（荷蘭館）」，是一棟建於 1920 年代的原荷蘭總領事邸。很多日本女生獨遊神戶都會專程來這裡做一瓶只屬於自己的原創香水——完全不是自己隨便滴幾滴香精，而是由專業調香師替你量身即席調配。",
        paragraphs: [
          "如果想替這個神戶聖誕節留下一件獨一無二、能帶回香港慢慢重溫的浪漫紀念品，逛北野異人館時可以順路走進這棟百年木造洋館："
        ],
        bullets: [
          "📝 專屬香氣問卷：填寫一份關於性格、生活節奏、喜歡的花果音樂與季節的問卷，並從試香中選出喜歡與偏好的氣味方向。",
          "🧪 調香師即席量身調配：由駐館調香師在 1920 年代復古「香りの部屋」裡為你親手調出一瓶專屬原創香水（等待期間剛好可以慢慢參觀百年洋館與花園）。",
          "🎄 印上聖誕專屬標籤：瓶身標籤可以印上「2026.12.25」日期與你的名字，把神戶聖誕節的空氣封存進 9ml 小玻璃瓶裡。",
          "🕰️ 獨遊＆實用資訊：1 人完全 OK · 約 30 分鐘 · 10:00–17:00（12/25 照常開館）· 原創香水約 ¥3,500–¥4,500（另計入館費 ¥800；現場以現金付款為主）。"
        ],
        maps: [
          { label: "香りの家 オランダ館（荷蘭館）", url: "https://www.google.com/maps/search/?api=1&query=%E9%A6%99%E3%82%8A%E3%81%AE%E5%AE%B6+%E3%82%AA%E3%83%A9%E3%83%B3%E3%83%80%E9%A4%A8+%E7%A5%9E%E6%88%B8%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8C%97%E9%87%8E%E7%94%BA2-15-10" }
        ],
        missionTitle: "如果決定去訂製 — 「封存 2026.12.25 的味道」（完全可跳過）",
        missionSteps: [
          "填寫問卷時完全忠於此刻的自己就好；等待調香師調配的十幾分鐘裡，慢慢逛逛二樓古董洋房與窗外北野街景。",
          "拿到印著「2026.12.25」的香水時，先噴一下在試香紙或手腕上——日後在香港某個平凡日子再聞到這股味道，就會瞬間回到神戶的冬天。"
        ],
        nextHint: "無論有沒有安排荷蘭館調香，走進神戶街頭、準備好替自己挑點吃的或小食時，隨時翻開下一張。"
      },
      {
        id: "d4-c2",
        num: "03",
        timing: "Daytime in Kobe",
        title: "The Mystery Bite",
        confirmPrompt: "已經走在神戶街頭，準備好把今天其中一口味道交給未知了嗎？",
        washiNote:
          "神戶融合了港口貿易歷史、西洋料理文化與中華街頭小食，街角藏著不少光看名字未必猜得到味道的在地美食。偶爾放下評分和攻略，跟著香氣與當下的好奇心走，說不定會遇上旅途中最難忘的一口。",
        missionTitle: "沉浸式小任務 — 「未知味道盲測」",
        missionSteps: [
          "不查評價、不先上網搜尋內容物，挑一樣你沒試過、或者光看名字／外觀不太確定裡面是甚麼的小食、餐點或飲品（當然，只要沒有明顯踩到你的飲食地雷，就交給直覺點下去吧！）。",
          "吃下第一口時，先閉上眼睛猜猜看裡面藏著甚麼味道與口感。",
          "替這口「聖誕限定神秘味道」在心裡打一個 1 到 5 顆星的評分，再幫它拍張照留念——好吃是中大獎，味道奇妙也是一個好笑的獨遊故事。"
        ],
        nextHint: "午後天色開始慢慢轉橘（大約 16:00 前後），準備往神戶港海邊移動迎接聖誕夜時，再翻開下一張。"
      },
      {
        id: "d4-c3",
        num: "04",
        timing: "Sunset to Night · 16:00–20:30",
        title: "Harbour Sunset, Drones & Christmas Fireworks",
        confirmPrompt: "已經來到海邊、看見神戶港塔與聖誕燈飾亮起來，手上的暖包捏熱了嗎？",
        washiNote:
          "美利堅公園緊鄰標誌性的紅色神戶港塔。冬日傍晚，天空由橘粉色慢慢轉為深藍，港灣燈光也逐漸亮起；聖誕期間的港邊市集、無人機表演與海面煙花，會讓這片海岸多一點節日氣氛。",
        bullets: [
          "16:00–19:30｜美利堅公園聖誕祭：逛逛港邊聖誕市集、看燈飾與海景拍照（美利堅公園和神戶港塔就在彼此旁邊，可以輕鬆一起逛）。",
          "19:45｜無人機表演：記得提前十來分鐘找個視野開闊、能順便稍稍擋風的觀賞位置。",
          "20:00｜聖誕煙花：抬頭欣賞在神戶港夜空綻放的聖誕煙花。",
          "海邊露天風大且入夜寒冷，記得穿上防風外套、圍巾手套並捏熱暖包；無人機與煙花若遇天氣調整，以現場公告為準。"
        ],
        extraNote:
          "彈性延伸：如果看完後還有體力、又不怕冷，神戶臨海樂園（Harborland）就在旁邊步行約 15–20 分鐘處，可以順路看夜景；但商場多於 21:00 關門，累了直接回大阪吃頓暖呼呼的晚餐也完全可以。",
        maps: [
          { label: "美利堅公園", url: "https://www.google.com/maps/search/?api=1&query=Meriken+Park+Kobe&query_place_id=ChIJZVMziP-OAGAR11WzVqBbDIQ" },
          { label: "神戶港塔", url: "https://www.google.com/maps/search/?api=1&query=Kobe+Port+Tower&query_place_id=ChIJweTiKACPAGARgqyoB9hC7rc" },
          { label: "神戶臨海樂園 Harborland", url: "https://www.google.com/maps/search/?api=1&query=Kobe+Harborland&query_place_id=ChIJD5fHbgePAGARpXshMiA87rA" }
        ],
        missionTitle: "沉浸式小任務 — 「留給海風與夜空的聖誕儀式」",
        missionSteps: [
          "趁 16:00–17:00 天色未完全暗下來前，先站在港邊看兩分鐘天空從橘紅變成深藍的過程。",
          "19:45 無人機與 20:00 煙花亮起時，拍完最喜歡的十秒鐘後，把手機稍微放低——用雙眼記住光影倒映在海面上的樣子，聽清楚煙花在冬夜裡炸開的聲音。",
          "聖誕紀念任務：請身旁友善的路人，幫你在聖誕燈海或神戶港塔前拍一張「2026 神戶聖誕紀念照」，拍完記得傳給我看看！",
          "Three Christmas Greetings（可選彩蛋）：如果當下遇到合適又友善的人，可以試著微笑打招呼看看能否收到一句「Merry Christmas!」。遇到幾句都好，絕不勉強。"
        ],
        nextHint: "看完煙花、帶著滿眼星光回到大阪住處，洗好熱水澡驅走海風寒意後，再翻開今晚最後一張卡。"
      },
      {
        id: "d4-c4",
        num: "05",
        timing: "After Your Bath",
        title: "A Christmas Hello & Photo Caption",
        isBedtime: true,
        confirmPrompt: "洗好熱水澡、把海邊的寒風都沖散，準備好替這個聖誕節畫上溫柔的句點了嗎？",
        quoteBox: "Sometimes one imperfect photo—and one unexpected message—holds the whole warmth of Christmas.",
        paragraphs: [
          "01 — Send a Little Warmth（聖誕小傳訊）",
          "找一位很久沒有見面的朋友，傳個訊息跟他說聲「聖誕快樂」。不需要長篇大論，有時候一句突然想起你的問候，就是聖誕夜最溫暖的小禮物。",
          "02 — Photo Caption（今日照片註解）",
          "翻開今天的手機相簿，挑一張未必構圖最完美、但最代表你今天聖誕心情的照片，打開 iPhone 備忘錄為它寫下一句只有你懂的標題。",
          "03 — Prepare for Tomorrow（明天是大阪最後一個完整白天！）",
          "等等……你現在心裡是不是正忍不住吶喊：「又要處決 P 人嗎？！」😂 策劃人先舉雙手投降！這次真的不用像 Day 2 那樣五點極限起床啦——明天只需要 07:30 起床就好。而且保證只有早上這一小段需要稍微早一點，過了早上，明天一整天其實超級 Chill！先撐過這一次鬧鐘，用滿滿的新鮮美味來補償你："
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        bedtimeChecklist: [
          { id: "d4-p1", label: "準備明天方便伸展與迎風活動的衣服：好活動的長褲、保暖防風外套、圍巾、手套", icon: "clothes" },
          { id: "d4-p2", label: "整理明天背包：攀石鞋（Climbing Shoes）、護踝、水樽、輕便隨身袋，以及適量現金或信用卡", icon: "climbing" },
          { id: "d4-p3", label: "檢查手機電量，並確認 Bike Share Service App 保持登入狀態", icon: "bike" },
          { id: "d4-p4", label: "咬咬牙設好明天 07:30 的鬧鐘（這真的是大阪最後一次早起鬧鐘了！）", icon: "moon" }
        ],
        closingMessage:
          "白天由你自己拼出神戶的模樣，傍晚再把目光交給港邊的無人機與聖誕煙花。原來一個人的聖誕，也可以如此自由、明亮，而且完整。Goodnight, little traveller. 🍊",
        nextHint: "今日卡組已全部完成。明天早上起床後，隨時回來開啟 Day 5。"
      }
    ]
  },

  // ===================== DAY 5 =====================
  {
    day: 5,
    date: "12月26日（六）",
    shortDate: "12/26",
    unlockAt: "2026-12-26T00:00:00+09:00",
    lockedHint: "12/26 00:00 JST 解鎖",
    title: "Market, Chalk & Last Stroll: 超 Chill 的大阪壓軸日",
    lockedTitle: "第五頁 · 大阪壓軸日",
    quote: "An early taste of local life, then a slow, unhurried goodbye to Osaka.",
    story:
      "今天是大阪篇的最後一整天。早上走進熱鬧的批發市場，感受城市醒來的聲音；吃過早餐後，如果想迎風探索城市，也可以選擇踩單車回北濱（Optional）。下午再到岩館與岩壁相處一會。傍晚沿著心齋橋慢慢散步，買些喜歡的手信、轉一顆扭蛋，讓大阪的最後一頁在不疾不徐之間寫完。",
    photo: "./assets/days/day5.jpg",
    photoCaption: "大阪 · 早市鮮味、單車晨光與岩館午後",
    areaTag: "大阪・木津／森之宮／心齋橋",
    weather: [
      { label: "大阪市中央區", url: "https://tenki.jp/forecast/6/30/6200/27128/" }
    ],
    cards: [
      {
        id: "d5-c1",
        num: "01",
        timing: "Morning · 07:30 起床・週六早場",
        title: "Fresh Morning Market & A Chill Ride Back",
        unlockAt: "2026-12-26T00:00:00+09:00",
        confirmPrompt: "早安，辛苦 P 人再次戰勝 07:30 的被窩！準備好出發去吃一頓值得早起的市場早餐了嗎？",
        washiNote:
          "木津卸賣市場是大阪歷史悠久的在地批發市場，保留著攤販此起彼落的叫賣聲，也聚集了新鮮海產與時令水果。市場逢週三、週日休市，通常營業至中午 13:00；週六早上來逛，正好能感受大阪日常熱鬧的一面。",
        paragraphs: [
          "今天早上出發去逛「木津卸賣市場」（搭地鐵到大國町站步行即達）。",
          "逛完吃飽後，如果想試試電動單車（Optional），可以打開手機裡的 Bike Share Service App，在附近找一個 NOLL 電動單車停泊站，沿著城市街道輕鬆踩回北濱一帶；如果今天更想散步、搭車或直接回住處休息，也完全沒問題。回到住處放低戰利品、小休一下，接下來一整天都超級 Chill，完全不用趕！"
        ],
        maps: [
          { label: "木津卸賣市場", url: "https://www.google.com/maps/search/?api=1&query=Osaka+Kizu+Wholesale+Market&query_place_id=ChIJMYrDtmXnAGARjXcXn-TA8Sw" },
          { label: "大國町站", url: "https://www.google.com/maps/search/?api=1&query=Daikokucho+Station&query_place_id=ChIJR-20aWXnAGARhT_2fzGG3Hs" },
          { label: "北濱站", url: "https://www.google.com/maps/search/?api=1&query=Kitahama+Station+Osaka&query_place_id=ChIJb1Yn-t3mAGARBsXSgWmm3iU" }
        ],
        missionTitle: "沉浸式小任務 — 「清晨的兩種節奏」",
        missionSteps: [
          "市場尋鮮：在木津市場裡繞一圈，挑一間讓你眼睛發亮的壽司、刺身或海鮮小店坐下來吃早餐，也可以順手買點當季水果帶回房間。",
          "城市單車視角（Optional）：往北濱騎回去的路上，留意一個平常搭地鐵完全看不到的街角畫面。若今天沒有踩單車，這項小任務自然跳過，完全不影響後續行程。"
        ],
        nextHint: "逛完市場、吃過早餐並準備好下午出門時，就可以翻開下一張（NOLL 單車非開啟條件）。"
      },
      {
        id: "d5-c2",
        num: "02",
        timing: "Afternoon · 大阪抱石場",
        title: "Chalk, Climbing Shop & A Dinner Invitation",
        confirmPrompt: "背好攀石鞋與護踝、手腳已經蠢蠢欲動，準備好解鎖大阪的抱石岩館了嗎？",
        washiNote:
          "位於森之宮 Q's Mall BASE 內的 Climbing Bum Osaka（クライミングバム 大阪店），距離地鐵與 JR 森ノ宮駅步行僅 3 分鐘！二樓藏著寬達 25 公尺的大阪代表級抱石空間（每月邀請客座定線師換線），另外還設有 13 公尺自動確保上攀牆與館內裝備店；記住護踝優先，完攀後慢慢爬返落最低石點再落墊！",
        paragraphs: [
          "下午輕鬆前往「Climbing Bum Osaka（クライミングバム 大阪店）」（森ノ宮駅 2 號出口步行約 3 分鐘；週六營業 10:00–21:00）。",
          "先充分熱身並戴好護踝，完全按自己身體最舒服的節奏慢慢爬就好——不求硬衝難度，也不要從高處跳落軟墊喔。"
        ],
        maps: [
          { label: "Climbing Bum Osaka（森ノ宮 Q's Mall）", url: "https://www.google.com/maps/search/?api=1&query=Climbing+Bum+Osaka+%E5%A4%A7%E9%98%AA%E5%BA%9C%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E6%A3%AE%E3%83%8E%E5%AE%AE%E4%B8%AD%E5%A4%AE2-1-70" }
        ],
        missionTitle: "沉浸式小任務 — 「岩壁、尋寶與今晚的飯局挑戰（可選）」",
        missionSteps: [
          "Chill 爬大阪的牆：挑幾條有把握、風格跟香港不太一樣的線路慢慢解題，每條完攀記得安全 down-climb 回最低點再落地。",
          "岩館尋寶小時間：休息或爬完後，逛逛館內商店區——看看有沒有有趣的攀石裝備或岩館限定小物。",
          "今晚的小勇氣挑戰 — 「Invite Someone to Dinner」：在墊邊休息聊天、或準備離開前，試著主動認識一位感覺友善的岩友，邀請對方今晚一起吃頓晚餐。若第一位已有安排而你仍想試試，可以再問另一位。",
          "Plan B（一樣滿分）：若今晚未能約成或不想約人，可以自然地請對方推薦一間附近他喜歡的餐廳，帶著在地線索去吃大阪畢業晚餐。即使沒約成，這場小冒險也不算失敗，絕不影響後續卡片。"
        ],
        jpCards: [
          {
            buttonLabel: "需要日文邀請／提問卡請按這裡",
            title: "邀請岩友共進晚餐",
            jp: "すみません、香港から旅行で来ています！\nもしよかったら、このあと一緒に晩ごはんを食べませんか？",
            romaji: "Sumimasen, Honkon kara ryokō de kite imasu! Moshi yokattara, kono ato issho ni bangohan o tabemasen ka?",
            zh: "不好意思，我是從香港來旅行的！如果方便的話，等一下要不要一起吃晚餐？"
          },
          {
            buttonLabel: "Plan B：請推薦附近晚餐",
            title: "請岩友推薦附近晚餐",
            jp: "この近くに、おすすめの晩ごはんのお店はありますか？\n（揚げ物と甘いものは控えめにしています）",
            romaji: "Kono chikaku ni, osusume no bangohan no omise wa arimasu ka?",
            zh: "請問這附近有沒有你推薦的晚餐好店？（我不太吃炸物和甜食）"
          }
        ],
        nextHint: "下午在岩館的時間告一段落、準備從森之宮搭長堀鶴見綠地線直達心齋橋時，就可以翻開下一張。"
      },
      {
        id: "d5-c3",
        num: "03",
        timing: "Late Afternoon to Evening · 心齋橋慢逛",
        title: "Last Stroll in Osaka, Capsule Luck & Final Dinner",
        confirmPrompt: "從森之宮搭車來到心齋橋，準備好替這五天的大阪時光做一次悠閒的壓軸巡禮了嗎？",
        washiNote:
          "從森之宮搭長堀鶴見綠地線幾站就能直達熱鬧的心齋橋筋商店街。明天就要退房前往下一座城市，今天傍晚不妨留一點空間給自己：補買手信、轉顆扭蛋，或只是沿著街道散步，慢慢向大阪道別。",
        paragraphs: [
          "今天剩下的時間都非常 Chill！如果有空檔，可以在心齋橋一帶隨意逛逛。"
        ],
        bullets: [
          "大阪最後一日小提醒：明天就要離開大阪囉！如果這幾天有甚麼想帶回香港的大阪手信、伴手禮，趁今晚順路一次收齊（一般商店街店舖多營業至約 20:00）。",
          "最後一顆大阪扭蛋：記得順路走進「#C-pla 大阪心齋橋筋北店」（營業至 23:00，完全不用趕門禁），替這五天的大阪旅程轉一顆紀念扭蛋。"
        ],
        maps: [
          { label: "心齋橋筋商店街", url: "https://www.google.com/maps/search/?api=1&query=Shinsaibashi-Suji+Shopping+Street&query_place_id=ChIJc7M3_BPnAGARI8OZlTnEXGI" },
          { label: "#C-pla 大阪心齋橋筋北店", url: "https://www.google.com/maps/search/?api=1&query=C-pla+Shinsaibashisuji+Kita&query_place_id=ChIJTRYSLwDnAGARxZ6EK_5kCU0" }
        ],
        missionTitle: "沉浸式小任務 — 「大阪畢業晚餐」",
        missionSteps: [
          "今晚的晚餐，交給剛才在岩館觸發的命運線索——無論是和新朋友邊吃邊聊、走進對方推薦的店，或是打開「命運美食卡」／「獨遊餐廳清單」挑一間心水小店，好好細味在大阪的最後一頓晚餐吧。"
        ],
        nextHint: "提著手信與滿滿的回憶回到北濱住處、洗好熱水澡放鬆運動後的肌肉，準備收拾行李前，再翻開今晚最後一張卡。"
      },
      {
        id: "d5-c4",
        num: "04",
        timing: "After Your Bath",
        title: "Energy Log & Packing for the Next Chapter",
        isBedtime: true,
        confirmPrompt: "洗好熱水澡、運動後的身體慢慢鬆弛下來，準備好替大阪的最後一夜寫下備忘，並收拾行裝了嗎？",
        quoteBox: "Some days tire your muscles, yet somehow leave your heart completely full.",
        paragraphs: [
          "01 — Energy Log（今日能量備忘）",
          "今天從清晨熱鬧的批發市場、城市散步或單車，到下午在岩壁上專注攀爬、再到晚上慢逛心齋橋——打開 iPhone 備忘錄回想整天下來，哪一個瞬間悄悄幫你充了最多電？把它記下來，留住這份充滿活力的感覺。",
          "02 — Pack Up & Prepare for Tomorrow（明天要換城囉！）",
          "在大阪度過了五個美好的夜晚，明天就要辦理退房、換去這趟旅程的第二座城市了。今晚先把行李整理好，明早就能從容出發："
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        bedtimeChecklist: [
          { id: "d5-p1", label: "整理行李箱：把這五天的衣物、大阪手信、岩館戰利品、扭蛋和充電線收妥，檢查浴室與床頭不遺漏小物", icon: "bag" },
          { id: "d5-p2", label: "準備明天好走的鞋子與保暖輕便穿搭（明天會在古都街道與台階間散步，雙腳舒服最重要）", icon: "clothes" },
          { id: "d5-p3", label: "把護照、手機與行動電源充飽電，並將明天會背出門的輕便隨身袋單獨放好", icon: "passport" },
          { id: "d5-p4", label: "確認明早退房時間，建議大概 09:00–09:30 起床就好，從容收拾再出發去京都！", icon: "moon" }
        ],
        closingMessage:
          "五天前剛踏上這片土地時，一切還很陌生；轉眼間，你已經逛過市場、在岩館留下身影，也看過海風、山谷、金字塔與煙花。謝謝大阪這五晚的溫柔款待。Thank you, Osaka. A quieter, older city awaits tomorrow. 🍊",
        nextHint: "今日卡組已全部完成。明天起床辦理退房前，隨時回來開啟 Day 6。"
      }
    ]
  },

  // ===================== DAY 6 =====================
  {
    day: 6,
    date: "12月27日（日）",
    shortDate: "12/27",
    unlockAt: "2026-12-27T00:00:00+09:00",
    lockedHint: "12/27 00:00 JST 解鎖",
    title: "Changing Cities: 走進朱紅鳥居與古都的第一個夜晚",
    lockedTitle: "第六頁 · 換城古都",
    quote: "Same sky, slower heartbeat—welcome to your second city.",
    story:
      "在大阪度過五個熱鬧的夜晚後，今天要帶著行李，慢慢移步到旅程的第二座城市——京都。這一天不必把景點排得密密麻麻；讓車窗外的風景帶你換換心情，再走進朱紅色的鳥居之間，最後在古都亮起暖黃燈籠的夜色裡安頓下來。",
    photo: "./assets/days/day6.jpg",
    photoCaption: "伏見稻荷 · 冬日午後斜陽下的千本鳥居",
    areaTag: "京都・伏見／四條烏丸",
    weather: [
      { label: "京都市伏見區", url: "https://tenki.jp/forecast/6/29/6110/26109/" },
      { label: "京都市下京區", url: "https://tenki.jp/forecast/6/29/6110/26106/" }
    ],
    cards: [
      {
        id: "d6-c1",
        num: "01",
        timing: "Morning · 退房與換城",
        title: "Leaving the Neon Behind",
        unlockAt: "2026-12-27T00:00:00+09:00",
        confirmPrompt: "拉好行李箱、告別大阪五晚的小窩，準備好往京都出發了嗎？",
        washiNote:
          "由大阪移動到京都只需約一小時，兩座城市的氣息卻很不一樣。高樓與霓虹漸漸退到身後，取而代之的是低矮的木造町家、靜靜流淌的河水，以及讓人不自覺放慢腳步的古都日常。",
        paragraphs: [
          "今天是輕鬆的換城日！不慌不忙辦理退房後，從北濱站搭京阪本線往京都（直達祗園四條站非常方便，或按你的路線前往烏丸站一帶）。",
          "抵達京都四條／烏丸一帶後，先到新住處寄放行李，輕裝在附近吃頓舒服的午餐或喝杯熱飲，替下午的散步充好電。"
        ],
        maps: [
          { label: "北濱站", url: "https://www.google.com/maps/search/?api=1&query=Kitahama+Station+Osaka&query_place_id=ChIJb1Yn-t3mAGARBsXSgWmm3iU" },
          { label: "祗園四條站", url: "https://www.google.com/maps/search/?api=1&query=Gion-Shijo+Station&query_place_id=ChIJqzSFHsAIAWARFpjs0Acf2XY" },
          { label: "烏丸站", url: "https://www.google.com/maps/search/?api=1&query=Karasuma+Station&query_place_id=ChIJF7FjtZsIAWARqv03I6L2lzs" }
        ],
        missionTitle: "沉浸式小任務 — 「兩個城市的交界線」",
        missionSteps: [
          "搭車移動的路上，留意車窗外哪一個瞬間突然讓你覺得：「啊，這裡已經不是大阪，真的是京都了。」",
          "放好行李、第一次輕裝踏上京都街頭時，先停下來深呼吸三秒，感受一下這座城市冬天的空氣溫度與聲音。"
        ],
        nextHint: "放好行李、吃過午餐稍作休息，準備搭車往南前往伏見稻荷大社時，再翻開下一張。"
      },
      {
        id: "d6-c2",
        num: "02",
        timing: "Afternoon · 伏見稻荷大社",
        title: "Into the Vermilion Tunnel",
        confirmPrompt: "已經站在巨大的朱紅色鳥居前，準備走進這片像夢境一樣的山林了嗎？",
        washiNote:
          "建於西元 711 年的伏見稻荷大社，是全日本稻荷神社的總本宮。山坡上綿延的千本鳥居，每一座都承載著祈願者的心意。午後斜陽落在朱紅色木柱上時尤其迷人；若接近傍晚才到，人潮有時會稍為散去，山林也多一份靜謐。",
        paragraphs: [
          "從祇園四條搭京阪電車南下，只要幾分鐘就抵達伏見稻荷站，下車順著參道散步即達（神社 24 小時開放，完全不用趕時間）。"
        ],
        extraNote:
          "溫柔與安全小提醒：整座稻荷山登頂來回需要 2–3 小時，而且山頂本身其實沒有開闊視野；最經典漂亮的風景就在前段的千本鳥居與林間小徑！今天完全不需要勉強登頂，走到覺得剛好、腳踝最舒服的位置就自在折返。另外，京都冬天日落非常早（12 月底約 16:52 天黑，山林樹蔭下約 16:30 便開始轉暗），記得留意天色提早折返，安全第一喔。",
        maps: [
          { label: "伏見稻荷站", url: "https://www.google.com/maps/search/?api=1&query=Fushimi-Inari+Station&query_place_id=ChIJJ8ZxRUAPAWARzn4mLqPWPDg" },
          { label: "伏見稻荷大社", url: "https://www.google.com/maps/search/?api=1&query=Fushimi+Inari+Taisha&query_place_id=ChIJIW0uPRUPAWAR6eI6dRzKGns" },
          { label: "千本鳥居", url: "https://www.google.com/maps/search/?api=1&query=Senbon+Torii+Fushimi+Inari&query_place_id=ChIJGVpMOBQPAWARF96_WA-XIl0" }
        ],
        missionTitle: "沉浸式小任務 — 「朱紅隧道裡的尋寶者」",
        missionSteps: [
          "穿過入口人潮較多的一段後，稍微再往裡面走一點點，找一個剛好前後都沒人的鳥居縫隙，替自己拍一張安靜的朱紅隧道，順便回頭看看鳥居背面刻著的年份。",
          "沿途留意神社裡各式各樣的狐狸石像——牠們嘴裡其實叼著不同寶物（稻穗、鑰匙、卷軸或寶珠），試著找齊最少兩隻叼著不同東西的狐狸！",
          "如果下山時剛好遇上傍晚點燈，停下來看十秒暖黃燈籠映在紅柱上的樣子，再慢慢走回車站。"
        ],
        nextHint: "告別朱紅山林、回到四條／烏丸一帶正式辦理入住，安頓好房間準備出門迎接京都第一頓晚餐時，再翻開下一張。"
      },
      {
        id: "d6-c3",
        num: "03",
        timing: "Dusk to Evening · 入住與京都第一夜",
        title: "Lanterns, Alleys & Your First Kyoto Night",
        confirmPrompt: "安頓好京都的新房間，準備出門探索古都的第一個夜晚了嗎？",
        washiNote:
          "四條與烏丸一帶是京都很有生活氣息的中心地帶。有「京都廚房」之稱的錦市場，聚集了醃漬物、海鮮與各式小食；夜幕降臨後，鄰近鴨川的木造石板街先斗町與四條周邊小巷亮起暖黃燈籠，像走進一幕老電影。",
        bullets: [
          "錦市場時間提醒：錦市場大部分店舖都在 17:00–18:00 左右打烊！如果你從伏見稻荷回來得比較早（約 16:30 前），可以先繞去逛一圈。",
          "京都第一頓晚餐：辦理入住後若天色已晚，就在四條通、錦市場周邊巷弄或先斗町隨意漫步，挑一間有緣的店吃頓暖呼呼的晚餐。",
          "🍢 京都第一夜串燒私心推薦（Optional）· Yakitori Seisakusyo（京都焼鳥製作所）：就在四條烏丸與河原町之間，離酒店散步超近！復古摩登居酒屋氛圍，嚴選京都「京赤地雞」以備長炭高溫直烤（推薦雞尾、雞翅、雞腿、雞心與豬五花番茄捲）。店內有 6 席吧台座與英文菜單，週日營業至 00:00 晚歸也能吃（支援信用卡與 PayPay，入座收每人 ¥380 開胃小菜費お通し，熱門時段建議提早到或先訂位）。",
          "Dinner Roulette（可選趣味玩法）：也可以點下方前往「命運美食卡」擲一次骰，讓骰子決定今晚走奢華餐廳還是便利店自由組合路線！"
        ],
        maps: [
          { label: "錦市場", url: "https://www.google.com/maps/search/?api=1&query=Nishiki+Market+Kyoto&query_place_id=ChIJT8uMzZwIAWARnGzsARCjnrY" },
          { label: "先斗町", url: "https://www.google.com/maps/search/?api=1&query=Pontocho+Alley+Kyoto&query_place_id=ChIJP2DblBgJAWARAgLlF0vWT6o" },
          { label: "Yakitori Seisakusyo（京都焼鳥製作所）", url: "https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%83%BD%E7%84%BC%E9%B3%A5%E8%A3%BD%E4%BD%9C%E6%89%80+%E4%BA%AC%E9%83%BD%E5%B8%82%E4%B8%8B%E4%BA%AC%E5%8C%BA%E8%B6%B3%E8%A2%8B%E5%B1%8B%E7%94%BA324" }
        ],
        actionButton: {
          label: "🎲 打開命運美食卡擲骰決定晚餐",
          targetTab: "oracle"
        },
        missionTitle: "沉浸式小任務 — 「京都夜色的第一張明信片」",
        missionSteps: [
          "走在夜晚的京都小巷裡，放慢腳步聽聽街角的聲音，拍下一盞今晚最讓你覺得「好京都」的暖黃燈籠、木頭門簾或街角招牌，當作你在京都收集到的第一張夜色明信片。"
        ],
        nextHint: "吃飽喝足回到京都的新房間、洗好熱水澡換上舒服睡衣後，再翻開今晚最後一張卡。"
      },
      {
        id: "d6-c4",
        num: "04",
        timing: "After Your Bath",
        title: "The Unplanned Moment & Tomorrow's Gentle Adventure",
        isBedtime: true,
        confirmPrompt: "在京都的新房間洗好熱水澡、整個人暖呼呼的，準備收起換城日的小記憶了嗎？",
        quoteBox: "Sometimes the quietest parts of a journey are the ones we never thought to plan.",
        paragraphs: [
          "01 — The Unplanned Moment（今日意料之外的一刻）",
          "換了一個城市，節奏也跟著慢了下來。打開 iPhone 備忘錄，寫下一件今天原本沒預計會發生、但卻讓你覺得很不錯的小事。",
          "02 — A Quiet Postcard Session（明信片慢寫時光）",
          "今晚找一個舒服的位置，泡杯熱飲，慢慢寫一張明信片。可以寫給家人、朋友，或者留給未來的自己；分享旅途中某個喜歡的畫面、一件小事，或此刻的心情就好（沒有買到明信片也完全沒關係，留一段安靜時間給自己就好）。",
          "03 — Prepare for Tomorrow（明天動靜皆宜！）",
          "明天白天會交給你自由探索京都極具代表性的自然與竹林風景，晚上還有一場熟悉又過癮的 Bonus 選擇。睡前花兩分鐘準備好這些裝備就好："
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        bedtimeChecklist: [
          { id: "d6-p1", label: "準備明天保暖防風、方便散步的輕便穿搭（圍巾、手套、暖包先放進袋裡）", icon: "scarf" },
          { id: "d6-p2", label: "整理明天輕裝背包：水樽、行動電源（明天早上不用帶攀石鞋出門！白天逛完會先回酒店休息，別背太重）", icon: "bag" },
          { id: "d6-p3", label: "檢查手機電量；明天依然沒有早起鬧鐘，睡飽再從容出門就好", icon: "moon" }
        ],
        closingMessage:
          "從大阪的霓虹、伏見稻荷的朱紅鳥居，到京都巷弄裡亮起的暖黃燈籠——今天不只是換了一座城市，也像是替旅程翻開了另一個安靜的篇章。Welcome to Kyoto, little traveller. 🍊",
        nextHint: "今日卡組已全部完成。明天起床後，隨時回來開啟 Day 7。"
      }
    ]
  },

  // ===================== DAY 7 =====================
  {
    day: 7,
    date: "12月28日（一）",
    shortDate: "12/28",
    unlockAt: "2026-12-28T00:00:00+09:00",
    lockedHint: "12/28 00:00 JST 解鎖",
    title: "Bamboo Wind & Evening Chalk: 嵐山自主路線與京都夜爬",
    lockedTitle: "第七頁 · 竹林與夜風",
    quote: "Green stalks swaying in the winter air by day, your choice of climbing walls by night.",
    story:
      "今天的白天由你做主。出門前在酒店當一回自己的小導遊，按喜好替嵐山排一條路線；想停留久一點就多坐一會，逛累了便回酒店休息。到了晚上，如果還有精神和興致，可以考慮去兩間風格不同的京都岩館其中一間；這只是 Bonus，想留在酒店休息也完全可以。",
    photo: "./assets/days/day7.jpg",
    photoCaption: "嵐山 · 冬晨陽光穿過翠綠竹林",
    areaTag: "京都・嵐山",
    weather: [
      { label: "京都市右京區（嵐山）", url: "https://tenki.jp/forecast/6/29/6110/26108/" }
    ],
    cards: [
      {
        id: "d7-c1",
        num: "01",
        timing: "Morning · 自然醒・出門前在酒店定好路線",
        title: "Be Your Own Arashiyama Guide Before Stepping Out",
        unlockAt: "2026-12-28T00:00:00+09:00",
        confirmPrompt: "早安！在京都睡得好嗎？準備好在出門前先當一回自己的嵐山導遊了嗎？",
        washiNote:
          "自平安時代起，嵐山就是京都人賞景與避暑的地方。冬天少了旺季的人潮，山水之間多了一份清冷安靜：高聳的竹林、橫跨桂川的木造大橋，以及散落在周邊的小寺廟、河岸咖啡館與雜貨小巷，都值得按自己的喜好慢慢走看。",
        paragraphs: [
          "今天的嵐山路線，留給你自己慢慢決定。可以先看看策劃人準備的兩個經典起點，再按自己的興趣挑選想去的地方。想多走幾個景點也好，想找間咖啡店坐久一點也好，都沒有標準答案。"
        ],
        bullets: [
          "🎋 嵐山竹林小徑：筆直高聳的翠綠竹林步道，起風時竹葉摩擦的沙沙聲非常療癒。",
          "🌉 渡月橋：嵐山最具代表性的木造長橋，冬天站在河岸望向遠山與平靜水面，視野特別開闊。"
        ],
        maps: [
          { label: "嵐山", url: "https://www.google.com/maps/search/?api=1&query=Arashiyama+Kyoto&query_place_id=ChIJ49PvUVQHAWARTAF7WU_Wqqs" },
          { label: "嵐山竹林小徑", url: "https://www.google.com/maps/search/?api=1&query=Arashiyama+Bamboo+Forest&query_place_id=ChIJrYtcv-urAWAR3XzWvXv8n_s" },
          { label: "渡月橋", url: "https://www.google.com/maps/search/?api=1&query=Togetsukyo+Bridge+Kyoto&query_place_id=ChIJd2mRAFMHAWARPSiWJOj4FOw" }
        ],
        missionTitle: "✨ 出門前的指定小功課 — 「酒店裡的十分鐘路線企劃」",
        missionSteps: [
          "在離開酒店踏出門口之前，花幾分鐘打開地圖或隨手查查，在竹林小徑與渡月橋之外，自己另外挑出最少一至兩個在嵐山想去的地方（小店、河邊角落、小神社或午餐餐廳都可以）。",
          "把你的「嵐山自選清單」記在心裡或 iPhone 備忘錄裡，準備好了就輕裝出發吧！"
        ],
        nextHint: "搭車抵達嵐山、正式踏上這片山明水秀的街頭時，再翻開下一張。"
      },
      {
        id: "d7-c2",
        num: "02",
        timing: "Daytime in Arashiyama",
        title: "Listen to the Bamboo & Follow Your Own Plan",
        confirmPrompt: "已經吹到嵐山清涼的河風，準備好走進這片竹林、並展開你今早親手排好的路線了嗎？",
        washiNote:
          "日本環境省曾將嵐山竹林小徑的風聲選入「日本音風景百選」。冬風吹過高聳竹幹，整片竹林會傳來像海浪一樣的聲音。走在其中時，除了拍下眼前的景色，也可以留一點時間，單純聽聽風穿過竹林的聲音。",
        paragraphs: [
          "先走走經典的嵐山竹林小徑與渡月橋，之後的節奏完全交給你：接著前往今早在酒店決定好的嵐山自選景點慢慢探索；又或者逛到覺得差不多、想提前休息的話，隨時都可以直接搭車回酒店放低戰利品、小休一會。"
        ],
        missionTitle: "沉浸式小任務 — 「嵐山雙重收集」",
        missionSteps: [
          "用耳朵記住竹林：走到竹林小徑裡相對安靜的一段時，找個不擋路的小角落停下來閉眼 15 秒，專心聽清楚冬風穿過竹葉的聲音。",
          "專屬你的嵐山畫面：無論是在渡月橋河岸，還是你今早自己挑中的秘密去處，拍下一張讓你覺得「這就是我想要的京都」的畫面。"
        ],
        nextHint: "回到酒店稍作休息後，無論今晚想去岩館或只想休息，隨時都可以翻開下一張（或直接跳到今晚最後一張卡）。"
      },
      {
        id: "d7-c3",
        num: "03",
        timing: "Evening Bonus · 京都抱石（Optional・自由選擇）",
        title: "Evening Chalk: A Bonus Kyoto Climbing Adventure",
        isOptional: true,
        confirmPrompt: "今晚還有精神和興致，想不想看看這兩間風格不同的京都岩館？（不去也完全沒問題！）",
        washiNote:
          "這裡替你準備了兩間性格不同的京都岩館：一間是剛開幕不久的寬敞新場，另一間則藏在四條鬧市裡、步行即可到達。完全按今晚的體力、腳踝狀態與心情決定；想留在酒店好好休息一樣很棒！",
        bullets: [
          "🌟 選項 A（策劃人私心推薦）· クライミングパーク LUCLU 京都店：2026 年 9 月才全新開幕的寬敞新岩館（靠近東寺一帶，週一營業至 22:00；年底 12/28 建議出發前先看 Google Maps 確認營業時間）。",
          "🚶 選項 B（步行可達・輕鬆流汗）· Climbing Gym ADSUMMUM 新京極店：就在四條／新京極一帶（京都市中京區中筋町 490 京極72ビル 3F），散步走路就能輕鬆抵達；場地小巧、屬單一區域定線配置，不想搭車時很方便。"
        ],
        maps: [
          { label: "LUCLU 京都店（新場推薦）", url: "https://www.google.com/maps/search/?api=1&query=Climbing+Park+LUCLU+Kyoto&query_place_id=ChIJLzfJBgAHAWARqP-q733jeYs" },
          { label: "ADSUMMUM 新京極店（步行可達）", url: "https://www.google.com/maps/search/?api=1&query=Climbing+Gym+ADSUMMUM+%E4%BA%AC%E9%83%BD%E5%B8%82%E4%B8%AD%E4%BA%AC%E5%8C%BA%E4%B8%AD%E7%AD%8B%E7%94%BA490" }
        ],
        missionTitle: "如果今晚決定去爬 — 「大阪 vs. 京都的岩壁筆記」（完全可跳過）",
        missionSteps: [
          "先好好熱身、戴好護踝，按身體舒服的節奏試爬幾條不同角度的路線，感受京都和大阪岩館的定線風格。",
          "爬完收工後，在回程路上或四條一帶找頓暖呼呼的晚餐；也可以打開「命運美食卡」交給命運！"
        ],
        nextHint: "無論今晚有沒有去抱石，吃過晚餐回到房間洗好澡，都可以翻開最後一張睡前卡。"
      },
      {
        id: "d7-c4",
        num: "04",
        timing: "After Your Bath",
        title: "Three-Line Postcard from Kyoto",
        isBedtime: true,
        confirmPrompt: "洗好熱水澡、身體暖呼呼的，準備好替京都的第二天寫張三行明信片了嗎？",
        quoteBox: "Quiet bamboo in the morning, and perhaps a little chalk on your hands by night—what a lovely day at your own pace.",
        paragraphs: [
          "01 — Three-Line Postcard（京都三行明信片）",
          "打開 iPhone 備忘錄，假裝寫一張不用寄出的明信片給某個人（或此刻的自己），只用三句話總結今天的京都："
        ],
        bullets: [
          "第一行：白天在嵐山最喜歡的一個畫面或聲音",
          "第二行：如果今晚有去岩館，記下岩壁上最過癮的一刻；如果沒有，就寫下今天另一個喜歡的片刻",
          "第三行：想到明天已是日本最後一個完整白天，心裡飄過的第一個念頭"
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        extraNote:
          "02 — Prepare for Tomorrow（明天是日本最後一個完整白天！）\n明天沒有早起鬧鐘，可以安心睡到自然醒！醒來後有迎風穿梭水岸的愜意單車／散步時光，下午再去一座飄著茶香的古鎮慢慢散步。",
        bedtimeChecklist: [
          { id: "d7-p1", label: "準備明天好走又防風保暖的衣服：保暖外套、圍巾、手套、暖包", icon: "scarf" },
          { id: "d7-p2", label: "整理明天背包：充好電的 Kobo、行動電源、水樽", icon: "book" },
          { id: "d7-p3", label: "如果明天想踩單車，確認 Bike Share Service App 保持登入狀態", icon: "bike" },
          { id: "d7-p4", label: "把鬧鐘關掉，安心享受日本最後一個完整清晨的自然醒", icon: "moon" }
        ],
        closingMessage:
          "上午跟著自己挑選的路線走進嵐山，晚上再看心情與體力決定要不要和京都的岩壁相見。一天有探索，也有喘息；動與靜之間，剛好留有自己的空間。Goodnight, little traveller. 🍊",
        nextHint: "今日卡組已全部完成。明天清晨醒來後，隨時回來開啟 Day 8。"
      }
    ]
  },

  // ===================== DAY 8 =====================
  {
    day: 8,
    date: "12月29日（二）",
    shortDate: "12/29",
    unlockAt: "2026-12-29T00:00:00+09:00",
    lockedHint: "12/29 00:00 JST 解鎖",
    title: "River Wheels & Uji Tea: 鴨川微風與宇治慢讀",
    lockedTitle: "第八頁 · 河岸與茶香",
    quote: "Follow the river at your own pace, then let green tea and quiet pages slow down the afternoon.",
    story:
      "這是日本之旅最後一個完整的白天，沒有鬧鐘，也不需要趕著出門。早上睡到自然醒，可以選擇沿鴨川踩單車吹吹冬日微風（Optional），也可以散步、找間咖啡店坐坐。遇到想吃的店就隨心停下來。回酒店休息過後，再搭電車到宇治，在古老建築、茶香與書頁之間，慢慢度過午後。",
    photo: "./assets/days/day8.jpg",
    photoCaption: "宇治 · 河畔現刷無糖抹茶與慢讀午後",
    areaTag: "京都・鴨川／宇治",
    weather: [
      { label: "京都市下京區", url: "https://tenki.jp/forecast/6/29/6110/26106/" },
      { label: "京都府宇治市", url: "https://tenki.jp/forecast/6/29/6110/26204/" }
    ],
    cards: [
      {
        id: "d8-c1",
        num: "01",
        timing: "Morning · 自然醒・鴨川單車與沿途隨心食",
        title: "Kamo River Wheels & Spontaneous Bites",
        unlockAt: "2026-12-29T00:00:00+09:00",
        confirmPrompt: "早安，睡飽了嗎？準備好解鎖京都的河岸微風與無拘無束的覓食早晨了嗎？",
        washiNote:
          "鴨川是京都日常風景的一部分：清澈河水、石板跳石、岸邊散步的人，還有偶爾掠過水面的白鷺。沿著河岸慢慢踩單車或散步，都可以用最舒服的速度感受京都的冬日清晨。",
        paragraphs: [
          "睡醒整理好之後，如果想用單車探索京都（Optional），可以打開手機裡的 Bike Share Service App，在附近找一輛 CLEW 電動單車，沿著鴨川河畔自由騎行。",
          "如果今天不想踩單車，也可以沿河散步、找間咖啡店坐坐，或直接按自己的心情開始早上。無論用哪種方式，今天都沒有指定餐廳——經過任何感興趣的小店、麵包店或食堂，想吃東西就隨時停下來，完全跟隨你的胃口和直覺走。"
        ],
        maps: [
          { label: "鴨川河畔", url: "https://www.google.com/maps/search/?api=1&query=%E9%B4%A8%E5%B7%9D+%E4%BA%AC%E9%83%BD" }
        ],
        missionTitle: "沉浸式小任務 — 「河岸慢速探索者」",
        missionSteps: [
          "如果選擇踩單車（Optional）：沿著鴨川騎行時，找一處視野開闊的橋邊或河岸停下來一會，看看水面上休息的水鳥和對岸低矮的京都屋頂。",
          "實現「沿途想食嘢就食」的自由法則——不論踩車或散步，挑一間今天只因為「路過覺得好吸引」而走進去的店，替這次隨心停靠拍張照。",
          "逛夠之後返回酒店小休，放鬆雙腿再準備下午的行程（若有踩單車，記得先到附近 CLEW 站點還車）。"
        ],
        nextHint: "早上的河岸探索告一段落、回酒店小休完畢，準備背上 Kobo 出發迎接下午的茶香小鎮時，就可以翻開下一張（CLEW 單車非開啟條件）。"
      },
      {
        id: "d8-c2",
        num: "02",
        timing: "Afternoon · 前往宇治",
        title: "Ten-Yen Reflections & Ancient Uji",
        confirmPrompt: "在酒店充好電、背上 Kobo 準備搭車往宇治出發了嗎？",
        washiNote:
          "距離京都市區約半小時車程的宇治，是日本知名的抹茶產地，也是古典文學《源氏物語》最後十帖的舞台。比起京都市中心的熱鬧，這裡多了一份靜水深流的書卷氣與古雅味道。",
        paragraphs: [
          "從祗園四條站搭京阪電車南下（於中書島轉乘京阪宇治線，終點站即達京阪宇治站），出站跨過宇治橋就是充滿茶香的老街。",
          "下午推薦你好好走訪世界遺產「平等院」——經典的「鳳凰堂」倒映在阿字池水面上，優雅得像一幅對稱的水墨畫。逛完後也可以沿著宇治川河岸、中之島公園與宇治表參道老街慢慢散步，感受古鎮冬日的清幽。"
        ],
        maps: [
          { label: "京阪宇治站", url: "https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%98%AA%E5%AE%87%E6%B2%BB%E9%A7%85" },
          { label: "平等院", url: "https://www.google.com/maps/search/?api=1&query=%E5%B9%B3%E7%AD%89%E9%99%A2+%E5%AE%87%E6%B2%BB" }
        ],
        missionTitle: "沉浸式小任務 — 「硬幣裡的千年風景」",
        missionSteps: [
          "走到平等院鳳凰堂前，從銀包裡摸出一枚 ¥10 硬幣——把硬幣背面舉起來對準眼前的建築，親眼核對一下這個每天在銀包裡見到的經典圖案！",
          "順著宇治川河畔與茶香飄散的宇治表參道慢慢走一圈，替這座安靜的小鎮留下幾張屬於你的冬日畫面。"
        ],
        nextHint: "看完古老建築與河岸風景，開始想找個地方坐下來喝杯現刷抹茶、翻開 Kobo 慢讀時，再翻開下一張。"
      },
      {
        id: "d8-c3",
        num: "03",
        timing: "Late Afternoon in Uji · 宇治抹茶與 Kobo 慢讀",
        title: "Whisked Matcha & Quiet Pages by the River",
        confirmPrompt: "空氣裡是不是已經飄滿烘焙茶葉與現刷抹茶的香氣了？",
        washiNote:
          "宇治川清澈的水與當地氣候，孕育出享負盛名的宇治茶。走到宇治表參道或河畔茶舖，可以看看茶師如何用茶筅刷出一碗細緻的抹茶；入口先是微苦，隨後慢慢回甘，是很適合留給午後的一段茶香時光。",
        missionTitle: "沉浸式小任務 — 「宇治川畔的 30 分鐘閱讀儀式」",
        missionSteps: [
          "在宇治老街或宇治川河邊，挑一間合眼緣的茶舖坐下，點一碗道地的現刷無糖純抹茶（不加糖最能喝出茶葉原本的香氣；如果想帶點宇治茶葉回香港當手信，也可以順道逛逛）。",
          "拿出背包裡的 Kobo，把手機調成靜音放在一旁——給自己一段不被打擾的 20–30 分鐘慢讀時光，配著窗外的冬日河景與茶香，把這趟旅程最後一個午後過得從容又安靜。"
        ],
        nextHint: "喝完抹茶、收好 Kobo，準備離開宇治時，請打開 04 卡（裡面藏著策劃人留給你的一封神祕信封 ✉️）。"
      },
      {
        id: "day8_bonus_dropoff",
        num: "04",
        isOptional: true,
        sealedTiming: "Leaving Uji · 準備離開宇治時開啟",
        sealedTitle: "✉️ A Secret Challenge：策劃人的回程挑戰書",
        timing: "Return to Kyoto · 火焰挑戰已接招 🔥",
        title: "The Blind Drop-Off：京阪線盲盒丟包小挑戰",
        confirmPrompt:
          "這是我偷偷留給你的回程挑戰。你可以選擇不開啟，直接跳去 05 睡前卡——but you will never know what the challenge is. 👀\nBut if you open it, you have to accept the challenge! 🔥",
        acceptedBanner: "🔥 CHALLENGE ACCEPTED · 火焰火漆已解封！",
        washiNote:
          "就知道你一定忍不住點開哈哈！怕你在宇治喝完抹茶還有點精力過剩，策劃人偷偷準備了一個向 DoDo Men 致敬的「京阪線盲盒丟包計劃」——既然已經打破火漆接招，就來場靠自己找回酒店的京都小冒險吧！",
        missionTitle: "🎲 挑戰規則（The Blind Drop-Off）",
        missionSteps: [
          "離開宇治，在「中書島」轉搭京阪本線（往出町柳方向）的普通（黑）或準急（藍）列車。",
          "聽到車內廣播「伏見稻荷（Fushimi-Inari）」關門發車後，先不要偷看路線圖，按下下方按鈕抽出你的神秘下車倒數（防呆：如果不小心搭到不停小站的特急或急行，不用抽，直接在「祇園四條的前一站」提早下車就開局！）。",
          "數到指定站數立刻下車、踏出車站閘口，把手機封印進背包最底層。",
          "挑戰規則：不准開 Google Maps、不准再搭任何電車或地鐵！只能靠雙腳、京都市巴士、京都棋盤格路牌，或開口問友善路人，憑自己本事找回四條／烏丸的酒店。"
        ],
        blindDropoff: {
          kicker: "KEIHAN BLIND DROP-OFF",
          heading: "伏見稻荷發車後，按這裡盲抽下車倒數",
          sub: "（畫面不顯示站名以保留神秘感，可重新抽取）",
          buttonLabel: "🎲 抽出我的丟包站數",
          redrawLabel: "🎲 重新抽取一次",
          spoilerTitle: "🏠 回到酒店了！揭曉剛才被丟包在哪裡",
          lots: [
            {
              stops: 2,
              command: "伏見稻荷後，再過 2 個站下車！",
              hint: "不准偷查路線圖！數完第 2 站立刻下車、收起手機，開局！",
              station: "東福寺站",
              distance: "約 3.0 km · ★★★",
              note: "步行約 40 分鐘／市巴士約 15–20 分鐘。抽中終極 Boss 還自己摸回四條烏丸，正式認證京都人體 GPS 🏆"
            },
            {
              stops: 3,
              command: "伏見稻荷後，再過 3 個站下車！",
              hint: "不准偷查路線圖！數完第 3 站立刻下車、收起手機，開局！",
              station: "七條站",
              distance: "約 2.0 km · ★★☆",
              note: "步行約 25–30 分鐘／市巴士約 10–15 分鐘。黃金難度！沿鴨川北上散步最舒服。"
            },
            {
              stops: 4,
              command: "伏見稻荷後，再過 4 個站下車！",
              hint: "不准偷查路線圖！數完第 4 站立刻下車、收起手機，開局！",
              station: "清水五條站",
              distance: "約 1.5 km · ★☆☆",
              note: "步行約 20 分鐘。運氣不錯抽中輕鬆版，順路吹吹冬日鴨川晚風剛剛好！"
            }
          ]
        },
        jpCards: [
          {
            buttonLabel: "問路：四條烏丸往哪走？",
            title: "救命問路卡 · 問四條烏丸方向",
            jp: "すみません、\n四条烏丸は どっちですか？",
            romaji: "Sumimasen, Shijō-Karasuma wa docchi desu ka?",
            zh: "不好意思，請問「四條烏丸」往哪邊走？（如果真的忘記怎麼念，破例允許你只打開這張日文卡給路人看，但絕不能偷瞄地圖喔！）"
          },
          {
            buttonLabel: "問公車：這班有去四條烏丸嗎？",
            title: "救命問路卡 · 問公車是否到四條烏丸",
            jp: "すみません、このバスは\n四条烏丸に 行きますか？",
            romaji: "Sumimasen, kono basu wa Shijō-Karasuma ni ikimasu ka?",
            zh: "不好意思，請問這班公車有去「四條烏丸」嗎？（破例允許你只打開這張日文卡給司機或路人看！）"
          }
        ],
        extraNote:
          "🤍 安全與無壓力退場鍵：雖然拆封前說了「打開就要接招」哈哈，但這始終是 100% 自由參加的彩蛋任務！如果回到市區已超過 17:00 天色全黑、寒風太冷、腳踝微痠，或走超過 40 分鐘覺得累了，隨時跳過、拿出手機開地圖或直接坐到祇園四條吃晚餐都完全沒問題——旅程好玩最重要。",
        nextHint: "回到四條／烏丸吃過晚餐、洗好熱水澡準備收拾行李前，再翻開今晚最後一張 05 睡前卡。"
      },
      {
        id: "d8-c4",
        num: "05",
        timing: "After Your Bath · 回程執篋最終回",
        title: "One Thing to Keep & Packing for the Final Day",
        isBedtime: true,
        confirmPrompt: "洗好熱水澡、整個人暖呼呼的，準備好替日本最後一晚收起心底的珍藏，並整理行李箱了嗎？",
        quoteBox: "Some moments don't fit inside a suitcase, yet they are the heaviest and warmest things we carry home.",
        paragraphs: [
          "01 — One Thing to Keep（想帶走的感覺）",
          "今晚是日本之旅的最後一個夜晚。打開 iPhone 備忘錄：如果只能把今天的某個片刻或某種感覺裝進行李箱帶回香港——可能是鴨川吹過耳邊的冬風、那枚 ¥10 硬幣對上鳳凰堂的瞬間，或是茶香與書頁交織的安靜——你會選哪一秒？",
          "02 — Pack Up & Prepare for Tomorrow（明天是最後一天囉！）",
          "今晚就不賣關子啦——明天早上的目的地，是「清水寺」和周邊的「二年坂（二寧坂）」。",
          "策劃人私心推薦你早一點出發，因為一到 08:00 左右，就會有一車接一車的旅遊巴抵達，整條街很快就會塞滿人潮，少了一份清水寺原本該有的寧靜。我會建議大概 07:00 或再早一點起床出發（偷偷告訴你，我兩年前去的時候就是 06:00 起身的）。我特別喜歡二年坂那一帶，石板路配著木造老建築非常古色古香，趁人少的時候慢慢走，真的舒服很多。",
          "不過，這趟旅程始終是屬於你的假期——明天到底幾點起床，完全交由你自己決定，按今晚的身體狀態設鬧鐘就好！"
        ],
        diaryNote:
          "小備忘：這裡只是一個輕鬆的小靈感。如果今晚有很多畫面想記下來，隨時可以打開 iPhone 備忘錄自由寫一整篇屬於你的今日日記，完全不必受限於這個小題目。",
        bedtimeChecklist: [
          { id: "d8-p1", label: "今晚先把大件行李箱全部收妥：明天出門前「必須先辦理退房並寄放行李」，逛完只會回來取行李直接去機場，不會再進房間囉！", icon: "bag" },
          { id: "d8-p2", label: "核對液體／手信位與隨身規定：護照、行動電源（Power Bank）必須放手提行李，大於 100ml 液體放寄艙行李", icon: "passport" },
          { id: "d8-p3", label: "準備明天好走又保暖的鞋子與衣服（清晨京都氣溫偏低，加上石板坡道散步）", icon: "clothes" },
          { id: "d8-p4", label: "確認 UO689 登機資訊、Apple Wallet 餘額與行動電源充飽電，並自己決定明早鬧鐘時間（想看無人古都可挑戰 06:30–07:00）", icon: "moon" }
        ],
        closingMessage:
          "從鴨川岸邊的微風、宇治的古老風景，到一碗抹茶與幾頁書——日本最後一個完整白天，就這樣在舒服的節奏裡慢慢展開，也慢慢收藏起來。One final morning in Kyoto awaits. Goodnight, little traveller. 🍊",
        nextHint: "今日卡組已全部完成。明天起床辦好退房、寄放好行李後，隨時回來開啟旅程最終章 Day 9。"
      }
    ]
  },

  // ===================== DAY 9 =====================
  {
    day: 9,
    date: "12月30日（三）",
    shortDate: "12/30",
    unlockAt: "2026-12-30T00:00:00+09:00",
    lockedHint: "12/30 00:00 JST 解鎖最終章",
    title: "Quiet Stones & The Flight Home: 古都晨光與帶著橘光回家",
    lockedTitle: "第九頁 · 古都晨光與歸程",
    quote: "One final morning in ancient streets, one last look from the clouds.",
    story:
      "九天旅程來到最後一頁。早上先退房寄放行李，趁古都尚未熱鬧起來，沿著石板路走過清水寺與二年坂，替京都留下一段安靜的晨光。午後帶著行李往機場方向移動，途中在臨空城 Outlet 留一點時間逛逛；最後登上 UO689 回程航班，重讀九天前那個自己寫下的信，把這趟旅程好好收進心裡。",
    photo: "./assets/days/day9.jpg",
    photoCaption: "二年坂 · 清晨無人石板路與古都木造屋簷",
    areaTag: "京都・東山／臨空城／關西機場",
    weather: [
      { label: "京都市東山區", url: "https://tenki.jp/forecast/6/29/6110/26105/" },
      { label: "大阪府泉佐野市（臨空城・機場）", url: "https://tenki.jp/forecast/6/30/6200/27213/" }
    ],
    cards: [
      {
        id: "d9-c1",
        num: "01",
        timing: "Morning · 退房寄放行李後・清水寺與二年坂",
        title: "Quiet Stone Steps & Antique Eaves",
        unlockAt: "2026-12-30T00:00:00+09:00",
        confirmPrompt: "已經辦好退房、把大件行李寄放在酒店，準備走進京都最後一個早晨了嗎？",
        washiNote:
          "建於西元 778 年的清水寺每天清晨 06:00 開門；山腳下的二年坂（二寧坂）保留著江戶至大正時期的木造町家與石板坡道。在早上 08:00 大批旅遊巴抵達前走過，就能遇上最安靜的街道與晨光落在瓦片上的細節。",
        paragraphs: [
          "無論你昨晚最後替自己設了幾點的鬧鐘，現在就按你最舒服的步調，出發前往清水寺與二年坂吧！",
          "散步與時間小提醒：策劃人以前在清水寺與二年坂這一帶慢慢走看，不知不覺就逛了大約 3 小時，記得預留充裕時間慢慢欣賞，逛完後直接回酒店取行李往機場方向出發（不再回房休息）。清晨的石板坡道與台階氣溫較低，慢慢走、留意腳下就好；若想吃頓溫暖的清晨早餐，也可以打開「旅途小幫手 → 獨遊餐廳清單」篩選「清水寺・二年坂清晨」。"
        ],
        maps: [
          { label: "清水寺", url: "https://www.google.com/maps/search/?api=1&query=%E6%B8%85%E6%B0%B4%E5%AF%BA+%E4%BA%AC%E9%83%BD" },
          { label: "二年坂（二寧坂）", url: "https://www.google.com/maps/search/?api=1&query=%E4%BA%8C%E5%B9%B4%E5%9D%82+%E4%BA%AC%E9%83%BD" }
        ],
        missionTitle: "沉浸式小任務 — 「清晨古都的兩格底片」",
        missionSteps: [
          "站在清水寺的木造舞台或山坡上俯瞰清晨甦醒的京都市景，停下來深呼吸 15 秒，把這口清冽的京都早晨空氣記在心裡。",
          "沿著古色古香的二年坂慢慢往下走，拍下一段沒有擁擠人潮、只有木頭屋簷與石板路延伸的安靜畫面。"
        ],
        nextHint: "告別清水寺與二年坂、回酒店取回行李箱，正式踏上前往機場方向的電車／巴士時，再翻開下一張。"
      },
      {
        id: "d9-c2",
        num: "02",
        timing: "Afternoon · 取回行李往機場・臨空城 Outlet",
        title: "One Last Treasure Hunt by the Bay",
        confirmPrompt: "已經拉著行李箱離開京都、往大阪灣海邊的方向前進了嗎？",
        washiNote:
          "位於關西機場對岸的臨空城 Outlet（Rinku Premium Outlets），距離機場只有一站之隔，車程約 5 分鐘。園區面向大阪灣，適合在登機前留一段時間輕鬆逛逛。",
        bullets: [
          "交通與寄放行李：從京都站搭乘 JR 關空特急 HARUKA 或經大阪轉乘前往臨空城站（Rinku-Town Station）。抵達後記得先把大件行李箱鎖進車站或 Outlet 服務中心的投幣式儲物櫃，雙手空出來逛街才最輕鬆！",
          "⏰ 12/30 年末提早關門提醒：今天是 12 月 30 日，臨空城 Outlet 全館提早於 19:00 關門（營業時間 10:00–19:00）。你的回程航班 UO689 將於 20:15 起飛，建議最遲於起飛前 2 至 2.5 小時（約 17:45–18:15）動身往關西機場辦理託運與安檢，別逛到忘記時間喔！"
        ],
        maps: [
          { label: "京都站", url: "https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E9%83%BD%E9%A7%85" },
          { label: "臨空城站 Rinku-Town", url: "https://www.google.com/maps/search/?api=1&query=%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E3%82%BF%E3%82%A6%E3%83%B3%E9%A7%85" },
          { label: "臨空城 Outlet", url: "https://www.google.com/maps/search/?api=1&query=Rinku+Premium+Outlets" }
        ],
        missionTitle: "沉浸式小任務 — 「上機前的最後一件小確幸」",
        missionSteps: [
          "在海風吹拂的園區裡隨意逛逛，替自己挑一件「帶回香港每次用到都會想起這趟旅行」的小物，或者在臨走前再吃一頓清爽合胃口的日本料理（記得留一點行李箱空間把新戰利品塞進去！）。"
        ],
        nextHint: "領回行李箱、跨過聯絡橋抵達關西國際機場，順利辦完登機託運並坐在登機閘口前時，再翻開下一張。"
      },
      {
        id: "d9-c3",
        num: "03",
        timing: "At the Boarding Gate · 關西機場登機前（UO689 20:15→23:55）",
        title: "Full Suitcase, Lighter Heart",
        confirmPrompt: "行李已經順利託運、過完安檢坐在登機閘口前，準備好跟日本說再見了嗎？",
        washiNote:
          "建在大阪灣人工島上的關西國際機場，是許多關西旅程的起點，也是這次故事的終點。站在大片玻璃幕牆前，看著停機坪與遠處海面，九天走過的城市、遇見的人與沿途風景，也許會在這一刻慢慢浮現。",
        paragraphs: [
          "辛苦啦！最需要動腦筋的交通、退房、搬行李和託運全都順利完成了（航班 UO689，20:15 KIX 起飛 → 23:55 抵港）。",
          "趁登機前還有點空檔，把銀包裡剩下的零錢在自動販賣機或免稅店換成喜歡的小零食或無糖茶飲吧（手機裡的 ICOCA 餘額不用急著退，留著當作下次再來日本的理由就好）。"
        ],
        maps: [
          { label: "關西國際機場 KIX", url: "https://www.google.com/maps/search/?api=1&query=%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF" }
        ],
        missionTitle: "沉浸式小任務 — 「出發前 vs. 歸程前」",
        missionSteps: [
          "打開手機相簿，滑到最前面找出 12 月 22 日那天你在香港機場登機前拍下的第一張照片；現在，在關西機場的登機閘口窗前，替自己拍下這趟旅程的最後一張窗景。",
          "把兩張照片放在一起看一看——九天前的那份期待，現在已經變成滿滿一相簿的真實故事了。"
        ],
        nextHint: "登上飛機、繫好安全帶，等飛機順利起飛進入平穩飛行後，再翻開這趟旅程最特別的一張卡。"
      },
      {
        id: "d9-c4",
        num: "04",
        timing: "On the Flight Home · 回程機上・重讀 Day 1 的信",
        title: "A Letter from Nine Days Ago",
        confirmPrompt: "飛機已經離開地面、飛在雲層之上了嗎？現在，請打開 iPhone 備忘錄把九天前留給自己的信拿出來吧。",
        quoteBox: "The girl who boarded the plane nine days ago had no idea what was waiting for her.",
        paragraphs: [
          "01 — Re-read Your Day 1 Letter（重讀九天前的那封信）",
          "還記得 12 月 22 日在飛往大阪的機艙裡，你寫在 iPhone 備忘錄給九日後自己的那封信嗎？現在打開那則備忘錄，把當時寫下的每一句話、還有那句「如果九日後的我仍然有點迷惘，我希望你記得＿＿＿。」安靜地重讀一遍。",
          "02 — Write Back to Her（給九天前那個自己的回信）",
          "讀完之後，在 iPhone 備忘錄裡寫幾句話回覆九天前的自己吧——告訴她這九天你真的做到了甚麼：你看過浮在海面上的舟屋、在山谷裡找過故事、品嚐過和牛壽喜燒、穿越過四千五百年前的金字塔、在溫泉裡好好喘息過、在神戶港看過聖誕煙花、在陌生岩館裡爬過牆，也在京都的河風、竹林與抹茶香裡安靜讀過書。",
          "03 — A Whisper to Next Year（如果還有時間，跟明年的自己說說話）",
          "算一算，明天就是除夕，轉眼就要踏入新的一年了。如果這趟回程飛行還有多餘的時間、你剛好也有心情，不妨在最後順便在備忘錄跟明年的自己說幾句話——無論是對新一年的小小期許、想從這趟旅行帶進日常的節奏，還是只想祝未來的自己繼續自在快樂，都留給她吧。"
        ],
        diaryNote:
          "小備忘：想寫多長都可以，哪怕只是簡短的一句「謝謝你當時勇敢出發」，就已經足夠有力量。",
        nextHint: "飛機平安降落香港、領回行李重新踏上熟悉的土地時，翻開最後一張終章卡，為這本九日漫遊日誌正式合上書頁。"
      },
      {
        id: "d9-c5",
        num: "05",
        timing: "Epilogue · Welcome Home",
        title: "The Journey Ends, The Glow Stays",
        isBedtime: true,
        isLetter: true,
        confirmPrompt: "雙腳已經平安回到香港，準備好替《橘光關西・九日漫遊日誌》畫上溫柔的句點了嗎？",
        quoteBox: "You didn't have to prove anything. You just went, saw, felt, and came back whole.",
        paragraphs: [
          "歡迎回家。",
          "過去這九天，你沒有把旅行變成另一份需要交成績表的工作——你按自己的節奏睡到自然醒、吃喜歡的壽司、吹過海邊與鴨川的冬風、在異國岩館留下手印，也偶爾鼓起勇氣跟陌生人搭話。",
          "希望這九日留給你的，不只是手機相簿裡的照片與行李箱裡的戰利品，還有那份「原來我一個人也可以把日子過得這麼自在」的底氣。",
          "這本《橘光關西・九日漫遊日誌》裡所有的卡片，都會安靜地留在這裡；以後在香港某個覺得生活有點重複的夜晚，隨時可以再打開來翻一翻。",
          "今晚回家洗個熱水澡，早點鑽進自己熟悉的被窩裡好好睡一覺吧。"
        ],
        closingMessage:
          "九天前，你帶著一點猶豫踏出第一步；九天後，你帶著一整片關西的橘光平安回家。謝謝你讓這本小日誌陪你走過這段路。Welcome home, little traveller. 🍊",
        nextHint: "九日漫遊日誌已全部封存完成 ✦ 歡迎回家。"
      }
    ]
  }
];

// 8 張《What Should I Eat Today? — 命運美食卡》（可放回重洗）
window.FOOD_ORACLE_CARDS = [
  {
    id: "fo-01",
    num: "01",
    title: "Let AI Decide",
    subtitle: "把選擇交給 AI 推薦",
    color: "peach",
    body: "打開 ChatGPT 或 Gemini，貼上底下已替你準備好的一鍵指令模板（自動納入你的飲食規則：0 糖／不吃炸物／不吃湯飯／一人友善），讓 AI 推薦 3 間附近餐廳，再憑直覺選一間出發！",
    widget: "ai-prompt",
    promptText:
      "我現在一個人在日本關西旅行（請幫我根據我目前所在區域推薦）。請推薦 3 間附近高評分、對一人獨食友善（有吧台席或單人席佳）的餐廳。飲食條件：絕對無糖（飲料只喝無糖茶或代糖）、不吃炸物（不要串炸／天婦羅／炸豬排）、不吃茶泡飯或湯飯，很喜歡壽司、刺身、烤魚、烏龍麵、蕎麥麵或清爽和食。請附上日文店名、必點鹹食、大概預算與是否需要預約。"
  },
  {
    id: "fo-02",
    num: "02",
    title: "Google Maps Roulette",
    subtitle: "盲點地圖輪盤",
    color: "sky",
    body: "打開 Google Maps，搜尋附近餐廳。先不要偷看星數與評分，閉上眼睛滑一下再隨機點一個結果——只要符合你的飲食要求（無糖、非炸物主力、非湯飯），就勇敢走進去吧！"
  },
  {
    id: "fo-03",
    num: "03",
    title: "The Dice Journey",
    subtitle: "擲骰子決定第幾間",
    color: "matcha",
    body: "擲一次內建虛擬骰子，決定要走過多少間合眼緣又符合飲食要求的餐廳，然後走進最後那一間。例如擲出 4，就散步經過前 3 間、走進第 4 間！",
    widget: "dice"
  },
  {
    id: "fo-04",
    num: "04",
    title: "Ask a Local",
    subtitle: "請當地人私心帶路",
    color: "sakura",
    body: "找一位看起來友善不忙碌的當地人，問對方：「如果你今晚自己出去吃飯，你會去哪裡？」然後走進對方推薦的地方！",
    widget: "jp-card",
    jpCard: {
      buttonLabel: "展開大字日文提問卡",
      title: "請當地人推薦今晚一個人吃飯的店",
      jp: "すみません！もし今夜ひとりで外食するなら、\nこの近くで一番おすすめのお店はどこですか？",
      romaji: "Sumimasen! Moshi konya hitori de gaishoku suru nara, kono chikaku de ichiban osusume no omise wa doko desu ka?",
      zh: "不好意思！如果你今晚自己一個人出去吃飯，這附近你最推薦哪一間店呢？"
    }
  },
  {
    id: "fo-05",
    num: "05",
    title: "Random Station",
    subtitle: "隨機走去下一個車站",
    color: "sky",
    body: "在附近鐵路／地鐵站中隨機選一個步行可達（或一站距離）的車站，往那個站周邊的小巷走走，找一間第一眼吸引你的合適餐廳。"
  },
  {
    id: "fo-06",
    num: "06",
    title: "The 20-Minute Rule",
    subtitle: "關掉評價，散步二十分鐘",
    color: "matcha",
    body: "暫時不打開任何餐廳搜尋 App。按下下方 20 分鐘計時器，順著街頭香氣自由散步，在時間結束前選一間符合飲食要求、自己真正想推門進去的店。",
    widget: "timer"
  },
  {
    id: "fo-07",
    num: "07",
    title: "The Local Signal",
    subtitle: "觀察在地人的秘密暗號",
    color: "peach",
    body: "不用開口問人，只靠雙眼觀察——從窗外偷看一間店裡幾乎都是當地居民或下班族、氣氛輕鬆，而且有符合你飲食要求料理的餐廳，跟著在地人坐上吧檯吧。"
  },
  {
    id: "fo-08",
    num: "08",
    title: "The Free-Form Picnic",
    subtitle: "百貨地下美食街／超市自由野餐",
    color: "sakura",
    body: "今天不一定要進餐廳——走進附近的百貨公司地下美食街（デパ地下）或大型超市，自由挑選幾款清爽的刺身、壽司、烤魚與無糖茶飲，帶到公園、河邊或回酒店房間慢慢享受！"
  }
];

// 旅途小幫手（Travel Kit）靜態資料（簡化 5 項：獨遊餐廳、官方鐵路圖、日文隨身卡、天氣預報、重要資訊）
window.TRAVEL_KIT_DATA = {
  railwayMaps: [
    {
      title: "Osaka Metro 官方全線路線圖（PDF）",
      desc: "大阪地鐵全線官方路線圖，適合先打開存檔或離線放大查看。",
      tag: "大阪地鐵",
      url: "https://subway.osakametro.co.jp/guide/page/osakametro_routemap_d/routemap_2025.pdf"
    },
    {
      title: "Osaka Metro 官方互動路線圖（網頁版）",
      desc: "可點選車站編號查詢出口與轉乘路線。",
      tag: "大阪地鐵",
      url: "https://subway.osakametro.co.jp/en/guide/routemap.php"
    },
    {
      title: "JR West 大阪地區官方鐵路圖（PDF）",
      desc: "涵蓋大阪環狀線、關空快速及與私鐵／地鐵轉乘站。",
      tag: "JR 西日本",
      url: "https://www.westjr.co.jp/global/en/timetable/pdf/map_osaka.pdf"
    },
    {
      title: "JR West 京都地區官方鐵路圖（PDF）",
      desc: "涵蓋京都站、伏見稻荷、嵐山、宇治與京阪／阪急轉乘一目了然。",
      tag: "京都鐵路",
      url: "https://www.westjr.co.jp/global/en/timetable/pdf/map_kyoto.pdf"
    },
    {
      title: "京都市交通局 地鐵＆巴士官方路線圖",
      desc: "烏丸線、東西線與京都市區主要景點路線圖。",
      tag: "京都地鐵",
      url: "https://www2.city.kyoto.lg.jp/kotsu/webguide/en/comm/routemap.html"
    },
    {
      title: "JR West 關西近畿廣域路線圖（PDF）",
      desc: "跨大阪、神戶、京都、臨空城與關西機場全區總覽。",
      tag: "關西跨城",
      url: "https://www.westjr.co.jp/global/en/timetable/pdf/ubn_en.pdf"
    }
  ],
  phraseCategories: [
    {
      category: "點餐與飲食需求（直接展示給店員看）",
      cards: [
        {
          id: "jp-coke-zero",
          label: "請問有沒有無糖可樂？",
          jp: "すみません、ゼロカロリーのコーラ（無糖コーラ）はありますか？",
          romaji: "Sumimasen, zero-karorī no kōra wa arimasu ka?",
          zh: "不好意思，請問這裡有沒有無糖可樂？"
        },
        {
          id: "jp-no-mayo",
          label: "麻煩請走沙律醬",
          jp: "すみません、マヨネーズ抜きでお願いします。",
          romaji: "Sumimasen, mayonēzu nuki de onegaishimasu.",
          zh: "不好意思，麻煩請不要加沙律醬／蛋黃醬。"
        },
        {
          id: "jp-sushi-rec",
          label: "請店員推薦招牌菜或套餐",
          jp: "すみません、このお店で一番おすすめのメニューかセットはどれですか？",
          romaji: "Sumimasen, kono omise de ichiban osusume no menyū ka setto wa dore desu ka?",
          zh: "不好意思，請問這間店最推薦哪一道料理或套餐呢？"
        },
        {
          id: "jp-oracle-local",
          label: "美食卡 04｜請推薦今晚一人外食好店",
          jp: "すみません！もし今夜ひとりで外食するなら、\nこの近くで一番おすすめのお店はどこですか？",
          romaji: "Sumimasen! Moshi konya hitori de gaishoku suru nara, kono chikaku de ichiban osusume no omise wa doko desu ka?",
          zh: "不好意思！如果你今晚自己一人外食，這附近最推薦哪一家店？"
        }
      ]
    }
  ],
  importantInfo: [
    {
      title: "住宿落腳區域（詳細地址與訂單請查手機離線截圖）",
      items: [
        "大阪住宿（12/22–12/27，共 5 晚）：北濱／淀屋橋一帶（近京阪本線及堺筋線北濱站，往日本橋、難波及直達京都都很方便）。",
        "京都住宿（12/27–12/30，共 3 晚）：四條／烏丸一帶（近四條站、烏丸站及祗園四條站，往伏見稻荷、嵐山與宇治交通順暢）。"
      ]
    },
    {
      title: "航班備忘（香港快運 HK Express）",
      items: [
        "去程 Day 1（12/22 二）：UO686 · 08:30 香港 HKG → 13:05 關西 KIX",
        "回程 Day 9（12/30 三）：UO689 · 20:15 關西 KIX → 23:55 香港 HKG（建議最遲 17:45–18:15 動身赴機場）"
      ]
    },
    {
      title: "緊急聯絡電話",
      items: [
        "日本報警：110 ｜ 日本救護車／火警：119",
        "JNTO 日本旅遊局 24 小時多語言熱線（支援中文）：050-3816-2787",
        "香港入境事務處「協助在外香港居民小組」24 小時熱線：+852 1868",
        "旅遊保險緊急支援電話：請查閱出發前存於手機相簿的保單離線截圖。"
      ]
    },
    {
      title: "旅途安心備忘",
      items: [
        "身體與腳踝第一：覺得腳踝微痠或累了，馬上坐下來喝杯熱茶或無罪惡感搭的士。",
        "所有個人日記與書信請安心寫在 iPhone 備忘錄（Notes），本網站不會上傳任何私人資料。"
      ]
    }
  ]
};

// =========================================================================
// 專屬每日紀念郵戳設定（依該日旅程主題設計，未蓋章前於收藏簿保持神秘不劇透）
// =========================================================================
window.DAILY_STAMPS = {
  day0: {
    key: "day0",
    code: "DAY 0",
    date: "PRE-FLIGHT",
    title: "行前整備完成",
    enLabel: "READY TO FLY",
    ceremonySubtitle: "嘩！竟然真係全部執齊晒！你今日已經暫時進化成 30% J 人，值得獎勵自己一杯無糖可樂 🥤",
    memoryNote: "必需品一一打勾完畢，行李箱已進入起飛待機模式。",
    color: "#52799E"
  },
  day1: {
    key: "day1",
    code: "DAY 1",
    date: "2026 · 12.22",
    title: "啟程大阪",
    enLabel: "FIRST STEP",
    ceremonySubtitle: "穿過雲層降落關西，把第一個未知街角交給陌生人的靈感，晚安 🍊",
    memoryNote: "UO686 抵達大阪 · 第一刻日本與陌生人推薦的街角。",
    color: "#D9755B"
  },
  day2: {
    key: "day2",
    code: "DAY 2",
    date: "2026 · 12.23",
    title: "海之京都",
    enLabel: "INE & MIYAMA",
    ceremonySubtitle: "從清晨的海灣舟屋到冬日茅草山村，窗外每一幀都收進手帳裡了。",
    memoryNote: "伊根灣舟屋 · 天橋立松林 · 美山茅草屋之里。",
    color: "#4F7CA6"
  },
  day3: {
    key: "day3",
    code: "DAY 3",
    date: "2026 · 12.24",
    title: "平安夜驚喜",
    enLabel: "XMAS EVE",
    ceremonySubtitle: "和牛壽喜燒、穿越時空的冒險、暖湯與黑貓光影市集，最圓滿的平安夜 🎄",
    memoryNote: "北堀江壽喜燒 · 神秘冒險與溫泉 · 梅田聖誕市集。",
    color: "#C45D63"
  },
  day4: {
    key: "day4",
    code: "DAY 4",
    date: "2026 · 12.25",
    title: "神戶聖誕夜",
    enLabel: "KOBE HARBOUR",
    ceremonySubtitle: "把神戶港塔、無人機星海與冬夜煙花，都留在這枚港灣郵戳裡 ✨",
    memoryNote: "神戶海港 · 聖誕無人機與港邊煙花紀念照。",
    color: "#4B6D9A"
  },
  day5: {
    key: "day5",
    code: "DAY 5",
    date: "2026 · 12.26",
    title: "岩壁與漫步",
    enLabel: "CHALK & STROLL",
    ceremonySubtitle: "木津市場鮮味、森之宮岩壁上的粉筆痕與心齋橋晚風，大阪畢業快樂！",
    memoryNote: "木津市場 · Climbing Bum 大阪 · 心齋橋扭蛋散步。",
    color: "#CC6A4B"
  },
  day6: {
    key: "day6",
    code: "DAY 6",
    date: "2026 · 12.27",
    title: "朱紅古都",
    enLabel: "FUSHIMI INARI",
    ceremonySubtitle: "跨城來到京都，走過連綿的朱紅千本鳥居與古都燈火。",
    memoryNote: "京阪轉場京都 · 伏見稻荷大社千本鳥居。",
    color: "#C84E3B"
  },
  day7: {
    key: "day7",
    code: "DAY 7",
    date: "2026 · 12.28",
    title: "嵐山竹風",
    enLabel: "BAMBOO WIND",
    ceremonySubtitle: "自然醒後的嵐山竹林、渡月橋微風與自己編排的慢活午後。",
    memoryNote: "嵐山竹林小徑 · 渡月橋與自由探索時光。",
    color: "#5F8362"
  },
  day8: {
    key: "day8",
    code: "DAY 8",
    date: "2026 · 12.29",
    title: "宇治茶韻",
    enLabel: "MATCHA & PAGES",
    ceremonySubtitle: "鴨川晨光、平等院十円硬幣、現刷無糖純抹茶與 Kobo 慢讀午後 🍵",
    memoryNote: "宇治平等院 · 現刷抹茶 · 河畔慢讀時光。",
    color: "#4E7858"
  },
  day9: {
    key: "day9",
    code: "DAY 9",
    date: "2026 · 12.30",
    title: "滿載橘光",
    enLabel: "WELCOME HOME",
    ceremonySubtitle: "清晨清水寺與二年坂、臨空城最後尋寶，帶著九日橘光平安返港 🍊",
    memoryNote: "清晨清水寺與二年坂 · 臨空城 · UO689 回程書信。",
    color: "#D46949"
  }
};

// =========================================================================
// 手帳互動彩蛋與幽默微語句（全數經策劃人拍板確認）
// =========================================================================
window.EASTER_EGGS = {
  postmarkWhispers: [
    "你係咪手痕乜都篤下？放心，呢度冇隱藏加插 05:00 起身行程 🍊",
    "行到腳仔軟就坐低飲杯熱茶，或者豪氣搭的士，策劃人批咗！",
    "俾你發現咗呢張悄悄話紙條！順便溫柔提醒：記得飲水同保護好隻腳踝呀 🤍",
    "偷偷講你知：呢九日你最大嘅任務就係食好啲、行慢啲、開心啲。"
  ],
  lockedTapTeases: [
    "篤多兩下都唔會提早解鎖㗎 😂 保持神祕感呀嘛！",
    "呢度有人想偷睇劇透呀 🚓"
  ],
  oracleIndecisiveToast: "喂，抽咗三次都唔揀，其實你個心入面已經想食邊間啦係咪？跟直覺去啦！😂",
  timerStartToast: "開始漫遊！唔准邊行邊睇 Tabelog 評分，用個鼻同直覺揀店 👃✨",
  nightOwlMessage: "🌙 日本已經深夜啦！快啲放低手機訓覺，聽日仲有好多靚景同好嘢食等住你！",
  finalPageNote: "Final Page · 把九日的橘光裝進行李箱帶回香港 🍊",
  allStampsDiploma: {
    badge: "🏆 關西獨遊畢業小徽章 · 9 / 9",
    title: "正式頒發《P 人成功存活 J 人精密行程九日榮譽證書》🏆",
    body: "九日八夜、大阪神戶京都九枚專屬郵戳全數集齊！感謝呢九日好好照顧自己、自在又勇敢漫遊嘅你 🍊"
  }
};

// =========================================================================
// 拆信封／點撕和紙膠帶封條（神祕驚喜卡片專屬）與拍立得背面悄悄話
// =========================================================================
window.SURPRISE_SEAL_CARDS = {
  "d2-c1": {
    tapeText: "TAP TO PEEL · 輕點撕開和紙封條",
    buttonText: "✂️ 撕開和紙封條，揭曉神秘目的地"
  },
  "d3-c2": {
    tapeText: "XMAS EVE GIFT 01 · 輕點撕開",
    buttonText: "🎁 撕開和紙封條，揭曉平安夜驚喜一"
  },
  "d3-c3": {
    tapeText: "XMAS EVE GIFT 02 · 輕點撕開",
    buttonText: "✨ 撕開和紙封條，揭曉平安夜驚喜二"
  },
  "day8_bonus_dropoff": {
    style: "cartoon-fire",
    kicker: "🔥 SEALED WITH FIRE · 打破火漆前請先看清楚",
    tapeText: "SEALED CHALLENGE · 輕點點燃卡通火漆",
    buttonText: "🔥 點擊點燃卡通火漆・我接受挑戰！",
    peelingText: "🔥 噗呼——！卡通火焰火漆爆開解封中⋯",
    declineText: "先忍住不開，保留神秘感（跳去 05）"
  }
};

// 臨時罷工開關（Option A 手動開關：設為 false 即可 1 秒無痛恢復原本橘貓與正常倒數）
window.TEMP_MAINE_COON_STRIKE = {
  enabled: true,
  image: "./assets/countdown-mainecoon.jpg",
  cornerHint: "點一下緬因貓 💤",
  cornerHintTouched: "罷工瞓覺中 💤",
  caption: "緬因貓罷工瞓覺中",
  tag: "罷工中 💤",
  speaker: "🐱 緬因貓（合埋眼）：",
  reply: "係你話俾我聽你生日之前我係唔會做野既",
  lockBadge: "倒數系統罷工中",
  lockKicker: "On Strike · Zzz",
  lockHeadline: "跟住緬因貓一齊罷工中 💤",
  lockFooter: "✈️ 紙飛機都跟住罷工瞓覺中 · 點一下緬因貓睇佢講咩"
};

window.POLAROID_BACKS = {
  1: "歡迎降落關西！今日唔使趕、唔使證明啲咩，行到邊食到邊就係最好嘅行程 🍊",
  2: "辛苦你今日咁早起身 🙇🏻‍♀️ 望住窗外嘅海灣、舟屋同山村，希望呢幅風景夠晒補償你嘅被窩！",
  3: "平安夜快樂 🎄 呢張相背後藏住一句：今日所有安排都係送俾你嘅禮物，完全唔使有壓力，放心享受就好。",
  4: "神戶港海邊風大又凍，記得拉好外套、捏熱暖包！煙花綻放嗰十秒，好好記喺眼底 ✨",
  5: "爬完牆記得拉筋、飲多杯水同錫住隻腳踝！無論今晚有冇約到岩友，你已經超級犀利 🧗‍♀️",
  6: "歡迎嚟到京都！朱紅鳥居唔使一定要行到山頂，行到你覺得剛剛好、心裡平靜嗰一刻就可以轉身 ⛩️",
  7: "今日係屬於你嘅自然醒慢活日 🎋 唔使趕景點，喺竹林同渡月橋吹陣風發下呆已經滿分。",
  8: "飲啖現刷無糖抹茶、開本 Kobo 慢慢睇書 🍵 呢個午後嘅時間完全屬於你，手機開勿擾最爽！",
  9: "最後一頁啦 🍊 行完清晨清水寺、去埋臨空城最後尋寶，帶住九日嘅橘光同回憶平安返香港！"
};



