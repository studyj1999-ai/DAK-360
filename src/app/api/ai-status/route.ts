import { NextRequest, NextResponse } from "next/server";
import { getZaiDirectConfig, callZaiDirect, getLastZaiDiagnostic } from "@/lib/ai-fallback";

/**
 * GET /api/ai-status
 *   Reports which AI providers are CONFIGURED (no secrets, no token cost).
 *
 * GET /api/ai-status?ping=true
 *   Runs a live 1-token GLM call to verify the ZAI_API_KEY actually works.
 *   The call auto-detects the right Z.ai endpoint for the key (Open Platform
 *   vs GLM Coding Plan) and returns per-attempt diagnostics, so a failure
 *   shows the exact Z.ai error (expired key / zero balance / wrong product).
 *   Throttled to one ping per 30 seconds per server instance.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Simple in-memory ping throttle (per serverless instance)
let lastPingAt = 0;
const PING_THROTTLE_MS = 30_000;

export async function GET(req: NextRequest) {
  const zai = getZaiDirectConfig();
  const openrouterConfigured = Boolean(process.env.OPENROUTER_API_KEY);
  const wantsPing = req.nextUrl.searchParams.get("ping") === "true";

  const status = {
    ok: true,
    checkedAt: new Date().toISOString(),
    // ── Primary: GLM via Z.ai REST (Layer 1a) ──
    primary: {
      name: "GLM (Z.ai)",
      configured: zai.configured,
      model: zai.model,
      endpoint: `${zai.baseUrl}/chat/completions`,
      keyPreview: zai.configured
        ? `${process.env.ZAI_API_KEY!.substring(0, 6)}…${process.env.ZAI_API_KEY!.slice(-4)}`
        : null,
    },
    // ── Secondary: OpenRouter (Layer 2) ──
    backup: {
      name: "OpenRouter",
      configured: openrouterConfigured,
      model: process.env.OPENROUTER_MODEL?.trim() || "openrouter/free",
    },
    // ── What the user should do next ──
    guidance: zai.configured
      ? "ZAI_API_KEY is set. Open /api/ai-status?ping=true to run a live key test."
      : "ZAI_API_KEY is NOT set. DAK AI currently falls back to OpenRouter / the built-in knowledge bank. Fix: Vercel → DAK-360 project → Settings → Environment Variables → add ZAI_API_KEY (all environments) → Redeploy.",
  };

  if (!wantsPing) {
    return NextResponse.json(status);
  }

  // ─── Ping mode: live key test ───
  const now = Date.now();
  if (now - lastPingAt < PING_THROTTLE_MS) {
    const waitSec = Math.ceil((PING_THROTTLE_MS - (now - lastPingAt)) / 1000);
    return NextResponse.json({
      ...status,
      ping: { attempted: false, ok: false, reason: `Throttled — try again in ${waitSec}s` },
    });
  }
  lastPingAt = now;

  if (!zai.configured) {
    return NextResponse.json({
      ...status,
      ping: { attempted: false, ok: false, reason: "ZAI_API_KEY is not configured" },
    });
  }

  const start = Date.now();
  const reply = await callZaiDirect(
    [{ role: "user", content: "Reply with exactly one word: ok" }],
    { max_tokens: 8, temperature: 0, force: true }
  );
  const latencyMs = Date.now() - start;
  const diag = getLastZaiDiagnostic();

  const attempts = (diag?.tried || []).map((t) => ({
    endpoint: t.baseUrl.replace("https://api.z.ai/api", ""),
    model: t.model,
    httpStatus: t.httpStatus,
    error: t.error,
  }));

  let reason: string;
  if (reply) {
    reason = `Success — ${diag?.usedModel} via ${diag?.usedBaseUrl?.replace("https://api.z.ai/api", "")} replied in ${latencyMs}ms. Your GLM key works.`;
  } else if (attempts.some((a) => /balance|recharge|insufficient|arrear/i.test(a.error))) {
    reason = "The key is valid but the Z.ai account has no balance. Top up at https://z.ai (or subscribe to a plan), then ping again.";
  } else if (attempts.length > 0) {
    reason = "All attempts failed — see attempts[] below for the exact Z.ai error on each endpoint. Usually an expired/incorrect key.";
  } else {
    reason = "Key was not tested (throttled or not configured).";
  }

  return NextResponse.json({
    ...status,
    ping: {
      attempted: true,
      ok: Boolean(reply),
      latencyMs,
      usedEndpoint: diag?.usedBaseUrl ? diag.usedBaseUrl.replace("https://api.z.ai/api", "") : null,
      usedModel: diag?.usedModel || null,
      attempts,
      sample: reply ? reply.substring(0, 40) : null,
      reason,
    },
  });
}
