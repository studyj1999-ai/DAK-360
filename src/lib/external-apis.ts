/**
 * DAK 360 — Free External APIs Integration
 * ------------------------------------------------------------------
 * All APIs here are 100% FREE and require NO API KEY.
 * Used for real-time pincode lookup, weather, geocoding/maps, holidays.
 *
 * Sources:
 * - Postal-code lookup provider: https://api.postalpincode.in (third-party status; not verified as an India Post API)
 * - Open-Meteo Weather: https://api.open-meteo.com (free, no key)
 * - Nominatim Geocoding: https://nominatim.openstreetmap.org (free, no key)
 * - Nager.Date Holidays: https://date.nager.at (free, no key)
 * - OpenStreetMap tiles: https://{s}.tile.openstreetmap.org (free, no key)
 */

/** All lookups here are auxiliary — never let a hung one stall the AI chat route. */
const EXTERNAL_API_TIMEOUT_MS = 8_000;

/* ─────────────────────────────────────────────────────────────────────
 * PINCODE LOOKUP — External postal-code provider (not verified as an official India Post API)
 * https://api.postalpincode.in/pincode/{pincode}      → by PIN
 * https://api.postalpincode.in/postoffice/{name}      → by post office name
 * ───────────────────────────────────────────────────────────────────── */

export type PostOffice = {
  name: string;
  pincode: string;
  district: string;
  state: string;
  country: string;
  branchType: string;
  deliveryStatus: string;
  division: string;
  region: string;
  circle: string;
  relatedSuboffice?: string;
  relatedHeadoffice?: string;
};

export type PincodeResult = {
  message: string;
  status: string;
  postOffices: PostOffice[];
};

/**
 * Look up post offices by PIN code (6-digit Indian postal code).
 * Returns list of post offices under that PIN.
 */
