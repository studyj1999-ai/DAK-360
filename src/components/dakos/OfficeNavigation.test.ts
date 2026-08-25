import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Office navigation", () => {
	it("keeps only Circular Intelligence in Office", () => {
		const source = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");
		expect(source).toContain("Circular Intelligence");
		expect(source).not.toContain("Rule Search");
		for (const removed of ["KnowledgeEngine", "OfficeGenerator", "AnalyticsEngine", "Knowledge Graph", "Office Tools", "Draft Email", "Operations Overview"]) expect(source).not.toContain(removed);
		expect((source.match(/id: "/g) ?? []).length).toBe(1);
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

	it("reads Circular Intelligence from the backend-owned Office reference API", () => {
		const circulars = readFileSync(new URL("./CircularIntelligence.tsx", import.meta.url), "utf8");
		expect(circulars).toContain("@/lib/office");
		expect(circulars).toContain("officeApi.listCircularReferences()");
		expect(circulars).not.toContain("@/data/dakOSData");
	});
});
