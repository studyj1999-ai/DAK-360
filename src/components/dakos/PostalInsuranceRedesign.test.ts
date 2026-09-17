import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./PostalInsuranceIntelligence.tsx", import.meta.url), "utf8");
const dobField = readFileSync(new URL("./DobInput.tsx", import.meta.url), "utf8");

describe("PLI/RPLI next-level redesign — official heritage and trust band", () => {
  it("carries the official heritage facts for both families", () => {
    expect(source).toContain("1 February 1884");
    expect(source).toContain("the oldest life insurer in India");
    expect(source).toContain("24 March 1995");
    expect(source).toContain("Malhotra Committee");
    expect(source).toContain("22% of rural India");
  });

  it("carries the official scale and service figures with their as-on dates", () => {
    expect(source).toContain("50 lakh+");
    expect(source).toContain("as on 31.03.2021");
    expect(source).toContain("1.46 cr+");
    expect(source).toContain("as on 31.03.2017");
    expect(source).toContain("99.99%");
    expect(source).toContain("30 days");
  });

  it("renders the heritage stat strip from the shared infographic kit", () => {
    expect(source).toContain("MetricBanner");
    expect(source).toContain("variant=\"dark\"");
    expect(source).toContain("years of trust");
    expect(source).toContain("max sum assured");
    expect(source).toContain("bonus per ₹1,000 / yr");
  });

  it("no longer shows the government-backed trust band — removed on request", () => {
    expect(source).not.toContain("Why families choose postal life insurance");
    expect(source).not.toContain("Government-backed trust");
    expect(source).not.toContain("online payment success");
    expect(source).not.toContain("claim with nomination");
    expect(source).not.toContain("80C deduction / yr");
    expect(source).not.toContain("Official norms:");
    expect(source).not.toContain("function TrustBand");
  });
});

describe("PLI/RPLI next-level redesign — official eligibility panel", () => {
  it("presents the official PLI eligibility list as a compact accordion — headings first, tap to expand", () => {
    expect(source).toContain("function EligibilityPanel(");
    expect(source).toContain("Who can buy");
    expect(source).toContain("Central & State Government employees");
    expect(source).toContain("Defence & Para-Military services");
    expect(source).toContain("Professionals");
    expect(source).toContain("Companies with 10%+ Govt / PSU stake");
    expect(source).toContain("Credit co-operative societies");
    // Compact accordion: heading-only rows, every row starts collapsed,
    // one tap expands the full note sentence (mobile-first fit).
    expect(source).toContain("const [open, setOpen] = useState<number | null>(null);");
    expect(source).toContain("aria-expanded={isOpen}");
    expect(source).toContain("{categories.length} groups · tap to open");
    expect(source).toContain("text-[12px] font-bold leading-4");
    expect(source).toContain("key={`elig-note-${c.label}`}");
    expect(source).toContain("{c.note}");
    expect(source).toContain("Every regular Central or State Government employee is eligible");
  });

  it("presents the official RPLI eligibility list in the expanded format", () => {
    expect(source).toContain("Rural residents");
    expect(source).toContain("Gramin Dak Sevaks (GDS)");
    expect(source).toContain("Gram Panchayat & rural staff");
    expect(source).toContain("Farmers, artisans & self-employed");
    expect(source).toContain("No income proof");
    expect(source).toContain("Anyone living in a rural area can buy RPLI");
  });

  it("links the eligibility panel to the official family page", () => {
    expect(source).toContain("Official {family} page");
    expect(source).toContain("infoUrl");
  });
});

