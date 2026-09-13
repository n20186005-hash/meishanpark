/**
 * 天氣資料存取層（僅在伺服器端執行）
 * ------------------------------------------------------------------
 * 用途：提供園區所在位置的即時天氣與未來多日預報，並轉換成
 *      「要不要帶傘、步道會不會滑、該怎麼穿」的判斷建議。
 *
 * 快取策略（兩層，避免重複向上游取資料）：
 *   1. 邊緣快取：上游請求帶 cacheTtl，同一節點 10 分鐘內共用結果
 *   2. 模組記憶體快取：同一個 Worker 實例 10 分鐘內直接回傳
 *
 * 失敗處理：任何錯誤都回傳 null，由畫面顯示替代內容，
 *          絕不讓天氣區塊影響整頁可用性。
 */
import { PARK } from "../data/park";

const TIMEZONE = "Asia/Taipei";
const UPSTREAM = "https://api.open-meteo.com/v1/forecast";
const MEMORY_TTL_MS = 10 * 60 * 1000;
const EDGE_TTL_SECONDS = 600;

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
  windSpeed: number;
  windDirection: number;
  windGust: number;
  cloudCover: number;
  uvIndex: number;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  precipitationProbability: number;
  precipitation: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
}

export interface DailyPoint {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipProbabilityMax: number;
  precipitationSum: number;
  sunrise: string;
  sunset: string;
  uvIndexMax: number;
  windMax: number;
}

export type UmbrellaLevel = "none" | "backup" | "yes" | "must";

export interface WeatherAdvice {
  umbrella: UmbrellaLevel;
  umbrellaText: string;
  trailText: string;
  clothingText: string;
  sunText: string;
  extraText: string;
  summary: string;
  bestWindow: string;
  rainPeakText: string;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyPoint[];
  daily: DailyPoint[];
  rainSoFar: number;
  advice: WeatherAdvice;
  /** 資料時間（Asia/Taipei，格式 9/13 15:20） */
  updatedAtText: string;
  updatedAtIso: string;
}

interface CacheEntry {
  at: number;
  data: WeatherData;
}

let memoryCache: CacheEntry | null = null;

/* ------------------------------------------------------------------ */
/* 天氣代碼：文字描述與圖示分類                                          */
/* ------------------------------------------------------------------ */
export type WeatherKind =
  | "clear"
  | "partly"
  | "cloudy"
  | "overcast"
  | "fog"
  | "drizzle"
  | "rain"
  | "showers"
  | "thunder"
  | "snow";

const WEATHER_TABLE: Record<number, { label: string; kind: WeatherKind }> = {
  0: { label: "晴朗", kind: "clear" },
  1: { label: "晴時多雲", kind: "partly" },
  2: { label: "多雲", kind: "cloudy" },
  3: { label: "陰天", kind: "overcast" },
  45: { label: "有霧", kind: "fog" },
  48: { label: "霧凇", kind: "fog" },
  51: { label: "毛毛雨", kind: "drizzle" },
  53: { label: "細雨", kind: "drizzle" },
  55: { label: "較密細雨", kind: "drizzle" },
  56: { label: "凍雨", kind: "drizzle" },
  57: { label: "較強凍雨", kind: "drizzle" },
  61: { label: "小雨", kind: "rain" },
  63: { label: "中等雨勢", kind: "rain" },
  65: { label: "大雨", kind: "rain" },
  66: { label: "凍雨", kind: "rain" },
  67: { label: "強凍雨", kind: "rain" },
  71: { label: "小雪", kind: "snow" },
  73: { label: "降雪", kind: "snow" },
  75: { label: "大雪", kind: "snow" },
  77: { label: "雪粒", kind: "snow" },
  80: { label: "短暫陣雨", kind: "showers" },
  81: { label: "陣雨", kind: "showers" },
  82: { label: "強陣雨", kind: "showers" },
  85: { label: "短暫陣雪", kind: "snow" },
  86: { label: "陣雪", kind: "snow" },
  95: { label: "雷陣雨", kind: "thunder" },
  96: { label: "雷雨伴冰雹", kind: "thunder" },
  99: { label: "強雷雨伴冰雹", kind: "thunder" },
};

