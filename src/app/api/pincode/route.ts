import { NextResponse } from "next/server";
import { lookupPincode, lookupPostOfficeByName } from "@/lib/external-apis";

/**
 * GET /api/pincode?q=110001        → post offices under a 6-digit PIN
 * GET /api/pincode?q=Connaught     → post offices matching a name
 *
 * Native Next.js route — the lookup runs inside the app itself, so the
 * feature no longer depends on a separate Go backend that sleeps on a
 * free tier between requests (the old failure mode: cold start, request
 * hangs, "failed to fetch"). The upstream postal-code provider is called
 * server-side with a 24-hour cache; the shape matches what the client
 * has always consumed:
 *   { status, message, count, postOffices[], query }
 */

export const runtime = "nodejs";

export async function GET(request: Request) {
  const sp = new URL(request.url).searchParams;
  // q is the app's parameter; pin / pincode are accepted for API callers.
  const q = (sp.get("q") || sp.get("pin") || sp.get("pincode") || "").trim();
  const empty = {
    status: "error",
    message: "Enter a 6-digit PIN code or a post-office name.",
    count: 0,
    postOffices: [] as unknown[],
    query: q,
  };
  if (!q) return NextResponse.json(empty);

  // 6 digits → PIN lookup; anything else → post-office name lookup.
  const isPin = /^\d{6}$/.test(q);
  const result = isPin ? await lookupPincode(q) : await lookupPostOfficeByName(q);

  const ok = result.status !== "error" && result.postOffices.length > 0;
  if (!ok) {
    return NextResponse.json({
      status: "error",
      message:
        result.message ||
        "No post offices found. Try a different PIN code or post-office name.",
      count: 0,
      postOffices: [],
      query: q,
    });
  }

  return NextResponse.json({
    status: "success",
    message: result.message || "",
    count: result.postOffices.length,
    postOffices: result.postOffices,
    query: q,
  });
}
