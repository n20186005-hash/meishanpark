export const SITE = {
  name: "嘉義梅山公園指南",
  shortName: "梅山公園",
  englishName: "Meishan Park Guide",
  domain: "https://meishanpark.com",
  tagline: "花況、停車、地圖與拍照路線，一次看懂梅山公園。",
} as const;

export const PARK = {
  name: "梅山公園",
  fullName: "嘉義縣梅山鄉梅山公園",
  englishName: "Meishan Park",
  latitude: 23.5787816,
  longitude: 120.5570154,
  addressText: "嘉義縣梅山鄉（梅山市區東側、台3線旁山坡）",
  /** Google 地圖顯示的完整通訊地址（2026-09-13 查核） */
  addressFull: "603 台灣嘉義縣梅山鄉梅南村梅仔山9-1號",
  addressStreet: "梅南村梅仔山9-1號",
  addressVillage: "梅南村",
  addressLocality: "梅山鄉",
  addressLocalityEn: "Meishan Township",
  addressRegion: "嘉義縣",
  addressRegionEn: "Chiayi County",
  postalCode: "603",
  country: "台灣",
  countryEn: "Taiwan",
  countryCode: "TW",
  /** Google Plus Code（對應上方經緯度） */
  plusCode: "HHH4+GR",
  googleMapsDir:
    "https://www.google.com/maps/dir/?api=1&destination=23.5787816,120.5570154&destination_place_id=&travelmode=driving",
  googleMapsPlace: "https://www.google.com/maps/search/?api=1&query=%E6%A2%85%E5%B1%B1%E5%85%AC%E5%9C%92+%E5%98%89%E7%BE%A9%E7%B8%A3%E6%A2%85%E5%B1%B1%E9%84%89",
  /** Google 地圖分享短連結（評分來源頁） */
  googleMapsShare: "https://maps.app.goo.gl/BJcMeAenZgj3B96g7",
  appleMapsDir: "https://maps.apple.com/?daddr=23.5787816,120.5570154&q=%E6%A2%85%E5%B1%B1%E5%85%AC%E5%9C%92",
  googleEmbed:
    "https://maps.google.com/maps?q=%E6%A2%85%E5%B1%B1%E5%85%AC%E5%9C%92%20%E5%98%89%E7%BE%A9%E7%B8%A3%E6%A2%85%E5%B1%B1%E9%84%89&z=16&hl=zh-TW&output=embed",
} as const;

/**
 * Google 地圖使用者評分與評論數（頁面上的評分一律從這裡取值，避免各頁數字不一致）。
 * 每次查核後更新 value / reviewCount / capturedAt 三處即可。
 */
export const RATING = {
  value: 4.1,
  reviewCount: 9797,
  reviewCountText: "9,797",
  /** 分數級距說明，用於說明「4.1 / 5」 */
  scaleMax: 5,
  sourceName: "Google 地圖",
  sourceNameEn: "Google Maps",
  sourceUrl: "https://maps.app.goo.gl/BJcMeAenZgj3B96g7",
  /** 資料擷取日期 ISO 格式 */
  capturedAt: "2026-10-10",
  /** 資料擷取日期（中文顯示） */
  capturedAtText: "2026年10月10日",
  /** 顯示用的一句話說明 */
  note: "評分與評論數為 Google 地圖使用者於 2026年10月10日 的公開資料，非本站評分；數字會隨時間變動。",
} as const;

/**
 * 內容複查日期。
 * 實際更新花況、交通、設施等資訊時「手動」改這裡，不要用建置時間自動產生：
 * 每次部署都變動 dateModified 會讓新鮮度訊號失去可信度。
 * 供結構化資料（WebPage／Article 的 dateModified）與頁面查核說明共用。
 */
export const CONTENT_META = {
  /** 內容最後複查日（ISO 8601） */
  reviewedAt: "2026-10-10",
  /** 同上，中文顯示用 */
  reviewedAtText: "2026年10月10日",
} as const;

