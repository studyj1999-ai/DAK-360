import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Claim Insurance handoff", () => {
  it("keeps PLI/RPLI out of generic claim selection and exposes the dedicated insurance handoff", () => {
    const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");
    const savings = readFileSync(new URL("./SavingsSchemeIntelligence.tsx", import.meta.url), "utf8");
    const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

    expect(claims).toContain('product.code !== "PLI" && product.code !== "RPLI"');
    expect(claims).toContain('Open Postal Insurance');
                expect(claims).toContain('Savings-account and certificate document preparation');
    // Claims render inside the Savings workspace; the handoff is wired through it.
    expect(savings).toContain('<ClaimIntelligence onOpenInsurance={onOpenInsurance} />');
    expect(business).toContain('onOpenInsurance={() => setFeature("insurance")}');
  });

  it("prices every PLI/RPLI claim in the claims tab — DOB + SA + years, same bonus engine as the plans tab", () => {
    const insurance = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");

    expect(insurance).toContain('ClaimValueEstimator');
    expect(insurance).toContain('estimateReversionaryBonus');
    expect(insurance).toContain('<ClaimValueEstimator scheme={scheme} entryAge={entryAge} sa={effectiveSa} />');
    expect(insurance).toContain('Claim value estimator');
    expect(insurance).toContain('Claim lands in policy year');
    expect(insurance).toContain('Death claim in year');
    expect(insurance).toContain('Claim value grows every year');
    // The estimator reuses the shared infographic kit, not ad-hoc markup.
    expect(insurance).toContain('DonutChart');
    expect(insurance).toContain('HBarList');
  });
});
