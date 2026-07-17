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
  latitude: 23.5787816,
  longitude: 120.5570154,
  addressText: "嘉義縣梅山鄉（梅山市區東側、台3線旁山坡）",
  googleMapsDir:
    "https://www.google.com/maps/dir/?api=1&destination=23.5787816,120.5570154&destination_place_id=&travelmode=driving",
  googleMapsPlace: "https://www.google.com/maps/search/?api=1&query=%E6%A2%85%E5%B1%B1%E5%85%AC%E5%9C%92+%E5%98%89%E7%BE%A9%E7%B8%A3%E6%A2%85%E5%B1%B1%E9%84%89",
  appleMapsDir: "https://maps.apple.com/?daddr=23.5787816,120.5570154&q=%E6%A2%85%E5%B1%B1%E5%85%AC%E5%9C%92",
  googleEmbed:
    "https://maps.google.com/maps?q=%E6%A2%85%E5%B1%B1%E5%85%AC%E5%9C%92%20%E5%98%89%E7%BE%A9%E7%B8%A3%E6%A2%85%E5%B1%B1%E9%84%89&z=16&hl=zh-TW&output=embed",
} as const;

export const NAV = [
  { href: "/today/", label: "今日狀況" },
  { href: "/map/", label: "園區地圖" },
  { href: "/parking/", label: "停車攻略" },
  { href: "/transportation/", label: "交通方式" },
  { href: "/walking-routes/", label: "步行路線" },
  { href: "/photo-spots/", label: "拍照點" },
  { href: "/plum-blossom/", label: "梅花攻略" },
  { href: "/phoenix-flower/", label: "鳳凰花" },
  { href: "/facilities/", label: "設施資訊" },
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
    imageAlt: "鳳凰木枝頭盛開的橘紅色鳳凰花與羽狀綠葉",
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
    imageAlt: "梅山公園梅林中白色梅花特寫，背景為藍天與虛化枝條",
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
    imageAlt: "從梅山公園瞭望台俯瞰梅山市區、梅林與遠方山巒",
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
    imageAlt: "梅山現代文學步道入口石碑，黑色石板上刻有作家介紹金字",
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
