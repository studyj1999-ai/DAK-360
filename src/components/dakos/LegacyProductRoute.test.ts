import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Legacy product route containment", () => {
  it("routes the hidden Products section to the source-aware Savings Scheme Intelligence screen", () => {
    const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");

    expect(page).toContain('import SavingsSchemeIntelligence from "@/components/dakos/SavingsSchemeIntelligence";');
    expect(page).toContain('<SavingsSchemeIntelligence onOpenCalculators={() => navigateTo("calculators")} />');
    expect(page).not.toContain('<ProductsServicesHub scope="savings" />');
  });
});
