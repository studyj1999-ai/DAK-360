import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export const runtime = "nodejs";

/**
 * GET /api/admin/verify
 * Header: Authorization: Bearer <token>
 *
 * Verifies if the admin token is still valid.
 * Used by Developer Console to check session on load.
 */
export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { status: "error", error: "No token provided." },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { status: "error", error: "Token invalid or expired." },
        { status: 401 }
      );
    }

    // Calculate remaining time
    const remainingMs = payload.exp - Date.now();
    const remainingMin = Math.floor(remainingMs / 60000);

    return NextResponse.json({
      status: "success",
      role: payload.role,
      expiresIn: remainingMs,
      expiresMinutes: remainingMin,
      message: `Token valid. Expires in ${remainingMin} minutes.`,
    });
  } catch {
    return NextResponse.json(
      { status: "error", error: "Verification failed." },
      { status: 400 }
    );
  }
}
