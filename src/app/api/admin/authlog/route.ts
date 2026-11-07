import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { readAuthLog, clearAuthLog, MAX_EVENTS } from "@/server/authlog/ledger";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * GET  /api/admin/authlog — the capped admin login activity log
 * POST /api/admin/authlog { action: "clear" } — wipe the log
 *
 * The log records every admin login step (password ok/fail, OTP ok/fail).
 * It is capped at MAX_EVENTS entries and clearable by the admin at any
 * time — login data never grows unbounded.
 */
function requireAdmin(req: NextRequest) {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return false;
  return verifyToken(header.slice(7)) !== null;
}

export async function GET(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ status: "error", error: "Admin access required." }, { status: 401 });
  }
  const log = await readAuthLog();
  if (!log) {
    return NextResponse.json(
      { status: "error", error: "The login log could not be read right now. Please retry." },
      { status: 502 },
    );
  }
  return NextResponse.json({
    status: "success",
    events: log.events,
    capacity: log.capacity,
    kept: log.events.length,
  });
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ status: "error", error: "Admin access required." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    if (body?.action !== "clear") {
      return NextResponse.json({ status: "error", error: "Unknown action — use { action: 'clear' }." }, { status: 400 });
    }
    const ok = await clearAuthLog();
    if (!ok) {
      return NextResponse.json({ status: "error", error: "The log could not be cleared right now. Please retry." }, { status: 502 });
    }
    return NextResponse.json({
      status: "success",
      cleared: true,
      capacity: MAX_EVENTS,
      message: `Login log cleared (capacity stays capped at ${MAX_EVENTS} events).`,
    });
  } catch {
    return NextResponse.json({ status: "error", error: "Clear failed." }, { status: 500 });
  }
}
