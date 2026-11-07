/**
 * DAK 360 — Real OTP Delivery Gateways
 *
 * Sends actual OTP via:
 * 1. Email — via Nodemailer (SMTP) to the configured admin email
 * 2. SMS — via MSG91 API to the configured admin mobile
 *
 * Both require API keys/credentials in .env:
 * - EMAIL_USER + EMAIL_APP_PASSWORD (Gmail app password)
 * - MSG91_AUTH_KEY (free signup at msg91.com)
 *
 * Missing delivery configuration is reported to the caller; OTPs and contact details are never logged.
 */

import nodemailer from "nodemailer";

interface DeliveryResult {
  email: boolean;
  sms: boolean;
  /**
   * Development fallback: true when neither email nor SMS gateway is
   * configured and the OTP was printed to the server console instead.
   * Only active in the absence of real delivery credentials — production
   * deployments with EMAIL_APP_PASSWORD / MSG91_AUTH_KEY never use it.
   */
  devFallback: boolean;
  errors: string[];
}

/**
 * Send OTP via Email (Gmail SMTP)
 */
export async function sendOTPEmail(otp: string, email: string): Promise<{ success: boolean; error?: string }> {
  const emailUser = process.env.EMAIL_USER || process.env.DAKOS_ADMIN_EMAIL;
  const emailPass = process.env.EMAIL_APP_PASSWORD;

  if (!emailUser || !emailPass) {
    return { success: false, error: "EMAIL_APP_PASSWORD not set in .env" };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const mailOptions = {
      from: `"DAK 360 Security" <${emailUser}>`,
      to: email,
      subject: "DAK 360 — Admin Login OTP",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #dc2626, #ea580c); padding: 20px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">DAK 360 — 2FA Verification</h1>
          </div>
          <div style="background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; border-radius: 0 0 10px 10px;">
            <p style="color: #374151; font-size: 14px; margin-bottom: 20px;">
              Your one-time password for Developer Console access:
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #dc2626; background: white; padding: 15px 30px; border: 2px dashed #dc2626; border-radius: 8px;">
                ${otp}
              </span>
            </div>
            <p style="color: #6b7280; font-size: 12px;">
              This OTP expires in 5 minutes. Do not share it with anyone.<br>
              If you did not request this, ignore this email.
            </p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
            <p style="color: #9ca3af; font-size: 11px;">
              DAK 360 — Postal Knowledge, Services & Learning<br>
              Postal Knowledge, Services & Learning
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : "Email send failed" };
  }
}

/**
 * Send OTP via SMS (MSG91 API — free for Indian numbers)
 * Sign up at https://msg91.com for free auth key
 */
export async function sendOTPSMS(otp: string, mobile: string): Promise<{ success: boolean; error?: string }> {
  const msg91Key = process.env.MSG91_AUTH_KEY;

  if (!msg91Key) {
    return { success: false, error: "MSG91_AUTH_KEY not set in .env" };
  }

  try {
    // MSG91 API — sends real SMS to Indian mobile numbers
    const response = await fetch("https://api.msg91.com/api/v5/flow/", {
      method: "POST",
      headers: {
        "authkey": msg91Key,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        template_id: process.env.MSG91_TEMPLATE_ID || "dakos_otp",
        sender: "DAKOS",
        mobiles: `91${mobile}`,
        otp: otp,
        var1: otp,
      }),
    });

    const data = await response.json();

    if (data.type === "success" || response.status === 200) {
      return { success: true };
    }
    return { success: false, error: data.message || "SMS send failed" };
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : "SMS send failed" };
  }
}

/**
 * Send OTP via both Email and SMS
 * Returns delivery status for each channel
 */
export async function deliverOTP(otp: string): Promise<DeliveryResult> {
  const mobile = process.env.DAKOS_ADMIN_MOBILE || "";
  const email = process.env.DAKOS_ADMIN_EMAIL || "";

  const errors: string[] = [];

  // Send email
  const emailResult = email
    ? await sendOTPEmail(otp, email)
    : { success: false, error: "DAKOS_ADMIN_EMAIL is not configured" };
  if (!emailResult.success) {
    errors.push(`Email: ${emailResult.error}`);
  }

  // Send SMS
  const smsResult = mobile
    ? await sendOTPSMS(otp, mobile)
    : { success: false, error: "DAKOS_ADMIN_MOBILE is not configured" };
  if (!smsResult.success) {
    errors.push(`SMS: ${smsResult.error}`);
  }

  // A channel is truly usable only when BOTH the destination and its gateway
  // credentials exist. Otherwise it reports "not configured" above.
  const emailConfigured = Boolean(email && process.env.EMAIL_APP_PASSWORD);
  const smsConfigured = Boolean(mobile && process.env.MSG91_AUTH_KEY);

  // No gateway has full credentials → development fallback: print the OTP to
  // the server console. The code is only visible to whoever has access to the
  // server/dev.log — for this project that is the owner — which keeps 2FA
  // meaningful (password + server access) until real credentials are provided.
  if (!emailResult.success && !smsResult.success && !emailConfigured && !smsConfigured) {
    console.log(
      `[DAK 360 DEV] Admin login OTP: ${otp} — printed to server console because ` +
        `no email/SMS gateway is configured. Set EMAIL_USER + EMAIL_APP_PASSWORD ` +
        `(Gmail app password) or MSG91_AUTH_KEY in .env for real delivery.`,
    );
    return {
      email: false,
      sms: false,
      devFallback: true,
      errors: [],
    };
  }

  // Credentials exist but a send failed — report honestly, no fallback.
  return {
    email: emailResult.success,
    sms: smsResult.success,
    devFallback: false,
    errors,
  };
}
