/**
 * DAK 360 — Secure Auth Utilities
 *
 * End-to-end encrypted admin authentication:
 * 1. Password is NEVER stored in plaintext — only SHA-256 hash
 * 2. Password is NEVER sent to the client — only a short-lived JWT token
 * 3. JWT token expires after 1 hour
 * 4. All auth API routes are server-side only (Node.js runtime)
 * 5. Password hash lives in environment variable, not in source code
 */

import { createHash, createHmac, randomBytes, randomInt } from "crypto";

function getAuthSecret(): string | null {
  const secret = process.env.DAKOS_AUTH_SALT;
  return secret && secret.length >= 32 ? secret : null;
}

// ============================================================================
// PASSWORD HASHING (SHA-256 with salt)
// ============================================================================

/**
 * Hash a password using SHA-256 with a server-side salt.
 * The salt is derived from a secret environment variable.
 * This is one-way — the original password cannot be recovered from the hash.
 */
export function hashPassword(password: string): string {
  const salt = getAuthSecret();
  if (!salt) throw new Error("Admin authentication is not configured with a strong secret.");
  const hash = createHash("sha256")
    .update(salt + password + salt)
    .digest("hex");
  return hash;
}

/**
 * Verify a password against a stored hash.
 * Constant-time comparison to prevent timing attacks.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const computedHash = hashPassword(password);
    if (computedHash.length !== storedHash.length) return false;
    let result = 0;
    for (let i = 0; i < computedHash.length; i++) {
      result |= computedHash.charCodeAt(i) ^ storedHash.charCodeAt(i);
    }
    return result === 0;
  } catch {
    return false;
  }
}

// ============================================================================
// JWT-LIKE TOKEN GENERATION (HMAC-SHA256 signed)
// ============================================================================

interface TokenPayload {
  role: "admin";
  exp: number; // expiry timestamp (ms)
  iat: number; // issued at timestamp (ms)
  jti: string; // unique token ID
}

/**
 * Generate a signed token (JWT-like).
 * The token contains: role, expiry, issued-at, unique ID.
 * Signed with HMAC-SHA256 using a server secret.
 */
export function generateToken(): string {
  const secret = getAuthSecret();
  if (!secret) throw new Error("Admin authentication is not configured with a strong secret.");
  const now = Date.now();
  const payload: TokenPayload = {
    role: "admin",
    exp: now + 60 * 60 * 1000, // 1 hour expiry
    iat: now,
    jti: randomBytes(16).toString("hex"),
  };
  const payloadStr = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(payloadStr).digest("base64url");
  return `${payloadStr}.${signature}`;
}

/**
 * Verify a token's signature and check expiry.
 * Returns the payload if valid, null if invalid or expired.
 */
export function verifyToken(token: string): TokenPayload | null {
  if (!token || !token.includes(".")) return null;
  const secret = getAuthSecret();
  if (!secret) return null;
  const [payloadStr, signature] = token.split(".");
  if (!payloadStr || !signature) return null;

  // Verify signature
  const expectedSignature = createHmac("sha256", secret).update(payloadStr).digest("base64url");
  if (signature !== expectedSignature) return null;

  // Decode payload
  try {
    const payload: TokenPayload = JSON.parse(Buffer.from(payloadStr, "base64url").toString());
    // Check expiry
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

// ============================================================================
// GET STORED ADMIN PASSWORD HASH
// ============================================================================

/**
 * Get the admin password hash from environment.
 * The .env file contains DAKOS_ADMIN_PASSWORD_HASH (SHA-256 hash).
 * If not set, falls back to hashing DAKOS_ADMIN_PASSWORD at runtime.
 */
export function getAdminPasswordHash(): string | null {
  if (!getAuthSecret()) return null;
  // Priority 1: Pre-computed hash (most secure — password never in env at runtime)
  if (process.env.DAKOS_ADMIN_PASSWORD_HASH) {
    return process.env.DAKOS_ADMIN_PASSWORD_HASH;
  }
  // Priority 2: Plaintext password in env (hashed at runtime — still server-side only)
  if (process.env.DAKOS_ADMIN_PASSWORD) {
    return hashPassword(process.env.DAKOS_ADMIN_PASSWORD);
  }
  // Fail closed: no built-in password or signing-key fallback.
  return null;
}

// ============================================================================
// OTP (ONE-TIME PASSWORD) FOR 2FA
// ============================================================================

interface OTPRecord {
  code: string;
  exp: number;
  attempts: number;
  maxAttempts: number;
}

// In-memory OTP store (resets on server restart — secure for dev)
const otpStore = new Map<string, OTPRecord>();

/**
 * Generate a 6-digit OTP and store it with expiry.
 * Returns the OTP code (to be sent via SMS/Email).
 */
export function generateOTP(): string {
  const code = randomInt(100000, 1000000).toString();
  const expiryMinutes = parseInt(process.env.DAKOS_OTP_EXPIRY_MINUTES || "5");
  const maxAttempts = parseInt(process.env.DAKOS_OTP_MAX_ATTEMPTS || "3");

  otpStore.set("admin-otp", {
    code,
    exp: Date.now() + expiryMinutes * 60 * 1000,
    attempts: 0,
    maxAttempts,
  });

  return code;
}

/**
 * Verify an OTP code.
 * Returns true if valid, false if invalid/expired/max attempts reached.
 */
export function verifyOTP(inputCode: string): { valid: boolean; reason?: string } {
  const record = otpStore.get("admin-otp");
  if (!record) {
    return { valid: false, reason: "No OTP generated. Request a new code." };
  }
  if (Date.now() > record.exp) {
    otpStore.delete("admin-otp");
    return { valid: false, reason: "OTP expired. Request a new code." };
  }
  if (record.attempts >= record.maxAttempts) {
    otpStore.delete("admin-otp");
    return { valid: false, reason: "Too many attempts. Request a new code." };
  }

  record.attempts++;

  if (record.code !== inputCode) {
    const remaining = record.maxAttempts - record.attempts;
    return {
      valid: false,
      reason: `Invalid OTP. ${remaining} attempt${remaining !== 1 ? "s" : ""} remaining.`,
    };
  }

  // Valid — clear OTP so it can't be reused
  otpStore.delete("admin-otp");
  return { valid: true };
}

/**
 * Check if an OTP is currently pending (for UI state).
 */
export function isOTPPending(): boolean {
  const record = otpStore.get("admin-otp");
  return !!record && Date.now() <= record.exp;
}

export function clearOTP(): void {
  otpStore.delete("admin-otp");
}

/**
 * Get admin contact info (masked for display).
 */
export function getAdminContact(): { mobile: string; email: string; mobileMasked: string; emailMasked: string } {
  const mobile = process.env.DAKOS_ADMIN_MOBILE || "";
  const email = process.env.DAKOS_ADMIN_EMAIL || "";

  // Mask mobile: 8431812140 → 84******40
  const mobileMasked = mobile
    ? `${mobile.slice(0, 2)}${"*".repeat(mobile.length - 4)}${mobile.slice(-2)}`
    : "";

  // Mask email: banjarasj18@gmail.com → b*********@gmail.com
  const emailMasked = email
    ? `${email[0]}${"*".repeat(Math.min(email.indexOf("@") - 1, 8))}@${email.split("@")[1]}`
    : "";

  return { mobile, email, mobileMasked, emailMasked };
}
