/**
 * DAK 360 — AI Provider Helper
 * ------------------------------------------------------------------
 * Multi-layer AI fallback chain used across all chat / scoring routes.
 *
 *   Layer 1a: ZAI direct REST (ZAI_API_KEY env)  — works on Vercel (paid)
 *   Layer 1b: ZAI SDK via .z-ai-config file      — works on Z.ai platform
 *   Layer 2:  Gemini (GEMINI_API_KEY env)         — FREE (Google AI Studio)
 *   Layer 3:  Groq (GROQ_API_KEY env)             — FREE (fast Llama models)
 *   Layer 4:  OpenRouter free models              — free backup layer
 *   Layer 5:  (caller-supplied) knowledge text    — no external AI needed
 *
 * On Vercel:
 *   - GEMINI_API_KEY (env) → Layer 2 fires — FREE, no credit card needed
 *     (get a key at https://aistudio.google.com/apikey)
 *   - GROQ_API_KEY (env) → Layer 3 fires — FREE (https://console.groq.com/keys)
 *   - OPENROUTER_API_KEY (env) → Layer 4 is another free safety net
 *   - ZAI_API_KEY (env) → paid GLM layer fires first when it has balance
 *   - All fail → Layer 5 (knowledge bank) answers
 *
 * The SDK does NOT read env vars on its own (it only reads .z-ai-config),
 * which is why Layer 1a is a hand-rolled fetch against the Z.ai REST API.
 */

import ZAI from "z-ai-web-dev-sdk";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type AiProviderId = "zai" | "gemini" | "groq" | "openrouter" | "none";

export type ChatResult = {
  text: string;
  provider: AiProviderId;
};

/**
 * OpenRouter's dynamic free router selects from its currently available free
 * model pool. A deployment can override it with a specifically approved model.
 */
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL?.trim() || "openrouter/free";

/**
 * Hard timeout for a single AI chat request. Without this, one slow or hung
 * provider stalls the whole fallback chain until the platform (Vercel) cuts
 * the request off — the chat appears frozen for the full maxDuration.
 */
const AI_CHAT_TIMEOUT_MS = 25_000;

/** Live web search is auxiliary context — fail fast and continue without it. */
const WEB_SEARCH_TIMEOUT_MS = 15_000;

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
      signal: AbortSignal.timeout(AI_CHAT_TIMEOUT_MS),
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
 * Free AI providers — Gemini (Google AI Studio) + Groq (free tier)
 * ------------------------------------------------------------------
 * Zero-cost API keys so DAK AI answers with a real model without any
 * paid balance:
 *
 *   Gemini — https://aistudio.google.com/apikey  (Google account, no
 *            credit card). Free tier ≈ 250 requests/day on
 *            gemini-2.5-flash and ≈ 1000/day on flash-lite.
 *   Groq    — https://console.groq.com/keys       (free signup, very
 *            fast Llama models with generous daily limits).
 *
 * Both expose OpenAI-compatible /chat/completions endpoints, so one
 * generic caller serves both. Model fallback chains cover daily-quota
 * 429s (each model has its own free quota) and renamed/deprecated
 * models. Keys live in env vars only — never shipped to the browser.
 * ───────────────────────────────────────────────────────────────────── */

export type FreeProviderId = "gemini" | "groq";

export type FreeProviderStatus = {
  id: FreeProviderId;
  name: string;
  envName: string;
  configured: boolean;
  keyPreview: string | null;
  models: string[];
  endpoint: string;
  signupUrl: string;
  note: string;
};

type FreeProviderDef = {
  id: FreeProviderId;
  name: string;
  envKeys: string[];
  modelEnv: string;
  baseUrl: string;
  models: string[];
  signupUrl: string;
  note: string;
};

const FREE_PROVIDERS: FreeProviderDef[] = [
  {
    id: "gemini",
    name: "Gemini (Google AI Studio)",
    envKeys: ["GEMINI_API_KEY", "GOOGLE_API_KEY"],
    modelEnv: "GEMINI_MODEL",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
    models: ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"],
    signupUrl: "https://aistudio.google.com/apikey",
    note: "FREE tier, no credit card — ~250 requests/day (flash) or ~1000/day (flash-lite)",
  },
  {
    id: "groq",
    name: "Groq (free tier)",
    envKeys: ["GROQ_API_KEY"],
    modelEnv: "GROQ_MODEL",
    baseUrl: "https://api.groq.com/openai/v1",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"],
    signupUrl: "https://console.groq.com/keys",
    note: "FREE tier — fast Llama models with generous daily limits",
  },
];

