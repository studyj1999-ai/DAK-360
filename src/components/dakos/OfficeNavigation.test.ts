import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Office navigation", () => {
	it("keeps only the retained Office drafting feature", () => {
		const source = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");
		expect(source).toContain("Draft Email & Duty Lists");
		for (const removed of ["Manual & Rule Search", "Circulars & Orders", "Operations Overview", "Office Tools & Calculators", "CalculatorsHub"]) expect(source).not.toContain(removed);
		for (const legacy of ["Knowledge Graph", "Search 62 documents", "25,862 text chunks", "11 calculators", 'id: "graph"']) expect(source).not.toContain(legacy);
		expect((source.match(/id: "/g) ?? []).length).toBe(1);
	});

	it("keeps Office in the sidebar instead of duplicating an Office submenu on Dashboard", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
		expect(dashboard).not.toContain('section: "office"');
		expect(dashboard).toContain("full workspace list remains in the sidebar");
		expect(dashboard).not.toContain("office: [");
		for (const duplicate of ["Generate Email", "Duty Lists", "Knowledge Base"]) expect(dashboard).not.toContain(duplicate);
	});
});
