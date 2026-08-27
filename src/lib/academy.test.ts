import { afterEach, describe, expect, it, vi } from "vitest";
import { ACADEMY_REQUEST_TIMEOUT_MS, academyApi } from "./academy";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("academyApi", () => {
	it("allows enough time for the first Academy request to wake the hosted backend", () => {
		expect(ACADEMY_REQUEST_TIMEOUT_MS).toBe(20_000);
	});

	it("requests the Go syllabus endpoint with the selected exam and paper", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: "success", data: { exam: {}, papers: [], topics: [] } }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await academyApi.getSyllabus("MTS_PM_MG", "PAPER_II");

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/v1/academy/syllabus?exam=MTS_PM_MG&paper=PAPER_II",
      expect.objectContaining({ cache: "no-store", signal: expect.any(AbortSignal) }),
    );
  });

  it("returns the Go API error message instead of showing stale frontend data", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ status: "error", message: "Source record is unavailable." }),
    }));

    await expect(academyApi.getTopic("p1-definitions")).rejects.toThrow("Source record is unavailable.");
  });
});
