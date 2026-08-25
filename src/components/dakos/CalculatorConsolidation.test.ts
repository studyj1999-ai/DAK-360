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
		expect(business).toContain('onNavigateCalculators={() => onNavigate("calculators")}');
	});

	it("uses compact product cards instead of oversized scheme cards", () => {
		const hub = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
		expect(hub).toContain("grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2");
		expect(hub).toContain("p-3 h-full min-h-0 rounded-lg");
		expect(hub).not.toContain("className=\"p-4 h-full dak-card-hover cursor-pointer\"");
	});
});