/** Same attempt-log shape as the ZAI layer — reused for /api/ai-status. */
export type ProviderAttemptLog = ZaiAttemptLog;

type FreeDiagnostic = {
  ok: boolean;
  usedModel?: string;
  tried: ProviderAttemptLog[];
};

type FreeRuntime = {
  failedUntil: number;
  cachedModel: string | null;
  lastDiagnostic: FreeDiagnostic | null;
};

/** When every model fails (bad key / provider down), skip this provider for 5 min. */
const PROVIDER_NEGATIVE_CACHE_MS = 5 * 60_000;

const freeRuntimes: Record<FreeProviderId, FreeRuntime> = {
  gemini: { failedUntil: 0, cachedModel: null, lastDiagnostic: null },
  groq: { failedUntil: 0, cachedModel: null, lastDiagnostic: null },
};

/** First non-empty env var for a provider (GEMINI_API_KEY, then GOOGLE_API_KEY). */
function freeProviderKey(def: FreeProviderDef): string | null {
  for (const envKey of def.envKeys) {
    const value = process.env[envKey];
    if (value && value.trim()) return value.trim();
  }
  return null;
}

/** Config snapshot for /api/ai-status — never leaks the key itself. */
export function getFreeProviderStatuses(): FreeProviderStatus[] {
  return FREE_PROVIDERS.map((def) => {
    const key = freeProviderKey(def);
    return {
      id: def.id,
      name: def.name,
      envName: def.envKeys[0],
      configured: Boolean(key),
      keyPreview: key ? `${key.substring(0, 6)}…${key.slice(-4)}` : null,
      models: def.models,
      endpoint: `${def.baseUrl}/chat/completions`,
      signupUrl: def.signupUrl,
      note: def.note,
    };
  });
}

/** Diagnostics from the most recent callFreeProvider (for /api/ai-status). */
export function getLastFreeProviderDiagnostic(id: FreeProviderId): FreeDiagnostic | null {
  return freeRuntimes[id].lastDiagnostic;
}

/**
 * Call a free provider (Gemini or Groq) via its OpenAI-compatible REST API.
 *
 * Behaviour mirrors the ZAI layer: a cached winning model makes
 * steady-state calls use exactly ONE request; model fallbacks handle
 * quota 429s and renamed models; a 5-minute negative cache keeps live
 * chat fast when a key is missing/revoked (bypassed by opts.force for
 * the /api/ai-status ping).
 *
 * Returns reply text, or null when the key is missing or all attempts fail.
 */
export async function callFreeProvider(
  id: FreeProviderId,
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number; force?: boolean } = {}
): Promise<string | null> {
  const def = FREE_PROVIDERS.find((p) => p.id === id);
  if (!def) return null;
  const apiKey = freeProviderKey(def);
  if (!apiKey) return null;

  const runtime = freeRuntimes[id];
  if (!opts.force && Date.now() < runtime.failedUntil) return null;

  const diag: FreeDiagnostic = { ok: false, tried: [] };
  runtime.lastDiagnostic = diag;

  // Attempt order: explicit model override → cached winner → default chain
  const models: string[] = [];
  const override = process.env[def.modelEnv]?.trim();
  if (override && !models.includes(override)) models.push(override);
  if (runtime.cachedModel && !models.includes(runtime.cachedModel)) models.push(runtime.cachedModel);
  for (const model of def.models) {
    if (!models.includes(model)) models.push(model);
  }

  for (const model of models) {
    const reply = await openAiCompatibleChat(def, model, messages, opts, apiKey, diag);
    if (reply !== null) {
      runtime.cachedModel = model;
      runtime.failedUntil = 0;
      diag.ok = true;
      diag.usedModel = model;
      return reply;
    }

    const last = diag.tried[diag.tried.length - 1];
    if (!last) continue;
    const errText = last.error.toLowerCase();
    const isAuthError =
      last.httpStatus === 401 ||
      last.httpStatus === 403 ||
      // Gemini's compat endpoint reports bad keys as HTTP 400 "Please pass a valid API key"
      (last.httpStatus === 400 && /api[ _-]?key|invalid key|unauthori[sz]ed|forbidden/.test(errText));
    if (isAuthError) {
      // The key itself is bad — no model can fix that, stop early
      break;
    }
    // 404 / model-not-found / 429 quota / 5xx → try the next model
    // (each free model has its OWN daily quota, so a 429 on one often
    // still leaves the next model usable)
  }

  console.log(
    `[ai-fallback] ${def.name} failed after ${diag.tried.length} attempt(s):`,
    JSON.stringify(diag.tried).substring(0, 500)
  );
  runtime.failedUntil = Date.now() + PROVIDER_NEGATIVE_CACHE_MS;
  return null;
}

