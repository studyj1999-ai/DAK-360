import { describe, expect, it } from "vitest";
import { buildAdvisorSchemeComparisons } from "./advisorSchemeComparison";

describe("Customer Advisor scheme comparison", () => {
  it("uses the current-rate layer and canonical 5-year TD rate for a lumpsum comparison", () => {
    const comparison = buildAdvisorSchemeComparisons({ age: 35, amount: 100000, mode: "lumpsum", hasGirlChild: false, girlChildAge: 0 });
    expect(comparison.map((row) => row.code)).toEqual(["TD", "MIS", "NSC", "KVP", "PPF", "MSSC"]);
    expect(comparison.find((row) => row.code === "TD")?.currentRate).toContain("7.5% p.a. · 5-year TD");
    expect(comparison.every((row) => row.code !== "SSY")).toBe(true);
    // MSSC rides in the lumpsum set — 24 months, quarterly compounding, women-depositor note.
    const mssc = comparison.find((row) => row.code === "MSSC");
    expect(mssc?.term).toContain("2 years");
    expect(mssc?.currentRate).toContain("7.5% p.a.");
    expect(mssc?.eligibilityNote).toContain("women depositors");
  });

  it("adds only monthly-deposit and eligible child-account rows for a monthly profile", () => {
    const comparison = buildAdvisorSchemeComparisons({ age: 30, amount: 1000, mode: "monthly", hasGirlChild: true, girlChildAge: 8 });
    expect(comparison.map((row) => row.code)).toEqual(["RD", "PPF", "SSY"]);
    expect(comparison.find((row) => row.code === "SSY")?.amountBasis).toContain("₹12,000/year");
  });

  it("does not generate a comparison before an adult profile and amount are supplied", () => {
    expect(buildAdvisorSchemeComparisons({ age: 17, amount: 1000, mode: "monthly", hasGirlChild: false, girlChildAge: 0 })).toEqual([]);
  });
});