describe("PLI/RPLI next-level redesign — how to buy and FAQ", () => {
  it("walks the official purchase route as a compact accordion — six steps, tap to expand", () => {
    expect(source).toContain("function HowToBuyBand(");
    expect(source).toContain("How to buy ${family} — six simple steps");
    expect(source).toContain("HOW_TO_BUY_STEPS");
    expect(source).toContain("Check your eligibility");
    expect(source).toContain("Go to the PLI counter");
    expect(source).toContain("Receive the policy bond");
    expect(source).toContain("Open the customer portal");
    // Compact accordion: heading-only step rows, every step starts collapsed,
    // one tap expands the full note (mobile-first fit).
    expect(source).toContain("HOW_TO_BUY_STEPS.map((step, i)");
    expect(source).toContain("6 steps · tap to open");
    expect(source).toContain("key={`step-note-${step.title}`}");
    expect(source).toContain("{step.note}");
    expect(source).not.toContain("<ProcessFlow accent={accent} steps={HOW_TO_BUY_STEPS} />");
  });

  it("answers the essential customer questions with official facts", () => {
    expect(source).toContain("function FaqBand(");
    expect(source).toContain("PLI_RPLI_FAQS");
    expect(source).toContain("Who can buy PLI?");
    expect(source).toContain("Who can buy RPLI?");
    expect(source).toContain("How do I pay my premium?");
    expect(source).toContain("What happens if I miss a premium?");
    expect(source).toContain("revived within 5 years");
    expect(source).toContain("How fast is a claim paid?");
    expect(source).toContain("Where do I get the exact premium?");
  });
  it("starts every FAQ answer collapsed too — nothing pre-expanded", () => {
    // FaqBand previously opened its first answer; now it starts collapsed.
    const faqFn = source.indexOf("function FaqBand(");
    const collapsedLine = source.indexOf("useState<number | null>(null);", faqFn);
    expect(collapsedLine).toBeGreaterThan(faqFn);
    expect(source).not.toContain("useState<number | null>(0);");
  });
});

describe("PLI/RPLI DOB-first layout — check card below the hero, info bands collapsed at the bottom", () => {
  it("flows the hero into the separate DOB check card, then straight into the policies", () => {
    const hero = source.indexOf("HERO BAND");
    const check = source.indexOf("DOB CHECK CARD");
    const switcher = source.indexOf("VIEW SWITCHER");
    const bottom = source.indexOf("BOTTOM INFO BANDS");
    const footer = source.indexOf("FOOTER LINKS");
    expect(hero).toBeGreaterThan(-1);
    expect(check).toBeGreaterThan(hero);
    expect(switcher).toBeGreaterThan(check);
    expect(bottom).toBeGreaterThan(switcher);
    expect(footer).toBeGreaterThan(bottom);
    // The old top placement between the hero and the policies is gone.
    expect(source).not.toContain("{/* ── OFFICIAL ELIGIBILITY ─");
  });

  it("parks Who can buy · How to buy · FAQ together at the bottom", () => {
    const bottom = source.indexOf("BOTTOM INFO BANDS");
    const elig = source.indexOf("<EligibilityPanel family={family} />", bottom);
    const how = source.indexOf("<HowToBuyBand family={family} />", bottom);
    const faq = source.indexOf("<FaqBand family={family} />", bottom);
    expect(elig).toBeGreaterThan(bottom);
    expect(how).toBeGreaterThan(elig);
    expect(faq).toBeGreaterThan(how);
  });

  it("collapses each info band to its heading — one tap reveals the item rows", () => {
    expect(source).toContain("function CollapseBand(");
    expect(source).toContain("const [open, setOpen] = useState(false);");
    expect(source).toContain("aria-expanded={open}");
    // The rows inside stay collapsed until tapped (nested expand format).
    expect(source).toContain("const [open, setOpen] = useState<number | null>(null);");
    expect(source).toContain("aria-expanded={isOpen}");
  });
});

