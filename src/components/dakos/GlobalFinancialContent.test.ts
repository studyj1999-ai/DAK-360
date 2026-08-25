import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const products = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");

describe("global financial-content ownership", () => {
	it("keeps the scheme and policy library inside Business rather than parallel global routes", () => {
		expect(business).toContain("ProductsServicesHub");
		expect(page).not.toContain("PostalAdvisoryIntelligence");
		expect(page).not.toContain("ClaimIntelligence");
		expect(page).not.toContain('activeSection === "products"');
		expect(page).not.toContain('activeSection === "advisory"');
		expect(page).not.toContain('activeSection === "claims"');
		expect(products).not.toContain("onNavigateAdvisory");
	});

	it("removes citizen scheme lists and financial claim categories while retaining only DOB-based screening", () => {
		expect(citizen).not.toContain('{ name: "Savings Bank"');
		expect(citizen).not.toContain('{ name: "PLI / RPLI"');
		expect(citizen).not.toContain('"SB complaint"');
		expect(citizen).not.toContain('"PLI/RPLI claim"');
		expect(citizen).toContain("Scheme Eligibility Check");
	});

	it("removes the Dashboard claims shortcut that bypassed the canonical Business library", () => {
		expect(dashboard).not.toContain('label: "Claims"');
		expect(dashboard).not.toContain('section: "claims"');
	});
});
