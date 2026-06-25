import { NextRequest, NextResponse } from "next/server";
import {
  verifyPassword,
  getAdminPasswordHash,
  generateToken,
  generateOTP,
  getAdminContact,
} from "@/lib/auth";

export const runtime = "nodejs";

/**
 * POST /api/admin/auth
 *
 * Two-Factor Authentication (2FA) flow:
 *
 * Step 1: Password verification
 *   Body: { step: "password", password: string }
 *   → Verifies password server-side
 *   → If valid: generates OTP, returns step="otp" with masked contact info
 *   → OTP is sent to registered mobile + email (in production via SMS/Email gateway)
 *   → In development: OTP is included in response for testing
 *
 * Step 2: OTP verification
 *   Body: { step: "otp", otp: string }
 *   → Verifies OTP (6-digit, 5-min expiry, max 3 attempts)
 *   → If valid: returns signed JWT token (1-hour expiry)
 *   → If invalid: returns error with remaining attempts
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { step } = body;

    // ─── STEP 1: Password verification ───
    if (step === "password" || !step) {
      const { password } = body;

      if (typeof password !== "string" || password.length < 3) {
        return NextResponse.json(
          { status: "error", error: "Invalid credentials." },
          { status: 401 }
        );
      }

      const storedHash = getAdminPasswordHash();
      if (!storedHash) {
        return NextResponse.json(
          { status: "error", error: "Admin authentication not configured. Set DAKOS_ADMIN_PASSWORD in .env" },
          { status: 500 }
        );
      }

      if (!verifyPassword(password, storedHash)) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        return NextResponse.json(
          { status: "error", error: "Invalid credentials." },
          { status: 401 }
        );
      }

      // Password valid → generate OTP
      const otp = generateOTP();
      const contact = getAdminContact();

      // In production: send OTP via SMS gateway (MSG91/Twilio) and Email (SMTP)
      // For now: log to server console + include in dev response
      console.log(`[DAK OS 2FA] OTP generated: ${otp}`);
      console.log(`[DAK OS 2FA] SMS to: ${contact.mobile}`);
      console.log(`[DAK OS 2FA] Email to: ${contact.email}`);

      return NextResponse.json({
        status: "success",
        step: "otp",
        message: "OTP sent to your registered mobile and email.",
        contact: {
          mobile: contact.mobileMasked,
          email: contact.emailMasked,
        },
        // In development only — remove in production
        devOtp: process.env.NODE_ENV === "development" ? otp : undefined,
        otpExpiryMinutes: parseInt(process.env.DAKOS_OTP_EXPIRY_MINUTES || "5"),
      });
    }

    // ─── STEP 2: OTP verification ───
    if (step === "otp") {
      const { otp } = body;

      if (typeof otp !== "string" || otp.length !== 6) {
        return NextResponse.json(
          { status: "error", error: "Enter a valid 6-digit OTP." },
          { status: 400 }
        );
      }

      // Verify OTP (imported dynamically to avoid circular deps)
      const { verifyOTP } = await import("@/lib/auth");
      const result = verifyOTP(otp);

      if (!result.valid) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return NextResponse.json(
          { status: "error", error: result.reason || "OTP verification failed." },
          { status: 401 }
        );
      }

      // OTP valid → generate signed token
      const token = generateToken();

      return NextResponse.json({
        status: "success",
        step: "complete",
        token,
        expiresIn: 3600,
        message: "2FA verified. Admin authenticated. Token expires in 1 hour.",
      });
    }

    return NextResponse.json(
      { status: "error", error: "Invalid step. Use 'password' or 'otp'." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { status: "error", error: "Authentication failed." },
      { status: 400 }
    );
  }
}
