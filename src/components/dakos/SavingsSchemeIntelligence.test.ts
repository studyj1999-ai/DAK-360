import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const savings = readFileSync(new URL("./SavingsSchemeIntelligence.tsx", import.meta.url), "utf8");

describe("Savings Scheme Intelligence", () => {
  it("keeps PLI/RPLI outside the dedicated savings scheme selector", () => {
    expect(savings).toContain('SAVINGS ONLY');
    expect(savings).toContain('PLI/RPLI remain separate in Postal Insurance Intelligence.');
    expect(savings).not.toContain('code: "PLI"');
    expect(savings).not.toContain('code: "RPLI"');
  });

  it("uses the canonical current rate layer and directs calculations to the shared calculator workspace", () => {
    expect(savings).toContain('CURRENT_SCHEME_RATES');
    expect(savings).toContain('CURRENT_SMALL_SAVINGS_SOURCE');
    expect(savings).toContain('Open Postal Calculators');
    expect(savings).not.toContain('calculatePostalProjection');
  });

  it("keeps closure, loan and death-claim outcomes source-bounded rather than quoting a local payable amount", () => {
    expect(savings).toContain('not an account instruction, eligibility decision or sanctioned amount');
    expect(savings).toContain('premature closure only where the selected scheme provides for it');
    expect(savings).toContain('not inferred from the entered date or balance');
  });
});
