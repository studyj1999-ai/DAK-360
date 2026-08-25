import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Products and Services source browser", () => {
	it("uses the verified Academy product source with five compact source sections", () => {
		const source = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
		for (const required of ["academyApi.getTopic(\"p1-products-services\")", "CURRENT FIRST-PARTY SOURCE", "Mails", "Banking & Remittances", "Insurance", "Stamps", "Business", "Source record", "Open source", "Official source section"]) expect(source).toContain(required);
		for (const legacy of ["productsData", "FY26", "premium calculation", "generated recommendation"]) expect(source).not.toContain(legacy);
	});

	it("provides a bounded retry rather than a stale local fallback when the source is slow", () => {
		const source = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
		const api = readFileSync(new URL("../../lib/academy.ts", import.meta.url), "utf8");
		expect(source).toContain("Retry source record");
		expect(source).toContain("requestId");
		expect(api).toContain("20_000");
	});
});
