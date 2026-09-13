"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, Search, MapPin, Calculator, Store, HeartPulse, ScanSearch, PackageSearch,
  Headphones, ChevronRight, ArrowLeft, ExternalLink, Loader2, Timer, ClipboardCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import CounterTrainer from "./CounterTrainer";
import HealthCoverGuide from "./HealthCoverGuide";
import ArticleDecoder from "./ArticleDecoder";
import SendChecker from "./SendChecker";
import DeliveryClockGuide from "./DeliveryClockGuide";
import CustomsDeskGuide from "./CustomsDeskGuide";

/* ─────────────────────────────────────────────────────────────────────
 * Citizen Desk — rewritten from scratch.
 * One purpose: the postal counter, both sides of it.
 *   · Train behind it  → Virtual Counter (flagship)
 *   · Understand it    → Delivery Clock, Customs Desk, Health Cover,
 *                         Article Decoder, Send Checker
 *   · Use it           → Find Post Office, Booking Rates, DAK AI
 * Static link-farm tiles (service list, FAQ, thin track-out, grievance
 * page) are gone — every tile below does real work.
 * ───────────────────────────────────────────────────────────────────── */

type CitizenFeature =
  | "home" | "counter" | "clock" | "customs" | "health" | "decode" | "send" | "find";

interface Props { onNavigate?: (s: any) => void; onOpenBooking?: () => void; }

const FEATURES = [
  { id: "clock" as CitizenFeature, label: "Delivery Clock", desc: "24 & 48-hr guaranteed Speed Post", icon: Timer, gradient: "from-amber-500 to-orange-600" },
  { id: "customs" as CitizenFeature, label: "Customs Desk", desc: "Send abroad — full checklist", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  { id: "decode" as CitizenFeature, label: "Article Decoder", desc: "Read any tracking number like a clerk", icon: ScanSearch, gradient: "from-sky-500 to-blue-600" },
  { id: "send" as CitizenFeature, label: "Send Checker", desc: "Can I post this? — rules verdict", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  { id: "health" as CitizenFeature, label: "Health Cover", desc: "IPPB route to insurance — full guide", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
  { id: "find" as CitizenFeature, label: "Find Post Office", desc: "Search by PIN or name + map", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
];

const META_BY_ID: Record<CitizenFeature, { label: string; icon: typeof Store; gradient: string }> = {
  home: { label: "Citizen", icon: Globe, gradient: "from-purple-500 to-pink-500" },
  counter: { label: "Virtual Counter", icon: Store, gradient: "from-red-500 to-orange-500" },
  clock: { label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
  customs: { label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  decode: { label: "Article Decoder", icon: ScanSearch, gradient: "from-sky-500 to-blue-600" },
  send: { label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  health: { label: "Health Cover", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
  find: { label: "Find Post Office", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
};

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
            <p className="text-[11px] text-muted-foreground">The postal counter — both sides of it</p>
          </div>
        </div>

        {/* Virtual Counter — the flagship trainer */}
        <button onClick={() => setFeature("counter")}
          className="dak-lift group w-full flex items-center gap-3 p-3 rounded-xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent hover:border-primary/50 transition-all text-left">
          <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center flex-shrink-0 shadow-md dak-glow">
            <Store className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm">Virtual Counter</span>
              <Badge variant="outline" className="text-[8px] py-0 border-primary/40 text-primary">Trainer</Badge>
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground line-clamp-2">Serve simulated customers — service choice, tariff quote, procedure. Graded on the verified tariff engine.</div>
          </div>
          <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-all" />
        </button>

        {/* Real tools — every tile below does real work */}
        <div className="dak-stagger grid grid-cols-2 gap-2 sm:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => setFeature(f.id)}
                className="dak-lift group flex min-w-0 flex-col gap-2 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{f.label}</div>
                  <div className="mt-0.5 text-[10px] leading-3 text-muted-foreground line-clamp-2">{f.desc}</div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}

          {/* Booking rates — deep-links straight into the Business rate finder */}
          {onOpenBooking && (
            <button onClick={onOpenBooking}
              className="dak-lift group flex min-w-0 flex-col gap-2 p-2.5 rounded-xl border border-violet-200/70 bg-card hover:border-primary/40 transition-all text-left">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                <Calculator className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold leading-tight">Booking Rates</div>
                <div className="mt-0.5 text-[10px] leading-3 text-muted-foreground line-clamp-2">Current verified tariffs</div>
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </button>
          )}
        </div>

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
    );
  }

  const meta = META_BY_ID[feature];
  const Icon = meta?.icon;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${meta.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{meta?.label}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "counter" && <CounterTrainer />}
          {feature === "clock" && <DeliveryClockGuide />}
          {feature === "customs" && <CustomsDeskGuide />}
          {feature === "decode" && <ArticleDecoder />}
          {feature === "send" && <SendChecker />}
          {feature === "health" && <HealthCoverGuide />}
          {feature === "find" && <PostOfficeLookup />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// FIND POST OFFICE — live PIN/name lookup with map
// ============================================================================
export function PostOfficeLookup() {
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"pin" | "name">("pin");
  const [loading, setLoading] = useState(false);
  const [postOffices, setPostOffices] = useState<any[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [geo, setGeo] = useState<any | null>(null);
  const [mapLoading, setMapLoading] = useState(false);

  const handleSearch = async () => {
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    setErrorMsg("");
    setPostOffices([]);
    setSelected(null);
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
    setGeo(null);
    setMapLoading(true);

    // Build a search query from the post office details
    const placeQuery = `${po.name}, ${po.district}, ${po.state}, ${po.pincode}, India`;

    try {
      // Geocode the post office to get coordinates for the map
      const geoRes = await fetch(`/api/v1/external/geocode?q=${encodeURIComponent(placeQuery)}`);
      const geoData = await geoRes.json();
      if (geoData.status === "success" && geoData.location) {
        setGeo(geoData.location);
      }
    } catch (e) {
      console.log("Geocode fetch failed");
    } finally {
      setMapLoading(false);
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
                Search post-office records by PIN code or name — results and location map shown inline. Use the official details link to verify service information.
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

      {/* Selected post office details + map */}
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
          ) : mapLoading ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Locating on map...
            </div>
          ) : null}
        </div>
              )}
              <p className="mt-3 rounded-md border border-pink-200 bg-pink-50/60 p-2 text-[10px] leading-4 text-muted-foreground dark:border-pink-900 dark:bg-pink-950/20">Result data is supplied by a postal-code lookup provider, not presented as an official India Post API response. Verify service or delivery information on the India Post page above. PIN/place results are never used to infer booking rates or tariff zones.</p>
            </Card>
  );
}
