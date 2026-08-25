import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Office navigation", () => {
	it("keeps only Rule Search and Circular Intelligence in Office", () => {
		const source = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");
		for (const label of ["Rule Search", "Circular Intelligence"]) expect(source).toContain(label);
		for (const removed of ["KnowledgeEngine", "OfficeGenerator", "AnalyticsEngine", "Knowledge Graph", "Office Tools", "Draft Email", "Operations Overview"]) expect(source).not.toContain(removed);
		expect((source.match(/id: "/g) ?? []).length).toBe(2);
	});

	it("opens Office directly from Dashboard instead of showing a second conflicting Office submenu", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
		expect(dashboard).toContain('m.id === "office" || m.id === "business" ? onNavigate(m.id) : setMode(m.id)');
		expect(dashboard).not.toContain("office: [");
		for (const duplicate of ["Generate Email", "Duty Lists", "Knowledge Base"]) expect(dashboard).not.toContain(duplicate);
	});

	it("keeps unverified legacy circular details out of the active registry", () => {
		const circulars = readFileSync(new URL("./CircularIntelligence.tsx", import.meta.url), "utf8");
		for (const removed of ["record.title}</h3>", "record.subject}</p>", "record.issueDate}", "AI Summary", "impactAnalysis", "Knowledge Graph", "simulateUpload"]) expect(circulars).not.toContain(removed);
		for (const required of ["SOURCE ATTACHMENT REQUIRED", "original circular", "Search a circular number, category or circle", "Source title, subject and issue date are unavailable"]) expect(circulars).toContain(required);
	});

	it("reads Rule Search and Circular Intelligence from the backend-owned Office reference API", () => {
		const rules = readFileSync(new URL("./RuleSearch.tsx", import.meta.url), "utf8");
		const circulars = readFileSync(new URL("./CircularIntelligence.tsx", import.meta.url), "utf8");
		for (const source of [rules, circulars]) expect(source).toContain("@/lib/office");
		expect(rules).toContain("officeApi.listRuleReferences()");
		expect(circulars).toContain("officeApi.listCircularReferences()");
		for (const source of [rules, circulars]) expect(source).not.toContain("@/data/dakOSData");
	});
});
