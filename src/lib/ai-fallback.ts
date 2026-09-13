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
 * Default Z.ai public API endpoint (Open Platform / PAAS keys). Override
 * with ZAI_BASE_URL env. Per Z.ai docs: https://docs.z.ai/guides/overview/quick-start
 */
const DEFAULT_ZAI_BASE_URL = "https://api.z.ai/api/paas/v4";

/**
 * Alternate Z.ai endpoint for GLM Coding Plan subscription keys. Both
 * products use OpenAI-compatible request/response shapes, but a key only
 * authenticates on ITS OWN endpoint — so we auto-detect (see callZaiDirect).
 */
const ZAI_CODING_BASE_URL = "https://api.z.ai/api/coding/paas/v4";

/**
 * Default model for Z.ai chat completions. Override with ZAI_MODEL env.
 * GLM-4.6 is the current flagship — 200K context, ~30% more token-efficient
 * than GLM-4.5. Cheaper option: set ZAI_MODEL=glm-4.5-air.
 */
const DEFAULT_ZAI_MODEL = "glm-4.6";

/**
 * If the configured model is not available on the account, these alternates
 * are tried (in order) on the same endpoint until one works.
 */
const ZAI_MODEL_FALLBACKS = ["glm-4.6", "glm-4.5", "glm-4.5-air", "glm-4-flash"];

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

export type ZaiAttemptLog = {
  baseUrl: string;
  model: string;
  httpStatus: number | string;
  error: string;
};

export type ZaiDiagnostic = {
  ok: boolean;
  usedBaseUrl?: string;
  usedModel?: string;
  tried: ZaiAttemptLog[];
};

/** Route (endpoint + model) that worked on this serverless instance. */
let cachedZaiRoute: { baseUrl: string; model: string } | null = null;

/**
 * When every attempt fails (bad key / zero balance), stop retrying on this
 * instance for a while so live chat stays fast and falls through to the
 * backup layers immediately. /api/ai-status?ping=true bypasses this with
 * opts.force to allow an immediate re-test after the user fixes the key.
 */
const ZAI_NEGATIVE_CACHE_MS = 5 * 60_000;
let zaiFailedUntil = 0;

/** Diagnostics from the most recent callZaiDirect (for /api/ai-status). */
let lastZaiDiagnostic: ZaiDiagnostic | null = null;

export function getLastZaiDiagnostic(): ZaiDiagnostic | null {
  return lastZaiDiagnostic;
}

/**
 * Call Z.ai chat completions directly via REST, using ZAI_API_KEY env var.
 * This bypasses the SDK (which only reads .z-ai-config files and would
 * therefore fail on Vercel serverless where the filesystem is read-only).
 *
 * Z.ai issues keys for two different products on two different base URLs
 * (Open Platform PAAS vs GLM Coding Plan). A key only works on its own
 * endpoint, so this function auto-detects the right one on the first call:
 *
 *   1. cached route from an earlier successful call (fast path)
 *   2. configured endpoint + configured model
 *   3. on AUTH error  → same model on the other Z.ai endpoint
 *   4. on MODEL error → alternate models on the same endpoint
 *   5. on thinking-param rejection → same route without the param
 *
 * The winning route is cached per instance, so steady-state calls make
 * exactly ONE request. Every attempt (success or failure) is recorded in
 * getLastZaiDiagnostic() for the /api/ai-status debugging view.
 *
 * Returns reply text, or null if env var is missing or all attempts fail.
 */
export async function callZaiDirect(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number; force?: boolean } = {}
): Promise<string | null> {
  const apiKey = process.env.ZAI_API_KEY;
  if (!apiKey) return null;
  if (!opts.force && Date.now() < zaiFailedUntil) return null;

  const diag: ZaiDiagnostic = { ok: false, tried: [] };
  lastZaiDiagnostic = diag;

  const primaryBase = (process.env.ZAI_BASE_URL || DEFAULT_ZAI_BASE_URL).replace(/\/+$/, "");
  const primaryModel = process.env.ZAI_MODEL || DEFAULT_ZAI_MODEL;

  type Attempt = { baseUrl: string; model: string; sendThinking: boolean };
  const queue: Attempt[] = [];
  const enqueue = (a: Attempt) => {
    if (!queue.some((q) => q.baseUrl === a.baseUrl && q.model === a.model && q.sendThinking === a.sendThinking)) {
      queue.push(a);
    }
  };

  if (cachedZaiRoute) {
    enqueue({ baseUrl: cachedZaiRoute.baseUrl, model: cachedZaiRoute.model, sendThinking: true });
  }
  enqueue({ baseUrl: primaryBase, model: primaryModel, sendThinking: true });

  for (const attempt of queue) {
    const reply = await zaiChatRequest(attempt, messages, opts, apiKey, diag);
    if (reply !== null) {
      cachedZaiRoute = { baseUrl: attempt.baseUrl, model: attempt.model };
      zaiFailedUntil = 0;
      diag.ok = true;
      diag.usedBaseUrl = attempt.baseUrl;
      diag.usedModel = attempt.model;
      return reply;
    }

    const last = diag.tried[diag.tried.length - 1];
    if (!last) continue;
    const errText = last.error.toLowerCase();

    const isAuthError =
      last.httpStatus === 401 ||
      /token|api[ _-]?key|unauthori[sz]ed|invalid key|authentication/.test(errText);
    const isModelError =
      /model.*(not|unavailable|invalid|unsupported|deprecat)|(?:no such|does not exist|not found).*model|model not found/.test(errText);
    const isThinkingError = /thinking/.test(errText) && !isAuthError && !isModelError;

    if (isAuthError && !isModelError) {
      // This key belongs to the other Z.ai product — switch endpoint, keep model
      const altBase = primaryBase === ZAI_CODING_BASE_URL ? DEFAULT_ZAI_BASE_URL : ZAI_CODING_BASE_URL;
      enqueue({ baseUrl: altBase, model: attempt.model, sendThinking: true });
    } else if (isModelError && !isAuthError) {
      // Account does not offer this model — try alternates on the same endpoint
      for (const altModel of ZAI_MODEL_FALLBACKS) {
        if (altModel !== attempt.model) enqueue({ baseUrl: attempt.baseUrl, model: altModel, sendThinking: true });
      }
    } else if (isThinkingError) {
      // Some endpoints reject the thinking param — retry without it
      enqueue({ baseUrl: attempt.baseUrl, model: attempt.model, sendThinking: false });
    }
  }

  console.log(
    `[ai-fallback] ZAI direct failed after ${diag.tried.length} attempt(s):`,
    JSON.stringify(diag.tried).substring(0, 500)
  );
  zaiFailedUntil = Date.now() + ZAI_NEGATIVE_CACHE_MS;
  return null;
}

