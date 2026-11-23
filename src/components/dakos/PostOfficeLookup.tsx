"use client";

import { useState } from "react";
import { MapPin, Search, ExternalLink, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/* Find Post Office — live PIN/name lookup with an OSM map, kept as its
 * own module so the Find Post Office page and the Send Desk can mount
 * it without circular imports. The lookup runs through the app's own
 * /api/pincode + /api/geocode routes (native Next.js, always awake);
 * official verification stays one tap away. */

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

  const handleSelectPostOffice = async (po: any) => {
    setSelected(po);
    setGeo(null);
    setMapLoading(true);

    // Build a search query from the post office details
    const placeQuery = `${po.name}, ${po.district}, ${po.state}, ${po.pincode}, India`;

    try {
      // Geocode the post office to get coordinates for the map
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
                  <Badge variant="outline" className="text-[8px] py-0 border-emerald-500/40 text-emerald-600 dark:text-emerald-400">Delivery</Badge>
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

export default PostOfficeLookup;
