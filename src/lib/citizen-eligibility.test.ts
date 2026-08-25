import { describe, expect, it } from "vitest";
import { ageOnDate, scssAgeScreen, sukanyaAgeScreen } from "./citizen-eligibility";

const asOf = new Date("2026-08-25T00:00:00");

describe("Citizen DOB eligibility screens", () => {
	it("calculates age using the account-opening date context", () => {
		expect(ageOnDate("1960-01-01", asOf)).toBe(66);
		expect(ageOnDate("1966-12-01", asOf)).toBe(59);
		expect(ageOnDate("2026-12-01", asOf)).toBeNull();
	});

	it("keeps SCSS and Sukanya outcomes as age screens, not final eligibility", () => {
		expect(scssAgeScreen(60)).toBe("passed");
		expect(scssAgeScreen(55)).toBe("retirement-conditional");
		expect(scssAgeScreen(50)).toBe("defence-conditional");
		expect(scssAgeScreen(49)).toBe("not-met");
		expect(sukanyaAgeScreen(9)).toBe("guardian-conditional");
		expect(sukanyaAgeScreen(10)).toBe("not-met");
	});
});
