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

	it("uses one customer facts entry to reveal all policy families and a term discussion dashboard", () => {
		expect(source).toContain('label="Date of birth"');
		expect(source).toContain('"Desired sum assured"');
		expect(source).toContain('"Premium commitment"');
		expect(source).toContain('label="Premium frequency"');
		expect(source).toContain('"Official maturity age / term"');
		expect(source).toContain('"Planning start date"');
		expect(source).toContain('const newPolicyBasicsEntered = Boolean(form.dateOfBirth && form.sumAssured && form.premiumAmount && form.acceptanceDate)');
		expect(source).toContain('All {form.family} policy families are compared automatically below');
		expect(source).not.toContain('newPolicyPlanChosen');
		expect(source).not.toContain('Tap a policy name to view its details below');
		expect(source).toContain('if (feature === "new-policy") setShowResult(newPolicyBasicsEntered)');
		expect(source).toContain("OFFICIAL_MATURITY_OPTIONS");
	expect(source).not.toContain("DEFAULT_TERM_PLANNER_YEARS");
	expect(source).not.toContain("TERM_PLANNER_YEARS");
		expect(source).toContain("Customer policy dashboard");
		expect(source).toContain("policyOptions.map((policy, index)");
		expect(source).toContain("official policy family");
	expect(source).toContain("Official quote required");
		expect(source).toContain("Get official {form.family} quote");
	});

			it("provides official policy-specific maturity controls and click-to-open policy detail", () => {
			expect(source).toContain("Official maturity options for {selectedPolicy.label}");
			expect(source).toContain("Select only a maturity age or term published for this policy.");
			expect(source).not.toContain("Choose the maturity scenarios to compare");
			expect(source).not.toContain("Add another whole-year scenario");

		expect(source).toContain("Step 2 · Open a policy detail");
		expect(source).toContain("policyDiscussionGuide(selectedPolicy.policyClass)");
		expect(source).toContain("Ask the official quote for the plan-specific maturity schedule and premium.");
		expect(source).toContain("No public plan-specific term table loaded");
		expect(source).toContain("Maturity & premium summary");
		expect(source).toContain("For planning reference only");
		expect(source).not.toContain('min-w-[670px] w-full border-collapse text-left');
	});

	it("gates the return view behind official bonus and deduction values", () => {
		expect(source).toContain("Official values → unlock the return view");
		expect(source).toContain("officialRecordReturnDifference");
		expect(source).toContain("Return view stays locked until both official values are copied.");
		expect(source).toContain("Formula: sum assured + official bonus − official deductions.");
		expect(source).toContain("it is not an interest rate or promised return.");
	});

	it("does not present a generic age-and-premium final policy payout estimate", () => {
		expect(source).toContain("DAK 360 does not estimate a final payable amount.");
		expect(source).toContain("Before visiting the concerned branch");
	});
});
