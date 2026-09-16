import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const savings = readFileSync(new URL("./SavingsSchemeIntelligence.tsx", import.meta.url), "utf8");
const claims = readFileSync(new URL("./ClaimIntelligence.tsx", import.meta.url), "utf8");

describe("Savings Scheme Intelligence", () => {
  it("keeps PLI/RPLI outside the dedicated savings scheme selector", () => {
    expect(savings).toContain('SAVINGS ONLY');
    expect(savings).toContain('PLI/RPLI remain separate in Postal Insurance Intelligence.');
    expect(savings).not.toContain('code: "PLI"');
    expect(savings).not.toContain('code: "RPLI"');
  });

  it("reads as a full-width horizontal paragraph on phones — never a squeezed column", () => {
    // the header row wraps (icon + title + switcher take their own lines when
    // tight) and the intro paragraph sits below it at full header width
    expect(savings).toContain('flex flex-wrap items-center gap-x-3 gap-y-2');
    expect(savings).toContain('intro — a full-width reading paragraph, horizontal on every screen');
    expect(savings).toContain('leading-[1.65]');
  });

  it("sets study-reading typography across the rulebook text — 11px, relaxed leading, stronger ink", () => {
    // reading paragraphs (intro, scheme/IPPB overviews, SB note)
    expect((savings.match(/text-\[11px\] leading-\[1\.65\]/g) ?? []).length).toBeGreaterThanOrEqual(4);
    // reading list lines (who can open / what to bring / claim route / verdicts / FAQ / cap note)
    expect((savings.match(/text-\[11px\] leading-\[1\.6\]/g) ?? []).length).toBeGreaterThanOrEqual(6);
    expect(savings).toContain('text-[11px] leading-[1.65] text-foreground/85');
    expect(savings).toContain('leading-[1.6] text-foreground/75');
  });

  it("computes projections INLINE inside every scheme row — no separate calculator redirect", () => {
    expect(savings).toContain('CURRENT_SCHEME_RATES');
    expect(savings).toContain('CURRENT_SMALL_SAVINGS_SOURCE');
    expect(savings).toContain('calculatePostalProjection');
    expect(savings).toContain('getCurrentSchemeRate');
    expect(savings).toContain('Calculate inside the scheme');
    expect(savings).not.toContain('Open Postal Calculators');
    expect(savings).not.toContain('onOpenCalculators');
  });

  it("renders the schemes as expanding rows with DOB gates where age rules apply", () => {
    expect(savings).toContain('aria-expanded={open}');
    expect(savings).toContain('AgeGate mode="scss"');
    expect(savings).toContain('AgeGate mode="ssy"');
    expect(savings).toContain("Depositor's date of birth");
    expect(savings).toContain("Girl child's date of birth");
    expect(savings).toContain('SCSS is age-gated at 60');
    expect(savings).toContain('SSA entry is capped at age 10');
  });

  it("carries rich digital-data visuals: rate board, count-up banners, split bars and ladders", () => {
    expect(savings).toContain('HBarList');
    expect(savings).toContain('rates — highest first');
    expect(savings).toContain('CountUp');
    expect(savings).toContain('SplitBar');
    expect(savings).toContain('GrowthLadder');
    expect(savings).toContain('TickStream');
  });

  it("gives IPPB its own expandable shelf with the balance, interest and cap calculator", () => {
    expect(savings).toContain('IPPB — the payments-bank shelf');
    expect(savings).toContain('IppbCalc');
    expect(savings).toContain('Payments-bank cap');
    expect(savings).toContain('nominee claims with the IPPB claim form');
  });

  it("keeps closure, loan and death-claim outcomes source-bounded rather than quoting a local payable amount", () => {
    expect(savings).toContain('not an account instruction, eligibility decision or sanctioned amount');
    expect(savings).toContain('premature closure only where the selected scheme provides for it');
    expect(savings).toContain('never inferred from the entered date or balance');
  });

  it("wires the claims view with its amount-and-dates claim-value estimator", () => {
    expect(savings).toContain('<ClaimIntelligence onOpenInsurance={onOpenInsurance} />');
    expect(claims).toContain('Estimate the claim value');
    expect(claims).toContain('ClaimEstimator');
    expect(claims).toContain('calculatePostalProjection');
    expect(claims).toContain('calculateAgeFromDob');
    expect(claims).toContain('Depositor DOB');
    expect(claims).toContain('The premature door');
    expect(claims).toContain('never quotes a sanctioned amount');
  });
});
