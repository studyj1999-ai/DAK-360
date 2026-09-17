import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");
const dobField = readFileSync(new URL("./DobInput.tsx", import.meta.url), "utf8");

describe("Postal Insurance DOB-driven scheme checking system", () => {
  it("keeps the DOB-first architecture: one DOB entry drives every verdict, premium and ladder", () => {
    expect(source).toContain("<DobInput");
    expect(dobField).toContain('type="date"');
    expect(dobField).toContain("formatDobDigits");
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
    expect(source).toContain(`text-[10px] font-bold text-muted-foreground">
              <WalletCards className="mr-1 inline h-3 w-3" />
              Premium frequency`);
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
    expect(source).toContain("CheckRing");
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

describe("PLI/RPLI expanding policy → age → detail accordion", () => {
  it("nests every maturity option behind an expandable age row inside the expanded policy", () => {
    expect(source).toContain("function AgeOptionRow(");
    expect(source).toContain("aria-expanded={open}");
    expect(source).toContain("All age options for entry age");
    expect(source).toContain("openAge === row.label");
    expect(source).toContain('<LadderCard row={row}');
  });

  it("makes the whole policy row one-tap expandable", () => {
    expect(source).toContain("aria-expanded={selected}");
    expect(source).toContain("tap a policy to see all ages");
    expect(source).toContain("PLI policies");
    expect(source).toContain("RPLI policies");
  });

  it("fits the maturity donut: compact centre value and formatted legend numbers, no ring overlap", () => {
    const kit = readFileSync(new URL("./infographics/InfographicKit.tsx", import.meta.url), "utf8");
    expect(source).toContain("formatInrCompact(est.maturityEstimate)");
    expect(source).toContain('centerValueClass="text-lg"');
    expect(source).toContain("formatValue={formatInrCompact}");
    expect(source).not.toContain('.replace("₹", "₹")');
    expect(kit).toContain("centerValueClass?: string");
    expect(kit).toContain("formatValue?: (value: number) => string");
    expect(kit).toContain('hole >= 64 ? centerValueClass : "text-base"');
  });

  it("lays money-back milestones in a wrapping grid so nothing overlaps on phones", () => {
    expect(source).toContain("grid grid-cols-2 gap-x-2 gap-y-4 sm:flex sm:justify-between");
    expect(source).not.toContain("flex w-1/3 flex-col items-center text-center sm:w-auto");
  });
});

describe("PLI/RPLI polish — family-aware hero, premium bars, collection checklist", () => {
  it("gives each family its own hero: PLI orange since 1884, RPLI green since 1995", () => {
    expect(source).toContain('family === "PLI" ? "1884" : "1995"');
    expect(source).toContain('Since {family === "PLI" ? "1884" : "1995"}');
    expect(source).toContain("ग्रामीण डाक जीवन बीमा");
    expect(source).toContain("linear-gradient(135deg, #14532D 0%, #065F46 60%, #022C22 100%)");
    expect(source).toContain("Rural Postal Life Insurance — government-backed cover for rural India");
  });

  it("labels every policy card with its type, entry window and SA range", () => {
    expect(source).toContain("function typeLabel(");
    expect(source).toContain('"Money Back"');
    expect(source).toContain("pays as it grows");
    expect(source).toContain("Entry {scheme.entryMin}");
    expect(source).toContain("SA {formatInr(scheme.saMin)}");
  });

  it("compares starting premiums side by side in the compare matrix", () => {
    expect(source).toContain("Starting monthly premium");
    expect(source).toContain('unit=" /mo"');
    expect(source).toContain("r.startingMonthlyPremium !== null");
    expect(source).toContain("compare the cost before you compare the bonus");
  });

  it("turns the claim documents list into a tick-off collection checklist", () => {
    expect(source).toContain("Tick each document as you collect it");
    expect(source).toContain("aria-pressed={done}");
    expect(source).toContain("{tickedCount} of {docs.length} ready");
    expect(source).toContain("claimType={claimType}");
  });

  it("explains the tax benefits on every policy", () => {
    expect(source).toContain("Tax benefits on every policy");
    expect(source).toContain("Section 80C");
    expect(source).toContain("Section 10(10D)");
  });
});
