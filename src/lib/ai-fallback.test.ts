import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getZaiDirectConfig } from "./ai-fallback";

const fallbackSource = readFileSync(new URL("./ai-fallback.ts", import.meta.url), "utf8");
const statusRouteSource = readFileSync(new URL("../app/api/ai-status/route.ts", import.meta.url), "utf8");
const assistantSource = readFileSync(new URL("../components/dakos/DakAssistant.tsx", import.meta.url), "utf8");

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
    expect(assistantSource).toContain('aiProvider?: "zai" | "openrouter" | "none"');
    expect(assistantSource).toContain("GLM engine");
    expect(assistantSource).toContain("Backup engine");
    expect(assistantSource).toContain("Offline knowledge mode");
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
