/**
 * 單景點 SEO 實體綁定配置（Entity Binding Configuration）
 * ------------------------------------------------------------------
 * 本站只服務一個地理實體：梅山公園。
 * 全站所有「實體字串」都必須從本檔取值，不要在頁面裡另外手寫一份，
 * 否則 Google 會把同一個景點視為多個實體（例如把 meishanpark.com 與公園拆開）。
 *
 * 使用方式：
 *   import { ENTITY } from "../data/seo";
 *   <title>{ENTITY.title}</title>
 *
 * 若要換成別的景點，只需改 ENTITY_VARS 這張表，其餘模版不用動。
 */
import { AUTHORITY_LINKS, PARK, RATING, SITE } from "./park";

/** ① 變數表：僅需替換這裡的值 */
export const ENTITY_VARS = {
  DOMAIN_NAME: "meishanpark.com",
  /** 景點官方全稱（Google 地圖與主管機關使用名稱） */
  ATTRACTION_FULL_NAME: PARK.name,
  /** 域名對應的常用俗稱 */
  ATTRACTION_SHORT_NAME: "梅山公園",
  /** 英文名（國際旅客與英文查詢用） */
  ATTRACTION_EN_NAME: PARK.englishName,
  /** 行政區完整寫法，用來與玉山國家公園的「梅山遊客中心」區隔 */
  ATTRACTION_QUALIFIED_NAME: PARK.fullName,
  /** 常用完整別名（省略「縣」），精確對應「嘉義梅山公園」這類高頻查詢 */
  ATTRACTION_COMMON_NAME: `${PARK.addressRegion.replace("縣", "")}${PARK.name}`,
  /** 建置年份：標題與描述自動帶入當前年度，避免「2026 花期」等內容過時 */
  CURRENT_YEAR: new Date().getFullYear(),
  CITY_NAME: PARK.addressLocality,
  CITY_EN_NAME: PARK.addressLocalityEn,
  CITY_LOWER: "梅山鄉",
  STATE_PROVINCE: PARK.addressRegion,
  STATE_EN_NAME: PARK.addressRegionEn,
  COUNTRY_NAME: PARK.country,
  COUNTRY_EN_NAME: PARK.countryEn,
  COUNTRY_CODE_2LETTER: PARK.countryCode,
  POSTAL_CODE: PARK.postalCode,
  STREET_ADDRESS: PARK.addressStreet,
  VILLAGE_NAME: PARK.addressVillage,
  PLUS_CODE: PARK.plusCode,
  LATITUDE: PARK.latitude,
  LONGITUDE: PARK.longitude,
  MAPS_SHARE_URL: PARK.googleMapsShare,
  MAPS_EMBED_SRC: PARK.googleEmbed,
  NEARBY_LANDMARK_1: "太平雲梯",
  NEARBY_LANDMARK_2: "梅山老街與市區商圈",
  NEARBY_LANDMARK_3: "東石漁人碼頭",
  GOVT_TOURISM_URL: AUTHORITY_LINKS[0].url,
  GOVT_TOURISM_NAME: AUTHORITY_LINKS[0].label,
  NATIONAL_TOURISM_URL: AUTHORITY_LINKS[1].url,
  RATING_VALUE: RATING.value,
  RATING_COUNT: RATING.reviewCount,
  RATING_SOURCE: RATING.sourceName,
} as const;

export type EntityVarKey = keyof typeof ENTITY_VARS;

/** ② 佔位符替換：把 {{VAR}} 換成變數表裡的值（找不到的變數原樣保留，方便除錯） */
export function bind(template: string): string {
  return template.replace(/\{\{([A-Z0-9_]+)\}\}/g, (match, key: string) =>
    key in ENTITY_VARS ? String(ENTITY_VARS[key as EntityVarKey]) : match,
  );
}

/**
 * ③ 模版：對應需求文件的五個區塊
 *    - schema / tdk / headings 為「字串或結構」模版
 *    - 其餘為正文語意綁定文案
 */