/** 權威外部連結（E-E-A-T：政府／官方觀光資訊） */
export const AUTHORITY_LINKS = [
  {
    label: "嘉義縣文化觀光局",
    labelEn: "Chiayi County Culture and Tourism Bureau",
    url: "https://www.tbocc.gov.tw/",
    note: "嘉義縣官方觀光與活動公告",
  },
  {
    label: "交通部觀光署",
    labelEn: "Taiwan Tourism Administration",
    url: "https://www.taiwan.net.tw/",
    note: "國家級觀光資訊與旅遊服務",
  },
  {
    label: "梅山鄉公所",
    labelEn: "Meishan Township Office",
    url: "https://www.meishan.gov.tw/",
    note: "公園管理與地方公告",
  },
] as const;

export const NAV = [
  { href: "/today/", label: "今日狀況" },
  { href: "/weather/", label: "天氣季節" },
  { href: "/map/", label: "園區地圖" },
  { href: "/parking/", label: "停車攻略" },
  { href: "/transportation/", label: "交通方式" },
  { href: "/day-trip/", label: "嘉義一日遊" },
  { href: "/walking-routes/", label: "步行路線" },
  { href: "/photo-spots/", label: "拍照點" },
  { href: "/plum-blossom/", label: "梅花攻略" },
  { href: "/phoenix-flower/", label: "鳳凰花" },
  { href: "/facilities/", label: "設施資訊" },
  { href: "/services/", label: "周邊機能" },
  { href: "/nature/", label: "自然科普" },
  { href: "/accessibility/", label: "無障礙" },
  { href: "/faq/", label: "常見問題" },
  { href: "/about/", label: "關於本站" },
] as const;

export const VERIFICATION_LOG = [
  { date: "本月", text: "實地確認主要入口、主步道與公廁皆正常開放" },
  { date: "夏季", text: "更新遮蔭與休息點資訊，加上午後雷陣雨提醒" },
  { date: "6月", text: "鳳凰花花期結束，花況頁改為歷史紀錄模式" },
  { date: "5月", text: "鳳凰花盛開期間，假日上午人流偏多，更新機位建議" },
  { date: "春季", text: "春季複查：木棧道部分路段雨後濕滑，已加註提醒" },
  { date: "2月", text: "梅花花期結束，整理本季歷年花況紀錄" },
  { date: "1月", text: "花季假日停車區實施引導，實測停車場到入口步行時間" },
  { date: "1月", text: "梅花約五成開，更新賞梅路線與機位建議" },
  { date: "12月", text: "梅花初開，今日狀況切換為花季更新頻率" },
] as const;

export type PhotoSpot = {
  name: string;
  slug: string;
  season: string;
  bestTime: string;
  light: string;
  lens: string;
  crowd: string;
  walkFromEntrance: number;
  accessibility: string;
  image: string;
  imageAlt: string;
  description: string;
  backup: string;
};