describe("PLI/RPLI next-level redesign — presentation upgrades", () => {
  it("gives the hero grand-poster typography and a live stat strip", () => {
    expect(source).toContain("text-3xl font-black tracking-tight text-white");
    expect(source).toContain("rounded-3xl");
    expect(source).toContain("years of trust");
    expect(source).toContain("max sum assured");
    expect(source).toContain("bonus per ₹1,000 / yr");
  });

  it("keeps the policy cards compact: small Hindi name, boxed bonus, slim rows", () => {
    expect(source).toContain("text-[18px] font-black leading-none tracking-tight");
    expect(source).toContain("bonus/₹1k");
    expect(source).toContain("linear-gradient(180deg, ${scheme.accent}, ${scheme.accent}66)");
  });

  it("keeps the family switcher rich and accessible", () => {
    expect(source).toContain("aria-pressed={activeFamily}");
    expect(source).toContain("policies · max SA");
  });

  it("keeps every view honest: estimates labelled, official quotes required", () => {
    expect(source).toContain("Planning reference only");
    expect(source).toContain("INDICATIVE estimates");
    expect(source).toContain("the official quote always governs");
    expect(source).toContain("future bonuses are re-declared every year");
  });
});

describe("PLI/RPLI mobile refinement — chooser first, typed DOB, family colours", () => {
  it("opens the section with the PLI/RPLI choosing icons, then the family hero and policies", () => {
    const chooser = source.indexOf("FAMILY CHOOSER");
    const hero = source.indexOf("HERO BAND");
    expect(chooser).toBeGreaterThan(-1);
    expect(hero).toBeGreaterThan(chooser);
    expect(source).toContain('f === "PLI" ? Landmark : Tractor');
    expect(source).toContain("aria-pressed={activeFamily}");
    expect(source).toContain("policies · max SA");
  });

  it("auto-chooses the DOB as the customer types — 15071999 becomes 15-07-1999", () => {
    // The formatting helpers and typed entry moved into the shared DobInput.
    expect(dobField).toContain("export function formatDobDigits(");
    expect(dobField).toContain("export function dobTextToIso(");
    expect(dobField).toContain("export function isoToDobText(");
    expect(dobField).toContain('inputMode="numeric"');
    expect(dobField).toContain('placeholder="DD-MM-YYYY"');
    expect(dobField).toContain("Type 15071999 → 15-07-1999");
    expect(source).toContain("onIsoChange={applyDob}");
  });

  it("keeps the calendar as the second entry method behind a mode toggle", () => {
    // The DOB field is the shared DobInput — typing + calendar + reset live there.
    expect(source).toContain("<DobInput");
    expect(source).toContain("maxDate={dobMaxDate}");
    expect(dobField).toContain('type="date"');
    expect(dobField).toContain('type="text"');
    expect(dobField).toContain("setMode");
    expect(dobField).toContain("<Keyboard");
    expect(dobField).toContain("<RotateCcw");
  });

  it("sizes the DOB row like the rest of the entry controls — no oversized box", () => {
    expect(source).not.toContain("h-12 w-full rounded-xl border border-white/20");
    expect(dobField).toContain("h-10 min-w-0 flex-1 rounded-xl border bg-background");
  });

  it("dresses PLI in deep saffron orange and RPLI in green across the whole family identity", () => {
    expect(source).toContain('family === "PLI" ? "#C2410C" : "#15803D"');
    expect(source).toContain("linear-gradient(135deg, #C2410C 0%, #7C2D12 60%, #431407 100%)");
    expect(source).toContain("linear-gradient(135deg, #C2410C 0%, #7C2D12 100%)");
    expect(source).toContain("linear-gradient(135deg, #14532D 0%, #065F46 60%, #022C22 100%)");
    expect(source).not.toContain("#B91C1C");
    expect(source).not.toContain("#991B1B");
    expect(source).not.toContain("text-red-900");
  });
});

