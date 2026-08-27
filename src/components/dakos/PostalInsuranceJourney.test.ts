import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");

describe("Postal Insurance New Policy and Claims journey", () => {
	it("keeps New Policy and Policy Claims as separate feature entries", () => {
		expect(source).toContain('type InsuranceFeature = "new-policy" | "claims"');
		expect(source).toContain('useState<InsuranceFeature | null>(null)');
		expect(source).toContain("New Policy");
		expect(source).toContain("Policy Claims");
		expect(source).toContain('feature === "claims"');
	});

	it("uses DOB, policy term, sum assured, premium and acceptance date to reveal a policy idea table", () => {
		expect(source).toContain('label="Date of birth"');
		expect(source).toContain('label="Policy term"');
		expect(source).toContain('const newPolicyBasicsEntered = Boolean(newPolicyPlanChosen && form.dateOfBirth && form.policyTermYears && form.sumAssured && form.premiumAmount && form.acceptanceDate)');
		expect(source).toContain('Tap a policy name to view its details below');
		expect(source).toContain('if (feature === "new-policy") setShowResult(newPolicyBasicsEntered)');
		expect(source).toContain("Policy idea from the details entered");
		expect(source).toContain("TERM_PLANNER_YEARS");
		expect(source).toContain("Customer roadmap");
		expect(source).toContain("Get official {form.family} quote");
	});

	it("does not present a generic age-and-premium final policy payout estimate", () => {
		expect(source).toContain("DAK 360 does not estimate a final payable amount from DOB, premium or sum assured alone.");
		expect(source).toContain("Before visiting the concerned branch");
	});
});
