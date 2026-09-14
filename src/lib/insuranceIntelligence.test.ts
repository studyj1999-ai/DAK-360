import { describe, expect, it } from "vitest";
import {
  aeaMoneyBackSchedule,
  bestAlternativeFor,
  calculateSurrenderPreview,
  eaAnchorMonthlyPremium,
  eligibilityVerdicts,
  estimateIndicativePremium,
  formatInrCompact,
  loanMinimumMonths,
  maturityLadderRows,
  monthsBetween,
  policyServiceEligibility,
  priyaMoneyBackSchedule,
  schemeComparisonRows,
} from "./insuranceIntelligence";

describe("PLI/RPLI Insurance Intelligence boundaries", () => {
  it("calculates only the published paid-up-value component until official quote values are supplied", () => {
    expect(calculateSurrenderPreview({ sumAssured: 100000, premiumsPaid: 36, totalPremiumsPayable: 120 }))
      .toEqual({ paidUpValue: 30000, officialQuotePreview: null });
  });

  it("uses the official surrender formula only with user-entered official factor and bonus inputs", () => {
    expect(calculateSurrenderPreview({
      sumAssured: 100000,
      premiumsPaid: 36,
      totalPremiumsPayable: 120,
      officialSurrenderFactorPercent: 45,
      officialProportionateBonus: 2500,
    })).toEqual({ paidUpValue: 30000, officialQuotePreview: 14625 });
  });

  it("keeps the documented 3-year/36-premium/in-force surrender boundary", () => {
    expect(policyServiceEligibility("surrender", "EA", 36, 36, "in-force").status).toBe("ready");
    expect(policyServiceEligibility("surrender", "EA", 35, 36, "in-force").status).toBe("not-ready");
    expect(policyServiceEligibility("surrender", "AEA", 72, 72, "in-force").status).toBe("not-ready");
  });

  it("keeps policy-class-specific loan thresholds and post-revival death classification", () => {
    expect(loanMinimumMonths("WLA")).toBe(48);
    expect(loanMinimumMonths("EA")).toBe(36);
    expect(monthsBetween("2023-08-27", "2026-08-27")).toBe(36);
    expect(policyServiceEligibility("death", "EA", 35, 0, "unknown").title).toContain("within 3 years");
  });
});

