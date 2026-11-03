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

  it("runs an Explore view — one amount + one DOB answered by every scheme", () => {
    expect(savings).toContain('{ id: "explore", label: "Explore" }');
    expect(savings).toContain("Try your amount across every scheme");
    expect(savings).toContain("Maturity for {inr(amount)} — highest first");
    expect(savings).toContain("Income while it runs — per month");
    expect(savings).toContain("ageGateVerdict");
    // the DOB field is the shared one
    expect(savings).toContain('<DobInput');
    expect(savings).toContain('label="Your date of birth — the age rules check"');
    // every scheme answers with the same projection engine
    expect(savings).toContain("function ExploreView(");
    expect(savings).toContain("function ExploreRow(");
  });

  it("unfolds futuristic benefits when a scheme is selected — explore rows and pairings", () => {
    // the tinted gradient + dot-grid benefit panels
    expect((savings.match(/radial-gradient\(circle, \$\{color\}55 1px, transparent 1px\)/g) ?? []).length).toBeGreaterThanOrEqual(2);
    expect(savings).toContain("Tap a scheme — its benefits unfold");
    // every scheme row suggests related schemes, each one expandable
    expect(savings).toContain("Pairs well with");
    expect(savings).toContain("const RELATED: Record<string, { code: string; why: string }[]>");
    expect(savings).toContain("function RelatedFold(");
    expect(savings).toContain('rel.code === "SSA" ? "SSA" : rel.code');
    // pairing coverage: every savings code has at least one related scheme
    for (const code of ["SB:", "RD:", "TD:", "MIS:", "SCSS:", "NSC:", "KVP:", "SSA:", "PPF:", "MSSC:"]) {
      expect(savings).toContain(`  ${code} [`);
    }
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
    // IPPB pays one real card rate — the fabricated 2.0/2.5 tiers are gone.
    expect(savings).toContain('4.0% p.a. on savings balance');
    expect(savings).not.toContain('Premium — 2.5%');
  });

  it("adds MSSC to the shelf and gives PM CARES its own benefit row — no rate, no calculator", () => {
    // MSSC: a real declared-rate scheme, full integration.
    expect(savings).toContain('"Savings Account", "RD", "TD", "MIS", "SCSS", "NSC", "KVP", "SSA", "PPF", "MSSC"');
    expect(savings).toContain('2-year certificate for women depositors');
    expect(savings).toContain('MSSC: [10000, 100000, 200000]');
    // PMC: a benefit corpus — honest about having no declared rate.
    expect(savings).toContain("PMC — the children's benefit shelf");
    expect(savings).toContain('₹10,00,000 fixed');
    expect(savings).toContain('Openable by public');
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
