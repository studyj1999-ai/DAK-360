import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalAdvisoryIntelligence.tsx", import.meta.url), "utf8");

describe("Customer Advisor insurance boundary", () => {
	it("keeps generic PLI/RPLI premium and maturity work out of the savings advisor", () => {
		expect(source).not.toContain('Postal Insurance preliminary check');
		expect(source).not.toContain('const pliRate = 50');
		expect(source).not.toContain('Bonus ₹75/1000 SA/year');
	});
});
