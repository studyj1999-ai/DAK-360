import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getZaiDirectConfig } from "./ai-fallback";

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