export const PHOTO_SPOTS: PhotoSpot[] = [
  {
    name: "鳳凰木樹屋平台",
    slug: "phoenix-treehouse-platform",
    season: "5月至6月（鳳凰花季）",
    bestTime: "07:00–09:00",
    light: "上午側光，午後頂光偏硬",
    lens: "24mm、35mm、70mm",
    crowd: "花季假日高",
    walkFromEntrance: 8,
    accessibility: "需走階梯",
    image: "/images/phoenix-flower.jpg",
    imageAlt: "嘉義梅山公園鳳凰木枝頭盛開的橘紅色鳳凰花與羽狀綠葉",
    description:
      "樹屋平台環繞老鳳凰木而建，5月下旬至6月中旬花開時，橘紅色花冠與木棧平台同框，是全園辨識度最高的畫面。建議上午順光時拍攝，平台木欄杆可以當作前景線條。",
    backup: "人多時可退到平台下方的步道轉角，用70mm以上焦段仰拍樹冠。",
  },
  {
    name: "梅林主步道",
    slug: "plum-grove-walk",
    season: "12月下旬至1月（梅花季）",
    bestTime: "07:30–10:00",
    light: "清晨柔光，白花不易過曝",
    lens: "50mm、85mm、微距",
    crowd: "盛開週末非常高",
    walkFromEntrance: 3,
    accessibility: "入口段平緩，深處有階梯",
    image: "/images/plum-blossom-closeup.jpg",
    imageAlt: "嘉義梅山公園梅林中白色梅花特寫，背景為藍天與虛化枝條",
    description:
      "主入口進來即是梅林集中區，約三千株梅樹沿山坡展開。盛開時白花如雪，建議用中長焦壓縮花枝層次，或貼近單枝拍特寫。白色花瓣反光強，晴天中午容易過曝，清晨最穩。",
    backup: "人潮多時往梅林上層走，階梯上方的坡面視角人少且能俯拍花海。",
  },
  {
    name: "山頂瞭望台",
    slug: "summit-lookout",
    season: "全年（花季加分）",
    bestTime: "08:00–10:00、16:00 後",
    light: "上午拍市區順光，傍晚拍山景",
    lens: "16–35mm 廣角",
    crowd: "中",
    walkFromEntrance: 15,
    accessibility: "連續階梯，輪椅不可達",
    image: "/images/lookout-plum-season.jpg",
    imageAlt: "從嘉義梅山公園瞭望台俯瞰梅山市區、梅林與遠方山巒",
    description:
      "瞭望台可以一次收進梅林、梅山市區與阿里山方向群峰，現場設有群峰導覽解說圖，能對照大尖山、二尖山等山頭。廣角鏡由欄杆向下帶入梅林當前景，畫面層次最好。",
    backup: "瞭望台擁擠時，往下一層的觀景平台同樣能拍市區全景。",
  },
  {
    name: "現代文學步道",
    slug: "literary-trail",
    season: "全年",
    bestTime: "09:00–11:00（林蔭光斑）",
    light: "樹蔭散射光，陰天亦可拍",
    lens: "35mm、50mm",
    crowd: "低",
    walkFromEntrance: 6,
    accessibility: "緩坡與少量台階",
    image: "/images/literary-trail-monument.jpg",
    imageAlt: "嘉義梅山現代文學步道入口石碑，黑色石板上刻有作家介紹金字",
    description:
      "文學步道沿線設置嘉義在地作家的詩文石刻，入口的黑色石碑與梅花圖騰牆是代表畫面。石刻文字適合搭配淺景深拍局部，人像可以倚靠石碑側面的梅花裝飾牆。",
    backup: "沿線任一石刻都可替代，越往深處人越少。",
  },
] as const;

export type WalkingRoute = {
  name: string;
  slug: string;
  duration: string;
  distance: string;
  climb: string;
  stairs: string;
  stroller: string;
  toilets: string;
  rest: string;
  rainRisk: string;
  audience: string;
  color: string;
  stops: string[];
  description: string;
};

