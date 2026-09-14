import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalAdvisoryIntelligence.tsx", import.meta.url), "utf8");

describe("Customer Advisor insurance boundary", () => {
	it("keeps generic PLI/RPLI premium and maturity work out of the savings advisor", () => {
		expect(source).not.toContain('Postal Insurance preliminary check');
		expect(source).not.toContain('const pliRate = 50');
		expect(source).not.toContain('Bonus ₹75/1000 SA/year');
		expect(source).toContain('PLI/RPLI remain in Postal Insurance Intelligence.');
	});

	it("uses the canonical comparison helper and calculator handoff rather than legacy product projections", () => {
		expect(source).toContain('buildAdvisorSchemeComparisons');
		expect(source).toContain('Open Postal Calculators');
		expect(source).not.toContain('computeProjection');
		expect(source).not.toContain('productsData');
	});
});
