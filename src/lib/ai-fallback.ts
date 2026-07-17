/**
 * DAK OS — AI Provider Helper
 * ------------------------------------------------------------------
 * Multi-layer AI fallback chain used across all chat / scoring routes.
 *
 *   Layer 1a: ZAI direct REST (ZAI_API_KEY env)  — works on Vercel
 *   Layer 1b: ZAI SDK via .z-ai-config file      — works on Z.ai platform
 *   Layer 2:  OpenRouter free tier                — secondary, when OPENROUTER_API_KEY set
 *   Layer 3:  (caller-supplied) knowledge text    — no external AI needed
 *
 * On Vercel:
 *   - ZAI_API_KEY (env)  → Layer 1a fires, returns GLM-4 replies
 *   - OPENROUTER_API_KEY (env) → Layer 2 is the safety net
 *   - Both fail → Layer 3 (knowledge bank) answers
 *
 * On Z.ai platform:
 *   - .z-ai-config file is auto-provisioned → Layer 1b fires
 *
 * The SDK does NOT read env vars on its own (it only reads .z-ai-config),
 * which is why Layer 1a is a hand-rolled fetch against the Z.ai REST API.
 */

import ZAI from "z-ai-web-dev-sdk";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type ChatResult = {
  text: string;
  provider: "zai" | "openrouter" | "none";
};

/**
 * Free model on OpenRouter. Update if OpenRouter's free tier changes.
 * Llama 3.1 8B Instruct is consistently free and supports tool/system prompts.
 */
const OPENROUTER_MODEL = "meta-llama/llama-3.1-8b-instruct:free";

/**
 * Default Z.ai public API endpoint. Override with ZAI_BASE_URL env if you
 * are using a custom endpoint. The path must end with /v1 (per Z.ai docs).
 */
const DEFAULT_ZAI_BASE_URL = "https://api.z.ai/api/paas/v1";

/**
 * Default model for Z.ai chat completions. Override with ZAI_MODEL env.
 */
const DEFAULT_ZAI_MODEL = "glm-4.5";

/* ─────────────────────────────────────────────────────────────────────
 * Layer 1a — ZAI direct REST (works on Vercel with ZAI_API_KEY env)
 * ───────────────────────────────────────────────────────────────────── */

/**
 * Call Z.ai chat completions directly via REST, using ZAI_API_KEY env var.
 * This bypasses the SDK (which only reads .z-ai-config files and would
 * therefore fail on Vercel serverless where the filesystem is read-only).
 *
 * Returns reply text, or null if env var is missing or call fails.
 */
export async function callZaiDirect(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<string | null> {
  const apiKey = process.env.ZAI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = (process.env.ZAI_BASE_URL || DEFAULT_ZAI_BASE_URL).replace(/\/+$/, "");
  const model = process.env.ZAI_MODEL || DEFAULT_ZAI_MODEL;
  const url = `${baseUrl}/chat/completions`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Z-AI-From": "Z",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 1200,
        thinking: { type: "disabled" },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.log(`[ai-fallback] ZAI direct HTTP ${res.status}: ${errText.substring(0, 300)}`);
      return null;
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content;
    return reply || null;
  } catch (e) {
    console.log("[ai-fallback] ZAI direct call failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * Layer 1b — ZAI SDK via .z-ai-config file (works on Z.ai platform)
 * ───────────────────────────────────────────────────────────────────── */

/**
 * Try Layer 1b: initialize ZAI SDK using the .z-ai-config file.
 * Returns null if the SDK cannot initialize (typical on Vercel — no config
 * file and the filesystem is read-only). Never throws.
 */
export async function tryZaiSdk(): Promise<ZAI | null> {
  try {
    const zai = await ZAI.create();
    return zai ?? null;
  } catch (e) {
    console.log("[ai-fallback] ZAI.create() failed (expected on Vercel):", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/**
 * Call ZAI chat completions via the SDK instance. Returns reply text or null.
 */
export async function callZaiSdk(
  zai: ZAI,
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<string | null> {
  try {
    const completion = await zai.chat.completions.create({
      messages,
      temperature: opts.temperature ?? 0.4,
      max_tokens: opts.max_tokens ?? 1200,
    });
    return completion.choices?.[0]?.message?.content || null;
  } catch (e) {
    console.log("[ai-fallback] ZAI SDK chat.completions.create() failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * Layer 2 — OpenRouter free tier
 * ───────────────────────────────────────────────────────────────────── */

/**
 * OpenRouter free tier. Returns reply text, or null if OpenRouter is
 * unavailable / not configured / request failed.
 */
export async function callOpenRouter(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<string | null> {
  if (!process.env.OPENROUTER_API_KEY) {
    return null;
  }

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://dak-os.vercel.app",
        "X-Title": "DAK OS",
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 1200,
      }),
    });

    if (!res.ok) {
      console.log(`[ai-fallback] OpenRouter HTTP ${res.status}: ${await res.text().catch(() => "")}`);
      return null;
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content;
    return reply || null;
  } catch (e) {
    console.log("[ai-fallback] OpenRouter call failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * Unified entry point — full fallback chain
 * ───────────────────────────────────────────────────────────────────── */

/**
 * Full 3-layer AI fallback chain.
 *
 *   1a. ZAI direct REST (ZAI_API_KEY env)        — Vercel primary
 *   1b. ZAI SDK (.z-ai-config file)             — Z.ai platform primary
 *   2.  OpenRouter free tier (OPENROUTER_API_KEY) — secondary
 *   3.  (caller-supplied knowledge text)          — last resort, no AI
 *
 * Returns { text: "", provider: "none" } if every AI layer fails so the
 * caller can return its own knowledge-layer response.
 *
 * This is the single entry point every chat / AI route should use.
 */
export async function chatWithFallback(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<ChatResult> {
  // ── Layer 1a: ZAI direct REST (env-var based, works on Vercel) ──
  if (process.env.ZAI_API_KEY) {
    const directReply = await callZaiDirect(messages, opts);
    if (directReply) {
      return { text: directReply, provider: "zai" };
    }
    console.log("[ai-fallback] ZAI direct failed — falling through to SDK");
  }

  // ── Layer 1b: ZAI SDK (.z-ai-config file, works on Z.ai platform) ──
  const zaiSdk = await tryZaiSdk();
  if (zaiSdk) {
    const sdkReply = await callZaiSdk(zaiSdk, messages, opts);
    if (sdkReply) {
      return { text: sdkReply, provider: "zai" };
    }
    console.log("[ai-fallback] ZAI SDK failed — falling through to OpenRouter");
  }

  // ── Layer 2: OpenRouter ──
  const orReply = await callOpenRouter(messages, opts);
  if (orReply) {
    return { text: orReply, provider: "openrouter" };
  }

  // ── Layer 3: caller handles knowledge-layer fallback ──
  return { text: "", provider: "none" };
}
