import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const businessSource = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
const citizenSource = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const productHubSource = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");

describe("Business product navigation", () => {
	it("keeps savings, postal insurance and articles as distinct Business journeys", () => {
		expect(businessSource.indexOf('{ id: "advisory", label: "Customer Advisor"')).toBeLessThan(
			businessSource.indexOf('{ id: "savings", label: "Savings Schemes"'),
		);
		expect(productHubSource).toContain('savings: ["Savings Account", "RD", "TD", "MIS", "SCSS", "NSC", "KVP", "SSA", "PPF"]');
		expect(productHubSource).toContain('insurance: ["PLI", "RPLI"]');
		expect(productHubSource).toContain('articles: ["IPPB", "Postal Services"]');
		expect(businessSource).toContain('<SavingsSchemeIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />');
		expect(businessSource).toContain('<PostalInsuranceIntelligence />');
		expect(businessSource).not.toContain('<ProductsServicesHub scope="insurance" />');
		expect(businessSource).toContain('<BookingRateFinder />');
	});

	it("removes duplicate Citizen savings and product-hub shortcut redirects", () => {
		expect(citizenSource).not.toContain('onNavigate("business")');
		expect(productHubSource).not.toContain("onNavigateAdvisory");
		expect(productHubSource).not.toContain("onNavigateCalculators");
		expect(productHubSource).toContain('label: "Claim Guidance"');
	});

	it("retains the restored Claims and Financial Intelligence feature screens", () => {
		expect(businessSource).toContain('<FinancialIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />');
		expect(businessSource).toContain('id: "financial"');
		expect(businessSource).toContain('<ClaimIntelligence onOpenInsurance={() => setFeature("insurance")} />');
	});
});
