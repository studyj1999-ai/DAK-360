import { NextRequest, NextResponse } from "next/server";
import { getWeather, getWeatherByPlace } from "@/lib/external-apis";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * GET /api/weather?lat={lat}&lon={lon}      — by coordinates
 * GET /api/weather?place={place name}        — by place name (geocodes first)
 *
 * Uses Open-Meteo (free, no API key) + Nominatim for geocoding.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  const place = searchParams.get("place");

  try {
    if (place) {
      const { weather, location } = await getWeatherByPlace(place);
      if (!weather) {
        return NextResponse.json(
          { status: "error", message: `Could not fetch weather for "${place}"` },
          { status: 200 }
        );
      }
      return NextResponse.json({
        status: "success",
        location: location
          ? {
              name: location.displayName,
              lat: location.lat,
              lon: location.lon,
              address: location.address,
            }
          : null,
        weather,
      });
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
      const weather = await getWeather(latNum, lonNum);
      if (!weather) {
        return NextResponse.json(
          { status: "error", message: "Could not fetch weather for given coordinates" },
          { status: 200 }
        );
      }
      return NextResponse.json({ status: "success", weather });
    }

    return NextResponse.json(
      { status: "error", message: "Provide either 'place' or 'lat'+'lon' query parameters" },
      { status: 400 }
    );
  } catch (error) {
    console.error("[Weather API] Error:", error);
    return NextResponse.json(
      { status: "error", message: "Weather lookup failed" },
      { status: 200 }
    );
  }
}
