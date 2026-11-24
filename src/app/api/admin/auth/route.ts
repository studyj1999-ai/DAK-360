import { NextRequest, NextResponse } from "next/server";
import {
  verifyPassword,
  getAdminPasswordHash,
  generateToken,
  generateOTP,
  verifyOTP,
  getAdminContact,
} from "@/lib/auth";
import { deliverOTP } from "@/lib/otp-delivery";
import { logAuthEvent } from "@/server/authlog/ledger";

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
 *   → Generates 6-digit OTP + signed challenge (stateless — safe across
 *     serverless instances; the OTP code itself is never returned)
 *   → Sends OTP via REAL Email (Nodemailer/Gmail SMTP) + REAL SMS (MSG91);
 *     when no gateway credentials exist, falls back to the server console
 *     (dev mode) so the owner can still complete 2FA
 *   → Returns masked contact info + otpChallenge (NOT the OTP)
 *
 * Step 2: OTP verification
 *   Body: { step: "otp", otp: string, challenge: string }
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
        await logAuthEvent("password_fail", "Wrong admin password entered at the gate").catch(() => {});
        await new Promise((resolve) => setTimeout(resolve, 500));
        return NextResponse.json(
          { status: "error", error: "Invalid credentials." },
          { status: 401 }
        );
      }

      // Password valid → generate OTP (stateless signed challenge)
      const { code, challenge } = generateOTP();
      const contact = getAdminContact();

      // Send the OTP code via REAL Email + SMS (or dev-console fallback)
      const delivery = await deliverOTP(code);
      await logAuthEvent(
        "password_ok",
        `Password accepted — OTP issued (${delivery.email ? "email" : ""}${delivery.email && delivery.sms ? " + " : ""}${delivery.sms ? "sms" : ""}${delivery.devFallback ? "server console (dev)" : ""})`
      ).catch(() => {});
      if (!delivery.email && !delivery.sms && !delivery.devFallback) {
        // No challenge is issued — there is nothing to clear.
        return NextResponse.json(
          { status: "error", error: "OTP delivery is not configured. Contact the administrator." },
          { status: 503 },
        );
      }

      // Build response — NEVER include the OTP code itself
      const response: any = {
        status: "success",
        step: "otp",
        otpChallenge: challenge,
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

      if (delivery.devFallback) {
        response.message = "No email/SMS gateway configured — test OTP is provided for direct console verification in development.";
        if (process.env.NODE_ENV !== "production") {
          response.devOtp = code;
        }
      } else if (delivery.email && delivery.sms) {
        response.message = "OTP sent to your registered mobile and email.";
      } else if (delivery.email) {
        response.message = "OTP sent to your email. (SMS gateway not configured — check server logs.)";
      } else if (delivery.sms) {
        response.message = "OTP sent to your mobile. (Email gateway not configured — check server logs.)";
      }

      return NextResponse.json(response);
    }

    // ─── STEP 2: OTP → Token ───
    if (step === "otp") {
      const { otp, challenge } = body as { otp?: string; challenge?: string };

      if (typeof otp !== "string" || otp.length !== 6) {
        return NextResponse.json(
          { status: "error", error: "Enter a valid 6-digit OTP." },
          { status: 400 }
        );
      }
      if (typeof challenge !== "string" || !challenge) {
        return NextResponse.json(
          { status: "error", error: "OTP session missing. Request a new code." },
          { status: 400 }
        );
      }

      const result = verifyOTP(otp, challenge);

      if (!result.valid) {
        await logAuthEvent("otp_fail", result.reason || "OTP verification failed").catch(() => {});
        await new Promise((resolve) => setTimeout(resolve, 300));
        return NextResponse.json(
          {
            status: "error",
            error: result.reason || "OTP verification failed.",
            ...(result.nextChallenge ? { nextChallenge: result.nextChallenge } : {}),
          },
          { status: 401 }
        );
      }

      const token = generateToken();
      await logAuthEvent("otp_ok", "OTP verified — admin session issued (1 hour)").catch(() => {});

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
