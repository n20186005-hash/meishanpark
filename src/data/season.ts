/**
 * 季節、氣候常態與裝備資料
 * ------------------------------------------------------------------
 * 這一檔的數字都是「區域參考值」，來源與說明寫在 CLIMATE_META。
 * 用途：
 *   - 季度遊覽策略表（SEASON_STRATEGY）
 *   - 12 個月快速對照表（MONTH_GUIDE）
 *   - 30 年氣候常態（CLIMATE_NORMALS）
 *   - 裝備清單（GEAR_CHECKLIST）與雨天備案（RAIN_PLAYBOOK）
 */

export const CLIMATE_META = {
  station: "嘉義氣象站",
  stationEn: "Chiayi Weather Station",
  period: "1991–2020 年",
  stationNote:
    "嘉義氣象站位於平地（海拔約 26 公尺），本表作為嘉義地區的區域氣候參考。梅山公園位於淺山丘陵的東側山坡，實際氣溫通常略低於平地、午後對流與雲霧更明顯，山區體感請以現場與即時預報為準。",
  sourceName: "交通部中央氣象署",
  sourceNameEn: "Central Weather Administration, Taiwan",
  sourceUrl: "https://www.cwa.gov.tw/",
} as const;

export interface ClimateRow {
  month: number;
  label: string;
  meanTemp: number;
  rainfall: number;
  rainDays: number;
  sunshine: number;
}

/** 嘉義氣象站 1991–2020 年常年值 */
export const CLIMATE_NORMALS: ClimateRow[] = [
  { month: 1, label: "1月", meanTemp: 17.1, rainfall: 36, rainDays: 5.9, sunshine: 165.1 },
  { month: 2, label: "2月", meanTemp: 17.6, rainfall: 61, rainDays: 7.3, sunshine: 147.4 },
  { month: 3, label: "3月", meanTemp: 19.7, rainfall: 83, rainDays: 8.2, sunshine: 155.2 },
  { month: 4, label: "4月", meanTemp: 23.0, rainfall: 113, rainDays: 9.3, sunshine: 165.8 },
  { month: 5, label: "5月", meanTemp: 25.9, rainfall: 202, rainDays: 11.1, sunshine: 175.5 },
  { month: 6, label: "6月", meanTemp: 27.6, rainfall: 387, rainDays: 14.2, sunshine: 182.4 },
  { month: 7, label: "7月", meanTemp: 28.3, rainfall: 362, rainDays: 14.7, sunshine: 196.6 },
  { month: 8, label: "8月", meanTemp: 27.8, rainfall: 417, rainDays: 15.9, sunshine: 176.9 },
  { month: 9, label: "9月", meanTemp: 26.8, rainfall: 201, rainDays: 10.8, sunshine: 172.1 },
  { month: 10, label: "10月", meanTemp: 24.4, rainfall: 46, rainDays: 4.1, sunshine: 177.4 },
  { month: 11, label: "11月", meanTemp: 21.6, rainfall: 28, rainDays: 3.2, sunshine: 157.8 },
  { month: 12, label: "12月", meanTemp: 18.3, rainfall: 27, rainDays: 4.1, sunshine: 163.2 },
];

export const CLIMATE_SUMMARY = {
  meanTemp: 23.2,
  rainfall: 1960,
  rainDays: 108.8,
  sunshine: 2035.4,
  /** 以月雨量定義的雨季（≥200mm） */
  wetSeason: "5–9 月",
  drySeason: "10–12 月與 1–3 月",
} as const;

/* ------------------------------------------------------------------ */
/* 季度遊覽策略表                                                       */
/* ------------------------------------------------------------------ */
export interface SeasonStrategy {
  id: string;
  name: string;
  months: string;
  /** 表格用：該季月均溫區間 */
  tempRange: string;
  /** 表格用：該季月雨量區間 */
  rainRange: string;
  /** 表格用：人潮一句話 */
  crowdShort: string;
  climate: string;
  bloom: string;
  crowd: string;
  bestTime: string;
  gear: string;
  risks: string;
  verdict: string;
}