export async function lookupPincode(pincode: string): Promise<PincodeResult> {
  const cleanPin = pincode.replace(/\D/g, "").slice(0, 6);
  if (cleanPin.length !== 6) {
    return { message: "Invalid PIN code. Must be 6 digits.", status: "error", postOffices: [] };
  }

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`, {
      headers: { "User-Agent": "DAK 360/1.0 (postal intelligence app)" },
      next: { revalidate: 86400 }, // cache 24h — post offices rarely change
      signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS),
    });
    if (!res.ok) {
      return { message: `Postal-code provider returned HTTP ${res.status}`, status: "error", postOffices: [] };
    }
    const data = await res.json();
    const first = Array.isArray(data) ? data[0] : data;
    return {
      message: first?.Message || "",
      status: first?.Status || "success",
      postOffices: (first?.PostOffice || []).map((p: Record<string, string>) => ({
        name: p.Name || "",
        pincode: p.Pincode || "",
        district: p.District || "",
        state: p.State || "",
        country: p.Country || "India",
        branchType: p.BranchType || "",
        deliveryStatus: p.DeliveryStatus || "",
        division: p.Division || "",
        region: p.Region || "",
        circle: p.Circle || "",
        relatedSuboffice: p.RelatedSuboffice,
        relatedHeadoffice: p.RelatedHeadoffice,
      })),
    };
  } catch (e) {
    return {
      message: `Pincode lookup failed: ${e instanceof Error ? e.message : "unknown"}`,
      status: "error",
      postOffices: [],
    };
  }
}

/**
 * Reverse lookup — find post offices by name (e.g., "Connaught Place").
 * Returns matching post offices across India with their PIN codes.
 */
export async function lookupPostOfficeByName(name: string): Promise<PincodeResult> {
  if (!name.trim() || name.trim().length < 3) {
    return { message: "Enter at least 3 characters.", status: "error", postOffices: [] };
  }

  try {
    const res = await fetch(
      `https://api.postalpincode.in/postoffice/${encodeURIComponent(name.trim())}`,
      { headers: { "User-Agent": "DAK 360/1.0" }, next: { revalidate: 86400 }, signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS) }
    );
    if (!res.ok) {
      return { message: `Postal-code provider returned HTTP ${res.status}`, status: "error", postOffices: [] };
    }
    const data = await res.json();
    const first = Array.isArray(data) ? data[0] : data;
    return {
      message: first?.Message || "",
      status: first?.Status || "success",
      postOffices: (first?.PostOffice || []).map((p: Record<string, string>) => ({
        name: p.Name || "",
        pincode: p.Pincode || "",
        district: p.District || "",
        state: p.State || "",
        country: p.Country || "India",
        branchType: p.BranchType || "",
        deliveryStatus: p.DeliveryStatus || "",
        division: p.Division || "",
        region: p.Region || "",
        circle: p.Circle || "",
      })),
    };
  } catch (e) {
    return {
      message: `Post office lookup failed: ${e instanceof Error ? e.message : "unknown"}`,
      status: "error",
      postOffices: [],
    };
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * WEATHER — Open-Meteo (free, no API key)
 * https://api.open-meteo.com/v1/forecast?latitude=X&longitude=Y
 * ───────────────────────────────────────────────────────────────────── */

export type WeatherData = {
  latitude: number;
  longitude: number;
  timezone: string;
  temperature: number;        // °C
  apparentTemperature: number; // feels like °C
  humidity: number;            // %
  windSpeed: number;           // km/h
  windDirection: number;       // degrees
  weatherCode: number;
  weatherDescription: string;
  isDay: boolean;
  precipitation: number;       // mm
  cloudCover: number;          // %
  pressure: number;            // hPa
  uvIndex: number;
  daily?: {
    maxTemp: number;
    minTemp: number;
    sunrise: string;
    sunset: string;
  };
};

// WMO weather interpretation codes → human-readable
// https://open-meteo.com/en/docs
const WMO_CODES: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

/**
 * Get current weather by latitude/longitude.
 */
export async function getWeather(lat: number, lon: number): Promise<WeatherData | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,uv_index&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`;
    const res = await fetch(url, {
      next: { revalidate: 600 }, // cache 10 min
      signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const cur = data.current;
    const daily = data.daily;
    return {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
      temperature: cur.temperature_2m,
      apparentTemperature: cur.apparent_temperature,
      humidity: cur.relative_humidity_2m,
      windSpeed: cur.wind_speed_10m,
      windDirection: cur.wind_direction_10m,
      weatherCode: cur.weather_code,
      weatherDescription: WMO_CODES[cur.weather_code] || "Unknown",
      isDay: cur.is_day === 1,
      precipitation: cur.precipitation,
      cloudCover: cur.cloud_cover,
      pressure: cur.pressure_msl,
      uvIndex: cur.uv_index,
      daily: daily ? {
        maxTemp: daily.temperature_2m_max?.[0],
        minTemp: daily.temperature_2m_min?.[0],
        sunrise: daily.sunrise?.[0],
        sunset: daily.sunset?.[0],
      } : undefined,
    };
  } catch (e) {
    console.log("[external-apis] Weather fetch failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/**
 * Get weather by city/place name. Uses geocoding first, then weather.
 */
export async function getWeatherByPlace(placeName: string): Promise<{ weather: WeatherData | null; location: GeocodeResult | null }> {
  const geo = await geocode(placeName);
  if (!geo) return { weather: null, location: null };
  const weather = await getWeather(geo.lat, geo.lon);
  return { weather, location: geo };
}

/* ─────────────────────────────────────────────────────────────────────
 * GEOCODING — Nominatim (OpenStreetMap, free, no API key)
 * https://nominatim.openstreetmap.org/search?q={query}&format=json
 * ───────────────────────────────────────────────────────────────────── */

export type GeocodeResult = {
  lat: number;
  lon: number;
  displayName: string;
  type: string;
  importance: number;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
};

/**
 * Forward geocode — convert place name → lat/lon.
 */
export async function geocode(query: string, limit = 1): Promise<GeocodeResult | null> {
  if (!query.trim()) return null;
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query.trim())}&format=json&addressdetails=1&limit=${limit}&countrycodes=in`;
    const res = await fetch(url, {
      headers: { "User-Agent": "DAK 360/1.0 (postal intelligence app)" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    const r = data[0];
    return {
      lat: parseFloat(r.lat),
      lon: parseFloat(r.lon),
      displayName: r.display_name,
      type: r.type,
      importance: r.importance,
      address: r.address,
    };
  } catch (e) {
    console.log("[external-apis] Geocode failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/**
 * Reverse geocode — convert lat/lon → place name.
 */
export async function reverseGeocode(lat: number, lon: number): Promise<GeocodeResult | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
    const res = await fetch(url, {
      headers: { "User-Agent": "DAK 360/1.0" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const r = await res.json();
    return {
      lat: parseFloat(r.lat),
      lon: parseFloat(r.lon),
      displayName: r.display_name,
      type: r.type,
      importance: 0,
      address: r.address,
    };
  } catch (e) {
    console.log("[external-apis] Reverse geocode failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * INDIAN PUBLIC HOLIDAYS — Nager.Date (free, no API key)
 * https://date.nager.at/api/v3/PublicHolidays/{year}/IN
 * ───────────────────────────────────────────────────────────────────── */

export type Holiday = {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
  fixed: boolean;
  global: boolean;
  counties: string[] | null;
  types: string[];
  launchYear?: number;
};

/**
 * Get Indian public holidays for a given year.
 */
export async function getIndianHolidays(year?: number): Promise<Holiday[]> {
  const y = year || new Date().getFullYear();
  try {
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${y}/IN`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (e) {
    console.log("[external-apis] Holidays fetch failed:", e instanceof Error ? e.message : "unknown");
    return [];
  }
}

/**
 * Get upcoming Indian holidays (next N from today).
 */
export async function getUpcomingIndianHolidays(count = 5): Promise<Holiday[]> {
  const holidays = await getIndianHolidays();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = holidays
    .filter((h) => new Date(h.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, count);
  return upcoming;
}

/* ─────────────────────────────────────────────────────────────────────
 * IFSC CODE LOOKUP — Razorpay (free, no API key)
 * https://ifsc.razorpay.com/{IFSC}
 * Useful for IPPB / postal banking
 * ───────────────────────────────────────────────────────────────────── */

export type BankDetails = {
  ifsc: string;
  bank: string;
  branch: string;
  address: string;
  city: string;
  district: string;
  state: string;
  micr?: string;
  rtgs?: boolean;
  neft?: boolean;
  imps?: boolean;
  upi?: boolean;
  iso3166?: string;
  swift?: string;
  bankcode?: string;
};

export async function lookupIFSC(ifsc: string): Promise<BankDetails | null> {
  const clean = ifsc.trim().toUpperCase();
  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(clean)) return null;
  try {
    const res = await fetch(`https://ifsc.razorpay.com/${clean}`, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS) });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      ifsc: data.IFSC,
      bank: data.BANK,
      branch: data.BRANCH,
      address: data.ADDRESS,
      city: data.CITY,
      district: data.DISTRICT,
      state: data.STATE,
      micr: data.MICR,
      rtgs: data.RTGS,
      neft: data.NEFT,
      imps: data.IMPS,
      upi: data.UPI,
      iso3166: data.ISO3166,
      swift: data.SWIFT,
      bankcode: data.BANKCODE,
    };
  } catch (e) {
    console.log("[external-apis] IFSC lookup failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * CURRENCY / FOREX — Frankfurter (free, no API key, ECB rates)
 * https://api.frankfurter.app/latest?from=USD&to=INR
 * ───────────────────────────────────────────────────────────────────── */

export type ForexRate = {
  base: string;
  date: string;
  rates: Record<string, number>;
};

export async function getForexRate(base = "USD", target = "INR"): Promise<ForexRate | null> {
  try {
    const res = await fetch(`https://api.frankfurter.app/latest?from=${base}&to=${target}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(EXTERNAL_API_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return { base: data.base, date: data.date, rates: data.rates };
  } catch (e) {
    console.log("[external-apis] Forex fetch failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}