/** Single request against one free-provider model. Never throws. */
async function openAiCompatibleChat(
  def: FreeProviderDef,
  model: string,
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number },
  apiKey: string,
  diag: FreeDiagnostic
): Promise<string | null> {
  const url = `${def.baseUrl}/chat/completions`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(AI_CHAT_TIMEOUT_MS),
      body: JSON.stringify({
        model,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 1200,
      }),
    });

    const raw = await res.text();
    let data: Record<string, unknown> | null = null;
    try {
      const parsed = JSON.parse(raw) as unknown;
      // Some compat endpoints wrap errors in an array — take the first entry
      data = Array.isArray(parsed) ? ((parsed[0] as Record<string, unknown>) ?? null) : (parsed as Record<string, unknown>);
    } catch {
      // non-JSON response (HTML error page etc.)
    }

    const errorObj = data?.error;
    const errMsg = errorObj
      ? typeof errorObj === "string"
        ? errorObj
        : `${String((errorObj as Record<string, unknown>).code ?? "")} ${String((errorObj as Record<string, unknown>).message ?? "")}`.trim()
      : "";

    if (!res.ok || !data || data.error) {
      diag.tried.push({
        baseUrl: def.baseUrl,
        model,
        httpStatus: res.status,
        error: (errMsg || raw || "empty response").substring(0, 200),
      });
      return null;
    }

    const choices = data.choices as Array<{ message?: { content?: string } }> | undefined;
    const reply = choices?.[0]?.message?.content;
    if (!reply) {
      diag.tried.push({
        baseUrl: def.baseUrl,
        model,
        httpStatus: res.status,
        error: "response contained no message content",
      });
      return null;
    }
    return reply;
  } catch (e) {
    diag.tried.push({
      baseUrl: def.baseUrl,
      model,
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
        signal: AbortSignal.timeout(WEB_SEARCH_TIMEOUT_MS),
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
      signal: AbortSignal.timeout(AI_CHAT_TIMEOUT_MS),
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
 * Full AI fallback chain (first working layer answers).
 *
 *   1a. ZAI direct REST (ZAI_API_KEY env)          — paid GLM, Vercel primary
 *   1b. ZAI SDK (.z-ai-config file)                — Z.ai platform primary
 *   2.  Gemini (GEMINI_API_KEY / GOOGLE_API_KEY)   — FREE tier
 *   3.  Groq (GROQ_API_KEY)                        — FREE tier
 *   4.  OpenRouter free models (OPENROUTER_API_KEY) — free backup
 *   5.  (caller-supplied knowledge text)           — last resort, no AI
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
    console.log("[ai-fallback] ZAI SDK failed — falling through to free providers");
  }

  // ── Layer 2: Gemini free tier (GEMINI_API_KEY) — FREE, no balance needed ──
  const geminiReply = await callFreeProvider("gemini", messages, opts);
  if (geminiReply) {
    return { text: geminiReply, provider: "gemini" };
  }

  // ── Layer 3: Groq free tier (GROQ_API_KEY) — FREE ──
  const groqReply = await callFreeProvider("groq", messages, opts);
  if (groqReply) {
    return { text: groqReply, provider: "groq" };
  }

  // ── Layer 4: OpenRouter free models ──
  const orReply = await callOpenRouter(messages, opts);
  if (orReply) {
    return { text: orReply, provider: "openrouter" };
  }

  // ── Layer 5: caller handles knowledge-layer fallback ──
  return { text: "", provider: "none" };
}