describe("DOB-driven scheme checking system", () => {
  it("returns the exact verified EA cell inside the table range", () => {
    expect(eaAnchorMonthlyPremium(25, 60)).toBe(225); // table: age 25, maturity 60
    expect(eaAnchorMonthlyPremium(19, 35)).toBe(538);
  });

  it("extrapolates the EA anchor monotonically above the table range and clamps hard", () => {
    const at40 = eaAnchorMonthlyPremium(40, 60);
    const at36 = eaAnchorMonthlyPremium(36, 60);
    const at55 = eaAnchorMonthlyPremium(55, 60);
    expect(at40).not.toBeNull();
    expect(at40!).toBeGreaterThan(at36!);
    expect(at55!).toBeGreaterThan(at40!);
    expect(at55!).toBeLessThanOrEqual(2600);
    expect(eaAnchorMonthlyPremium(45, 60)!).toBeGreaterThan(0);
  });

  it("marks PLI EA premiums inside the table as reference-table sourced, others as indicative with a tolerance band", () => {
    const exact = estimateIndicativePremium({ family: "PLI", policyClass: "EA", entryAge: 30, sumAssured: 500000, maturityAge: 60 });
    expect(exact).not.toBeNull();
    expect(exact!.fromReferenceTable).toBe(true);
    expect(exact!.tolerancePercent).toBe(10);
    expect(exact!.monthlyPremium).toBe(266 * 5); // table age 30, maturity 60 = 266/month per ₹1L

    const wla = estimateIndicativePremium({ family: "PLI", policyClass: "WLA", entryAge: 30, sumAssured: 500000 });
    expect(wla).not.toBeNull();
    expect(wla!.fromReferenceTable).toBe(false);
    expect(wla!.tolerancePercent).toBe(15);
    expect(wla!.premiumTermYears).toBe(30); // premiums stop at 60
    expect(wla!.monthlyPremium).toBeLessThan(exact!.monthlyPremium); // whole-life is cheaper than EA
    expect(wla!.band.low).toBeLessThan(wla!.monthlyPremium);
    expect(wla!.band.high).toBeGreaterThan(wla!.monthlyPremium);
  });

  it("estimates a premium for every policy class of both families", () => {
    const classes: Array<["PLI" | "RPLI", "WLA" | "EA" | "CWLA" | "AEA" | "YS" | "CHILD" | "PRIYA"]> = [
      ["PLI", "WLA"], ["PLI", "EA"], ["PLI", "CWLA"], ["PLI", "AEA"], ["PLI", "YS"], ["PLI", "CHILD"],
      ["RPLI", "WLA"], ["RPLI", "EA"], ["RPLI", "CWLA"], ["RPLI", "AEA"], ["RPLI", "PRIYA"], ["RPLI", "CHILD"],
    ];
    for (const [family, policyClass] of classes) {
      const est = estimateIndicativePremium({ family, policyClass, entryAge: 30, sumAssured: 300000, termYears: 15, maturityAge: 55 });
      expect(est).not.toBeNull();
      expect(est!.monthlyPremium).toBeGreaterThan(0);
      expect(est!.band.low).toBeGreaterThan(0);
    }
  });

  it("applies mode rebates so annual billing shrinks as frequency coarsens", () => {
    const base = estimateIndicativePremium({ family: "PLI", policyClass: "EA", entryAge: 30, sumAssured: 200000, maturityAge: 55, frequency: "Monthly" })!;
    const annual = estimateIndicativePremium({ family: "PLI", policyClass: "EA", entryAge: 30, sumAssured: 200000, maturityAge: 55, frequency: "Annual" })!;
    expect(annual.billedPerPeriod).toBe(Math.round(base.monthlyPremium * 12 * 0.98));
    expect(annual.annualOutlay).toBeLessThan(base.annualOutlay);
  });

  it("gives every policy a verdict, with reasons and year gaps for out-of-window ages", () => {
    const noDob = eligibilityVerdicts("PLI", null);
    expect(noDob).toHaveLength(6);
    expect(noDob.every((v) => v.eligible === null)).toBe(true);

    const at42 = eligibilityVerdicts("PLI", 42);
    const sumangal = at42.find((v) => v.key === "PLI-AEA")!;
    expect(sumangal.eligible).toBe(false);
    expect(sumangal.yearsPast).toBe(2);
    expect(sumangal.chip).toBe("2y past limit");
    expect(sumangal.reason).toContain("closed at age 40");

    const child = at42.find((v) => v.key === "PLI-CHILD")!;
    expect(child.eligible).toBe(false);
    expect(child.childAgeBased).toBe(true);

    const alternatives = bestAlternativeFor(sumangal, at42);
    expect(alternatives).not.toBeNull();
    expect(alternatives!.eligible).toBe(true);
    expect(alternatives!.family).toBe("PLI");
  });

  it("builds a maturity ladder: one row per maturity age for EA, per term for AEA, single age-80 row for WLA", () => {
    const ea = maturityLadderRows({ family: "PLI", policyClass: "EA", entryAge: 30, sumAssured: 500000 });
    expect(ea.length).toBeGreaterThanOrEqual(4);
    expect(ea[0].maturityAge).toBe(35);
    expect(ea.every((r) => r.premium.monthlyPremium > 0)).toBe(true);

    const aea = maturityLadderRows({ family: "PLI", policyClass: "AEA", entryAge: 30, sumAssured: 500000 });
    expect(aea.map((r) => r.termYears).sort()).toEqual([15, 20]);
    expect(aea[0].moneyBack).toBeDefined();

    const wla = maturityLadderRows({ family: "RPLI", policyClass: "WLA", entryAge: 30, sumAssured: 500000 });
    expect(wla).toHaveLength(1);
    expect(wla[0].maturityAge).toBe(80);
    expect(wla[0].premiumTermYears).toBe(30);
    expect(wla[0].premiumCeasingAge).toBe(60);
  });

  it("keeps official money-back schedules structurally correct", () => {
    const fifteen = aeaMoneyBackSchedule(15);
    expect(fifteen.map((m) => m.pct).reduce((a, b) => a + b, 0)).toBe(100);
    expect(fifteen[fifteen.length - 1].isMaturity).toBe(true);
    const twenty = aeaMoneyBackSchedule(20);
    expect(twenty.map((m) => m.pct).reduce((a, b) => a + b, 0)).toBe(100);
    expect(twenty[twenty.length - 1].year).toBe(20);
    const priya = priyaMoneyBackSchedule();
    expect(priya.map((m) => m.pct).reduce((a, b) => a + b, 0)).toBe(100);
    expect(priya[0].year).toBe(4);
  });

  it("compares all family schemes with premiums only for eligible ones", () => {
    const rows = schemeComparisonRows("RPLI", 30, 300000, "Monthly");
    expect(rows).toHaveLength(6);
    for (const row of rows) {
      expect(row.bonusRate).toBeGreaterThan(0);
      if (row.verdict.eligible === true) {
        expect(row.startingMonthlyPremium).not.toBeNull();
        expect(row.bestMaturity).not.toBeNull();
      }
    }
  });
});

describe("compact INR formatting for tight infographic slots", () => {
  it("compresses thousand, lakh and crore values to one clean decimal", () => {
    expect(formatInrCompact(940)).toBe("₹940");
    expect(formatInrCompact(50000)).toBe("₹50k");
    expect(formatInrCompact(500000)).toBe("₹5L");
    expect(formatInrCompact(1040000)).toBe("₹10.4L");
    expect(formatInrCompact(12000000)).toBe("₹1.2Cr");
    expect(formatInrCompact(10360000)).toBe("₹1Cr");
  });

  it("keeps the sign on losses so gain rows stay honest", () => {
    expect(formatInrCompact(-250000)).toBe("-₹2.5L");
    expect(formatInrCompact(-7500)).toBe("-₹7.5k");
  });
});
