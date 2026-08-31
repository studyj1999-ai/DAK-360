import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dashboard/Home hierarchy", () => {
	it("makes DAK AI the home-screen focus without promoting Academy", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");

		expect(dashboard).toContain("One question. A clear answer.");
		expect(dashboard).toContain("AI command centre");
		expect(dashboard).toContain('onClick={() => onNavigate("assistant")}');
		expect(dashboard).toContain("Start with DAK AI");
		expect(dashboard).toContain("Calculate with context");
		expect(dashboard).toContain('onClick={() => onNavigate("calculators")}');
		expect(dashboard).not.toContain('section: "academy"');
		expect(dashboard).not.toContain("Study material for MTS");
		expect(dashboard).not.toContain("MODE_MENUS");
	});

	it("keeps the main sidebar as the single route list for the remaining workspaces", () => {
		const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");

		expect(dashboard).toContain("you can switch to any workspace from the sidebar");
		expect(dashboard).toContain("Open postal calculators");
	});
});