export const ENTITY_TEMPLATES = {
  /** 1. 結構化資料基本欄位 */
  schemaName: "{{ATTRACTION_FULL_NAME}}",
  schemaDescriptionZh:
    "{{ATTRACTION_FULL_NAME}}位於{{STATE_PROVINCE}}{{CITY_NAME}}（{{COUNTRY_NAME}}），是南台灣代表性賞梅景點，園內約三千株梅樹，並有現代文學步道、木棧道、樹屋平台與山頂瞭望台。",
  schemaDescriptionEn:
    "Comprehensive visitor guide to {{ATTRACTION_FULL_NAME}} ({{ATTRACTION_EN_NAME}}) in {{CITY_EN_NAME}}, {{STATE_EN_NAME}}, {{COUNTRY_EN_NAME}}.",

  /** 2. TDK 與 OG：以 Search Console 實際查詢字（梅山公園／停車場／地圖／花況）排序 */
  title: "{{ATTRACTION_COMMON_NAME}}｜{{CURRENT_YEAR}}花況、停車場、地圖與交通攻略",
  ogTitle:
    "{{ATTRACTION_COMMON_NAME}}（{{ATTRACTION_EN_NAME}}）｜{{CITY_NAME}}・{{STATE_PROVINCE}}旅遊指南",
  ogDescription:
    "Visitor guide to {{ATTRACTION_FULL_NAME}} ({{ATTRACTION_EN_NAME}}) in {{CITY_EN_NAME}}, {{STATE_EN_NAME}}, {{COUNTRY_EN_NAME}}: address, location map, nearby {{NEARBY_LANDMARK_1}}, and travel tips.",
  /** 首頁 meta description：依「查詢意圖」排列關鍵字，並補上實體、地址與行動誘因 */
  metaDescription:
    "{{ATTRACTION_COMMON_NAME}}完整攻略：{{CURRENT_YEAR}} 梅花花期與最新花況、停車場位置與花季管制、園區導覽地圖、自駕（梅山交流道）與公車交通、拍照機位，以及嘉義山線海線一日遊路線。園址 {{STREET_ADDRESS}}（{{POSTAL_CODE}} {{STATE_PROVINCE}}{{CITY_NAME}}），免門票、全天開放。",

  /** 3. 標題層級：About / Location / Landmarks / History */
  h2About: "About {{ATTRACTION_FULL_NAME}}（{{ATTRACTION_EN_NAME}}）",
  h2Location: "Location & How to Visit {{ATTRACTION_SHORT_NAME}} in {{CITY_NAME}}",
  h2Landmarks: "Landmarks & Attractions Around {{ATTRACTION_SHORT_NAME}}",
  h2History: "History & Significance of {{ATTRACTION_FULL_NAME}}",

  /** 4.1 首段等位聲明：把域名含義與官方全稱在語意上等同 */
  firstParagraph:
    "{{DOMAIN_NAME}} 這個域名對應的景點就是{{ATTRACTION_SHORT_NAME}}（官方全稱：{{ATTRACTION_QUALIFIED_NAME}}）。公園位於{{COUNTRY_NAME}}{{STATE_PROVINCE}}{{CITY_NAME}}市區東側的山坡，是旅客進入這個地區的主要入口與集散點。",
  firstParagraphEn:
    "Welcome to {{ATTRACTION_FULL_NAME}} ({{ATTRACTION_EN_NAME}}), widely recognized as the central {{ATTRACTION_SHORT_NAME}}. Located in the heart of {{CITY_EN_NAME}}, {{STATE_EN_NAME}}, {{COUNTRY_EN_NAME}}, this destination serves as a primary hub for travelers visiting the region.",

  /** 4.2 地理麵包屑與歸屬層級 */
  breadcrumbChain:
    "{{ATTRACTION_FULL_NAME}} → {{CITY_NAME}} → {{STATE_PROVINCE}} → {{COUNTRY_NAME}}",
  breadcrumbChainEn:
    "{{ATTRACTION_FULL_NAME}} → {{CITY_EN_NAME}} → {{STATE_EN_NAME}} → {{COUNTRY_EN_NAME}}（{{COUNTRY_CODE_2LETTER}} {{POSTAL_CODE}}）",

  /** 4.3 周邊語意集群 */
  nearbyStatement:
    "造訪{{ATTRACTION_FULL_NAME}}時，可以很容易順道安排周邊的歷史地標與景點，包括{{NEARBY_LANDMARK_1}}、{{NEARBY_LANDMARK_2}}，以及往海線延伸的{{NEARBY_LANDMARK_3}}。",

  /** 5. 權威外鏈文案 */
  authorityStatement:
    "官方公告與最新活動資訊，請以{{GOVT_TOURISM_NAME}}（{{STATE_PROVINCE}}官方觀光入口）等主管機關發布為準。",
  govtLinkLabel: "{{COUNTRY_NAME}}／{{STATE_PROVINCE}}官方觀光入口",

  /** 圖片 Alt 語意綁定 */
  heroAlt:
    "{{ATTRACTION_FULL_NAME}}－{{CITY_NAME}}{{COUNTRY_NAME}}山坡公園主視覺（梅花、步道與市區眺望）",
  locationMapTitle: "{{ATTRACTION_FULL_NAME}}位置地圖（{{STATE_PROVINCE}}{{CITY_NAME}}）",
  nearbyAlt: "{{NEARBY_LANDMARK_1}}，位於{{ATTRACTION_SHORT_NAME}}周邊",
} as const;

