/**
 * DAK OS — AI Provider Helper
 * ------------------------------------------------------------------
 * Three-layer AI fallback chain used across all chat / scoring routes.
 *
 *   Layer 1: ZAI SDK (GLM-4)            — primary, works on Z.ai platform
 *   Layer 2: OpenRouter free tier        — secondary, works on Vercel when OPENROUTER_API_KEY set
 *   Layer 3: (caller-supplied) knowledge-layer string — no external AI needed
 *
 * On Vercel without ZAI env vars, Layer 1 init returns null and Layer 2
 * (OpenRouter) is automatically tried — so the user always gets a real AI
 * response as long as OPENROUTER_API_KEY is configured.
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
 * Try Layer 1 (ZAI SDK). Returns null if the SDK cannot initialize
 * (typical on Vercel without ZAI env vars). Never throws.
 */
export async function tryZai(): Promise<ZAI | null> {
  try {
    const zai = await ZAI.create();
    return zai ?? null;
  } catch (e) {
    console.log("[ai-fallback] ZAI.create() failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/**
 * Call ZAI chat completions. Returns the reply text, or null if ZAI fails.
 */
export async function callZai(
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
    console.log("[ai-fallback] ZAI chat.completions.create() failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/**
 * Layer 2: OpenRouter free tier. Returns reply text, or null if OpenRouter
 * is unavailable / not configured / request failed.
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

/**
 * Full 2-layer AI fallback chain (Layer 3 is caller-supplied knowledge text).
 *
 * 1. Try ZAI SDK.
 * 2. If ZAI unavailable OR ZAI call fails → try OpenRouter.
 * 3. If both fail → returns { text: "", provider: "none" } so the caller
 *    can return its own knowledge-layer response.
 *
 * This is the single entry point every chat / AI route should use.
 */
export async function chatWithFallback(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<ChatResult> {
  // ── Layer 1: ZAI SDK ──
  const zai = await tryZai();
  if (zai) {
    const zaiReply = await callZai(zai, messages, opts);
    if (zaiReply) {
      return { text: zaiReply, provider: "zai" };
    }
    // ZAI init worked but the chat call failed — fall through to OpenRouter
  }

  // ── Layer 2: OpenRouter ──
  const orReply = await callOpenRouter(messages, opts);
  if (orReply) {
    return { text: orReply, provider: "openrouter" };
  }

  // ── Layer 3: caller handles knowledge-layer fallback ──
  return { text: "", provider: "none" };
}
