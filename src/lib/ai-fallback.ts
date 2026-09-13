/**
 * DAK 360 — AI Provider Helper
 * ------------------------------------------------------------------
 * Multi-layer AI fallback chain used across all chat / scoring routes.
 *
 *   Layer 1a: ZAI direct REST (ZAI_API_KEY env)  — works on Vercel
 *   Layer 1b: ZAI SDK via .z-ai-config file      — works on Z.ai platform
 *   Layer 2:  OpenRouter model router             — secondary, when OPENROUTER_API_KEY set
 *   Layer 3:  (caller-supplied) knowledge text    — no external AI needed
 *
 * On Vercel:
 *   - ZAI_API_KEY (env)  → Layer 1a fires, returns GLM replies
 *   - OPENROUTER_API_KEY (env) → Layer 2 is the configurable safety net
 *   - Both fail → Layer 3 (knowledge bank) answers
 *
 * On Z.ai platform:
 *   - .z-ai-config file is auto-provisioned → Layer 1b fires
 *
 * The SDK does NOT read env vars on its own (it only reads .z-ai-config),
 * which is why Layer 1a is a hand-rolled fetch against the Z.ai REST API.
 *
 * Get a GLM API key: https://z.ai → API console → API Keys.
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
 * OpenRouter's dynamic free router selects from its currently available free
 * model pool. A deployment can override it with a specifically approved model.
 */
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL?.trim() || "openrouter/free";

/**
 * Default Z.ai public API endpoint. Override with ZAI_BASE_URL env if you
 * are using a custom endpoint. The path must end with /v4 (per Z.ai docs:
 * https://docs.z.ai/guides/overview/quick-start).
 */
const DEFAULT_ZAI_BASE_URL = "https://api.z.ai/api/paas/v4";

/**
 * Default model for Z.ai chat completions. Override with ZAI_MODEL env.
 * GLM-4.6 is the current flagship — 200K context, ~30% more token-efficient
 * than GLM-4.5. Cheaper option: set ZAI_MODEL=glm-4.5-air.
 */
const DEFAULT_ZAI_MODEL = "glm-4.6";

/** Resolve the effective Z.ai REST config (never leaks the key itself). */
export function getZaiDirectConfig() {
  return {
    configured: Boolean(process.env.ZAI_API_KEY),
    baseUrl: (process.env.ZAI_BASE_URL || DEFAULT_ZAI_BASE_URL).replace(/\/+$/, ""),
    model: process.env.ZAI_MODEL || DEFAULT_ZAI_MODEL,
  };
}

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

    // Some legacy/gateway paths reply HTTP 200 with an error body — detect
    // those so an invalid key fails loudly (in logs) and falls through the
    // chain instead of silently returning an empty reply.
    if (data?.error || (data?.success === false && data?.code)) {
      console.log(
        `[ai-fallback] ZAI direct error body (HTTP ${res.status}):`,
        JSON.stringify(data).substring(0, 300)
      );
      return null;
    }

    const reply = data?.choices?.[0]?.message?.content;
    return reply || null;
  } catch (e) {
    console.log("[ai-fallback] ZAI direct call failed:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────
 * Live web search — fetch real-time India Post data from the internet
 * Uses Z.ai's functions/invoke endpoint (web_search function)
 * ───────────────────────────────────────────────────────────────────── */

export type WebSearchResult = {
  title: string;
  url: string;
  snippet: string;
  source?: string;
};

/**
 * Call Z.ai web_search function via REST.
 * Returns live search results, or empty array if unavailable.
 *
 * On Vercel: requires ZAI_API_KEY env var.
 * On Z.ai platform: uses .z-ai-config file via SDK.
 */
export async function liveWebSearch(
  query: string,
  maxResults = 5
): Promise<WebSearchResult[]> {
  // Try ZAI SDK first (works on Z.ai platform with .z-ai-config)
  try {
    const zai = await tryZaiSdk();
    if (zai) {
      const result = await zai.functions.invoke("web_search", {
        query,
        num: maxResults,
      });
      const results = Array.isArray(result) ? result : [];
      return results.slice(0, maxResults).map((r) => ({
        title: (r as { name?: string; title?: string }).name || (r as { title?: string }).title || "",
        url: (r as { url?: string }).url || "",
        snippet: (r as { snippet?: string }).snippet || "",
        source: "web",
      }));
    }
  } catch (e) {
    console.log("[ai-fallback] ZAI SDK web_search failed:", e instanceof Error ? e.message : "unknown");
  }

  // Try ZAI direct REST (works on Vercel with ZAI_API_KEY env)
  const apiKey = process.env.ZAI_API_KEY;
  if (apiKey) {
    try {
      const baseUrl = (process.env.ZAI_BASE_URL || DEFAULT_ZAI_BASE_URL).replace(/\/+$/, "");
      const res = await fetch(`${baseUrl}/functions/invoke`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Z-AI-From": "Z",
        },
        body: JSON.stringify({
          function_name: "web_search",
          arguments: { query, num: maxResults },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const result = data?.result;
        const results = Array.isArray(result) ? result : (result as { results?: unknown[] })?.results || [];
        return results.slice(0, maxResults).map((r) => {
          const item = r as Record<string, unknown>;
          return {
            title: (item.name as string) || (item.title as string) || "",
            url: (item.url as string) || (item.link as string) || "",
            snippet: (item.snippet as string) || (item.description as string) || "",
            source: "web",
          };
        });
      }
    } catch (e) {
      console.log("[ai-fallback] ZAI direct web_search failed:", e instanceof Error ? e.message : "unknown");
    }
  }

  return [];
}

/**
 * Fetch live India Post data by searching the web for the user's query
 * with an India Post context prefix. Returns formatted context string
 * + list of source URLs for citation.
 */
export async function fetchLiveIndiaPostData(
  userQuery: string,
  maxResults = 4
): Promise<{ context: string; sources: string[]; results: WebSearchResult[] }> {
  // Prefix with "India Post" to focus results on postal services
  const searchQuery = userQuery.toLowerCase().includes("india post") ||
                      userQuery.toLowerCase().includes("postal") ||
                      userQuery.toLowerCase().includes("dak")
    ? userQuery
    : `India Post ${userQuery}`;

  const results = await liveWebSearch(searchQuery, maxResults);

  if (results.length === 0) {
    return { context: "", sources: [], results: [] };
  }

  let context = "\n\n=== LIVE WEB SEARCH RESULTS — Real-time India Post data from the internet ===\n";
  const sources: string[] = [];

  results.forEach((r, i) => {
    context += `\n[Live Source ${i + 1}: ${r.title}]\n`;
    context += `URL: ${r.url}\n`;
    context += `${r.snippet}\n`;
    sources.push(`${r.title} (${r.url})`);
  });

  context += "\n=== END LIVE WEB SEARCH ===\n";
  context += "\nIMPORTANT: The above results are from live web search — real-time data from the internet about India Post. Use this to supplement the knowledge layer with current information (latest circulars, news, rate changes, recruitment updates). Cite URLs when referencing live data.";

  return { context, sources, results };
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
 * OpenRouter model router. Returns reply text, or null if OpenRouter is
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
        "HTTP-Referer": "https://dak-360.vercel.app",
        "X-Title": "DAK 360",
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
