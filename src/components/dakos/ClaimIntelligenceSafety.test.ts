import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");

describe("Claim Intelligence source safety", () => {
  it("uses a preparation review rather than a live eligibility validator or payment forecast", () => {
    expect(claims).toContain('PREPARATION ONLY');
    expect(claims).toContain('Review preparation details');
    expect(claims).toContain('not an eligibility decision');
    expect(claims).toContain('does not connect to CBS, validate an account, promise a payout or estimate a service timeline');
    expect(claims).not.toContain('Validate Eligibility');
    expect(claims).not.toContain('ELIGIBLE — Proceed');
  });

  it("retains only first-party savings-service handoffs and routes insurance cases separately", () => {
    expect(claims).toContain('https://www.indiapost.gov.in/banking-services/savings');
    expect(claims).toContain('https://posbseva.indiapost.gov.in');
    expect(claims).toContain('Open Postal Insurance');
    expect(claims).toContain('product.code !== "PLI" && product.code !== "RPLI"');
  });
});