export function describeWeather(code: number): { label: string; kind: WeatherKind } {
  return WEATHER_TABLE[code] ?? { label: "未提供", kind: "cloudy" };
}

/* ------------------------------------------------------------------ */
/* 取資料                                                              */
/* ------------------------------------------------------------------ */
function buildUrl(): string {
  const params = new URLSearchParams({
    latitude: String(PARK.latitude),
    longitude: String(PARK.longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "cloud_cover",
      "wind_speed_10m",
      "wind_direction_10m",
      "wind_gusts_10m",
      "uv_index",
    ].join(","),
    hourly: [
      "temperature_2m",
      "relative_humidity_2m",
      "precipitation_probability",
      "precipitation",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
      "precipitation_sum",
      "sunrise",
      "sunset",
      "uv_index_max",
      "wind_speed_10m_max",
    ].join(","),
    timezone: TIMEZONE,
    forecast_days: "7",
    wind_speed_unit: "kmh",
    timeformat: "iso8601",
  });
  return `${UPSTREAM}?${params.toString()}`;
}

function num(value: unknown, fallback = 0): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatUpdatedAt(currentTime: string): string {
  // 上游回傳的是當地時區的 ISO 字串，例如 2026-09-13T15:20
  const [datePart, timePart = "00:00"] = currentTime.split("T");
  const [, month, day] = datePart.split("-");
  return `${num(month)}/${num(day)} ${timePart}`;
}

