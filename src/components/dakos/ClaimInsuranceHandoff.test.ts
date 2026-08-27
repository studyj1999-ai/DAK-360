import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Claim Insurance handoff", () => {
  it("keeps PLI/RPLI out of generic claim selection and exposes the dedicated insurance handoff", () => {
    const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");
    const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

    expect(claims).toContain('product.code !== "PLI" && product.code !== "RPLI"');
    expect(claims).toContain('Open Postal Insurance');
		expect(claims).toContain('Savings-account and certificate document preparation');
    expect(business).toContain('<ClaimIntelligence onOpenInsurance={() => setFeature("insurance")} />');
  });
});
