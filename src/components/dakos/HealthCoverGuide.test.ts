import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const ippb = readFileSync(new URL("./business/IppbDesk.tsx", import.meta.url), "utf8");
const guide = readFileSync(new URL("./HealthCoverGuide.tsx", import.meta.url), "utf8");

const bookingDesk = readFileSync(new URL("./business/BookingsDesk.tsx", import.meta.url), "utf8");

const business = readFileSync(new URL("./BusinessWorkspace.tsx", import.meta.url), "utf8");

describe("Health Cover at the Postal Counter — IPPB-resource infographic", () => {
  it("mounts the guide inside the IPPB file in Business — all health content lives there", () => {
    expect(business).toContain('import IppbDesk from "./business/IppbDesk"');
    expect(business).toContain('{ id: "ippb", label: "IPPB Health Cover"');
    expect(business).toContain('{feature === "ippb" && <IppbDesk onBack={() => setFeature("home")} />}');
    expect(ippb).toContain("<HealthCoverGuide />");
    expect(ippb).toContain("India Post Payments Bank");
    // Health content stays out of the booking desk — each file keeps its purpose.
    expect(bookingDesk).not.toContain("HealthCoverGuide");
  });

  it("arranges the schemes as expandable rows — no card grid, each explains itself", () => {
    // The card grid era is over: names only, tap to unfold everything.
    expect(guide).toContain("The schemes");
    expect(guide).toContain("tap a name — it explains itself");
    expect(guide).toContain("openScheme");
    expect(guide).toContain("aria-expanded");
    expect(guide).not.toContain("The plan shelf");
    expect(guide).not.toContain("dak-lift overflow-hidden p-0");
    // Shared mechanics folded into their own expandable topics.
    expect(guide).toContain("How the cover works");
    expect(guide).toContain("TopicRow");
    expect(guide).toContain("shared by every scheme — tap to unfold");
  });

  it("shows the shelf IPPB actually offers — plans, partners and price anchors", () => {
    expect(guide).toContain("Health Cover at the Postal Counter");
    expect(guide).toContain("The 30-second idea");
    // Niva Bupa Super Top-Up — the ₹899 anchor over a ₹2 lakh deductible.
    expect(guide).toContain("Super Top-Up");
    expect(guide).toContain("Niva Bupa");
    expect(guide).toContain("₹899");
    expect(guide).toContain("₹1,399");
    expect(guide).toContain("₹1,799");
    expect(guide).toContain("₹15 lakh");
    expect(guide).toContain("₹2 lakh deductible");
    // Tata AIG Medicare — restore benefit and the 36-month PED wait.
    expect(guide).toContain("Medicare");
    expect(guide).toContain("Tata AIG");
    expect(guide).toContain("100% Restore Benefit");
    expect(guide).toContain("36-month wait");
    // Personal accident and the Shramik scheme — the counter's own covers.
    expect(guide).toContain("Personal Accident");
    expect(guide).toContain("₹549");
    expect(guide).toContain("₹749");
    expect(guide).toContain("Shramik Suraksha");
    expect(guide).toContain("₹289");
    expect(guide).toContain("₹499");
  });

  it("carries a calculation option inside each scheme — no separate calculator", () => {
    // Super Top-Up: enter the bill, see the deductible split.
    expect(guide).toContain("Calculate — what a claim pays");
    expect(guide).toContain("SuperTopUpCalc");
    expect(guide).toContain("DEDUCTIBLE");
    expect(guide).toContain("TOPUP_COVER");
    // Medicare: pick the sum insured, watch the restore refill.
    expect(guide).toContain("Calculate — the 100% Restore refill");
    expect(guide).toContain("MedicareCalc");
    expect(guide).toContain("sum insured");
    // Personal Accident: pick the lump sum, see the per-day price.
    expect(guide).toContain("Calculate — pick your lump sum");
    expect(guide).toContain("AccidentCalc");
    // Shramik: the worker's price.
    expect(guide).toContain("Calculate — the worker&apos;s price");
    expect(guide).toContain("ShramikCalc");
    // Rich, colourful, digital: the calcs live on tinted panels with bars.
    expect(guide).toContain("bg-gradient-to-r from-amber-500 to-orange-600");
    expect(guide).toContain("bg-gradient-to-r from-emerald-500 to-teal-500");
    // No standalone calculator page or section anywhere.
    expect(guide).not.toContain("Premium calculator");
  });

  it("carries the full infographic body — steps, spectrum, deductible, claims", () => {
    expect(guide).toContain("How it works — the four steps");
    expect(guide).toContain("What the cover pays");
    expect(guide).toContain("Day-care procedures");
    expect(guide).toContain("AYUSH");
    expect(guide).toContain("Tele-consultation");
    expect(guide).toContain("Preventive check-ups");
    expect(guide).toContain("The deductible picture");
    expect(guide).toContain("Claims — the two doors");
    expect(guide).toContain("Cashless");
    expect(guide).toContain("Reimbursement");
    // Colourful, content-rich: the hero and the shelf use gradients.
    expect(guide).toContain("bg-gradient-to-br");
    expect(guide).toContain("dak-glow");
  });

  it("explains the model correctly in our own words — IPPB never underwrites", () => {
    // The core teaching point: payments bank + corporate agent = distribution only.
    expect(guide).toContain("payments bank");
    expect(guide).toContain("never writes insurance");
    expect(guide).toContain("corporate-agent licence");
    expect(guide).toContain("IRDAI");
    expect(guide).toContain("Bajaj Allianz");
    // Deductible logic is taught with a worked picture.
    expect(guide).toContain("wakes up after your deductible");
    // Waiting-period truths, including the IRDAI cap.
    expect(guide).toContain("3 years");
    // Tax benefit stated.
    expect(guide).toContain("Section 80D");
  });

  it("offers expanded study and keeps our signature honesty and exam corners", () => {
    expect(guide).toContain("StudyExpand");
    expect(guide).toContain("Payments bank vs a full bank");
    expect(guide).toContain("The corporate-agent licence — who promises what");
    expect(guide).toContain("Deductible math, worked out");
    expect(guide).toContain("Tax: Section 80D");
    expect(guide).toContain("Honest corner — read before you buy");
    expect(guide).toContain("bridge, not the promise");
    expect(guide).toContain("Exam corner — rapid-fire facts");
    // The social-security strip and the verify footer.
    expect(guide).toContain("PMJJBY");
    expect(guide).toContain("PMSBY");
    expect(guide).toContain("verify current");
    expect(guide).toContain("ippbonline.bank.in/web/ippb/health-insurance");
  });

  it("keeps the guide our own summary — sells nothing and says so", () => {
    expect(guide).toContain("not a policy document");
    expect(guide).toContain("sells you nothing");
    expect(guide).toContain("orientation");
  });
});
