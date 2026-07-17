import { NextRequest, NextResponse } from "next/server";
import { getIndianHolidays, getUpcomingIndianHolidays } from "@/lib/external-apis";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * GET /api/holidays                       — upcoming Indian holidays (next 5)
 * GET /api/holidays?year=2026             — all Indian holidays for 2026
 * GET /api/holidays?upcoming=10           — next 10 upcoming holidays
 *
 * Uses Nager.Date API — free, no API key.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const year = searchParams.get("year");
  const upcoming = searchParams.get("upcoming");

  try {
    if (year) {
      const y = parseInt(year, 10);
      if (Number.isNaN(y)) {
        return NextResponse.json(
          { status: "error", message: "year must be a valid number" },
          { status: 400 }
        );
      }
      const holidays = await getIndianHolidays(y);
      return NextResponse.json({
        status: "success",
        year: y,
        count: holidays.length,
        holidays,
      });
    }

    const n = upcoming ? parseInt(upcoming, 10) : 5;
    const holidays = await getUpcomingIndianHolidays(Number.isNaN(n) ? 5 : n);
    return NextResponse.json({
      status: "success",
      count: holidays.length,
      holidays,
    });
  } catch (error) {
    console.error("[Holidays API] Error:", error);
    return NextResponse.json({ status: "error", message: "Holidays fetch failed" }, { status: 200 });
  }
}