/** ④ 已綁定的成品字串：頁面直接使用，不要自己再組字串 */
export const ENTITY = Object.fromEntries(
  Object.entries(ENTITY_TEMPLATES).map(([key, value]) => [key, bind(value)]),
) as { [K in keyof typeof ENTITY_TEMPLATES]: string };

/** 周邊景點的一句話列表，供 FAQ 與正文引用 */
export const NEARBY_SENTENCE = "太平雲梯、梅山老街與市區商圈，以及往海線延伸的東石漁人碼頭";

/** 常見問題（單景點實體型 FAQ，同時輸出可見文字與 FAQPage 結構化資料） */
export const ENTITY_FAQS = [
  {
    q: "梅山公園在哪裡？",
    a: `梅山公園位於${PARK.country}${PARK.addressRegion}${PARK.addressLocality}，地址是${PARK.addressFull}（Google Plus Code：${PARK.plusCode}），就在台3線旁、梅山市區東側的山坡上。`,
  },
  {
    q: "梅山公園要門票嗎？可以免費參觀嗎？",
    a: "梅山公園是開放式公共空間，免費參觀，全天可進入；停車目前也不收費，花季臨時措施依現場公告為準。",
  },
  {
    q: "Meishan Park（梅山公園）和玉山國家公園的梅山遊客中心是同一個地方嗎？",
    a: "不是。本站介紹的梅山公園位於嘉義縣梅山鄉市區東側山坡（郵遞區號603）；玉山國家公園的梅山遊客中心位於高雄市桃源區，兩者相距甚遠，請以「嘉義縣梅山鄉梅山公園」導航。",
  },
  {
    q: "梅山公園的 Google 評分是幾分？",
    a: `依${RATING.sourceName}公開資料，梅山公園評價約 ${RATING.value}／5（${RATING.reviewCountText} 則評論），資料擷取於 ${RATING.capturedAtText}。評分來自使用者評論，會隨時間變動，僅供參考。`,
  },
  {
    q: "梅山公園走一圈要多久？",
    a: "標準路線走完梅林、現代文學步道、木棧道、樹屋平台與山頂瞭望台約60至90分鐘；只走梅林與下層平緩段約30至40分鐘。",
  },
  {
    q: "梅山公園有停車場嗎？",
    a: "有，主要停車空間在主入口旁（台3線側），汽車與機車分區停放，走到入口約1至3分鐘；花季假日容易滿位並可能實施交通管制，建議上午8點前抵達。",
  },
  {
    q: "梅山公園附近還有哪些景點？",
    a: `可以順遊${NEARBY_SENTENCE}。往山區可走162甲縣道接太平雲梯與太平老街；往海線可延伸東石漁人碼頭，作為嘉義山線加海線的一日行程。`,
  },
  {
    q: "梅山公園適合帶長輩或推嬰兒車嗎？",
    a: "入口廣場、停車區與梅林下層是平緩鋪面，輪椅與嬰兒車可通行，並有無障礙廁所；樹屋平台前有短階梯，山頂瞭望台為連續階梯、輪椅無法到達。帶長輩建議走30至40分鐘的輕鬆路線。",
  },
  {
    q: "梅山公園下雨還能去嗎？要帶傘嗎？",
    a: "可以，但建議改走入口與梅林下層的平緩鋪面路線，並避開雨後濕滑的木棧道與石階。山區午後對流發展快，建議上午出發；實際的帶傘建議與未來數日預報可看本頁的天氣區塊與「天氣與季節」頁。",
  },
  {
    q: "梅山公園什麼季節去最好？",
    a: "10–11 月與 1 月梅花季前的晴朗日最舒服。5–9 月是雨季（月雨量 200–420mm，午後雷陣雨與颱風為主），請走清晨或傍晚並備妥雨具；12 月下旬至 1 月是梅花季，5–6 月則有鳳凰花可看。",
  },
  {
    q: "梅山公園有廁所、餐廳、商店或停車場嗎？",
    a: "園內有兩處公廁（入口廣場旁含無障礙廁位、梅林下層各一處），停車以入口旁平面空間與市區路邊為主；園區內沒有常設餐廳與商店，用餐、購物、住宿、加油或充電都要回到梅山市區（步行約10分鐘）或竹崎、嘉義市區（車程20–60分鐘）。本站只整理機能類型，不推薦特定商家。",
  },
] as const;

export const SITE_META = {
  canonicalHome: SITE.domain,
  /** 預設社群分享圖 */
  defaultImage: "/images/hero-park-overview.jpg",
  imageWidth: 1600,
  imageHeight: 1200,
} as const;
