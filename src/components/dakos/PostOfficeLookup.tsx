"use client";

import { useState, useMemo, useEffect } from "react";
import {
  MapPin, Search, ExternalLink, Loader2, Copy, Check, Bookmark, BookmarkCheck,
  Compass, Navigation, Filter, Layers, Navigation2, AlertCircle, AlertTriangle,
  RotateCcw, ShieldAlert, MapPinOff, ArrowRight, CornerDownRight, CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { deviceHeaders } from "@/lib/deviceKey";

/* ─────────────────────────────────────────────────────────────────────
 * Find Post Office — Live PIN/name lookup with robust GPS handling:
 * - Clear location permission states (prompt, granted, denied)
 * - Actionable browser permission guidance
 * - Instant manual district/city fallback
 * - Granular error recovery states (Timeout, Signal, Reverse-geocode)
 * - Haversine distance in km + Office classification filters (HO/SO/BO)
 * ───────────────────────────────────────────────────────────────────── */

const POPULAR_PINS = [
  { pin: "110001", label: "New Delhi GPO" },
  { pin: "400001", label: "Mumbai GPO" },
  { pin: "560001", label: "Bengaluru GPO" },
  { pin: "600001", label: "Chennai GPO" },
  { pin: "700001", label: "Kolkata GPO" },
  { pin: "500001", label: "Hyderabad GPO" },
];

const POPULAR_CITIES = [
  "New Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Pune",
  "Chennai", "Kolkata", "Ahmedabad", "Jaipur", "Lucknow", "Patna",
];

export type OfficeTypeFilter = "ALL" | "HO" | "SO" | "BO";

type GpsErrorType = "PERMISSION_DENIED" | "POSITION_UNAVAILABLE" | "TIMEOUT" | "REVERSE_GEOCODE_FAILED" | "NOT_SUPPORTED" | null;

function calculateHaversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function PostOfficeLookup() {
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"pin" | "name">("pin");
  const [typeFilter, setTypeFilter] = useState<OfficeTypeFilter>("ALL");
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<GpsErrorType>(null);
  const [permissionStatus, setPermissionStatus] = useState<"prompt" | "granted" | "denied" | "unknown">("unknown");
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [userLocationName, setUserLocationName] = useState<string>("");
  const [gpsAccuracy, setGpsAccuracy] = useState<number | null>(null);
  const [nearby, setNearby] = useState<{ name: string; lat: number; lon: number; km: number; pincode: string | null; area: string }[]>([]);
  const [postOffices, setPostOffices] = useState<any[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [geo, setGeo] = useState<any | null>(null);
  const [mapLoading, setMapLoading] = useState(false);
  const [copiedPin, setCopiedPin] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [savedPoList, setSavedPoList] = useState<string[]>([]);

  // Safe SSR hydration check for saved bookmarks
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dak360_saved_pos");
      if (saved) setSavedPoList(JSON.parse(saved));
    } catch {}
  }, []);

  // Monitor browser geolocation permission state where supported
  useEffect(() => {
    if (typeof navigator !== "undefined" && "permissions" in navigator && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: "geolocation" as PermissionName })
        .then((permission) => {
          setPermissionStatus(permission.state);
          permission.onchange = () => {
            setPermissionStatus(permission.state);
            if (permission.state === "granted") {
              setGpsError(null);
            }
          };
        })
        .catch(() => {
          setPermissionStatus("unknown");
        });
    }
  }, []);

  const runDirectSearch = async (targetQuery: string, mode: "pin" | "name") => {
    const q = targetQuery.trim();
    if (!q) return;
    setQuery(q);
    setSearchMode(mode);
    setLoading(true);
    setErrorMsg("");
    setGpsError(null);
    setPostOffices([]);
    setSelected(null);
    setGeo(null);

    try {
      const res = await fetch(`/api/pincode?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (data.status === "success" && data.postOffices?.length > 0) {
        setPostOffices(data.postOffices);
      } else {
        setErrorMsg(data.message || `No post offices found for "${q}". Try checking the PIN code or search by city name.`);
      }
    } catch (e) {
      setErrorMsg("Network error: Could not reach the postal directory. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    await runDirectSearch(query, searchMode);
  };

  // Live GPS Geolocation with clear error code handling
  const handleFindNearest = () => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setGpsError("NOT_SUPPORTED");
      return;
    }

    setGpsLoading(true);
    setGpsError(null);
    setErrorMsg("");

    setNearby([]);
    setGpsAccuracy(null);

    // The first fix is often a coarse Wi-Fi/cell estimate (hundreds of
    // metres off). Watch for up to 15 s and keep the most accurate fix,
    // stopping early once it is within 30 m.
    let best: GeolocationPosition | null = null;
    let done = false;
    const finish = (watchId: number) => {
      if (done) return;
      done = true;
      navigator.geolocation.clearWatch(watchId);
      clearTimeout(timer);
      if (best) void applyFix(best);
    };
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        if (!best || pos.coords.accuracy < best.coords.accuracy) best = pos;
        setGpsAccuracy(Math.round(best.coords.accuracy));
        if (pos.coords.accuracy <= 30) finish(watchId);
      },
      (err) => {
        if (best) return finish(watchId); // keep the fix we already have
        done = true;
        navigator.geolocation.clearWatch(watchId);
        clearTimeout(timer);
        setGpsLoading(false);
        if (err.code === 1) {
          setPermissionStatus("denied");
          setGpsError("PERMISSION_DENIED");
        } else if (err.code === 3) {
          setGpsError("TIMEOUT");
        } else {
          setGpsError("POSITION_UNAVAILABLE");
        }
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 }
    );
    const timer = setTimeout(() => {
      if (best) finish(watchId);
      else {
        done = true;
        navigator.geolocation.clearWatch(watchId);
        setGpsLoading(false);
        setGpsError("TIMEOUT");
      }
    }, 15000);
  };

  const applyFix = async (pos: GeolocationPosition) => {
    const { latitude, longitude, accuracy } = pos.coords;
    setUserCoords({ lat: latitude, lon: longitude });
    setGpsAccuracy(Math.round(accuracy));
    setPermissionStatus("granted");
    try {
      // Mapped offices give real distances; the reverse-geocoded address
      // names the locality. Both in parallel.
      const [nearRes, geoRes] = await Promise.all([
        fetch(`/api/nearby?lat=${latitude}&lon=${longitude}`).then((r) => r.json()).catch(() => null),
        fetch(`/api/geocode?lat=${latitude}&lon=${longitude}`).then((r) => r.json()).catch(() => null),
      ]);
      const offices = nearRes?.status === "success" ? nearRes.offices : [];
      setNearby(offices);
      const addr = geoRes?.status === "success" ? geoRes.location?.address || {} : {};
      const locality = addr.suburb || addr.neighbourhood || addr.city || addr.town || addr.village || addr.county || "";
      setUserLocationName(locality);
      // Directory lookup: prefer the PIN of the nearest mapped office (OSM
      // address postcodes are often a neighbouring PIN), then the address PIN.
      const pin = offices.find((o: { pincode: string | null }) => o.pincode)?.pincode
        || addr.postcode?.replace(/\D/g, "").slice(0, 6);
      if (pin && pin.length === 6) await runDirectSearch(pin, "pin");
      else if (locality) await runDirectSearch(locality, "name");
      else if (!offices.length) setGpsError("REVERSE_GEOCODE_FAILED");
    } catch {
      setGpsError("REVERSE_GEOCODE_FAILED");
    } finally {
      setGpsLoading(false);
    }
  };

  const copyToClipboard = (content: string, type: "pin" | "address") => {
    try {
      navigator.clipboard.writeText(content);
      if (type === "pin") {
        setCopiedPin(true);
        setTimeout(() => setCopiedPin(false), 2000);
      } else {
        setCopiedAddress(true);
        setTimeout(() => setCopiedAddress(false), 2000);
      }
    } catch (e) {
      console.warn("Clipboard write failed", e);
    }
  };

  const toggleSavePo = (po: any) => {
    const key = `${po.name}_${po.pincode}`;
    setSavedPoList((prev) => {
      const exists = prev.includes(key);
      const next = exists ? prev.filter((k) => k !== key) : [...prev, key];
      try {
        localStorage.setItem("dak360_saved_pos", JSON.stringify(next));
      } catch {}

      if (exists) {
        fetch(`/api/bookmarks?itemType=post_office&itemId=${encodeURIComponent(key)}`, { method: "DELETE", headers: deviceHeaders() }).catch(() => null);
      } else {
        fetch("/api/bookmarks", {
          method: "POST",
          headers: deviceHeaders(true),
          body: JSON.stringify({
            itemType: "post_office",
            itemId: key,
            title: `${po.name} (${po.pincode})`,
            metadata: { district: po.district, state: po.state, branchType: po.branchType },
          }),
        }).catch(() => null);
      }

      return next;
    });
  };

  const handleSelectPostOffice = async (po: any) => {
    setSelected(po);
    setGeo(null);
    setMapLoading(true);

    const placeQuery = `${po.name}, ${po.district}, ${po.state}, ${po.pincode}, India`;

    try {
      const geoRes = await fetch(`/api/geocode?q=${encodeURIComponent(placeQuery)}`);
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

  // Office classification counts & filtering
  const counts = useMemo(() => {
    let ho = 0, so = 0, bo = 0;
    postOffices.forEach((p) => {
      const bt = (p.branchType || "").toLowerCase();
      if (bt.includes("head") || bt === "ho") ho++;
      else if (bt.includes("sub") || bt === "so") so++;
      else bo++;
    });
    return { all: postOffices.length, ho, so, bo };
  }, [postOffices]);

  const filteredOffices = useMemo(() => {
    if (typeFilter === "ALL") return postOffices;
    return postOffices.filter((p) => {
      const bt = (p.branchType || "").toLowerCase();
      if (typeFilter === "HO") return bt.includes("head") || bt === "ho";
      if (typeFilter === "SO") return bt.includes("sub") || bt === "so";
      if (typeFilter === "BO") return bt.includes("branch") || bt === "bo";
      return true;
    });
  }, [postOffices, typeFilter]);

  const mapSrc = geo
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${geo.lon - 0.02}%2C${geo.lat - 0.02}%2C${geo.lon + 0.02}%2C${geo.lat + 0.02}&layer=mapnik&marker=${geo.lat}%2C${geo.lon}`
    : null;

  return (
    <Card className="p-4 space-y-3">
      {/* ── Title Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Find Post Office</h3>
          <Badge variant="outline" className="text-[8px] py-0">LIVE GPS &amp; PIN</Badge>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handleFindNearest}
          disabled={gpsLoading}
          className={`h-7 text-xs gap-1.5 font-semibold ${
            permissionStatus === "denied"
              ? "border-amber-500/30 text-amber-700 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20"
              : "border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
          }`}
        >
          {gpsLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Navigation2 className="h-3.5 w-3.5" />
          )}
          <span>{gpsLoading ? "Detecting GPS..." : "Find Nearest (GPS)"}</span>
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Search any post office in India by 6-digit PIN code, office name, or use on-device GPS to locate your nearest post offices with live distance in km.
      </p>

      {/* ── Granular Location Permission & GPS Error Banner ── */}
      {gpsError && (
        <div className="p-3 rounded-lg border text-xs space-y-2 bg-amber-50/70 border-amber-500/30 dark:bg-amber-950/30 dark:border-amber-900/50">
          <div className="flex items-start gap-2">
            {gpsError === "PERMISSION_DENIED" ? (
              <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            ) : (
              <MapPinOff className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <div className="font-bold text-amber-900 dark:text-amber-200">
                {gpsError === "PERMISSION_DENIED" && "Location Access Denied"}
                {gpsError === "POSITION_UNAVAILABLE" && "GPS Signal Unavailable"}
                {gpsError === "TIMEOUT" && "GPS Location Request Timed Out"}
                {gpsError === "REVERSE_GEOCODE_FAILED" && "Coordinates Found, PIN Not Detected"}
                {gpsError === "NOT_SUPPORTED" && "Geolocation Not Supported"}
              </div>

              <div className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5 leading-relaxed">
                {gpsError === "PERMISSION_DENIED" && (
                  <span>
                    Your browser or device has blocked location access. Tap the lock/tune icon in your address bar, enable <strong>Location</strong>, and try again — or pick a city below.
                  </span>
                )}
                {gpsError === "POSITION_UNAVAILABLE" && (
                  <span>
                    Your device could not get a GPS fix. Please ensure location services are turned on in your device settings or use the manual search below.
                  </span>
                )}
                {gpsError === "TIMEOUT" && (
                  <span>
                    Location lookup took longer than 12 seconds. Tap <strong>Retry GPS</strong> or use the manual city/PIN search below.
                  </span>
                )}
                {gpsError === "REVERSE_GEOCODE_FAILED" && (
                  <span>
                    We detected coordinates ({userCoords ? `${userCoords.lat.toFixed(2)}°N, ${userCoords.lon.toFixed(2)}°E` : "your area"}), but could not match an official PIN. Please enter your PIN or city name manually.
                  </span>
                )}
                {gpsError === "NOT_SUPPORTED" && (
                  <span>This browser does not support HTML5 geolocation. Please search manually by PIN code or city.</span>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons inside error banner */}
          <div className="flex items-center gap-2 pt-1 border-t border-amber-200 dark:border-amber-900/50 flex-wrap">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleFindNearest}
              disabled={gpsLoading}
              className="h-6 text-[10px] px-2 font-semibold bg-white dark:bg-card border-amber-400 text-amber-900 dark:text-amber-200"
            >
              <RotateCcw className="h-3 w-3 mr-1" /> Retry GPS
            </Button>
            <button
              type="button"
              onClick={() => { setSearchMode("name"); setGpsError(null); }}
              className="text-[10px] font-bold text-amber-900 dark:text-amber-200 hover:underline flex items-center gap-0.5"
            >
              Switch to Manual Search <ArrowRight className="h-2.5 w-2.5" />
            </button>
          </div>
        </div>
      )}

      {/* Mode toggle */}
      <div className="flex gap-1 p-0.5 bg-muted rounded-md">
        <button
          onClick={() => { setSearchMode("pin"); setQuery(""); setPostOffices([]); setErrorMsg(""); setGpsError(null); }}
          className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${searchMode === "pin" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
        >
          Search by PIN
        </button>
        <button
          onClick={() => { setSearchMode("name"); setQuery(""); setPostOffices([]); setErrorMsg(""); setGpsError(null); }}
          className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${searchMode === "name" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
        >
          Search by Name / City
        </button>
      </div>

      {/* Search input */}
      <div className="flex gap-2">
        <Input
          placeholder={searchMode === "pin" ? "Enter 6-digit PIN code (e.g. 110001)" : "Enter office, district, or city (e.g. Connaught Place)"}
          value={query}
          onChange={(e) => {
            if (searchMode === "pin") {
              setQuery(e.target.value.replace(/[^0-9]/g, "").slice(0, 6));
            } else {
              setQuery(e.target.value.slice(0, 60));
            }
          }}
          onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
          className="flex-1 text-xs"
          maxLength={searchMode === "pin" ? 6 : 60}
        />
        <Button
          disabled={!query || loading || (searchMode === "pin" && query.length !== 6)}
          onClick={handleSearch}
          className="text-xs h-9 font-semibold"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
          <span className="ml-1">Search</span>
        </Button>
      </div>

      {/* ── Manual Location Fallback: Popular Metros & Cities ── */}
      <div className="space-y-1.5 pt-0.5">
        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
          <span className="text-muted-foreground font-semibold">⚡ Quick Metros:</span>
          {POPULAR_PINS.map((mp) => (
            <button
              key={mp.pin}
              type="button"
              onClick={() => runDirectSearch(mp.pin, "pin")}
              className="rounded bg-muted/60 px-2 py-0.5 font-medium hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {mp.pin} <span className="text-muted-foreground">({mp.label.split(" ")[0]})</span>
            </button>
          ))}
        </div>

        {/* City fallback chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
          <span className="text-muted-foreground font-semibold">📍 Major Districts:</span>
          {POPULAR_CITIES.slice(0, 7).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => runDirectSearch(city, "name")}
              className="rounded bg-muted/50 px-2 py-0.5 font-medium hover:bg-primary/10 hover:text-primary transition-colors text-slate-600 dark:text-slate-400"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Search Error / Feedback */}
      {errorMsg && (
        <div className="p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-md flex items-start gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="font-semibold">{errorMsg}</div>
            <div className="text-[10px] text-muted-foreground mt-1 flex items-center gap-2">
              <span>Try checking:</span>
              <button
                type="button"
                onClick={() => { setSearchMode("name"); setQuery("GPO"); }}
                className="underline hover:text-foreground font-medium"
              >
                Search "GPO"
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => runDirectSearch("110001", "pin")}
                className="underline hover:text-foreground font-medium"
              >
                Reset to 110001
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User GPS Active Status Banner */}
      {userCoords && !gpsError && (
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300">
          <div className="flex items-center gap-1.5 truncate">
            <Compass className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span className="truncate">
              GPS active: {userLocationName ? `${userLocationName} · ` : ""}
              {userCoords.lat.toFixed(4)}°N, {userCoords.lon.toFixed(4)}°E
            </span>
          </div>
          <span className="text-[10px] font-bold shrink-0 ml-1">
            {gpsAccuracy !== null ? `±${gpsAccuracy < 1000 ? `${gpsAccuracy} m` : `${(gpsAccuracy / 1000).toFixed(1)} km`}` : "Live"}
          </span>
        </div>
      )}
      {userCoords && gpsAccuracy !== null && gpsAccuracy > 500 && (
        <p className="text-[10px] text-amber-700 dark:text-amber-400">
          Location is approximate (±{(gpsAccuracy / 1000).toFixed(1)} km). Turn on precise location / GPS and try again outdoors for exact distances.
        </p>
      )}

      {nearby.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
            <Navigation className="h-3 w-3" /> Nearest on the map
          </span>
          {nearby.slice(0, 5).map((o) => (
            <div key={`${o.lat},${o.lon}`} className="flex items-center gap-2 p-2 rounded-lg border border-border bg-card text-xs">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-0"
              >
                <div className="font-semibold break-words">{o.name}{o.pincode ? ` (${o.pincode})` : ""}</div>
                {o.area && <div className="text-[10px] text-muted-foreground truncate">{o.area}</div>}
              </a>
              <Badge className="text-[9px] py-0 bg-primary/10 text-primary border-primary/30 font-bold shrink-0">{o.km} km</Badge>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${o.lat},${o.lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-primary"
                aria-label={`Directions to ${o.name}`}
              >
                <Navigation2 className="h-4 w-4" />
              </a>
            </div>
          ))}
          <p className="text-[9px] text-muted-foreground">Straight-line distance · map data © OpenStreetMap contributors</p>
        </div>
      )}

      {/* ── Office Hierarchy Filters (HO / SO / BO) ── */}
      {postOffices.length > 0 && (
        <div className="space-y-2 pt-1 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
              <Layers className="h-3 w-3 text-primary" /> Office Classification Filters:
            </span>
            <span className="text-[10px] text-muted-foreground">
              Showing {filteredOffices.length} of {postOffices.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setTypeFilter("ALL")}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                typeFilter === "ALL"
                  ? "bg-foreground text-background shadow-xs"
                  : "bg-muted/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              All Offices ({counts.all})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter("HO")}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                typeFilter === "HO"
                  ? "bg-purple-600 text-white shadow-xs"
                  : "bg-purple-500/10 text-purple-700 dark:text-purple-300 hover:bg-purple-500/20"
              }`}
            >
              Head Office · HO ({counts.ho})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter("SO")}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                typeFilter === "SO"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20"
              }`}
            >
              Sub Office · SO ({counts.so})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter("BO")}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                typeFilter === "BO"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
              }`}
            >
              Branch Office · BO ({counts.bo})
            </button>
          </div>
        </div>
      )}

      {/* Post office results list */}
      {postOffices.length > 0 && (
        <div className="space-y-1.5 max-h-72 overflow-y-auto dak-scroll">
          {filteredOffices.length === 0 ? (
            <div className="p-4 text-center text-xs text-muted-foreground bg-muted/20 rounded-lg">
              No post offices match the selected "{typeFilter}" classification filter.
            </div>
          ) : (
            filteredOffices.map((po, i) => {
              const isHO = (po.branchType || "").toLowerCase().includes("head") || po.branchType === "HO";
              const isSO = (po.branchType || "").toLowerCase().includes("sub") || po.branchType === "SO";

              // Approximate distance if user GPS is available and we have location coordinates
              const distanceKm = userCoords && geo && selected?.name === po.name
                ? calculateHaversineDistanceKm(userCoords.lat, userCoords.lon, geo.lat, geo.lon)
                : null;

              return (
                <button
                  key={i}
                  onClick={() => handleSelectPostOffice(po)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-all ${
                    selected?.name === po.name && selected?.pincode === po.pincode
                      ? "border-primary bg-primary/5 shadow-xs"
                      : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className={`h-4 w-4 shrink-0 ${isHO ? "text-purple-600" : isSO ? "text-blue-600" : "text-emerald-600"}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-xs truncate text-foreground">{po.name}</span>
                        <span className="font-mono text-xs text-muted-foreground font-semibold">({po.pincode})</span>
                        <Badge
                          variant="outline"
                          className={`text-[8px] py-0 font-bold ${
                            isHO
                              ? "border-purple-500/40 text-purple-700 dark:text-purple-300 bg-purple-500/10"
                              : isSO
                              ? "border-blue-500/40 text-blue-700 dark:text-blue-300 bg-blue-500/10"
                              : "border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10"
                          }`}
                        >
                          {isHO ? "HO" : isSO ? "SO" : "BO"}
                        </Badge>
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate mt-0.5">
                        {po.district}, {po.state}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {po.deliveryStatus === "Delivery" && (
                        <Badge variant="outline" className="text-[8px] py-0 border-emerald-500/40 text-emerald-600 dark:text-emerald-400">
                          Delivery
                        </Badge>
                      )}
                      {distanceKm !== null && (
                        <Badge className="text-[9px] py-0 bg-primary/10 text-primary border-primary/30 font-bold">
                          ~{distanceKm} km
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="mt-1 text-[9px] text-muted-foreground flex items-center justify-between">
                    <span>
                      {po.branchType} · {po.division} Division
                    </span>
                    {po.relatedHeadoffice && (
                      <span className="truncate ml-2 text-slate-500">HO: {po.relatedHeadoffice}</span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      {/* Selected post office details + map + navigation directions */}
      {selected && (
        <div className="space-y-3 border-t border-border pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-primary font-bold">
                Selected: {selected.name} · PIN {selected.pincode}
              </div>
              <div className="text-xs text-muted-foreground">
                {selected.branchType} · {selected.deliveryStatus} Office
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selected.name} Post Office ${selected.pincode} India`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-7 items-center rounded-md border border-rose-500/30 bg-rose-500/10 px-2 text-[10px] font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20"
              >
                <Navigation className="mr-1 h-3 w-3" /> Get Directions
              </a>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 text-[10px] px-2 gap-1 font-semibold"
                onClick={() => copyToClipboard(selected.pincode, "pin")}
              >
                {copiedPin ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                {copiedPin ? "Copied PIN" : "Copy PIN"}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 text-[10px] px-2 gap-1 font-semibold"
                onClick={() =>
                  copyToClipboard(
                    `${selected.name}, ${selected.district}, ${selected.state} - ${selected.pincode}`,
                    "address"
                  )
                }
              >
                {copiedAddress ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                {copiedAddress ? "Copied Address" : "Copy Address"}
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => toggleSavePo(selected)}
                title={savedPoList.includes(`${selected.name}_${selected.pincode}`) ? "Saved to Bookmarks" : "Save to Bookmarks"}
              >
                {savedPoList.includes(`${selected.name}_${selected.pincode}`) ? (
                  <BookmarkCheck className="h-4 w-4 text-primary" />
                ) : (
                  <Bookmark className="h-4 w-4 text-muted-foreground hover:text-primary" />
                )}
              </Button>

              <a
                href="https://www.indiapost.gov.in/locate-postoffice"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-7 items-center rounded-md border border-primary/30 bg-primary/5 px-2 text-[10px] font-semibold text-primary hover:bg-primary/10"
              >
                Official <ExternalLink className="ml-1 h-2.5 w-2.5" />
              </a>
            </div>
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
              <div className="text-[9px] uppercase text-muted-foreground">Division &amp; Region</div>
              <div className="font-semibold truncate">{selected.division} / {selected.region}</div>
            </div>
            <div className="p-2 bg-muted/40 rounded">
              <div className="text-[9px] uppercase text-muted-foreground">Hierarchy Chain</div>
              <div className="font-semibold truncate">
                {selected.relatedSuboffice ? `SO: ${selected.relatedSuboffice} · ` : ""}
                HO: {selected.relatedHeadoffice || "N/A"}
              </div>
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

      <p className="mt-3 rounded-md border border-pink-200 bg-pink-50/60 p-2 text-[10px] leading-4 text-muted-foreground dark:border-pink-900 dark:bg-pink-950/20">
        Result data is supplied by postal-code provider records. Use the official India Post directory above for service or counter timings.
      </p>
    </Card>
  );
}

export default PostOfficeLookup;
