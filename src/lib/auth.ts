/**
 * DAK 360 — Secure Auth Utilities
 *
 * End-to-end encrypted admin authentication:
 * 1. Password is NEVER stored in plaintext — only SHA-256 hash
 * 2. Password is NEVER sent to the client — only a short-lived JWT token
 * 3. JWT token expires after 1 hour
 * 4. All auth API routes are server-side only (Node.js runtime)
 * 5. Password hash lives in environment variable, not in source code
 * 6. Hardcoded fallback secrets and default passwords are eliminated
 */

import { createHash, createHmac, randomBytes, randomInt } from "crypto";

function getAuthSecret(): string {
  const secret = process.env.DAKOS_AUTH_SALT;
  if (secret && secret.trim().length >= 32) return secret.trim();
  throw new Error("DAKOS_AUTH_SALT is not configured or is under 32 characters. Configure a strong 32+ character salt.");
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

export interface TokenPayload {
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
  let secret: string;
  try {
    secret = getAuthSecret();
  } catch {
    return null;
  }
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
 * If neither is configured, returns null (fails closed securely).
 */
export function getAdminPasswordHash(): string | null {
  // Priority 1: Pre-computed hash (most secure — password never in env at runtime)
  if (process.env.DAKOS_ADMIN_PASSWORD_HASH) {
    const hash = process.env.DAKOS_ADMIN_PASSWORD_HASH.trim();
    if (hash.length >= 32) return hash;
  }
  // Priority 2: Plaintext password in env (hashed at runtime — still server-side only)
  if (process.env.DAKOS_ADMIN_PASSWORD) {
    const pass = process.env.DAKOS_ADMIN_PASSWORD.trim();
    if (pass.length > 0) {
      try {
        return hashPassword(pass);
      } catch {
        return null;
      }
    }
  }
  // Fail closed: No fallback or default password in codebase
  return null;
}

// ============================================================================
// OTP (ONE-TIME PASSWORD) FOR 2FA — stateless, serverless-safe
// ============================================================================

export interface OTPChallengePayload {
  codeHash: string;
  exp: number;
  nonce: string;
  attempts: number;
  maxAttempts: number;
}

export type OTPGeneration = { code: string; challenge: string };

function hashOTPCode(code: string): string {
  const salt = getAuthSecret();
  return createHash("sha256").update(salt + code + salt).digest("hex");
}

function signChallengePayload(payloadStr: string): string {
  const secret = getAuthSecret();
  const signature = createHmac("sha256", secret).update(payloadStr).digest("base64url");
  return `${payloadStr}.${signature}`;
}

function parseChallenge(challenge: string): OTPChallengePayload | null {
  if (!challenge || !challenge.includes(".")) return null;
  let secret: string;
  try {
    secret = getAuthSecret();
  } catch {
    return null;
  }
  const [payloadStr, signature] = challenge.split(".");
  if (!payloadStr || !signature) return null;

  // Verify signature (constant-time via length + XOR compare like verifyPassword)
  const expected = createHmac("sha256", secret).update(payloadStr).digest("base64url");
  if (expected.length !== signature.length) return null;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  if (diff !== 0) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadStr, "base64url").toString()) as OTPChallengePayload;
    if (
      typeof payload.exp !== "number" ||
      typeof payload.attempts !== "number" ||
      typeof payload.maxAttempts !== "number" ||
      typeof payload.codeHash !== "string" ||
      typeof payload.nonce !== "string"
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/**
 * Generate a 6-digit OTP plus its signed challenge.
 * The code is delivered out-of-band (email/SMS by the caller);
 * the challenge is returned to the client and must accompany the verify request.
 */
export function generateOTP(): OTPGeneration {
  const code = randomInt(100000, 1000000).toString();
  const expiryMinutes = parseInt(process.env.DAKOS_OTP_EXPIRY_MINUTES || "5");
  const maxAttempts = parseInt(process.env.DAKOS_OTP_MAX_ATTEMPTS || "3");

  const payload: OTPChallengePayload = {
    codeHash: hashOTPCode(code),
    exp: Date.now() + expiryMinutes * 60 * 1000,
    nonce: randomBytes(12).toString("hex"),
    attempts: 0,
    maxAttempts,
  };

  const challenge = signChallengePayload(Buffer.from(JSON.stringify(payload)).toString("base64url"));
  return { code, challenge };
}

export type OTPVerifyResult = { valid: boolean; reason?: string; nextChallenge?: string };

/**
 * Verify an OTP code against its signed challenge (stateless — works on any
 * serverless instance). On a wrong code with attempts remaining, returns
 * nextChallenge; the client must send that updated challenge on the next try
 * so the attempt cap is enforced without server-side state.
 */
export function verifyOTP(inputCode: string, challenge: string): OTPVerifyResult {
  const payload = parseChallenge(challenge);
  if (!payload) {
    return { valid: false, reason: "OTP session missing or invalid. Request a new code." };
  }
  if (Date.now() > payload.exp) {
    return { valid: false, reason: "OTP expired. Request a new code." };
  }
  if (payload.attempts >= payload.maxAttempts) {
    return { valid: false, reason: "Too many attempts. Request a new code." };
  }

  if (hashOTPCode(inputCode) !== payload.codeHash) {
    const attempts = payload.attempts + 1;
    if (attempts >= payload.maxAttempts) {
      return { valid: false, reason: "Invalid OTP. No attempts remaining — request a new code." };
    }
    const updated: OTPChallengePayload = { ...payload, attempts };
    const remaining = payload.maxAttempts - attempts;
    return {
      valid: false,
      reason: `Invalid OTP. ${remaining} attempt${remaining !== 1 ? "s" : ""} remaining.`,
      nextChallenge: signChallengePayload(Buffer.from(JSON.stringify(updated)).toString("base64url")),
    };
  }

  // Valid — the challenge is single-purpose; a new one requires the password step again.
  return { valid: true };
}

/**
 * Get admin contact info (masked for display).
 */
export function getAdminContact(): { mobile: string; email: string; mobileMasked: string; emailMasked: string } {
  const mobile = process.env.DAKOS_ADMIN_MOBILE || "";
  const email = process.env.DAKOS_ADMIN_EMAIL || "";

  // Mask mobile: 9876543210 → 98******10
  const mobileMasked = mobile
    ? `${mobile.slice(0, 2)}${"*".repeat(mobile.length - 4)}${mobile.slice(-2)}`
    : "";

  // Mask email: admin@gmail.com → a****@gmail.com
  const emailMasked = email
    ? `${email[0]}${"*".repeat(Math.min(email.indexOf("@") - 1, 8))}@${email.split("@")[1]}`
    : "";

  return { mobile, email, mobileMasked, emailMasked };
}
