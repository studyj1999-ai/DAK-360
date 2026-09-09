import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");

describe("Postal Insurance DOB-driven scheme checking system", () => {
  it("keeps the DOB-first architecture: one DOB entry drives every verdict, premium and ladder", () => {
    expect(source).toContain('type="date"');
    expect(source).toContain("ageOnDate(dob)");
    expect(source).toContain("eligibilityVerdicts(family, entryAge)");
    expect(source).toContain("maturityLadderRows(");
    expect(source).toContain("estimateIndicativePremium(");
    expect(source).toContain("schemeComparisonRows(");
  });

  it("gives every scheme a smart verdict chip with a human reason and a nearest alternative", () => {
    expect(source).toContain("verdict.chip");
    expect(source).toContain("verdict.reason");
    expect(source).toContain("bestAlternativeFor(verdict, allVerdicts)");
    expect(source).toContain("Closest open option:");
  });

  it("keeps indicative premiums clearly separated from verified reference-table figures", () => {
    expect(source).toContain("PremiumSourceBadge");
    expect(source).toContain("fromReferenceTable");
    expect(source).toContain("Indicative · ±");
    expect(source).toContain("Reference table · ±");
    expect(source).toContain("INDICATIVE_DISCLOSURE");
    expect(source).toContain("How these numbers are produced");
    expect(source).toContain("band {formatInr(row.premium.band.low)}");
  });

  it("offers the full customer profile: DOB, sum assured, premium frequency and family toggle", () => {
    expect(source).toContain("Date of Birth");
    expect(source).toContain("Sum assured to price");
    expect(source).toContain('text-[10px] font-bold text-white/70">\n                  Premium frequency');
    expect(source).toContain('"PLI", "RPLI"');
    expect(source).toContain('"Monthly", "Quarterly", "Half-yearly", "Annual"');
    expect(source).toContain("paymentsPerYear(localFrequency)");
  });

  it("renders infographic views: cards, compare matrix and DOB life timeline", () => {
    expect(source).toContain('type MatrixView = "cards" | "compare" | "timeline"');
    expect(source).toContain("CompareMatrix");
    expect(source).toContain("LifeTimeline");
    expect(source).toContain("PayoutFlow");
    expect(source).toContain("DonutChart");
    expect(source).toContain("HBarList");
    expect(source).toContain("HeroRing");
    expect(source).toContain("Cheapest cover from");
  });

  it("keeps claim procedures, documents and official SOP links wired", () => {
    expect(source).toContain('type ClaimType = "maturity" | "death" | "surrender" | "loan"');
    expect(source).toContain("CLAIM_DOCS");
    expect(source).toContain("MATURITY_SOP_URL");
    expect(source).toContain("DEATH_SOP_URL");
    expect(source).toContain("SURRENDER_SOP_URL");
    expect(source).toContain("LOAN_SOP_URL");
    expect(source).toContain("ProcessFlow");
  });

  it("always routes the customer to the official quote — no premium is presented as final", () => {
    expect(source).toContain("PLI_QUOTE_URL");
    expect(source).toContain("Get an official quote");
    expect(source).toContain("must be confirmed with an official quote from a Head Post Office PLI counter");
    expect(source).toContain("future bonuses are re-declared every year");
  });

  it("keeps children policies age-checked against the child, with SA caps intact", () => {
    const lib = readFileSync(new URL("../../lib/insuranceIntelligence.ts", import.meta.url), "utf8");
    expect(lib).toContain("childAgeBased: true");
    expect(lib).toContain("Entry-age window is checked against the child's age (5 to 20 years)");
    expect(lib).toContain('saMax: 300000');
    expect(source).toContain("saMax: 300000");
    expect(source).toContain('(child)');
    expect(source).toContain("child cover");
  });
});
