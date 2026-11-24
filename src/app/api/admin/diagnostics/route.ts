import { NextRequest, NextResponse } from "next/server";
import { verifyToken, getAdminContact } from "@/lib/auth";
import { getZaiDirectConfig, getLastZaiDiagnostic, getFreeProviderStatuses, getLastFreeProviderDiagnostic } from "@/lib/ai-fallback";
import { db, isDatabaseConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/diagnostics
 * Header: Authorization: Bearer <token>
 *
 * Server-side insight for the Developer Console "Session & Security" and
 * "System Diagnostics" tabs.
 */
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ status: "error", error: "No token provided." }, { status: 401 });
  }

  const payload = verifyToken(authHeader.substring(7));
  if (!payload) {
    return NextResponse.json({ status: "error", error: "Token invalid or expired." }, { status: 401 });
  }

  const remainingMs = payload.exp - Date.now();

  // Auth vault — booleans only, never the values themselves.
  const saltConfigured = (process.env.DAKOS_AUTH_SALT || "").trim().length >= 32;
  const passwordHashConfigured = Boolean(
    (process.env.DAKOS_ADMIN_PASSWORD_HASH || "").trim() ||
    (process.env.DAKOS_ADMIN_PASSWORD || "").trim()
  );

  // OTP delivery roads
  const emailUser = (process.env.EMAIL_USER || process.env.DAKOS_ADMIN_EMAIL || "").trim();
  const emailRoad = {
    configured: Boolean(emailUser && (process.env.EMAIL_APP_PASSWORD || "").trim() && (process.env.DAKOS_ADMIN_EMAIL || "").trim()),
    missing: [
      !emailUser && "EMAIL_USER",
      !(process.env.EMAIL_APP_PASSWORD || "").trim() && "EMAIL_APP_PASSWORD",
      !(process.env.DAKOS_ADMIN_EMAIL || "").trim() && "DAKOS_ADMIN_EMAIL",
    ].filter(Boolean) as string[],
  };
  const smsRoad = {
    configured: Boolean((process.env.MSG91_AUTH_KEY || "").trim() && (process.env.DAKOS_ADMIN_MOBILE || "").trim()),
    missing: [
      !(process.env.MSG91_AUTH_KEY || "").trim() && "MSG91_AUTH_KEY",
      !(process.env.DAKOS_ADMIN_MOBILE || "").trim() && "DAKOS_ADMIN_MOBILE",
    ].filter(Boolean) as string[],
  };

  // Database status
  const dbStatus = {
    configured: isDatabaseConfigured(),
    connected: false,
    provider: "postgresql (Supabase)",
    doorSignatures: 0,
    authEvents: 0,
    savedQuotes: 0,
    userBookmarks: 0,
    appCounters: 0,
    latencyMs: -1,
    error: null as string | null,
  };

  if (isDatabaseConfigured()) {
    try {
      const t0 = Date.now();
      const [doorCount, authCount, quoteCount, bookmarkCount, counterCount] = await Promise.all([
        db.doorSignature.count().catch(() => 0),
        db.adminAuthEvent.count().catch(() => 0),
        db.savedQuote.count().catch(() => 0),
        db.userBookmark.count().catch(() => 0),
        db.appCounter.count().catch(() => 0),
      ]);
      dbStatus.connected = true;
      dbStatus.doorSignatures = doorCount;
      dbStatus.authEvents = authCount;
      dbStatus.savedQuotes = quoteCount;
      dbStatus.userBookmarks = bookmarkCount;
      dbStatus.appCounters = counterCount;
      dbStatus.latencyMs = Date.now() - t0;
    } catch (err: unknown) {
      dbStatus.error = err instanceof Error ? err.message.slice(0, 150) : "Connection failed";
    }
  }

  // AI providers + the fallback chain diagnostics
  const zai = getZaiDirectConfig();
  const freeProviders = getFreeProviderStatuses();
  const zaiDiag = getLastZaiDiagnostic();
  const providerDiagnostics = [
    {
      id: "zai",
      name: "GLM (Z.ai)",
      configured: zai.configured,
      model: zai.model,
      lastDiagnostic: zaiDiag
        ? { ok: zaiDiag.ok, usedModel: zaiDiag.usedModel || null, tried: zaiDiag.tried.length, lastError: zaiDiag.tried[zaiDiag.tried.length - 1]?.error || null }
        : null,
    },
    ...freeProviders.map((fp) => {
      const diag = getLastFreeProviderDiagnostic(fp.id);
      return {
        id: fp.id,
        name: fp.name,
        configured: fp.configured,
        model: fp.models.join(" → "),
        lastDiagnostic: diag
          ? { ok: diag.ok, usedModel: diag.usedModel || null, tried: diag.tried.length, lastError: diag.tried[diag.tried.length - 1]?.error || null }
          : null,
      };
    }),
    {
      id: "openrouter",
      name: "OpenRouter (free models)",
      configured: Boolean(process.env.OPENROUTER_API_KEY),
      model: process.env.OPENROUTER_MODEL?.trim() || "openrouter/free",
      lastDiagnostic: null,
    },
  ];

  const memory = process.memoryUsage();

  return NextResponse.json({
    status: "success",
    session: {
      role: payload.role,
      expiresMinutes: Math.max(0, Math.floor(remainingMs / 60000)),
      expiresIn: Math.max(0, remainingMs),
    },
    security: {
      vaultArmed: saltConfigured && passwordHashConfigured,
      saltConfigured,
      passwordConfigured: passwordHashConfigured,
      otpExpiryMinutes: Number(process.env.DAKOS_OTP_EXPIRY_MINUTES) || 5,
      otpMaxAttempts: Number(process.env.DAKOS_OTP_MAX_ATTEMPTS) || 3,
      contact: getAdminContact(),
      emailRoad,
      smsRoad,
    },
    database: dbStatus,
    ai: { providers: providerDiagnostics },
    runtime: {
      nodeVersion: process.version,
      platform: process.platform,
      uptimeSeconds: Math.floor(process.uptime()),
      memoryRssMb: Math.round(memory.rss / 1048576),
      heapUsedMb: Math.round(memory.heapUsed / 1048576),
      checkedAt: new Date().toISOString(),
    },
  });
}
