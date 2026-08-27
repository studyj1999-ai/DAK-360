import { describe, expect, it } from "vitest";
import {
  calculateSurrenderPreview,
  loanMinimumMonths,
  monthsBetween,
  policyServiceEligibility,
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