describe("PLI/RPLI DOB reset + readability pass", () => {
  it("places a reset control right beside the calendar symbol on the DOB box", () => {
    // Reset lives in the shared DobInput now — same row, same order.
    expect(dobField).toContain("const reset = ()");
    expect(dobField).toContain("onClick={reset}");
    expect(dobField).toContain("aria-label={`Reset the ${label.toLowerCase()}`}");
    expect(dobField).toContain("<RotateCcw className=\"h-4 w-4\" />");
    // Reset sits after the calendar/keyboard mode toggle, inside the same DOB row.
    const modeToggle = dobField.indexOf("Switch to the calendar");
    const resetBtn = dobField.indexOf("onClick={reset}");
    expect(modeToggle).toBeGreaterThan(-1);
    expect(resetBtn).toBeGreaterThan(modeToggle);
  });

  it("clears everything the DOB engine holds when reset is tapped", () => {
    expect(dobField).toContain("setText(\"\")");
    expect(dobField).toContain("onIsoChange(\"\")");
    expect(dobField).toContain("setError(false)");
    // The PLI side treats an empty ISO as "no date chosen" and closes the open policy.
    expect(source).toContain("const applyDob = (iso: string)");
  });

  it("keeps every hero text readable on the deep family gradient", () => {
    // No faint ghost text on the hero — and the DOB block has left the dark
    // gradient entirely, so none of its white-on-white controls remain.
    expect(source).not.toContain("text-white/40");
    expect(source).not.toContain("text-white/45");
    expect(source).not.toContain("text-white/50");
    expect(source).not.toContain("text-white/60");
    expect(source).not.toContain("text-white/70");
    expect(source).toContain(`text-white/80">
                {meta.originNote}`);
    expect(source).not.toContain("text-amber-200");
    expect(source).not.toContain("text-amber-100");
    expect(source).not.toContain("placeholder:text-white/55");
  });

  it("renders the heritage stat strip labels in white on the dark hero", () => {
    const kit = readFileSync(
      new URL("./infographics/InfographicKit.tsx", import.meta.url),
      "utf8",
    );
    expect(kit).toContain('dark ? "text-white/80" : "text-muted-foreground"');
  });
});

describe("PLI/RPLI DOB check card — a separate card to check, built from small cards", () => {
  it("moves the DOB · sum assured · frequency picks out of the dark hero into their own card", () => {
    const hero = source.indexOf("HERO BAND");
    const check = source.indexOf("DOB CHECK CARD");
    expect(hero).toBeGreaterThan(-1);
    expect(check).toBeGreaterThan(hero);
    // The dark hero keeps only its identity block and heritage stats.
    expect(source).not.toContain("border-white/20 bg-white/10");
    expect(source).toContain("rounded-3xl border bg-card px-4 py-4 shadow-sm");
    expect(source).toContain("Check premiums for your age");
  });

  it("builds the check card from three small cards — DOB, sum assured, premium frequency", () => {
    expect(source).toContain("mt-3.5 grid gap-2.5 lg:grid-cols-[250px_1fr_auto]");
    expect(source.match(/rounded-2xl border bg-muted\/50 p-3/g)?.length).toBe(3);
    expect(source).toContain("{/* Small card: Date of Birth — the shared field: type, calendar or reset */}");
    expect(source).toContain("{/* Small card: Sum assured to price */}");
    expect(source).toContain("{/* Small card: Premium frequency */}");
  });

  it("keeps every control of the check card in light theme with the family accent on active chips", () => {
    expect(dobField).toContain("h-10 min-w-0 flex-1 rounded-xl border bg-background");
    expect(source).toContain("placeholder:text-muted-foreground");
    expect(dobField).toContain("text-amber-700");
    expect(source).toContain('style={customSa === "" && sa === s ? { backgroundColor: familyAccent(family) } : {}}');
    expect(source).toContain("style={frequency === f ? { backgroundColor: familyAccent(family) } : {}}");
    // The helper sentence stays, right under the small cards.
    expect(source).toContain("Enter a date of birth once — every {family} scheme is checked, ranked and priced for that age");
  });

  it("shows the check results inside the same card — light rings, cheapest premium, verdict chips", () => {
    expect(source).toContain("function CheckRing(");
    expect(source).toContain('stroke="rgba(0,0,0,0.08)"');
    expect(source).toContain("Cheapest cover from");
    expect(source).toContain("bg-emerald-500/15 text-emerald-700");
    expect(source).toContain("bg-amber-500/15 text-amber-700");
  });
});
