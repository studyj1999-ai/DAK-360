"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, Search, MapPin, Package, Calculator, PiggyBank,
  HelpCircle, Headphones, BookOpen, ChevronRight, ArrowLeft, ExternalLink, Loader2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  calculateLetterPostage, calculateParcelPostage,
  calculateSpeedPostDocument, calculateSpeedPostParcel,
  distanceLabels, type DistanceZone,
} from "@/data/tariffData";

type CitizenFeature = "home" | "track" | "find" | "services" | "postage" | "savings" | "complaints" | "faq" | "help";

interface Props { onNavigate?: (s: any) => void; }

const FEATURES = [
  { id: "track" as CitizenFeature, label: "Track Article", desc: "Track Speed Post, registered post, parcels", icon: Search, gradient: "from-purple-500 to-pink-500" },
  { id: "postage" as CitizenFeature, label: "Postage Calculator", desc: "Accurate rates — letter, parcel, Speed Post with GST", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  { id: "find" as CitizenFeature, label: "Find Post Office", desc: "Search 1.55 lakh post offices by PIN code", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
  { id: "services" as CitizenFeature, label: "Service Guide", desc: "12 citizen-facing postal services explained", icon: Package, gradient: "from-fuchsia-500 to-purple-500" },
  { id: "faq" as CitizenFeature, label: "FAQ Center", desc: "Common questions about postal services answered", icon: BookOpen, gradient: "from-fuchsia-600 to-purple-600" },
  { id: "complaints" as CitizenFeature, label: "Complaints", desc: "Register complaints via CPGRAMS portal", icon: HelpCircle, gradient: "from-pink-600 to-rose-600" },
];

export default function CitizenWorkspace({ onNavigate }: Props) {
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

          {/* Savings Schemes → navigates to Business mode */}
          {onNavigate && (
            <button onClick={() => onNavigate("business")}
              className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                <PiggyBank className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">Savings Schemes</div>
                <div className="text-[11px] text-muted-foreground line-clamp-1">SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF</div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </button>
          )}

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
          {feature === "find" && <FindPostOffice />}
          {feature === "services" && <ServiceGuide />}
          {feature === "postage" && <PostageCalculator />}
          {feature === "complaints" && <ComplaintAssistant />}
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

  const track = async () => {
    if (!trackingId.trim()) return;
    setLoading(true); setResult(null);
    try {
      const res = await fetch(`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`);
      if (res.ok) {
        setResult({ status: "found", message: "Opening India Post tracking portal..." });
        setTimeout(() => { window.open(`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`, "_blank"); }, 1500);
      } else {
        setResult({ status: "error", message: "India Post tracking unavailable. Try directly on indiapost.gov.in." });
      }
    } catch {
      setResult({ status: "offline", message: "Cannot connect to India Post.", details: ["Click below to open tracking directly."] });
    } finally { setLoading(false); }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3"><Search className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Track Your Article</h3></div>
      <p className="text-xs text-muted-foreground mb-3">Enter your Speed Post / Registered Post / Parcel tracking number.</p>
      <div className="flex gap-2">
        <Input placeholder="e.g. EM123456789IN" value={trackingId} onChange={(e) => setTrackingId(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && track()} className="flex-1" />
        <Button onClick={track} disabled={!trackingId.trim() || loading}>
          {loading ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Tracking...</> : <>Track <Search className="h-3 w-3 ml-1" /></>}
        </Button>
      </div>
      {result && (
        <div className={`mt-3 p-3 rounded-md border text-xs ${result.status === "found" ? "bg-green-50 dark:bg-green-950/20 border-green-200 text-green-700" : result.status === "offline" ? "bg-orange-50 dark:bg-orange-950/20 border-orange-200 text-orange-700" : "bg-red-50 dark:bg-red-950/20 border-red-200 text-red-700"}`}>
          <div className="font-semibold mb-1">{result.status === "found" ? "Found" : result.status === "offline" ? "Connection Error" : "Error"}</div>
          <p>{result.message}</p>
          {result.status === "offline" && <Button size="sm" variant="outline" className="mt-2 h-7 text-[10px]" onClick={() => window.open(`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`, "_blank")}>Open India Post <ExternalLink className="h-2.5 w-2.5 ml-1" /></Button>}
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
function FindPostOffice() {
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"pin" | "name">("pin");
  const [loading, setLoading] = useState(false);
  const [postOffices, setPostOffices] = useState<any[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [weather, setWeather] = useState<any | null>(null);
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
      const res = await fetch(`/api/pincode?q=${encodeURIComponent(q)}`);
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
    setGeo(null);
    setWeatherLoading(true);

    // Build a search query from the post office details
    const placeQuery = `${po.name}, ${po.district}, ${po.state}, ${po.pincode}, India`;

    try {
      // Geocode the post office to get coordinates
      const geoRes = await fetch(`/api/geocode?q=${encodeURIComponent(placeQuery)}`);
      const geoData = await geoRes.json();
      if (geoData.status === "success" && geoData.location) {
        setGeo(geoData.location);
        // Fetch weather using the geocoded coordinates
        const wRes = await fetch(`/api/weather?lat=${geoData.location.lat}&lon=${geoData.location.lon}`);
        const wData = await wRes.json();
        if (wData.status === "success") {
          setWeather(wData.weather);
        }
      }
    } catch (e) {
      console.log("Weather/geo fetch failed");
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
        <Badge variant="outline" className="text-[8px] py-0 ml-auto">Live India Post API</Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Search India&apos;s 1.55 lakh+ post offices by PIN code or name — results, map &amp; weather shown inline.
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
              {weather.daily && (
                <div className="mt-2 pt-2 border-t border-blue-200/50 dark:border-blue-800/40 text-[10px] text-muted-foreground">
                  🌡️ H: {weather.daily.maxTemp?.toFixed(1)}°C · L: {weather.daily.minTemp?.toFixed(1)}°C
                  &nbsp;·&nbsp;🌅 {weather.daily.sunrise ? new Date(weather.daily.sunrise).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—"}
                  &nbsp;·&nbsp;🌇 {weather.daily.sunset ? new Date(weather.daily.sunset).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—"}
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}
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
function PostageCalculator() {
  const [weight, setWeight] = useState("");
  const [type, setType] = useState<"letter" | "parcel" | "speedpost_doc" | "speedpost_parcel">("letter");
  const [zone, setZone] = useState<DistanceZone>("local");
  const [otpDelivery, setOtpDelivery] = useState(false);
  const [proofOfDelivery, setProofOfDelivery] = useState(false);

  const calc = () => {
    const w = parseInt(weight) || 0;
    if (w <= 0) return null;
    if (type === "letter") return calculateLetterPostage(w);
    if (type === "parcel") return calculateParcelPostage(w);
    if (type === "speedpost_doc") return calculateSpeedPostDocument(w, zone, { otpDelivery, proofOfDelivery });
    if (type === "speedpost_parcel") return calculateSpeedPostParcel(w, zone);
    return null;
  };

  const result = calc();
  const showZone = type === "speedpost_doc" || type === "speedpost_parcel";

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Calculator className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Postage Calculator</h3>
        <Badge variant="outline" className="text-[8px] py-0 ml-auto">India Post Tariff</Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-3">Accurate rates based on official India Post tariff (w.e.f. 01.10.2020). GST included.</p>
      <div className="space-y-3">
        <div>
          <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Article Type</div>
          <div className="grid grid-cols-2 gap-1.5">
            {([{"v":"letter","l":"Letter"},{"v":"parcel","l":"Parcel"},{"v":"speedpost_doc","l":"Speed Post Doc"},{"v":"speedpost_parcel","l":"Speed Post Parcel"}] as const).map((t) => (
              <Button key={t.v} variant={type === t.v ? "default" : "outline"} size="sm" onClick={() => setType(t.v)} className="text-[11px] h-8">{t.l}</Button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Weight (grams)</div>
          <Input type="number" inputMode="numeric" placeholder="Enter weight in grams" value={weight} onChange={(e) => setWeight(e.target.value.replace(/[^0-9]/g, ""))} />
        </div>
        {showZone && (
          <div>
            <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Distance Zone</div>
            <select value={zone} onChange={(e) => setZone(e.target.value as DistanceZone)} className="w-full px-2 py-1.5 rounded-md border border-border bg-background text-xs">
              {Object.entries(distanceLabels).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
            </select>
          </div>
        )}
        {type === "speedpost_doc" && (
          <div className="flex gap-3">
            <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={otpDelivery} onChange={(e) => setOtpDelivery(e.target.checked)} className="h-3.5 w-3.5" /><span className="text-[11px]">OTP Delivery (+Rs 5)</span></label>
            <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={proofOfDelivery} onChange={(e) => setProofOfDelivery(e.target.checked)} className="h-3.5 w-3.5" /><span className="text-[11px]">Proof of Delivery (+Rs 5)</span></label>
          </div>
        )}
        {result && (
          <div className="p-3 rounded-lg dak-gradient text-white">
            <div className="text-[10px] uppercase font-bold text-white/70 mb-1">Total Postage (incl. GST)</div>
            <div className="text-2xl font-extrabold">Rs. {"total" in result ? result.total : 0}</div>
            <div className="text-[10px] text-white/80 mt-1">For {weight}g {type === "letter" ? "letter" : type === "parcel" ? "parcel" : type === "speedpost_doc" ? "Speed Post document" : "Speed Post parcel"}{showZone && ` · ${distanceLabels[zone]}`}</div>
            {"breakdown" in result && result.breakdown.length > 0 && (
              <div className="mt-2 pt-2 border-t border-white/20 space-y-0.5">
                {result.breakdown.map((line, i) => (<div key={i} className="text-[9px] text-white/70">{line}</div>))}
              </div>
            )}
          </div>
        )}
        <div className="text-[10px] text-muted-foreground p-2 rounded-md bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
          Rates from India Post tariff (w.e.f. 01.10.2020). GST 18% included. For insurance, visit nearest post office.
        </div>
      </div>
    </Card>
  );
}

// ============================================================================
// COMPLAINTS
// ============================================================================
function ComplaintAssistant() {
  const [type, setType] = useState("");
  const types = ["Loss of article", "Delay in delivery", "Wrong delivery", "Damaged article", "Non-delivery of MO", "Misbehavior by staff", "SB complaint", "PLI/RPLI claim", "Other"];
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3"><HelpCircle className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Register a Complaint</h3></div>
      <p className="text-xs text-muted-foreground mb-3">India Post uses CPGRAMS for all citizen complaints.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1 mb-3">
        {types.map((t) => (<button key={t} onClick={() => setType(t)} className={`px-1.5 py-1 rounded text-[9px] font-medium text-left ${type === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>{t}</button>))}
      </div>
      <Button className="w-full" disabled={!type} onClick={() => window.open("https://pgportal.gov.in/", "_blank")}><ExternalLink className="h-3.5 w-3.5 mr-1" /> Open CPGRAMS Portal</Button>
    </Card>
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