export const SEASON_STRATEGY: SeasonStrategy[] = [
  {
    id: "spring",
    name: "春季",
    months: "3–5 月",
    tempRange: "19.7–25.9°C",
    rainRange: "83→202 mm",
    crowdShort: "中等，連假偏高",
    climate: "月均溫 19.7–25.9°C，雨量由 83mm 快速增加到 202mm，5 月起進入梅雨前哨。",
    bloom: "青梅結果、杜鵑與新綠；4 月下旬起螢火蟲進入主要發生期。",
    crowd: "中等，清明與勞動節連假人潮明顯。",
    bestTime: "上午 08:00–11:00；春季光線柔和，適合拍梅林與新葉。",
    gear: "薄長袖、薄外套、摺傘或輕便雨衣、防蚊液、抓地力好的鞋。",
    risks: "梅雨鋒面帶來連續降雨、午後雷陣雨、落雷；雨後石階與木棧道濕滑。",
    verdict: "氣溫最舒服的一段時間，但午後降雨機率高。建議上午走完主要路線，午後安排市區或室內行程。",
  },
  {
    id: "summer",
    name: "夏季",
    months: "6–8 月",
    tempRange: "27.6–28.3°C",
    rainRange: "362–417 mm",
    crowdShort: "偏少",
    climate: "月均溫 27.6–28.3°C，是全年降雨最集中的季節（月雨量 362–417mm），颱風與西南氣流影響明顯。",
    bloom: "鳳凰木 5 月下旬至 7 月盛開，園區以濃密樹蔭為主景。",
    crowd: "偏少，多數旅客避開正午高溫。",
    bestTime: "06:30–09:30 或 16:00–18:00；正午務必避開無遮蔽的階梯段。",
    gear: "排汗衣、寬簷帽、太陽眼鏡、1 公升以上飲水、防蚊液、雨具。",
    risks: "高溫中暑、午後雷陣雨與落雷、颱風、蛇與蜂類活動旺盛。",
    verdict: "適合清晨或傍晚的短程散步。建議縮短停留時間、提高補水頻率，遇雷聲請立即離開空曠處與稜線。",
  },
  {
    id: "autumn",
    name: "秋季",
    months: "9–11 月",
    tempRange: "26.8→21.6°C",
    rainRange: "201→28 mm",
    crowdShort: "中等偏高",
    climate: "月均溫 26.8→21.6°C。9 月仍有 201mm 雨量與颱風風險，10–11 月轉為乾爽（46mm、28mm）。",
    bloom: "綠意與開始轉色的樹冠，11 月起冬候鳥陸續抵達。",
    crowd: "中等偏高，10–11 月是氣候最穩定的出遊期。",
    bestTime: "幾乎全時段都適合；10–11 月上午與黃昏視野最佳。",
    gear: "短袖加薄外套的洋蔥式穿法，10 月以後早晚偏涼。",
    risks: "秋颱與外圍環流、東北季風起風、日夜溫差大。",
    verdict: "全年綜合評價最高的一段時間：雨少、氣溫舒適、能見度好，適合安排完整路線與拍照行程。",
  },
  {
    id: "winter",
    name: "冬季",
    months: "12–2 月",
    tempRange: "17.1–18.3°C",
    rainRange: "27–61 mm",
    crowdShort: "花季為全年高峰",
    climate: "月均溫 17.1–18.3°C，是全年最乾的季節（月雨量 27–61mm）；山區清晨氣溫明顯更低。",
    bloom: "梅花為主景，花期約 12 月下旬至 1 月；園區另有聖誕紅等冬季植栽點綴。",
    crowd: "梅花季與元旦、春節連假為全年高峰，可能實施交通管制。",
    bestTime: "07:00–10:00；清晨光線與霧氣讓梅林層次最好，也避開車潮。",
    gear: "保暖外套、圍巾、毛帽；清晨山區低溫，手套與保暖襪也實用。",
    risks: "低溫、濃霧造成能見度下降、路面濕滑；花季假日停車位難尋。",
    verdict: "一年一度的賞梅季節。務必提早出發（建議 08:00 前抵達），並以即時花況與交通公告決定行程。",
  },
];

/* ------------------------------------------------------------------ */
/* 12 個月快速對照表                                                    */
/* ------------------------------------------------------------------ */
export interface MonthGuide {
  month: number;
  label: string;
  highlight: string;
  advice: string;
}

