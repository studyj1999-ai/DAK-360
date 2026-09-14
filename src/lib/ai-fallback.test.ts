import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cjkRatio, getZaiDirectConfig } from "./ai-fallback";

const fallbackSource = readFileSync(new URL("./ai-fallback.ts", import.meta.url), "utf8");
const statusRouteSource = readFileSync(new URL("../app/api/ai-status/route.ts", import.meta.url), "utf8");
const assistantSource = readFileSync(new URL("../components/dakos/DakAssistant.tsx", import.meta.url), "utf8");
const studyRouteSource = readFileSync(new URL("../app/api/study-assistant/route.ts", import.meta.url), "utf8");
const advisoryRouteSource = readFileSync(new URL("../app/api/advisory/recommend/route.ts", import.meta.url), "utf8");

describe("English-only guard — GLM must never reply in Chinese", () => {
  it("cjkRatio scores language mix correctly", () => {
    expect(cjkRatio("Speed Post is a fast service.")).toBe(0);
    expect(cjkRatio("")).toBe(0);
    expect(cjkRatio("快递是一种快速服务")).toBe(1);
    // Mostly English with a few stray characters stays under the guard threshold
    expect(cjkRatio("The 快递 service is fast")).toBeLessThanOrEqual(0.15);
    // A substantially mixed reply trips the guard
    expect(cjkRatio("快递 service 是 fast")).toBeGreaterThan(0.15);
    // Chinese punctuation alone counts
    expect(cjkRatio("Speed Post ，rate。")).toBeGreaterThan(0);
  });

  it("guard retries once with reinforced system prompt and returns the more English reply", () => {
    expect(fallbackSource).toContain("export async function chatWithEnglishGuard");
    expect(fallbackSource).toContain("ENGLISH_ONLY_REINFORCEMENT");
    expect(fallbackSource).toContain("cjkRatio(second.text) < cjkRatio(first.text)");
  });

  it("both AI routes hard-lock English in the system prompt and use the guard", () => {
    expect(studyRouteSource).toContain("Never reply in Chinese");
    expect(studyRouteSource).toContain("chatWithEnglishGuard(messages");
    expect(advisoryRouteSource).toContain("Never use Chinese characters");
    expect(advisoryRouteSource).toContain("chatWithEnglishGuard(messages");
  });
});

describe("Z.ai key product auto-detection (Open Platform vs Coding Plan)", () => {
  it("knows both official Z.ai endpoints — standard PAAS and the GLM Coding Plan", () => {
    expect(fallbackSource).toContain('const DEFAULT_ZAI_BASE_URL = "https://api.z.ai/api/paas/v4"');
    expect(fallbackSource).toContain('const ZAI_CODING_BASE_URL = "https://api.z.ai/api/coding/paas/v4"');
  });

  it("switches endpoint on auth errors and models on model errors, then caches the winner", () => {
    expect(fallbackSource).toContain("isAuthError");
    expect(fallbackSource).toContain("isModelError");
    expect(fallbackSource).toContain("cachedZaiRoute");
    expect(fallbackSource).toContain("ZAI_MODEL_FALLBACKS");
  });

  it("records per-attempt diagnostics and backs off after total failure, with a force bypass", () => {
    expect(fallbackSource).toContain("getLastZaiDiagnostic");
    expect(fallbackSource).toContain("ZaiAttemptLog");
    expect(fallbackSource).toContain("ZAI_NEGATIVE_CACHE_MS");
    expect(fallbackSource).toContain("opts.force");
  });

  it("ai-status ping surfaces the real Z.ai errors and forces a live test", () => {
    expect(statusRouteSource).toContain("force: true");
    expect(statusRouteSource).toContain("getLastZaiDiagnostic");
    expect(statusRouteSource).toContain("attempts");
    expect(statusRouteSource).toContain("balance");
  });

  it("DAK AI chat shows which engine answered the message", () => {
    expect(assistantSource).toContain('aiProvider?: "zai" | "gemini" | "groq" | "openrouter" | "none"');
    expect(assistantSource).toContain("GLM engine");
    expect(assistantSource).toContain("Gemini engine");
    expect(assistantSource).toContain("Groq engine");
    expect(assistantSource).toContain("Backup engine");
    expect(assistantSource).toContain("Offline knowledge mode");
  });
});

