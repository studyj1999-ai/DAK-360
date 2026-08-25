import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Office navigation", () => {
	it("uses one distinct Office feature list without legacy graph, count, or duplicate labels", () => {
		const source = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");
		for (const label of [
			"Manual & Rule Search",
			"Circulars & Orders",
			"Draft Email & Duty Lists",
			"Office Tools & Calculators",
			"Operations Overview",
		]) expect(source).toContain(label);
		for (const legacy of ["Knowledge Graph", "Search 62 documents", "25,862 text chunks", "11 calculators", 'id: "graph"']) expect(source).not.toContain(legacy);
		expect((source.match(/id: "/g) ?? []).length).toBe(5);
	});

	it("opens Office directly from Dashboard instead of showing a second conflicting Office submenu", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
		expect(dashboard).toContain('m.id === "office" || m.id === "business" ? onNavigate(m.id) : setMode(m.id)');
		expect(dashboard).not.toContain("office: [");
		for (const duplicate of ["Generate Email", "Duty Lists", "Knowledge Base"]) expect(dashboard).not.toContain(duplicate);
	});
});
