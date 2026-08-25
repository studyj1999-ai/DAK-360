import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Business navigation", () => {
	it("keeps the Business entry focused on source-bound products rather than stale advisory or projection engines", () => {
		const workspace = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
		expect(workspace).toContain("Products & Services");
		expect(workspace).toContain("Use source-bound records before giving customer guidance");
		for (const legacy of ["Customer Advisor", "Financial Intelligence", "Claims Intelligence", "Calculators", "best scheme match", "40 quarters", "11 calculators"]) expect(workspace).not.toContain(legacy);
		expect((workspace.match(/id: "/g) ?? []).length).toBe(1);
	});

	it("removes product-hub paths into advisory and projections and makes the source-review boundary visible", () => {
		const hub = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
		for (const required of ["SOURCE REVIEW REQUIRED", "Verify current rates, eligibility, benefits and conditions from the linked first-party source"]) expect(hub).toContain(required);
		for (const legacy of ["KNOWLEDGE UNIVERSE", "Financial Intelligence", "Postal Advisory Intelligence", "Growth charts", "Scheme recommendation"]) expect(hub).not.toContain(legacy);
	});

	it("opens Business directly from Dashboard instead of retaining the stale Business-mode submenu", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
		expect(dashboard).toContain('m.id === "office" || m.id === "business" ? onNavigate(m.id) : setMode(m.id)');
		expect(dashboard).not.toContain("business: [");
		for (const duplicate of ["Customer Advisor", "Savings Schemes", "Product Comparison", "Maturity & premium calculators"]) expect(dashboard).not.toContain(duplicate);
	});
});
