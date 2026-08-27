import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalAdvisoryIntelligence.tsx", import.meta.url), "utf8");

describe("Customer Advisor insurance boundary", () => {
  it("offers a preliminary PLI/RPLI route check without the former generic premium and maturity calculation", () => {
    expect(source).toContain('Postal Insurance preliminary check');
    expect(source).toContain('PLI_QUOTE_URL');
    expect(source).toContain('RPLI_INFO_URL');
    expect(source).not.toContain('const pliRate = 50');
    expect(source).not.toContain('Bonus ₹75/1000 SA/year');
  });
});
