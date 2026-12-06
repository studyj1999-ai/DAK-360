import { NextResponse } from "next/server";
import { geocode, reverseGeocode } from "@/lib/external-apis";

/**
 * GET /api/geocode?q=Connaught%20Place,%20New%20Delhi
 * GET /api/geocode?lat=28.6328&lon=77.2197
 *
 * Native Next.js route — converts place query or coordinates for the
 * OpenStreetMap embed and GPS locator in Find Post Office.
 */

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const latStr = searchParams.get("lat");
  const lonStr = searchParams.get("lon");

  if (latStr && lonStr) {
    const lat = parseFloat(latStr);
    const lon = parseFloat(lonStr);
    if (!isNaN(lat) && !isNaN(lon)) {
      try {
        const location = await reverseGeocode(lat, lon);
        if (!location) {
          return NextResponse.json({ status: "not_found" });
        }
        return NextResponse.json({ status: "success", location });
      } catch (error) {
        return NextResponse.json({
          status: "error",
          message: `Reverse geocode failed: ${error instanceof Error ? error.message.slice(0, 120) : "unknown error"}`,
        });
      }
    }
  }

  const q = (searchParams.get("q") || "").trim();
  if (!q) {
    return NextResponse.json({ status: "error", message: "Nothing to locate." });
  }

  try {
    const location = await geocode(q);
    if (!location) {
      return NextResponse.json({ status: "not_found" });
    }
    return NextResponse.json({ status: "success", location });
  } catch (error) {
    return NextResponse.json({
      status: "error",
      message: `Map lookup failed: ${error instanceof Error ? error.message.slice(0, 120) : "unknown error"}`,
    });
  }
}
