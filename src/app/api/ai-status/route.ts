import { NextRequest, NextResponse } from "next/server";
import {
  getZaiDirectConfig,
  callZaiDirect,
  getLastZaiDiagnostic,
  getFreeProviderStatuses,
  callFreeProvider,
  getLastFreeProviderDiagnostic,
  callOpenRouter,
  type ChatMessage,
} from "@/lib/ai-fallback";

/**
 * GET /api/ai-status
 *   Reports which AI providers are CONFIGURED (no secrets, no token cost).
 *   Free options: GEMINI_API_KEY (https://aistudio.google.com/apikey),
 *   GROQ_API_KEY (https://console.groq.com/keys) and
 *   OPENROUTER_API_KEY (https://openrouter.ai/keys) — no credit card.
 *
 * GET /api/ai-status?ping=true
 *   Runs a live micro-test against EVERY configured provider:
 *   GLM (Z.ai), Gemini, Groq and OpenRouter. ping.ok is true when ANY
 *   one answers, and each provider shows its own attempts / error, so a
 *   failure shows the exact upstream reason (expired key / zero balance /
 *   free quota exhausted). Throttled to one ping per 30 seconds per
 *   serverless instance.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Simple in-memory ping throttle (per serverless instance)
let lastPingAt = 0;
const PING_THROTTLE_MS = 30_000;

const PING_MESSAGES: ChatMessage[] = [{ role: "user", content: "Reply with exactly one word: ok" }];

export async function GET(req: NextRequest) {
  const zai = getZaiDirectConfig();
  const freeProviders = getFreeProviderStatuses();
  const openrouterConfigured = Boolean(process.env.OPENROUTER_API_KEY);
  const wantsPing = req.nextUrl.searchParams.get("ping") === "true";

  const providers = [
    {
      id: "zai",
      name: "GLM (Z.ai)",
      tier: "paid",
      envName: "ZAI_API_KEY",
      configured: zai.configured,
      model: zai.model,
      endpoint: `${zai.baseUrl}/chat/completions`,
      keyPreview: zai.configured
        ? `${process.env.ZAI_API_KEY!.substring(0, 6)}…${process.env.ZAI_API_KEY!.slice(-4)}`
        : null,
      signupUrl: "https://z.ai/manage-apikey/apikey-list",
      note: "Pay-as-you-go — needs account balance. The free options below do NOT need any payment.",
    },
    ...freeProviders.map((fp) => ({
      id: fp.id,
      name: fp.name,
      tier: "free",
      envName: fp.envName,
      configured: fp.configured,
      model: fp.models.join(" → "),
      endpoint: fp.endpoint,
      keyPreview: fp.keyPreview,
      signupUrl: fp.signupUrl,
      note: fp.note,
    })),
    {
      id: "openrouter",
      name: "OpenRouter (free models)",
      tier: "free",
      envName: "OPENROUTER_API_KEY",
      configured: openrouterConfigured,
      model: process.env.OPENROUTER_MODEL?.trim() || "openrouter/free",
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      keyPreview: openrouterConfigured
        ? `${process.env.OPENROUTER_API_KEY!.substring(0, 6)}…${process.env.OPENROUTER_API_KEY!.slice(-4)}`
        : null,
      signupUrl: "https://openrouter.ai/keys",
      note: "Free-model router — ~50 free requests/day on a new account.",
    },
  ];

  const anyConfigured = providers.some((p) => p.configured);

  const status = {
    ok: true,
    checkedAt: new Date().toISOString(),
    providers,
    // Legacy convenience views (kept for older clients)
    primary: providers[0],
    backup: providers[providers.length - 1],
    guidance: anyConfigured
      ? "AI keys detected. Open /api/ai-status?ping=true to run a live test of every configured provider."
      : "No AI key configured — DAK AI answers from the built-in knowledge bank. FREE fix (2 min): create a key at https://aistudio.google.com/apikey (Google account, no credit card) → Vercel → Settings → Environment Variables → add GEMINI_API_KEY (all environments) → Redeploy. Also free: GROQ_API_KEY from https://console.groq.com/keys and OPENROUTER_API_KEY from https://openrouter.ai/keys.",
  };

  if (!wantsPing) {
    return NextResponse.json(status);
  }

  // ─── Ping mode: live key test of every configured provider ───
  const now = Date.now();
  if (now - lastPingAt < PING_THROTTLE_MS) {
    const waitSec = Math.ceil((PING_THROTTLE_MS - (now - lastPingAt)) / 1000);
    return NextResponse.json({
      ...status,
      ping: { attempted: false, ok: false, reason: `Throttled — try again in ${waitSec}s` },
    });
  }
  lastPingAt = now;

  const pings: Record<string, unknown> = {};

  // ── GLM (Z.ai) ──
  if (zai.configured) {
    const start = Date.now();
    const reply = await callZaiDirect(PING_MESSAGES, { max_tokens: 64, temperature: 0, force: true });
    const diag = getLastZaiDiagnostic();

    const attempts = (diag?.tried || []).map((t) => ({
      endpoint: t.baseUrl.replace("https://api.z.ai/api", ""),
      model: t.model,
      httpStatus: t.httpStatus,
      error: t.error,
    }));

    let reason: string;
    if (reply) {
      reason = `Success — ${diag?.usedModel} replied in ${Date.now() - start}ms. Your GLM key works.`;
    } else if (attempts.some((a) => /balance|recharge|insufficient|arrear/i.test(a.error))) {
      reason =
        "Key is valid but the Z.ai account has no balance. FREE alternative: add GEMINI_API_KEY (see providers[]) — no payment needed.";
    } else if (attempts.length > 0) {
      reason = "All GLM attempts failed — see attempts[] below for the exact Z.ai error. Usually an expired/incorrect key.";
    } else {
      reason = "Not tested.";
    }

    pings.zai = {
      attempted: true,
      ok: Boolean(reply),
      latencyMs: Date.now() - start,
      usedEndpoint: diag?.usedBaseUrl ? diag.usedBaseUrl.replace("https://api.z.ai/api", "") : null,
      usedModel: diag?.usedModel || null,
      attempts,
      sample: reply ? reply.substring(0, 40) : null,
      reason,
    };
  }

  // ── Free providers: Gemini + Groq ──
  for (const fp of freeProviders) {
    if (!fp.configured) continue;
    const start = Date.now();
    const reply = await callFreeProvider(fp.id, PING_MESSAGES, { max_tokens: 64, temperature: 0, force: true });
    const diag = getLastFreeProviderDiagnostic(fp.id);
    const err = diag?.tried?.[0]?.error || null;
    const hitQuota = (diag?.tried || []).some((t) =>
      /quota|rate.?limit|resource.?exhausted|too many requests/i.test(`${t.httpStatus} ${t.error}`)
    );

    let reason: string;
    if (reply) {
      reason = `Success — ${diag?.usedModel} replied in ${Date.now() - start}ms. Your free ${fp.id} key works.`;
    } else if (hitQuota) {
      reason =
        "Free quota / rate limit hit for now — try later, or add another free provider (Gemini, Groq, OpenRouter).";
    } else {
      reason = err ? `Failed: ${err}` : "Not tested.";
    }

    pings[fp.id] = {
      attempted: true,
      ok: Boolean(reply),
      latencyMs: Date.now() - start,
      usedModel: diag?.usedModel || null,
      error: err,
      sample: reply ? reply.substring(0, 40) : null,
      reason,
    };
  }

  // ── OpenRouter ──
  if (openrouterConfigured) {
    const start = Date.now();
    const reply = await callOpenRouter(PING_MESSAGES, { max_tokens: 64, temperature: 0 });
    pings.openrouter = {
      attempted: true,
      ok: Boolean(reply),
      latencyMs: Date.now() - start,
      sample: reply ? reply.substring(0, 40) : null,
      reason: reply
        ? "Success — the OpenRouter free router works."
        : "Failed — check the key at https://openrouter.ai/keys (free models also have daily limits).",
    };
  }

  const okIds = Object.entries(pings)
    .filter(([, p]) => (p as { ok?: boolean } | undefined)?.ok)
    .map(([id]) => id);
  const anyOk = okIds.length > 0;
  const attemptedIds = Object.keys(pings);

  let pingReason: string;
  if (!anyConfigured) {
    pingReason =
      "No AI key configured. FREE fix: https://aistudio.google.com/apikey → Create API key → Vercel env GEMINI_API_KEY → Redeploy → ping again.";
  } else if (anyOk) {
    pingReason = `Live AI engine(s): ${okIds.join(", ")}. DAK AI chat is answering with a real model.`;
  } else {
    pingReason = `All configured providers failed (${attemptedIds.join(", ")}) — see pings[] for the exact errors. Free keys: https://aistudio.google.com/apikey (GEMINI_API_KEY) or https://console.groq.com/keys (GROQ_API_KEY).`;
  }

  return NextResponse.json({
    ...status,
    ping: {
      attempted: true,
      ok: anyOk,
      liveEngines: okIds,
      pings,
      reason: pingReason,
    },
  });
}
