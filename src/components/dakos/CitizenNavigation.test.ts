import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");

describe("Citizen navigation and DOB eligibility", () => {
	it("removes the duplicate postage calculator and savings scheme handoff", () => {
		expect(source).not.toContain("Postage Calculator");
		expect(source).not.toContain("function PostageCalculator");
		expect(source).not.toContain('onNavigate("business")');
		expect(source).not.toContain("Savings Schemes");
	});

	it("keeps one source-governed DOB eligibility check with conditional outcomes", () => {
		expect(source).toContain("Scheme Eligibility Check");
		expect(source).toContain('id="scheme-dob"');
		expect(source).toContain("Senior Citizens’ Savings Scheme");
		expect(source).toContain("Sukanya Samriddhi Account");
		expect(source).toContain("https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=168");
		expect(source).toContain("not a final opening decision or a financial recommendation");
		expect(source).toContain("Source review date: 25 August 2026");
	});
});