/** Single REST request against one Z.ai endpoint/model. Never throws. */
async function zaiChatRequest(
  attempt: { baseUrl: string; model: string; sendThinking: boolean },
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number },
  apiKey: string,
  diag: ZaiDiagnostic
): Promise<string | null> {
  const url = `${attempt.baseUrl}/chat/completions`;

  const body: Record<string, unknown> = {
    model: attempt.model,
    messages,
    temperature: opts.temperature ?? 0.4,
    max_tokens: opts.max_tokens ?? 1200,
  };
  if (attempt.sendThinking) body.thinking = { type: "disabled" };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Z-AI-From": "Z",
      },
      body: JSON.stringify(body),
    });

    const raw = await res.text();
    let data: Record<string, unknown> | null = null;
    try {
      data = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      // non-JSON response (HTML error page etc.)
    }

    const errorObj = data?.error;
    const errMsg = errorObj
      ? typeof errorObj === "string"
        ? errorObj
        : `${String((errorObj as Record<string, unknown>).code ?? "")} ${String((errorObj as Record<string, unknown>).message ?? "")}`.trim()
      : typeof data?.msg === "string"
        ? (data.msg as string)
        : "";

    if (!res.ok || !data || data.error || data.success === false) {
      diag.tried.push({
        baseUrl: attempt.baseUrl,
        model: attempt.model,
        httpStatus: res.status,
        error: (errMsg || raw || "empty response").substring(0, 200),
      });
      return null;
    }

    const choices = data.choices as Array<{ message?: { content?: string } }> | undefined;
    const reply = choices?.[0]?.message?.content;
    if (!reply) {
      diag.tried.push({
        baseUrl: attempt.baseUrl,
        model: attempt.model,
        httpStatus: res.status,
        error: "response contained no message content",
      });
      return null;
    }
    return reply;
  } catch (e) {
    diag.tried.push({
      baseUrl: attempt.baseUrl,
      model: attempt.model,
      httpStatus: "network",
      error: (e instanceof Error ? e.message : "unknown network error").substring(0, 200),
    });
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
 * English-language guard — GLM models occasionally default to Chinese
 * ───────────────────────────────────────────────────────────────────── */

const CJK_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff\u3000-\u303f\uff01-\uff5e]/g;

/**
 * Share of Chinese/CJK characters in a reply (0 = none, 1 = all).
 * Chinese punctuation is counted too — a reply using 。 or ， is not English.
 */
export function cjkRatio(text: string): number {
  if (!text) return 0;
  const cjk = (text.match(CJK_REGEX) || []).length;
  if (cjk === 0) return 0;
  const latin = (text.match(/[a-zA-Z]/g) || []).length;
  if (latin === 0) return 1;
  return cjk / (cjk + latin);
}

const ENGLISH_ONLY_REINFORCEMENT =
  "\n\nLANGUAGE RULE (highest priority): Write the ENTIRE response in English only. " +
  "Never output Chinese characters, Chinese punctuation or any other non-English script. " +
  "If the customer or user writes in another language, still answer in English unless they explicitly ask for a translation.";

/**
 * chatWithFallback + hard English guarantee.
 *
 * GLM models are trained primarily on Chinese and occasionally slip into
 * Chinese even for English questions (especially with RAG context). This
 * wrapper checks every reply: if more than 15% of the characters are CJK,
 * it retries ONCE with the language rule appended to the system message.
 * Returns whichever reply is more English. Costs at most one extra call,
 * only when needed.
 */
export async function chatWithEnglishGuard(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<ChatResult> {
  const first = await chatWithFallback(messages, opts);

  if (!first.text || cjkRatio(first.text) <= 0.15) {
    return first;
  }

  console.log(
    `[ai-fallback] Reply was ${(cjkRatio(first.text) * 100).toFixed(0)}% Chinese — retrying with English enforcement`
  );

  const reinforced: ChatMessage[] = messages.map((m, i) =>
    i === 0 && m.role === "system"
      ? { role: m.role, content: m.content + ENGLISH_ONLY_REINFORCEMENT }
      : m
  );
  const second = await chatWithFallback(reinforced, opts);

  if (second.text && cjkRatio(second.text) < cjkRatio(first.text)) {
    return second;
  }
  return first;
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