function buildAdvice(
  current: CurrentWeather,
  upcoming: HourlyPoint[],
  daily: DailyPoint[],
  rainSoFar: number,
): WeatherAdvice {
  const next6 = upcoming.slice(0, 6);
  const next12 = upcoming.slice(0, 12);
  const pop6 = next6.reduce((max, point) => Math.max(max, point.precipitationProbability), 0);
  const pop12 = next12.reduce((max, point) => Math.max(max, point.precipitationProbability), 0);
  const popToday = daily[0]?.precipProbabilityMax ?? 0;
  const rainSumToday = daily[0]?.precipitationSum ?? 0;
  const willRain = pop6 >= 40 || (next6.some((point) => point.precipitation >= 0.3) && pop6 >= 25);

  let umbrella: UmbrellaLevel = "none";
  let umbrellaText = "目前預報降雨機率低，可以不必帶傘；山區天氣變化快，出門前再看一眼天空。";
  if (pop6 >= 75) {
    umbrella = "must";
    umbrellaText = "未來 6 小時降雨機率高，請務必攜帶雨具，並留意雨勢加大時先到涼亭或服務空間暫避。";
  } else if (pop6 >= 40) {
    umbrella = "yes";
    umbrellaText = "未來 6 小時有降雨機會，建議攜帶雨傘或輕便雨衣，木棧道雨後較滑。";
  } else if (pop12 >= 40 || popToday >= 50) {
    umbrella = "backup";
    umbrellaText = "白天稍後可能出現短暫降雨，建議帶把摺傘備用。";
  }

  const rainPeakPoint = next12.reduce<HourlyPoint | null>(
    (peak, point) => (!peak || point.precipitationProbability > peak.precipitationProbability ? point : peak),
    null,
  );
  const rainPeakText =
    rainPeakPoint && rainPeakPoint.precipitationProbability >= 30
      ? `預估降雨機率最高出現在 ${rainPeakPoint.time.split("T")[1]} 前後（${rainPeakPoint.precipitationProbability}%）。`
      : "未來 12 小時各時段的降雨機率都不高。";

  const slippery = willRain || rainSoFar >= 3 || rainSumToday >= 8;
  const trailText = slippery
    ? "木棧道、鵝卵石與石階雨後偏滑，請放慢腳步並避開濕滑的階梯段；鞋子以抓地力好的運動鞋為宜。"
    : "步道目前大致乾燥，仍請留意落葉、青苔與樹根，午後若轉雨請改走平緩的入口段。";

  const feels = current.apparentTemperature;
  let clothingText = "短袖透氣衣物即可，另備薄外套應付山區涼風。";
  if (feels >= 30) {
    clothingText = "天氣悶熱，建議短袖排汗衣、帽子與防曬；水分請少量多次補充。";
  } else if (feels >= 25) {
    clothingText = "白天偏暖，短袖搭配一件薄外套即可，山頂風大時再穿上。";
  } else if (feels >= 20) {
    clothingText = "早晚與樹蔭下偏涼，建議薄長袖加薄外套的洋蔥式穿法。";
  } else if (feels >= 15) {
    clothingText = "氣溫偏涼，建議長袖加保暖外套，清晨與傍晚再加一件。";
  } else {
    clothingText = "寒冷，請著保暖外套、長褲並戴帽子，留意頭部與手部保暖。";
  }

  let sunText = "紫外線偏弱，長時間停留仍建議基本防曬。";
  if (current.uvIndex >= 8) {
    sunText = "紫外線很強，請做好防曬並避開 10:00–14:00 的直曬；建議戴帽子、太陽眼鏡並補水。";
  } else if (current.uvIndex >= 6) {
    sunText = "紫外線偏強，建議帽子、防曬乳與太陽眼鏡。";
  } else if (current.uvIndex >= 3) {
    sunText = "紫外線中等，長時間在觀景平台停留請留意防曬。";
  }

  const extras: string[] = [];
  if (current.weatherCode === 45 || current.weatherCode === 48 || current.humidity >= 95) {
    extras.push("目前有霧或濕度高，能見度可能下降，開車下山請開頭燈並減速慢行。");
  }
  if (current.windGust >= 40) {
    extras.push("陣風偏強，觀景平台與空曠處請留意帽子與隨身物品。");
  }
  if (feels >= 33) {
    extras.push("高溫時段請避免長時間曝曬，出現頭暈、噁心請立即到陰涼處休息。");
  }
  if (current.temperature <= 12) {
    extras.push("低溫時請縮短停留時間，長輩與幼童要特別注意保暖。");
  }
  const extraText = extras.length > 0 ? extras.join(" ") : "";

  const summary = `目前 ${current.temperature.toFixed(1)}°C、體感 ${feels.toFixed(1)}°C，${describeWeather(current.weatherCode).label}；未來 6 小時降雨機率最高 ${pop6}%。`;

  let bestWindow: string;
  if (pop6 >= 60 || rainSumToday >= 10) {
    bestWindow = "今天午後雨勢較明顯，建議把握上午時段，行程盡量在中午前走完。";
  } else if (current.temperature >= 30) {
    bestWindow = "建議在 09:00 前或 16:30 後入園，避開正午高溫，光線也較適合拍照。";
  } else {
    bestWindow = "上午 09:00 前光線柔和、人也較少；傍晚 16:00 後的斜射光適合拍梅林與市區全景。";
  }

  return {
    umbrella,
    umbrellaText,
    trailText,
    clothingText,
    sunText,
    extraText,
    summary,
    bestWindow,
    rainPeakText,
  };
}

