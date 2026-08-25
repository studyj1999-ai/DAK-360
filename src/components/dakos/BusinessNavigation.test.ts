import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Business navigation", () => {
	it("retains source-routed Customer Advisor, Products and Services, and Claim Procedure Guide without recommendation engines", () => {
		const workspace = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");
		for (const required of ["Customer Advisor", "Products & Services", "Claim Procedure Guide", "Use source-bound records before giving customer guidance"]) expect(workspace).toContain(required);
		for (const removed of ["Financial Intelligence", "Claims Intelligence", "best scheme match", "40 quarters", "11 calculators"]) expect(workspace).not.toContain(removed);
		expect((workspace.match(/id: "/g) ?? []).length).toBe(3);

		const advisor = readFileSync(new URL("./BusinessCustomerAdvisor.tsx", import.meta.url), "utf8");
		for (const boundary of ["does not recommend a financial product", "Do not enter personal identity", "NEXT VERIFIED STEP"]) expect(advisor).toContain(boundary);
		for (const unsafe of ["best match", "projected", "interest rate", "eligible —"]) expect(advisor.toLowerCase()).not.toContain(unsafe);

		const claims = readFileSync(new URL("./BusinessClaimGuide.tsx", import.meta.url), "utf8");
		for (const boundary of ["not a claim-status tracker", "not a claim decision", "not a payment-time estimate"]) expect(claims).toContain(boundary);
	});

	it("removes product-hub paths into advisory and projections and makes the source-review boundary visible", () => {
		const hub = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");
		for (const required of ["CURRENT FIRST-PARTY SOURCE", 'academyApi.getTopic("p1-products-services")', "Read the selected India Post source section exactly as retrieved"]) expect(hub).toContain(required);
		for (const legacy of ["productsData", "Financial Intelligence", "Postal Advisory Intelligence", "Growth charts", "Scheme recommendation", "Interest Rate"]) expect(hub).not.toContain(legacy);
	});

	it("opens Business directly from Dashboard instead of retaining the stale Business-mode submenu", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
		expect(dashboard).toContain('m.id === "office" || m.id === "business" ? onNavigate(m.id) : setMode(m.id)');
		expect(dashboard).not.toContain("business: [");
		for (const duplicate of ["Customer Advisor", "Savings Schemes", "Product Comparison", "Maturity & premium calculators"]) expect(dashboard).not.toContain(duplicate);
	});
});
