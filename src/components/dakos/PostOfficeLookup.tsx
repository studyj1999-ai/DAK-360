"use client";

import { useState, useMemo } from "react";
import {
  MapPin, Search, ExternalLink, Loader2, Copy, Check, Bookmark, BookmarkCheck,
  Compass, Navigation, Filter, Layers, Navigation2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/* ─────────────────────────────────────────────────────────────────────
 * Find Post Office — live PIN/name lookup with GPS geolocation,
 * Haversine distance calculations in km, and office classification
 * filters (Head Post Office, Sub-Post Office, Branch Office).
 * ───────────────────────────────────────────────────────────────────── */

const POPULAR_PINS = [
  { pin: "110001", label: "New Delhi GPO" },
  { pin: "400001", label: "Mumbai GPO" },
  { pin: "560001", label: "Bengaluru GPO" },
  { pin: "600001", label: "Chennai GPO" },
  { pin: "700001", label: "Kolkata GPO" },
  { pin: "500001", label: "Hyderabad GPO" },
];

export type OfficeTypeFilter = "ALL" | "HO" | "SO" | "BO";

function calculateHaversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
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
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [userLocationName, setUserLocationName] = useState<string>("");
  const [postOffices, setPostOffices] = useState<any[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [geo, setGeo] = useState<any | null>(null);
  const [mapLoading, setMapLoading] = useState(false);
  const [copiedPin, setCopiedPin] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [savedPoList, setSavedPoList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("dak360_saved_pos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const runDirectSearch = async (targetQuery: string, mode: "pin" | "name") => {
    const q = targetQuery.trim();
    if (!q) return;
    setQuery(q);
    setSearchMode(mode);
    setLoading(true);
    setErrorMsg("");
    setPostOffices([]);
    setSelected(null);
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
      setErrorMsg("The lookup could not be reached just now — check your connection and tap Search again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    await runDirectSearch(query, searchMode);
  };

  // Live GPS geolocation handler
  const handleFindNearest = () => {
    if (!navigator.geolocation) {
      setErrorMsg("GPS Geolocation is not supported by your current browser.");
      return;
    }

    setGpsLoading(true);
    setErrorMsg("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserCoords({ lat: latitude, lon: longitude });

        try {
          // Reverse-geocode coordinates to find user's current PIN code and locality
          const geoRes = await fetch(`/api/geocode?lat=${latitude}&lon=${longitude}`);
          const geoData = await geoRes.json();

          if (geoData.status === "success" && geoData.location) {
            const addr = geoData.location.address || {};
            const foundPin = addr.postcode?.replace(/\D/g, "").slice(0, 6);
            const locality = addr.suburb || addr.neighbourhood || addr.city || addr.town || addr.village || addr.county || "Your Area";
            setUserLocationName(locality);

            if (foundPin && foundPin.length === 6) {
              await runDirectSearch(foundPin, "pin");
            } else {
              // Fallback to searching locality name
              await runDirectSearch(locality, "name");
            }
          } else {
            setErrorMsg("Could not detect PIN code for your GPS location. Please enter a PIN manually.");
          }
        } catch (e) {
          setErrorMsg("Could not resolve location coordinates. Try entering a PIN code.");
        } finally {
          setGpsLoading(false);
        }
      },
      (err) => {
        setGpsLoading(false);
        if (err.code === 1) {
          setErrorMsg("Location access was denied. Please allow GPS permissions or search by PIN code.");
        } else {
          setErrorMsg("GPS location request timed out. Please enter your PIN code manually.");
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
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
        fetch(`/api/bookmarks?itemType=post_office&itemId=${encodeURIComponent(key)}`, { method: "DELETE" }).catch(() => null);
      } else {
        fetch("/api/bookmarks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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
      <div className="flex items-center justify-between">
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
          className="h-7 text-xs gap-1.5 border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 font-semibold"
        >
          {gpsLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Navigation2 className="h-3.5 w-3.5" />}
          <span>{gpsLoading ? "Detecting GPS..." : "Find Nearest (GPS)"}</span>
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Search any post office in India by 6-digit PIN code, office name, or use on-device GPS to locate your nearest post offices with live distance in km.
      </p>

      {/* Mode toggle */}
      <div className="flex gap-1 p-0.5 bg-muted rounded-md">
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
      <div className="flex gap-2">
        <Input
          placeholder={searchMode === "pin" ? "Enter 6-digit PIN code (e.g. 110001)" : "Enter post office name (e.g. Connaught Place)"}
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

      {/* Quick Metro PIN Chips */}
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

      {/* Error / Feedback */}
      {errorMsg && (
        <div className="p-2.5 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-md">
          {errorMsg}
        </div>
      )}

      {/* User GPS Active Status Banner */}
      {userCoords && (
        <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300">
          <div className="flex items-center gap-1.5 truncate">
            <Compass className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span className="truncate">
              GPS active: {userLocationName ? `${userLocationName} · ` : ""}
              {userCoords.lat.toFixed(3)}°N, {userCoords.lon.toFixed(3)}°E
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold shrink-0 ml-1">Live Location</span>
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
            <div className="p-4 text-center text-xs text-muted-foreground bg-muted/20 rounded">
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
