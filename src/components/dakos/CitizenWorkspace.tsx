"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
        Globe, Search, MapPin, Package, Calculator,
  HelpCircle, Headphones, BookOpen, ChevronRight, ArrowLeft, ExternalLink, Loader2, CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type CitizenFeature = "home" | "track" | "find" | "services" | "postage" | "savings" | "complaints" | "faq" | "help";

interface Props { onNavigate?: (s: any) => void; onOpenBooking?: () => void; }

const FEATURES = [
  { id: "track" as CitizenFeature, label: "Track Article", desc: "Track Speed Post, registered post, parcels", icon: Search, gradient: "from-purple-500 to-pink-500" },
          { id: "postage" as CitizenFeature, label: "Booking Rate Finder", desc: "Current-rate check with India Post calculator", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  { id: "find" as CitizenFeature, label: "Find Post Office", desc: "Search 1.55 lakh post offices by PIN code", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
  { id: "services" as CitizenFeature, label: "Service Guide", desc: "12 citizen-facing postal services explained", icon: Package, gradient: "from-fuchsia-500 to-purple-500" },
  { id: "faq" as CitizenFeature, label: "FAQ Center", desc: "Common questions about postal services answered", icon: BookOpen, gradient: "from-fuchsia-600 to-purple-600" },
          { id: "complaints" as CitizenFeature, label: "Service Grievance", desc: "CPGRAMS route for postal service issues", icon: HelpCircle, gradient: "from-pink-600 to-rose-600" },
];

export default function CitizenWorkspace({ onNavigate, onOpenBooking }: Props) {
  const [feature, setFeature] = useState<CitizenFeature>("home");

  if (feature === "home") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md dak-glow">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Citizen</h1>
            <p className="text-[11px] text-muted-foreground">Select a service to continue</p>
          </div>
        </div>

        <div className="dak-stagger space-y-1.5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => setFeature(f.id)}
                className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{f.label}</div>
                  <div className="text-[11px] text-muted-foreground line-clamp-1">{f.desc}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}

          {/* Citizen Help → navigates to DAK AI */}
          {onNavigate && (
            <button onClick={() => onNavigate("assistant")}
              className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-primary/30 bg-gradient-to-r from-primary/5 to-transparent transition-all text-left">
              <div className="h-9 w-9 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 shadow-md">
                <Headphones className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">Ask DAK AI</div>
                <div className="text-[11px] text-muted-foreground line-clamp-1">Get instant help with any postal question</div>
              </div>
              <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-all" />
            </button>
          )}
        </div>
      </div>
    );
  }

  const currentFeature = FEATURES.find(f => f.id === feature);
  const Icon = currentFeature?.icon;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${currentFeature?.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{currentFeature?.label}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "track" && <TrackArticle />}
                  {feature === "find" && <PostOfficeLookup />}
          {feature === "services" && <ServiceGuide />}
                  {feature === "postage" && <PostageCalculator onOpenBooking={onOpenBooking} />}
                  {feature === "complaints" && <ComplaintAssistant onOpenBusiness={() => onNavigate?.("business")} />}
          {feature === "faq" && <FaqCenter />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// TRACK ARTICLE
// ============================================================================
function TrackArticle() {
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ status: string; message: string; details?: string[] } | null>(null);

  const track = () => {
    if (!trackingId.trim()) return;
    const trackingUrl = `https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`;
    window.open(trackingUrl, "_blank", "noopener,noreferrer");
    setResult({ status: "official", message: "Opened the official India Post tracking portal with your tracking number." });
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3"><Search className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Track Your Article</h3></div>
      <p className="text-xs text-muted-foreground mb-3">Enter your Speed Post / Registered Post / Parcel tracking number.</p>
      <div className="flex gap-2">
        <Input placeholder="e.g. EM123456789IN" value={trackingId} onChange={(e) => setTrackingId(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && track()} className="flex-1" />
        <Button onClick={track} disabled={!trackingId.trim()}>
          <>Track on India Post <ExternalLink className="h-3 w-3 ml-1" /></>
        </Button>
      </div>
      {result && (
        <div className={`mt-3 p-3 rounded-md border text-xs ${result.status === "official" ? "bg-green-50 dark:bg-green-950/20 border-green-200 text-green-700" : "bg-red-50 dark:bg-red-950/20 border-red-200 text-red-700"}`}>
          <div className="font-semibold mb-1">{result.status === "official" ? "Official tracking opened" : "Error"}</div>
          <p>{result.message}</p>
        </div>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
        <div className="p-2 rounded-md bg-muted/30"><div className="font-semibold">Speed Post</div><div className="text-muted-foreground">13-char (e.g. EM123456789IN)</div></div>
        <div className="p-2 rounded-md bg-muted/30"><div className="font-semibold">Registered Post</div><div className="text-muted-foreground">9-digit RN (e.g. RN123456789IN)</div></div>
      </div>
    </Card>
  );
}

// ============================================================================
// FIND POST OFFICE
// ============================================================================
// WMO weather codes mapped to descriptions (client-side fallback — mirrors the Go backend map).
const WMO_CODES: Record<number, string> = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog",
  51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
  61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
  71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
  80: "Slight rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
  95: "Thunderstorm", 96: "Thunderstorm with slight hail", 99: "Thunderstorm with heavy hail",
};

// Direct open-meteo.com fallback (free, no key, CORS-enabled) used when the
// backend weather proxy is unavailable. Shape matches models.WeatherData.
async function fetchWeatherDirect(lat: number, lon: number) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,cloud_cover,wind_speed_10m" +
    "&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto";
  const res = await fetch(url);
  if (!res.ok) throw new Error("weather request failed");
  const data = await res.json();
  return {
    temperature: data.current?.temperature_2m,
    humidity: data.current?.relative_humidity_2m,
    apparentTemperature: data.current?.apparent_temperature,
    weatherCode: data.current?.weather_code,
    weatherDescription: WMO_CODES[data.current?.weather_code] ?? "Current conditions",
    cloudCover: data.current?.cloud_cover,
    windSpeed: data.current?.wind_speed_10m,
    maxTemp: data.daily?.temperature_2m_max?.[0],
    minTemp: data.daily?.temperature_2m_min?.[0],
    sunrise: data.daily?.sunrise?.[0],
    sunset: data.daily?.sunset?.[0],
  };
}

export function PostOfficeLookup() {
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"pin" | "name">("pin");
  const [loading, setLoading] = useState(false);
  const [postOffices, setPostOffices] = useState<any[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [weather, setWeather] = useState<any | null>(null);
  const [weatherError, setWeatherError] = useState(false);
  const [geo, setGeo] = useState<any | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const handleSearch = async () => {
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    setErrorMsg("");
    setPostOffices([]);
    setSelected(null);
    setWeather(null);
    setGeo(null);

    try {
      const res = await fetch(`/api/v1/external/pincode?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (data.status === "success" && data.postOffices?.length > 0) {
        setPostOffices(data.postOffices);
      } else {
        setErrorMsg(data.message || "No post offices found. Try a different PIN code or name.");
      }
    } catch (e) {
      setErrorMsg("Failed to fetch post office data. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPostOffice = async (po: any) => {
    setSelected(po);
    setWeather(null);
    setWeatherError(false);
    setGeo(null);
    setWeatherLoading(true);

    // Build a search query from the post office details
    const placeQuery = `${po.name}, ${po.district}, ${po.state}, ${po.pincode}, India`;

    try {
      // Geocode the post office to get coordinates
      const geoRes = await fetch(`/api/v1/external/geocode?q=${encodeURIComponent(placeQuery)}`);
      const geoData = await geoRes.json();
      if (geoData.status === "success" && geoData.location) {
        setGeo(geoData.location);
        // Fetch weather using the geocoded coordinates — backend first, then a
        // direct open-meteo fallback so the widget still works when the backend
        // weather proxy is unavailable.
        const { lat, lon } = geoData.location;
        let w: any = null;
        try {
          const wRes = await fetch(`/api/v1/external/weather?lat=${lat}&lon=${lon}`);
          const wData = await wRes.json();
          if (wData.status === "success" && wData.weather) w = wData.weather;
        } catch { /* fall through to direct */ }
        if (!w) {
          try { w = await fetchWeatherDirect(lat, lon); } catch { /* leave null */ }
        }
        if (w) setWeather(w); else setWeatherError(true);
      } else {
        setWeatherError(true);
      }
    } catch (e) {
      console.log("Weather/geo fetch failed");
      setWeatherError(true);
    } finally {
      setWeatherLoading(false);
    }
  };

  // OSM map embed URL (free, no key) — uses bbox around the post office
  const mapSrc = geo
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${geo.lon - 0.02}%2C${geo.lat - 0.02}%2C${geo.lon + 0.02}%2C${geo.lat + 0.02}&layer=mapnik&marker=${geo.lat}%2C${geo.lon}`
    : null;

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Find Post Office</h3>
                <Badge variant="outline" className="text-[8px] py-0 ml-auto">Lookup result</Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
                Search post-office records by PIN code or name — results, map and weather shown inline. Use the official details link to verify service information.
      </p>

      {/* Mode toggle */}
      <div className="flex gap-1 mb-2 p-0.5 bg-muted rounded-md">
        <button
          onClick={() => { setSearchMode("pin"); setQuery(""); setPostOffices([]); setErrorMsg(""); }}
          className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${searchMode === "pin" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
        >
          Search by PIN
        </button>
        <button
          onClick={() => { setSearchMode("name"); setQuery(""); setPostOffices([]); setErrorMsg(""); }}
          className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${searchMode === "name" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
        >
          Search by Name
        </button>
      </div>

      {/* Search input */}
      <div className="flex gap-2 mb-3">
        <Input
          placeholder={searchMode === "pin" ? "Enter 6-digit PIN code (e.g., 110001)" : "Enter post office name (e.g., Connaught)"}
          value={query}
          onChange={(e) => {
            if (searchMode === "pin") {
              setQuery(e.target.value.replace(/[^0-9]/g, "").slice(0, 6));
            } else {
              setQuery(e.target.value.slice(0, 60));
            }
          }}
          onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
          className="flex-1"
          maxLength={searchMode === "pin" ? 6 : 60}
        />
        <Button
          disabled={!query || loading || (searchMode === "pin" && query.length !== 6)}
          onClick={handleSearch}
        >
          {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Search className="h-3 w-3" />}
          <span className="ml-1">Search</span>
        </Button>
      </div>

      {/* Error message */}
      {errorMsg && (
        <div className="p-2 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-md mb-3">
          {errorMsg}
        </div>
      )}

      {/* Post office results list */}
      {postOffices.length > 0 && (
        <div className="space-y-1.5 mb-3 max-h-64 overflow-y-auto dak-scroll">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
            {postOffices.length} post office{postOffices.length > 1 ? "s" : ""} found
          </div>
          {postOffices.map((po, i) => (
            <button
              key={i}
              onClick={() => handleSelectPostOffice(po)}
              className={`w-full text-left p-2 rounded-md border transition-all ${
                selected?.name === po.name && selected?.pincode === po.pincode
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs truncate">{po.name} <span className="text-muted-foreground font-normal">· {po.pincode}</span></div>
                  <div className="text-[10px] text-muted-foreground truncate">{po.district}, {po.state}</div>
                </div>
                {po.deliveryStatus === "Delivery" && (
                  <Badge variant="outline" className="text-[8px] py-0 border-emerald-500/40 text-emerald-600">Delivery</Badge>
                )}
              </div>
              <div className="mt-1 text-[9px] text-muted-foreground">
                {po.branchType} · {po.division} Division · {po.region} Region · {po.circle} Circle
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Selected post office details + map + weather */}
      {selected && (
        <div className="space-y-3 border-t border-border pt-3">
                  <div className="text-[10px] uppercase tracking-widest text-primary font-semibold">
                    Selected: {selected.name} · PIN {selected.pincode}
                  </div>
                  <a href="https://www.indiapost.gov.in/locate-postoffice" target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center rounded-md border border-primary/30 bg-primary/5 px-2.5 text-[10px] font-semibold text-primary hover:bg-primary/10">More official details <ExternalLink className="ml-1 h-3 w-3" /></a>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 bg-muted/40 rounded">
              <div className="text-[9px] uppercase text-muted-foreground">District</div>
              <div className="font-semibold">{selected.district}</div>
            </div>
            <div className="p-2 bg-muted/40 rounded">
              <div className="text-[9px] uppercase text-muted-foreground">State</div>
              <div className="font-semibold">{selected.state}</div>
            </div>
            <div className="p-2 bg-muted/40 rounded">
              <div className="text-[9px] uppercase text-muted-foreground">Division</div>
              <div className="font-semibold">{selected.division}</div>
            </div>
            <div className="p-2 bg-muted/40 rounded">
              <div className="text-[9px] uppercase text-muted-foreground">Branch Type</div>
              <div className="font-semibold">{selected.branchType}</div>
            </div>
          </div>

          {/* Map (OpenStreetMap embed — free, no API key) */}
          {mapSrc ? (
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">Location Map</div>
              <iframe
                src={mapSrc}
                className="w-full h-48 rounded-md border border-border"
                title={`Map of ${selected.name}`}
                loading="lazy"
              />
              <div className="text-[9px] text-muted-foreground mt-1 flex items-center justify-between">
                <span>📍 {geo?.lat.toFixed(4)}, {geo?.lon.toFixed(4)}</span>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${geo?.lat}&mlon=${geo?.lon}#map=15/${geo?.lat}/${geo?.lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-0.5"
                >
                  Open in OSM <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>
          ) : weatherLoading ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Locating on map...
            </div>
          ) : null}

          {/* Weather widget */}
          {weatherLoading ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Fetching current weather...
            </div>
          ) : weather ? (
            <div className="p-3 rounded-md bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200/50 dark:border-blue-800/40">
              <div className="text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-300 font-semibold mb-2 flex items-center gap-1">
                <span>🌤️</span> Current Weather
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <div className="text-[9px] uppercase text-muted-foreground">Temp</div>
                  <div className="font-bold text-lg text-foreground">{weather.temperature.toFixed(1)}°C</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-muted-foreground">Condition</div>
                  <div className="font-semibold text-[11px]">{weather.weatherDescription}</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-muted-foreground">Feels like</div>
                  <div className="font-semibold">{weather.apparentTemperature.toFixed(1)}°C</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-muted-foreground">Humidity</div>
                  <div className="font-semibold">{weather.humidity}%</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-muted-foreground">Wind</div>
                  <div className="font-semibold">{weather.windSpeed.toFixed(1)} km/h</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-muted-foreground">Cloud</div>
                  <div className="font-semibold">{weather.cloudCover}%</div>
                </div>
              </div>
              {(weather.maxTemp || weather.sunrise) && (
                <div className="mt-2 pt-2 border-t border-blue-200/50 dark:border-blue-800/40 text-[10px] text-muted-foreground">
                  🌡️ H: {weather.maxTemp?.toFixed(1)}°C · L: {weather.minTemp?.toFixed(1)}°C
                  &nbsp;·&nbsp;🌅 {weather.sunrise ? new Date(weather.sunrise).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—"}
                  &nbsp;·&nbsp;🌇 {weather.sunset ? new Date(weather.sunset).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—"}
                </div>
              )}
            </div>
          ) : weatherError ? (
            <div className="p-2 rounded-md border border-dashed border-border bg-muted/30 text-[10px] text-muted-foreground">
              Current weather is unavailable right now. Post-office details and the map above are unaffected.
            </div>
          ) : null}
        </div>
              )}
              <p className="mt-3 rounded-md border border-pink-200 bg-pink-50/60 p-2 text-[10px] leading-4 text-muted-foreground dark:border-pink-900 dark:bg-pink-950/20">Result data is supplied by a postal-code lookup provider, not presented as an official India Post API response. Verify service or delivery information on the India Post page above. PIN/place results are never used to infer booking rates or tariff zones.</p>
            </Card>
  );
}


// ============================================================================
// SERVICE GUIDE
// ============================================================================
function ServiceGuide() {
  const services = [
    { name: "Letter Post", desc: "Inland letters, postcards" },
    { name: "Registered Post", desc: "Tracked delivery with ack" },
    { name: "Speed Post", desc: "Express (max 35 kg)" },
    { name: "Parcel Post", desc: "Inland & foreign (max 20 kg)" },
    { name: "Money Order", desc: "Send money across India" },
    { name: "IPO", desc: "Indian Postal Orders (max Rs 100)" },
    { name: "Savings Bank", desc: "POSB account" },
    { name: "Bill Mail", desc: "Discounted rate for bills" },
    { name: "Magazine Post", desc: "Concessional periodicals" },
    { name: "Gyan Post", desc: "Discounted educational books" },
    { name: "Philately", desc: "Stamp collection" },
    { name: "PLI / RPLI", desc: "Postal Life Insurance" },
  ];
  return (
    <div className="space-y-0.5">
      <div className="text-[9px] uppercase text-muted-foreground font-semibold mb-0.5">Service Guide · 12 services</div>
      <div className="grid grid-cols-3 md:grid-cols-4 gap-0.5">
        {services.map((s, i) => (
          <div key={i} className="p-1 rounded border border-border bg-card">
            <div className="font-semibold text-[10px]">{s.name}</div>
            <p className="text-[8px] text-muted-foreground line-clamp-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// POSTAGE CALCULATOR (accurate tariff)
// ============================================================================
function PostageCalculator({ onOpenBooking }: { onOpenBooking?: () => void }) {
        return <Card className="border-violet-200 bg-violet-50/50 p-4 dark:border-violet-900 dark:bg-violet-950/20">
                <div className="flex items-start gap-2.5"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-700 dark:text-violet-300"><Calculator className="h-4 w-4" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-1.5"><h3 className="text-sm font-bold">Booking Rate Finder</h3><Badge variant="outline" className="text-[8px] py-0">OFFICIAL CHECK</Badge></div><p className="mt-1 text-xs leading-5 text-muted-foreground">Current postage depends on the article, weight, origin and destination. Use the single Business Booking Rate Finder for the compact service selection and current India Post rate check.</p></div></div>
                <div className="mt-3 rounded-md border border-violet-200 bg-background/70 p-2.5 text-[10px] leading-4 text-muted-foreground dark:border-violet-900">The former local 2020 tariff calculator is intentionally unavailable here. DAK 360 does not guess a distance zone, GST or final Parcel/Speed Post charge from outdated tables.</div>
                <div className="mt-3 flex flex-wrap gap-2">{onOpenBooking && <Button type="button" size="sm" className="h-8 text-xs" onClick={onOpenBooking}>Open Booking Rate Finder</Button>}<a href="https://www.indiapost.gov.in/calculate-postage" target="_blank" rel="noreferrer" className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent">Open India Post calculator <ExternalLink className="ml-1 h-3 w-3" /></a></div>
        </Card>;
}

// ============================================================================
// COMPLAINTS
// ============================================================================
function ComplaintAssistant({ onOpenBusiness }: { onOpenBusiness?: () => void }) {
  const [type, setType] = useState("");
  const types = ["Loss of article", "Delay in delivery", "Wrong delivery", "Damaged article", "Non-delivery of MO", "Misbehavior by staff", "Savings-account service issue", "Other service issue"];

  const GUIDANCE: Record<string, { prepare: string[]; steps: string[] }> = {
    "Loss of article": {
      prepare: ["Booking receipt with the article number", "Sender and addressee details", "Date and office of booking"],
      steps: ["Track the article first — loss can only be investigated after the tracking trail is checked", "Lodge the complaint at the booking post office with the receipt", "If unresolved, escalate on CPGRAMS selecting Department of Posts"],
    },
    "Delay in delivery": {
      prepare: ["Article / tracking number", "Booking date and service used (Speed, Registered, Parcel)"],
      steps: ["Track the article and note the last scanned location", "Raise an enquiry at the booking or delivery post office", "Escalate on CPGRAMS if there is no movement or no reply"],
    },
    "Wrong delivery": {
      prepare: ["Tracking number of the delivered article", "Date of delivery", "Name of the post office concerned"],
      steps: ["Report at the delivery post office immediately — misdelivery needs a PO investigation", "Keep any delivery slip or photograph of the wrong article", "Escalate on CPGRAMS with the same reference"],
    },
    "Damaged article": {
      prepare: ["Booking receipt and article number", "Photographs of the damaged article and packing", "Proof of value (invoice) for insured / VP articles"],
      steps: ["Keep the article, its packing and the receipt until inspection is complete", "Apply at the booking post office — insured and registered articles have a claim process", "Escalate on CPGRAMS with photographs if the claim is refused"],
    },
    "Non-delivery of MO": {
      prepare: ["Money Order receipt with the MO number", "Remitter and payee details", "Date of remittance"],
      steps: ["Enquire at the remitting post office with the MO receipt", "Note the enquiry reference for follow-up", "Escalate on CPGRAMS if payment is not traced"],
    },
    "Misbehavior by staff": {
      prepare: ["Date, time and office concerned", "Name or designation of the staff member if known", "Witnesses or any written record"],
      steps: ["Report to the Sub-Postmaster or Postmaster of the office concerned first", "Escalate to the Superintendent / Senior Superintendent of Post Offices of the division", "Use CPGRAMS if no action is taken at the divisional level"],
    },
    "Savings-account service issue": {
      prepare: ["Account number and branch (post office) name", "Transaction receipts / passbook", "Written request already submitted, if any"],
      steps: ["Submit a written request at the account-holding post office and keep a stamped acknowledgement", "Use the Business workspace below for maturity, closure, loan or claim preparation", "Escalate on CPGRAMS if there is no response within a reasonable period"],
    },
    "Other service issue": {
      prepare: ["Any receipt, booking slip or reference number", "Dates and the office concerned"],
      steps: ["Raise the issue at the concerned post office and keep the acknowledgement", "Escalate to the divisional office if unresolved", "Use CPGRAMS for a formal, tracked grievance"],
    },
  };

  const guidance = type ? GUIDANCE[type] : null;

  return (
    <div className="space-y-3">
      <Card className="border-blue-200 bg-blue-50/60 p-3 dark:border-blue-900 dark:bg-blue-950/20"><div className="flex flex-wrap items-center justify-between gap-2"><div className="min-w-0"><p className="text-xs font-bold text-blue-950 dark:text-blue-100">Account or policy service—not a CPGRAMS claim?</p><p className="mt-0.5 text-[10px] leading-4 text-blue-950/75 dark:text-blue-100/75">For savings maturity, death, premature closure, loan or withdrawal preparation, use Savings Scheme Intelligence. For PLI/RPLI maturity, surrender, loan or death claim, use Postal Insurance Intelligence.</p></div>{onOpenBusiness && <Button type="button" size="sm" className="h-8 shrink-0 text-xs" onClick={onOpenBusiness}>Open Business services</Button>}</div></Card>
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3"><HelpCircle className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Service Grievance</h3></div>
        <p className="text-xs text-muted-foreground mb-3">Pick your issue to see what to prepare and how to escalate. This is not the route to calculate, approve or settle a savings or insurance claim.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 mb-3">
          {types.map((t) => (<button key={t} onClick={() => setType(t === type ? "" : t)} className={`px-1.5 py-1 rounded text-[9px] font-medium text-left ${type === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>{t}</button>))}
        </div>

        {guidance && (
          <div className="mb-3 rounded-lg border border-primary/25 bg-primary/5 p-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary">Guidance · {type}</div>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Keep ready</div>
                <ul className="mt-1 space-y-1">
                  {guidance.prepare.map((item) => (<li key={item} className="flex gap-1.5 text-[11px] leading-4 text-foreground"><CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-emerald-600" />{item}</li>))}
                </ul>
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">How to escalate</div>
                <ol className="mt-1 space-y-1">
                  {guidance.steps.map((step, i) => (<li key={step} className="flex gap-1.5 text-[11px] leading-4 text-foreground"><span className="mt-0.5 grid h-3.5 w-3.5 flex-shrink-0 place-items-center rounded-full bg-primary/15 text-[8px] font-black text-primary">{i + 1}</span>{step}</li>))}
                </ol>
              </div>
            </div>
          </div>
        )}

        <Button className="w-full" disabled={!type} onClick={() => window.open("https://pgportal.gov.in/", "_blank")}><ExternalLink className="h-3.5 w-3.5 mr-1" /> Open CPGRAMS Portal{type ? ` for ${type}` : ""}</Button>
        <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
          <span>Start at the concerned post office — CPGRAMS is the formal escalation route.</span>
          <a href="https://www.indiapost.gov.in/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-primary hover:underline">India Post <ExternalLink className="h-2.5 w-2.5" /></a>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// FAQ CENTER
// ============================================================================
function FaqCenter() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const faqs = [
    { q: "What is the maximum weight of a letter?", a: "A letter can weigh up to 2 kg. Beyond this, it must be sent as a parcel." },
    { q: "Where should I affix postage stamps?", a: "Right-hand top corner of the address side." },
    { q: "How long does Speed Post take?", a: "24-72 hours for domestic delivery." },
    { q: "Registered Post vs Speed Post?", a: "Registered Post provides tracked delivery with acknowledgment. Speed Post is express time-bound delivery with end-to-end tracking." },
    { q: "Can I redirect my mail?", a: "Yes. Submit written redirection instructions at your post office. Free for letters within India; parcels charged half prepaid rate (NIL for troops). Valid 3 months." },
    { q: "How do I track my Speed Post article?", a: "Visit indiapost.gov.in and enter your 13-character tracking number (e.g. EM123456789IN)." },
    { q: "What savings schemes does India Post offer?", a: "9 schemes: SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF. Plus PLI/RPLI for insurance." },
    { q: "How do I open Sukanya Samriddhi account?", a: "Visit post office with child's birth certificate + parent's Aadhaar/PAN. For girl child under 10. Min Rs 250/year, max Rs 1.5L/year. 8.2% interest." },
  ];
  return (
    <div className="space-y-1">
      <div className="text-[9px] uppercase text-muted-foreground font-semibold mb-0.5">FAQ · {faqs.length} questions</div>
      {faqs.map((f, i) => {
        const isOpen = expanded === i;
        return (
          <Card key={i} className="overflow-hidden">
            <button onClick={() => setExpanded(isOpen ? null : i)} className="w-full text-left p-2 hover:bg-muted/30 transition-colors">
              <div className="flex items-center justify-between gap-2"><span className="text-[11px] font-semibold">{f.q}</span><ChevronRight className={`h-3 w-3 text-muted-foreground flex-shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} /></div>
            </button>
            {isOpen && <div className="px-2 pb-2 text-[10px] text-muted-foreground leading-relaxed">{f.a}</div>}
          </Card>
        );
      })}
    </div>
  );
}