function normalize(payload: unknown): WeatherData | null {
  if (!payload || typeof payload !== "object") return null;
  const raw = payload as Record<string, any>;
  if (!raw.current || !raw.hourly || !raw.daily) return null;

  const currentTime: string = String(raw.current.time ?? "");
  const current: CurrentWeather = {
    time: currentTime,
    temperature: num(raw.current.temperature_2m),
    apparentTemperature: num(raw.current.apparent_temperature),
    humidity: num(raw.current.relative_humidity_2m),
    precipitation: num(raw.current.precipitation),
    weatherCode: num(raw.current.weather_code),
    isDay: num(raw.current.is_day, 1) === 1,
    windSpeed: num(raw.current.wind_speed_10m),
    windDirection: num(raw.current.wind_direction_10m),
    windGust: num(raw.current.wind_gusts_10m),
    cloudCover: num(raw.current.cloud_cover),
    uvIndex: num(raw.current.uv_index),
  };

  const times: string[] = Array.isArray(raw.hourly.time) ? raw.hourly.time : [];
  const hourlyAll: HourlyPoint[] = times
    .map((time, index) => ({
      time,
      temperature: num(raw.hourly.temperature_2m?.[index]),
      humidity: num(raw.hourly.relative_humidity_2m?.[index]),
      precipitationProbability: num(raw.hourly.precipitation_probability?.[index]),
      precipitation: num(raw.hourly.precipitation?.[index]),
      weatherCode: num(raw.hourly.weather_code?.[index]),
      windSpeed: num(raw.hourly.wind_speed_10m?.[index]),
    }))
    .filter((point) => point.time);

  const currentHourIndex = hourlyAll.findIndex((point) => point.time >= currentTime);
  const safeIndex = currentHourIndex >= 0 ? currentHourIndex : Math.max(0, hourlyAll.length - 24);
  const upcoming = hourlyAll.slice(safeIndex, safeIndex + 24);
  const rainSoFar = hourlyAll
    .slice(0, safeIndex)
    .filter((point) => point.time.slice(0, 10) === currentTime.slice(0, 10))
    .reduce((sum, point) => sum + point.precipitation, 0);

  const dailyTimes: string[] = Array.isArray(raw.daily.time) ? raw.daily.time : [];
  const daily: DailyPoint[] = dailyTimes.map((date, index) => ({
    date,
    weatherCode: num(raw.daily.weather_code?.[index]),
    tempMax: num(raw.daily.temperature_2m_max?.[index]),
    tempMin: num(raw.daily.temperature_2m_min?.[index]),
    precipProbabilityMax: num(raw.daily.precipitation_probability_max?.[index]),
    precipitationSum: num(raw.daily.precipitation_sum?.[index]),
    sunrise: String(raw.daily.sunrise?.[index] ?? ""),
    sunset: String(raw.daily.sunset?.[index] ?? ""),
    uvIndexMax: num(raw.daily.uv_index_max?.[index]),
    windMax: num(raw.daily.wind_speed_10m_max?.[index]),
  }));

  if (daily.length === 0 || upcoming.length === 0) return null;

  return {
    current,
    hourly: upcoming,
    daily,
    rainSoFar,
    advice: buildAdvice(current, upcoming, daily, rainSoFar),
    updatedAtText: formatUpdatedAt(currentTime),
    updatedAtIso: currentTime,
  };
}

/* ------------------------------------------------------------------ */
/* 對外入口                                                            */
/* ------------------------------------------------------------------ */
export async function getWeather(): Promise<WeatherData | null> {
  const now = Date.now();
  if (memoryCache && now - memoryCache.at < MEMORY_TTL_MS) {
    return memoryCache.data;
  }

  try {
    const response = await fetch(buildUrl(), {
      headers: { accept: "application/json" },
      // Cloudflare Workers 專用：讓同一節點共用結果，降低上游請求量
      cf: { cacheTtl: EDGE_TTL_SECONDS, cacheEverything: true },
    } as RequestInit);

    if (!response.ok) return memoryCache?.data ?? null;

    const data = normalize(await response.json());
    if (!data) return memoryCache?.data ?? null;

    memoryCache = { at: now, data };
    return data;
  } catch {
    // 上游逾時或被阻擋時，寧可顯示舊資料或替代內容，也不要中斷頁面
    return memoryCache?.data ?? null;
  }
}
