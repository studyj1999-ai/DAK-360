import { NextRequest, NextResponse } from "next/server";
import { verifyPassword, getAdminPasswordHash, generateToken } from "@/lib/auth";

export const runtime = "nodejs";

/**
 * POST /api/admin/auth
 * Body: { password: string }
 *
 * Secure admin login:
 * 1. Password is received over HTTPS (encrypted in transit)
 * 2. Password is hashed server-side (SHA-256 + salt)
 * 3. Hash is compared to stored hash (constant-time comparison)
 * 4. If valid, returns a signed JWT-like token (1 hour expiry)
 * 5. If invalid, returns 401 with generic error (no password leak)
 *
 * The password is NEVER stored in the client. Only the token is stored
 * in sessionStorage (cleared when browser closes).
 */
export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    // Validate input
    if (typeof password !== "string" || password.length < 3) {
      return NextResponse.json(
        { status: "error", error: "Invalid credentials." },
        { status: 401 }
      );
    }

    // Get stored hash from environment
    const storedHash = getAdminPasswordHash();
    if (!storedHash) {
      return NextResponse.json(
        { status: "error", error: "Admin authentication is not configured. Set DAKOS_ADMIN_PASSWORD in .env" },
        { status: 500 }
      );
    }

    // Verify password (constant-time comparison)
    if (!verifyPassword(password, storedHash)) {
      // Add small delay to slow down brute-force attacks
      await new Promise((resolve) => setTimeout(resolve, 500));
      return NextResponse.json(
        { status: "error", error: "Invalid credentials." },
        { status: 401 }
      );
    }

    // Generate signed token (1 hour expiry)
    const token = generateToken();

    return NextResponse.json({
      status: "success",
      token,
      expiresIn: 3600, // seconds
      message: "Admin authenticated. Token expires in 1 hour.",
    });
  } catch {
    return NextResponse.json(
      { status: "error", error: "Authentication failed." },
      { status: 400 }
    );
  }
}
