import { NextRequest, NextResponse } from "next/server";
import { geocode, reverseGeocode } from "@/lib/external-apis";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * GET /api/geocode?q={place name}        — forward geocode (place → lat/lon)
 * GET /api/geocode?lat={lat}&lon={lon}   — reverse geocode (lat/lon → place)
 *
 * Uses Nominatim (OpenStreetMap) — free, no API key.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  try {
    if (q) {
      const result = await geocode(q);
      if (!result) {
        return NextResponse.json(
          { status: "error", message: `Could not geocode "${q}"` },
          { status: 200 }
        );
      }
      return NextResponse.json({ status: "success", location: result });
    }

    if (lat && lon) {
      const latNum = parseFloat(lat);
      const lonNum = parseFloat(lon);
      if (Number.isNaN(latNum) || Number.isNaN(lonNum)) {
        return NextResponse.json(
          { status: "error", message: "lat and lon must be valid numbers" },
          { status: 400 }
        );
      }
      const result = await reverseGeocode(latNum, lonNum);
      if (!result) {
        return NextResponse.json(
          { status: "error", message: "Could not reverse geocode given coordinates" },
          { status: 200 }
        );
      }
      return NextResponse.json({ status: "success", location: result });
    }

    return NextResponse.json(
      { status: "error", message: "Provide either 'q' (forward) or 'lat'+'lon' (reverse)" },
      { status: 400 }
    );
  } catch (error) {
    console.error("[Geocode API] Error:", error);
    return NextResponse.json({ status: "error", message: "Geocoding failed" }, { status: 200 });
  }
}
