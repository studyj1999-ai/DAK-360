import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Calculator navigation", () => {
  it("exposes the existing Calculator workspace globally and keeps it out of Office and Business menus", () => {
    const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
    const dashboard = readFileSync(new URL("./DashboardHome.tsx", import.meta.url), "utf8");
    const office = readFileSync(new URL("./OfficeWorkspace.tsx", import.meta.url), "utf8");

    expect(page).toContain('{ id: "calculators", label: "Calculators", icon: Calculator');
    expect(page).toContain('{activeSection === "calculators" && <CalculatorsHub />}');
    expect(dashboard).toContain('title: "Postal Calculators"');
    expect(dashboard).toContain('onNavigate(m.id)');
    expect(dashboard).not.toContain('{ label: "Calculators", description: "Maturity & premium calculators"');
    expect(office).not.toContain("Office Tools & Calculators");
  });

  it("keeps Calculator selection cards compact so the active calculator is visible sooner on mobile", () => {
    const calculators = readFileSync(new URL("./CalculatorsHub.tsx", import.meta.url), "utf8");

    expect(calculators).toContain('gap-1.5 sm:gap-2');
    expect(calculators).toContain('p-2 min-h-[68px] h-full dak-card-hover');
    expect(calculators).toContain('h-7 w-7 rounded-md');
    expect(calculators).toContain('hidden sm:block text-[10px] text-muted-foreground');
  });
});
