import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readSource = (relativePath: string) =>
  readFileSync(new URL(relativePath, import.meta.url), "utf8");

describe("unified DAK AI workspace", () => {
  it("keeps the Home entry and sidebar on the single assistant route", () => {
    const dashboard = readSource("./DashboardHome.tsx");
    const page = readSource("../../app/page.tsx");

    expect(dashboard).toContain('onClick={() => onNavigate("assistant")}');
    expect(page).toContain('{ id: "assistant", label: "DAK AI"');
    expect(page).toContain('<DakAssistant role={role} onXpEarn={addXp} />');
  });

  it("uses four focused DAK AI starter actions instead of duplicate assistant cards", () => {
    const assistant = readSource("./DakAssistant.tsx");

    expect(assistant).toContain("export const DAK_AI_QUICK_STARTS");
    expect(assistant).toContain('label: "Ask a postal rule"');
    expect(assistant).toContain('label: "Search Academy / PYQ"');
    expect(assistant).toContain('label: "Official update"');
    expect(assistant).toContain('label: "Post Office / PIN"');
    expect(assistant).not.toContain('label: "Generate Mock Test"');
    expect(assistant).not.toContain('label: "Arithmetic Help"');
  });

  it("labels source modes and prevents stale generic financial and insurance claims", () => {
    const assistant = readSource("./DakAssistant.tsx");
    const route = readSource("../../app/api/study-assistant/route.ts");

    expect(assistant).toContain("Source mode:");
    expect(route).toContain('sourceModes: sourceModes.length > 0 ? sourceModes : ["No retrieved source"]');
    expect(route).toContain("Small-savings rates are period-specific");
    expect(route).toContain("Do not calculate or state a generic insurance premium, bonus or maturity amount");
    expect(route).not.toContain("CURRENT INTEREST RATES (Q3 FY26");
    expect(route).not.toContain("PLI Bonus 2025-26");
  });
});
