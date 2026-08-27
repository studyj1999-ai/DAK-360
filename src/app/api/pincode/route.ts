import { NextRequest, NextResponse } from "next/server";
import { lookupPincode, lookupPostOfficeByName } from "@/lib/external-apis";

export const runtime = "nodejs";
export const maxDuration = 15;

/**
 * GET /api/pincode?q=<pincode-or-name>
 *   Looks up Indian post offices by PIN code (6 digits) or by name.
 *   Uses an external postal-code provider (api.postalpincode.in). Its first-party
 *   India Post API status is not verified, so active Citizen UI must use the
 *   official Locate Post Office page instead.
 *
 * Examples:
 *   /api/pincode?q=110001       → all post offices under PIN 110001
 *   /api/pincode?q=Connaught    → post offices matching "Connaught"
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  if (!q.trim()) {
    return NextResponse.json(
      { status: "error", message: "Query parameter 'q' is required (PIN code or post office name)" },
      { status: 400 }
    );
  }

  const isNumericPin = /^\d{6}$/.test(q.trim());

  try {
    const result = isNumericPin
      ? await lookupPincode(q)
      : await lookupPostOfficeByName(q);

    return NextResponse.json({
      status: result.status.toLowerCase(),
      message: result.message,
      query: q,
      count: result.postOffices.length,
      postOffices: result.postOffices,
    });
  } catch (error) {
    console.error("[Pincode API] Error:", error);
    return NextResponse.json(
      { status: "error", message: "Pincode lookup failed", postOffices: [] },
      { status: 200 }
    );
  }
}
