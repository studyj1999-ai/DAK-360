import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dashboard/Home hierarchy", () => {
  it("keeps DAK AI primary and limits dashboard shortcuts to Academy and Postal Calculators", () => {
    const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");

    expect(dashboard).toContain("Ask DAK AI first");
    expect(dashboard).toContain('onClick={() => onNavigate("assistant")}');
    expect(dashboard).toContain('section: "academy"');
    expect(dashboard).toContain('section: "calculators"');
    expect(dashboard).toContain('title: "Postal Calculators"');
    expect(dashboard).not.toContain("MODE_MENUS");
    expect(dashboard).not.toContain("Work & Operations");
    expect(dashboard).not.toContain("Serve Customers");
    expect(dashboard).not.toContain("Public Services");
  });

  it("keeps the main sidebar as the single route list for the remaining workspaces", () => {
    const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");

    expect(dashboard).toContain("full workspace list remains in the sidebar");
    expect(dashboard).toContain("Academy, Office, Business, Citizen, Calculators, DAK AI and Settings");
  });
});
