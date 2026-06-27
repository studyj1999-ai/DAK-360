import { NextRequest, NextResponse } from "next/server";
import {
  verifyPassword,
  getAdminPasswordHash,
  generateToken,
  generateOTP,
  getAdminContact,
} from "@/lib/auth";
import { deliverOTP } from "@/lib/otp-delivery";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * POST /api/admin/auth
 *
 * Two-Factor Authentication (2FA) — REAL OTP delivery:
 *
 * Step 1: Password verification
 *   Body: { step: "password", password: string }
 *   → Verifies password server-side (SHA-256)
 *   → Generates 6-digit OTP
 *   → Sends OTP via REAL Email (Nodemailer/Gmail SMTP) + REAL SMS (MSG91)
 *   → Returns masked contact info (NOT the OTP)
 *
 * Step 2: OTP verification
 *   Body: { step: "otp", otp: string }
 *   → Verifies OTP (6-digit, 5-min expiry, max 3 attempts)
 *   → Returns signed JWT token (1-hour expiry)
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { step } = body;

    // ─── STEP 1: Password → Generate + Send OTP ───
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
          { status: "error", error: "Admin authentication not configured." },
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

      // Send OTP via REAL Email + SMS
      const delivery = await deliverOTP(otp);

      // Build response — NEVER include the OTP code itself
      const response: any = {
        status: "success",
        step: "otp",
        message: "",
        contact: {
          mobile: contact.mobileMasked,
          email: contact.emailMasked,
        },
        otpExpiryMinutes: parseInt(process.env.DAKOS_OTP_EXPIRY_MINUTES || "5"),
        delivery: {
          emailSent: delivery.email,
          smsSent: delivery.sms,
        },
      };

      if (delivery.email && delivery.sms) {
        response.message = "OTP sent to your registered mobile and email.";
      } else if (delivery.email) {
        response.message = "OTP sent to your email. (SMS gateway not configured — check server logs.)";
      } else if (delivery.sms) {
        response.message = "OTP sent to your mobile. (Email gateway not configured — check server logs.)";
      } else {
        // Both failed — but OTP is logged to server console
        response.message = "OTP generated. Check server console or configure EMAIL_APP_PASSWORD and MSG91_AUTH_KEY in .env for real delivery.";
        response.gatewayWarning = "SMS and Email gateways not configured. Add credentials to .env for real OTP delivery.";
      }

      return NextResponse.json(response);
    }

    // ─── STEP 2: OTP → Token ───
    if (step === "otp") {
      const { otp } = body;

      if (typeof otp !== "string" || otp.length !== 6) {
        return NextResponse.json(
          { status: "error", error: "Enter a valid 6-digit OTP." },
          { status: 400 }
        );
      }

      const { verifyOTP } = await import("@/lib/auth");
      const result = verifyOTP(otp);

      if (!result.valid) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return NextResponse.json(
          { status: "error", error: result.reason || "OTP verification failed." },
          { status: 401 }
        );
      }

      const token = generateToken();

      return NextResponse.json({
        status: "success",
        step: "complete",
        token,
        expiresIn: 3600,
        message: "2FA verified. Admin authenticated. Session expires in 1 hour.",
      });
    }

    return NextResponse.json(
      { status: "error", error: "Invalid step." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { status: "error", error: "Authentication failed." },
      { status: 400 }
    );
  }
}
