import { NextResponse } from "next/server";

/**
 * GET /api/nearby?lat=17.385&lon=78.4867
 *
 * Real post-office locations around the user from OpenStreetMap
 * (Nominatim amenity search), sorted by straight-line distance. This is
 * what makes "nearest" honest: the India Post directory has no
 * coordinates, so distance can only come from mapped offices.
 */
export const runtime = "nodejs";

const UA = "DAK 360/1.0 (postal intelligence app; https://dak-360.vercel.app)";
const COURIER = /\b(dhl|dtdc|blue ?dart|fedex|delhivery|ekart|xpressbees|professional couriers?|courier)\b/i;

interface Hit { name?: string; display_name: string; lat: string; lon: string; type?: string; address?: Record<string, string> }

function km(a: number, b: number, c: number, d: number): number {
  const r = (x: number) => (x * Math.PI) / 180;
  const h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

async function around(lat: number, lon: number, span: number): Promise<Hit[]> {
  const box = [lon - span, lat + span, lon + span, lat - span].map((n) => n.toFixed(5)).join(",");
  const url = `https://nominatim.openstreetmap.org/search?amenity=post%20office&format=json&addressdetails=1&limit=40&countrycodes=in&bounded=1&viewbox=${box}`;
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(9000), next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`map search ${res.status}`);
  return (await res.json()) as Hit[];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get("lat"));
  const lon = Number(searchParams.get("lon"));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return NextResponse.json({ status: "error", message: "Valid lat and lon are required." }, { status: 400 });
  }
  try {
    let hits = await around(lat, lon, 0.045); // ~5 km
    if (hits.length < 3) hits = await around(lat, lon, 0.15); // ~16 km for rural areas
    const seen = new Set<string>();
    const offices = hits
      .filter((h) => (h.type ?? "post_office") === "post_office")
      .map((h) => {
        const a = h.address ?? {};
        const name = (h.name || a.amenity || "Post office").trim();
        return {
          name,
          lat: Number(h.lat),
          lon: Number(h.lon),
          km: Math.round(km(lat, lon, Number(h.lat), Number(h.lon)) * 10) / 10,
          pincode: (a.postcode || "").replace(/\D/g, "").slice(0, 6) || null,
          area: a.suburb || a.neighbourhood || a.road || a.city || a.town || a.village || "",
        };
      })
      .filter((o) => !COURIER.test(o.name))
      .filter((o) => {
        const k = `${o.lat.toFixed(4)},${o.lon.toFixed(4)}`; // drop duplicate node/way of the same office
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .sort((x, y) => x.km - y.km)
      .slice(0, 10);
    return NextResponse.json({ status: "success", offices, source: "OpenStreetMap contributors" });
  } catch (e) {
    return NextResponse.json({ status: "error", message: e instanceof Error ? e.message : "map search failed", offices: [] });
  }
}
