import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./FinancialIntelligence.tsx", import.meta.url), "utf8");

describe("Financial Intelligence source boundary", () => {
  it("uses the current verified rate layer and sends calculations to the canonical calculator workspace", () => {
    expect(source).toContain('CURRENT_SCHEME_RATES');
    expect(source).toContain('Open Postal Calculators');
    expect(source).not.toContain('computeProjection');
    expect(source).not.toContain('historicalRates');
  });
});
