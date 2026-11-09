import { NextResponse } from "next/server";
import { geocode } from "@/lib/external-apis";

/**
 * GET /api/geocode?q=Connaught%20Place,%20New%20Delhi,%20110001,%20India
 *
 * Native Next.js route — converts a place query into coordinates for the
 * OpenStreetMap embed in the post-office finder. Runs inside the app
 * itself (no sleeping external backend), calls Nominatim server-side
 * with the required User-Agent and a 1-hour cache, and answers with the
 * shape the client has always consumed:
 *   { status: "success", location: { lat, lon, displayName, ... } }
 * A place that cannot be located is a soft "not_found" — the post
 * office details still render, only the map is skipped.
 */

export const runtime = "nodejs";

export async function GET(request: Request) {
  const q = (new URL(request.url).searchParams.get("q") || "").trim();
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