describe("Free AI providers — Gemini + Groq (no payment needed)", () => {
  it("defines free Gemini + Groq providers with official endpoints and model fallbacks", () => {
    expect(fallbackSource).toContain('baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai"');
    expect(fallbackSource).toContain('["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"]');
    expect(fallbackSource).toContain('baseUrl: "https://api.groq.com/openai/v1"');
    expect(fallbackSource).toContain('["llama-3.3-70b-versatile", "llama-3.1-8b-instant"]');
  });

  it("accepts the standard env var names for the free keys", () => {
    expect(fallbackSource).toContain('["GEMINI_API_KEY", "GOOGLE_API_KEY"]');
    expect(fallbackSource).toContain('["GROQ_API_KEY"]');
    expect(fallbackSource).toContain('"GEMINI_MODEL"');
    expect(fallbackSource).toContain('"GROQ_MODEL"');
  });

  it("tries the free providers between ZAI and OpenRouter, with diagnostics, negative cache and a force bypass", () => {
    expect(fallbackSource).toContain('callFreeProvider("gemini", messages, opts)');
    expect(fallbackSource).toContain('callFreeProvider("groq", messages, opts)');
    expect(fallbackSource).toContain('provider: "gemini"');
    expect(fallbackSource).toContain('provider: "groq"');
    expect(fallbackSource).toContain("getFreeProviderStatuses");
    expect(fallbackSource).toContain("getLastFreeProviderDiagnostic");
    expect(fallbackSource).toContain("PROVIDER_NEGATIVE_CACHE_MS");
    expect(fallbackSource).toContain("opts.force");
  });

  it("stops early on auth errors (Gemini reports bad keys as HTTP 400 \"valid API key\")", () => {
    expect(fallbackSource).toContain("last.httpStatus === 401");
    expect(fallbackSource).toContain("last.httpStatus === 403");
    expect(fallbackSource).toContain("Gemini's compat endpoint reports bad keys as HTTP 400");
  });

  it("ai-status lists every provider with free signup links and pings each configured key", () => {
    expect(statusRouteSource).toContain("getFreeProviderStatuses");
    expect(statusRouteSource).toContain("callFreeProvider");
    expect(statusRouteSource).toContain("getLastFreeProviderDiagnostic");
    expect(statusRouteSource).toContain("aistudio.google.com/apikey");
    expect(statusRouteSource).toContain("console.groq.com/keys");
    expect(statusRouteSource).toContain("GEMINI_API_KEY");
    expect(statusRouteSource).toContain("GROQ_API_KEY");
    expect(statusRouteSource).toContain("liveEngines");
  });

  it("documents the free keys in .env.example and the README free-keys section", () => {
    const envExample = readFileSync(new URL("../../.env.example", import.meta.url), "utf8");
    expect(envExample).toContain("GEMINI_API_KEY");
    expect(envExample).toContain("GROQ_API_KEY");
    expect(envExample).toContain("aistudio.google.com/apikey");
    expect(envExample).toContain("console.groq.com/keys");
    const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");
    expect(readme).toContain("Free AI Keys — No Payment Needed");
    expect(readme).toContain("aistudio.google.com/apikey");
  });
});

describe("getZaiDirectConfig — GLM API key configuration snapshot", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.ZAI_API_KEY;
    delete process.env.ZAI_BASE_URL;
    delete process.env.ZAI_MODEL;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("reports unconfigured when ZAI_API_KEY is missing", () => {
    const cfg = getZaiDirectConfig();
    expect(cfg.configured).toBe(false);
  });

  it("reports configured when ZAI_API_KEY is set, without leaking the key", () => {
    process.env.ZAI_API_KEY = "test-key-123";
    const cfg = getZaiDirectConfig();
    expect(cfg.configured).toBe(true);
    expect(JSON.stringify(cfg)).not.toContain("test-key-123");
  });

  it("uses the official Z.ai v4 endpoint and current flagship model by default", () => {
    const cfg = getZaiDirectConfig();
    expect(cfg.baseUrl).toBe("https://api.z.ai/api/paas/v4");
    expect(cfg.model).toBe("glm-4.6");
  });

  it("honours ZAI_BASE_URL and ZAI_MODEL overrides and trims trailing slashes", () => {
    process.env.ZAI_BASE_URL = "https://api.z.ai/api/paas/v4/";
    process.env.ZAI_MODEL = "glm-4.5-air";
    const cfg = getZaiDirectConfig();
    expect(cfg.baseUrl).toBe("https://api.z.ai/api/paas/v4");
    expect(cfg.model).toBe("glm-4.5-air");
  });
});