export const MONTH_GUIDE: MonthGuide[] = [
  { month: 1, label: "1月", highlight: "梅花盛開期（依當年氣候前後移動）", advice: "全年人潮最多，建議 08:00 前抵達並先確認花況。" },
  { month: 2, label: "2月", highlight: "梅花尾聲、園區新芽萌發", advice: "春節連假車位緊張，可考慮徒步由市區步行入園。" },
  { month: 3, label: "3月", highlight: "杜鵑與新綠，氣溫轉暖", advice: "適合長路線；午後可能起霧，開車下山請減速。" },
  { month: 4, label: "4月", highlight: "青梅結果、螢火蟲開始出現", advice: "觀察螢火蟲請關閉手電筒與閃光燈，勿捕捉。" },
  { month: 5, label: "5月", highlight: "鳳凰花初綻、梅雨鋒面報到", advice: "雨具必備；午後雷陣雨頻繁，行程盡量上午完成。" },
  { month: 6, label: "6月", highlight: "鳳凰花盛開，樹屋平台最上相", advice: "高溫加上梅雨，注意補水與雨後濕滑。" },
  { month: 7, label: "7月", highlight: "鳳凰花、濃密樹蔭", advice: "僅建議清晨或傍晚前往；留意颱風動態。" },
  { month: 8, label: "8月", highlight: "綠蔭與午後對流", advice: "颱風與雷陣雨最頻繁，出發前確認天氣與道路狀況。" },
  { month: 9, label: "9月", highlight: "秋意初現，視野轉清", advice: "仍有颱風風險；雨後石階與鵝卵石步道特別滑。" },
  { month: 10, label: "10月", highlight: "乾爽舒適、能見度最佳", advice: "全年最推薦的月份之一，適合拍照與長路線。" },
  { month: 11, label: "11月", highlight: "涼爽宜人、冬候鳥報到", advice: "早晚溫差大，記得帶薄外套；適合賞鳥觀察。" },
  { month: 12, label: "12月", highlight: "梅花初綻、聖誕紅點綴", advice: "花況以 12 月下旬為觀察點，追花請看即時花況頁。" },
];

/* ------------------------------------------------------------------ */
/* 裝備與雨天備案                                                       */
/* ------------------------------------------------------------------ */
export const GEAR_CHECKLIST = [
  {
    title: "全年必備",
    items: [
      "抓地力好的運動鞋或健走鞋（園區多石階與木棧道）",
      "飲水：夏季每人每小時約 400–600ml，冬季也要補充",
      "小型雨具：摺傘或輕便雨衣，山區午後變化快",
      "手機與行動電源（山區無公共充電插座）",
      "個人常備藥品、簡易外傷包（OK 繃、防蚊液）",
    ],
  },
  {
    title: "季節加帶",
    items: [
      "夏季：寬簷帽、太陽眼鏡、排汗衣、防蚊液",
      "冬季：保暖外套、圍巾、毛帽、保暖襪",
      "螢火蟲季（4–5 月）：紅光手電筒（以紅玻璃紙包覆）、長袖長褲",
      "梅雨與颱風季：防水外套、背包防水套、備用衣物",
    ],
  },
  {
    title: "親子與長輩",
    items: [
      "嬰兒車：入口廣場與梅林下層鋪面可行，樹屋平台前有短階梯",
      "長輩：登山杖或摺疊手杖，並預留休息時間",
      "幼童：帽子、防蚊貼、替換衣物；避免在階梯段奔跑",
    ],
  },
] as const;

export const RAIN_PLAYBOOK = [
  {
    situation: "短暫陣雨（30 分鐘內）",
    options: [
      "先在入口廣場棚架、涼亭或樹屋平台下方等雨停，雨後光線反而通透",
      "雨具不足時改走入口段與梅林下層的平緩鋪面，縮短停留距離",
    ],
  },
  {
    situation: "連續降雨（半天以上）",
    options: [
      "改以梅山市區商圈為主：騎樓與店鋪可短暫避雨，用餐也方便",
      "往嘉義市區的博物館、觀光工廠類型室內景點（車程約 40–60 分鐘）",
      "山線鐵路沿線車站與老街類型行程，可室內外交替，較不受雨勢影響",
    ],
  },
  {
    situation: "颱風或豪雨特報",
    options: [
      "請直接取消山區行程；豪雨期間山區易有落石、倒樹與溪水暴漲",
      "以官方發布的停班停課、道路封閉與國家級警報為判斷依據，不要憑現場天氣自行判定安全",
    ],
  },
] as const;

export const WEATHER_WATCH = [
  "梅雨（5–6 月）與颱風（7–9 月）是全年降雨的主要來源，出發前先確認特報與警報狀態。",
  "午後雷陣雨多集中在 13:00–17:00，山稜與觀景平台是相對危險的位置。",
  "秋冬清晨容易起霧，能見度可能低於 200 公尺，開車下山請開頭燈並減速。",
  "山區氣溫通常比平地低 1–3°C，起風時體感更低，洋蔥式穿法最實用。",
  "聖嬰—南方振盪（ENSO）等大尺度海氣現象，會影響台灣梅雨與颱風季的整體活躍程度，可作為季節趨勢的宏觀參考；但單一園區仍以當日即時預報與現場天候為判斷依據。",
] as const;