export const ROUTES: WalkingRoute[] = [
  {
    name: "輕鬆散步路線",
    slug: "easy",
    duration: "30–40 分鐘",
    distance: "約 1.2 公里",
    climb: "約 30 公尺",
    stairs: "低（約一成，可繞開多數連續階梯）",
    stroller: "入口至梅林下層可推嬰兒車，樹屋前一段需抬",
    toilets: "入口廁所、梅林下層廁所",
    rest: "入口廣場座椅、梅林涼亭",
    rainRisk: "低，主要走鋪面步道，雨後仍建議避開木棧道",
    audience: "長輩、親子、時間有限的旅客",
    color: "pine",
    stops: ["主入口", "梅林下層", "文學步道入口段", "樹屋平台外圍", "原路折返"],
    description:
      "以園區下半部的平緩鋪面為主，經過廁所、梅林下層與樹屋附近，把連續階梯減到最少。推車與輪椅可以完成大部分路段，適合帶長輩慢慢走。",
  },
  {
    name: "標準導覽路線",
    slug: "standard",
    duration: "60–90 分鐘",
    distance: "約 2.5 公里",
    climb: "約 90 公尺",
    stairs: "中（約三成，含瞭望台前連續階梯）",
    stroller: "不建議全程，瞭望台段無法通行",
    toilets: "入口廁所、梅林下層廁所",
    rest: "梅林涼亭、觀景平台座椅",
    rainRisk: "中，木棧道與階梯雨後濕滑",
    audience: "第一次到訪、想完整看完園區的旅客",
    color: "wood",
    stops: ["主入口", "梅林集中區", "現代文學步道", "木棧道", "樹屋平台", "山頂瞭望台", "觀景平台下山"],
    description:
      "第一次來建議走這條：梅林、文學步道、木棧道、樹屋平台與瞭望台一次走完。瞭望台前有連續階梯，走走停停約一個到一個半小時。",
  },
  {
    name: "攝影路線",
    slug: "photo",
    duration: "90–120 分鐘",
    distance: "約 3 公里（含折返）",
    climb: "約 100 公尺",
    stairs: "中高（依機位順序調整）",
    stroller: "不適合",
    toilets: "入口廁所、梅林下層廁所",
    rest: "各觀景平台",
    rainRisk: "中，清晨露水使木棧道濕滑",
    audience: "攝影愛好者、想拍完四大機位的旅客",
    color: "phoenix",
    stops: ["07:00 梅林主步道（晨光）", "08:00 樹屋平台（側光）", "09:30 瞭望台（市區順光）", "10:30 文學步道（林蔭光斑）"],
    description:
      "按光線排順序：清晨先拍梅林與樹屋平台的側光，上午拍瞭望台市區全景，最後回到文學步道拍林蔭。花季時人潮從9點開始湧入，前兩個機位務必趕早。",
  },
] as const;

export type NearbyAttraction = {
  name: string;
  nameEn?: string;
  /** 以梅山公園為中心的相對位置與車程 */
  drive: string;
  tags: string[];
  description: string;
  url?: string;
};

/**
 * 周邊順遊景點。前三項是與梅山公園同一條動線的核心地標，
 * 其餘為嘉義縣境內可延伸安排的濱海／山區景點。
 */
export const NEARBY_ATTRACTIONS: NearbyAttraction[] = [
  {
    name: "梅山老街與市區小吃",
    drive: "步行約 10 分鐘",
    tags: ["用餐", "伴手禮"],
    description:
      "公園步行約10分鐘可回到梅山市區，中山路一帶有在地小吃與梅子伴手禮，適合下山後用餐。",
  },
  {
    name: "梅山玉虛宮",
    drive: "步行約 10–12 分鐘（梅山市區）",
    tags: ["廟宇", "文化", "步行可達"],
    description:
      "梅山市區的信仰中心，主祀北極玄天上帝（地方稱「帝爺公」），相傳始於清乾隆二十二年（1757），是梅山舊稱「梅仔坑」聚落的發展核心之一。從公園下山步行約10分鐘可達，適合與老街小吃排在同一段動線。",
  },
  {
    name: "太平雲梯",
    drive: "自駕約 40 分鐘（149縣道轉162甲縣道）",
    tags: ["景觀", "半日行程"],
    description:
      "沿162甲縣道經著名的36彎上山，可達太平雲梯與太平老街。太平雲梯長約281公尺、海拔約1000公尺，是台灣海拔最高的景觀吊橋，適合與梅山公園串成半日到一日行程。",
  },
  {
    name: "瑞里・圓潭生態園區",
    drive: "自駕約 50 分鐘",
    tags: ["生態", "春季紫藤"],
    description: "往瑞里方向的山區景點，春季有紫藤與螢火蟲，與梅山公園同一條上山動線。",
  },
  {
    name: "東石漁人碼頭",
    nameEn: "Dongshi Fisherman's Wharf",
    drive: "自駕約 50–60 分鐘（台82線往西接台17線）",
    tags: ["濱海", "親子", "夕陽"],
    description:
      "嘉義東石鄉的濱海遊憩區，以漁港景觀、海鮮市集與落日聞名，設有親子戲水區與觀海步道。若上午走完梅山公園，下午可往西安排東石漁人碼頭看海、吃海產、看夕陽，是嘉義山線與海線的經典組合。",
    url: "https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD",
  },
] as const;
