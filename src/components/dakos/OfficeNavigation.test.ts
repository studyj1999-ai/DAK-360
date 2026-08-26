import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Office navigation", () => {
	it("keeps only the two retained Office features", () => {
		const source = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");
		for (const label of ["Draft Email & Duty Lists", "Office Tools & Calculators"]) expect(source).toContain(label);
		for (const removed of ["Manual & Rule Search", "Circulars & Orders", "Operations Overview"]) expect(source).not.toContain(removed);
		for (const legacy of ["Knowledge Graph", "Search 62 documents", "25,862 text chunks", "11 calculators", 'id: "graph"']) expect(source).not.toContain(legacy);
		expect((source.match(/id: "/g) ?? []).length).toBe(2);
	});

	it("opens Office directly from Dashboard instead of showing a second conflicting Office submenu", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
		expect(dashboard).toContain('m.id === "office" ? onNavigate("office") : setMode(m.id)');
		expect(dashboard).not.toContain("office: [");
		for (const duplicate of ["Generate Email", "Duty Lists", "Knowledge Base"]) expect(dashboard).not.toContain(duplicate);
	});
});
