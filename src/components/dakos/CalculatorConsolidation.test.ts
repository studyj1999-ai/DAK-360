import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("calculator consolidation and compact cards", () => {
	it("keeps one global Calculator workspace and removes the Office calculator duplicate", () => {
		const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
		const office = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");
		const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
		expect(page).toContain('{ id: "calculators", label: "Calculators", icon: Calculator');
		expect(page).not.toContain("FinancialIntelligence");
		expect(page).not.toContain('setActiveSection("financial")');
		expect(office).not.toContain("CalculatorsHub");
		expect(office).not.toContain("Office Tools & Calculators");
		expect(business).not.toContain("CalculatorsHub");
		expect(business).not.toContain("onNavigateCalculators");
	});

	it("keeps the global Calculator workspace source-safe while financial formulas await backend verification", () => {
		const hub = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
		const calculators = readFileSync(new URL("./CalculatorsHub.tsx", import.meta.url), "utf8");
		expect(hub).toContain("grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2");
		for (const required of ["ONE GLOBAL WORKSPACE", "Source validation in progress", "formula, rate, date, term and eligibility condition"]) expect(calculators).toContain(required);
		for (const stale of ["productsData", "pliRateTable", "FY26 rates", "Estimated Maturity", "annualPremium"]) expect(calculators).not.toContain(stale);
	});
});
