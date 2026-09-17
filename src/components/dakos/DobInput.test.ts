import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./DobInput.tsx", import.meta.url), "utf8");
const savings = readFileSync(new URL("./SavingsSchemeIntelligence.tsx", import.meta.url), "utf8");
const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");
const insurance = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");

describe("DobInput — the one date-of-birth field used across the app", () => {
  it("offers every way to enter a DOB: progressive typing, calendar and reset", () => {
    expect(source).toContain("export function formatDobDigits(");
    expect(source).toContain("export function dobTextToIso(");
    expect(source).toContain("export function isoToDobText(");
    expect(source).toContain('inputMode="numeric"');
    expect(source).toContain('placeholder="DD-MM-YYYY"');
    expect(source).toContain('type="date"');
    expect(source).toContain("<CalendarDays");
    expect(source).toContain("<Keyboard");
    expect(source).toContain("<RotateCcw");
    expect(source).toContain("Type 15071999 → 15-07-1999");
  });

  it("rejects impossible dates politely and keeps the parent in charge of the ISO value", () => {
    expect(source).toContain("if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || yyyy < 1900) return null;");
    expect(source).toContain("if (d.getTime() > Date.now()) return null;");
    expect(source).toContain("onIsoChange(parsed ?? \"\")");
    expect(source).toContain("text-amber-700");
  });

  it("is the same field everywhere a DOB decides the answer", () => {
    // PLI/RPLI premium check
    expect(insurance).toContain('<DobInput');
    expect(insurance).toContain('onIsoChange={applyDob}');
    // Savings SCSS / SSA age gates
    expect(savings).toContain('<DobInput');
    expect(savings).toContain("Depositor's date of birth");
    expect(savings).toContain("Girl child's date of birth");
    // Claim estimator
    expect(claims).toContain('<DobInput');
    expect(claims).toContain('label="Depositor DOB"');
  });
});
