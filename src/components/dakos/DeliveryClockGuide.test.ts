import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const clock = readFileSync(new URL("./DeliveryClockGuide.tsx", import.meta.url), "utf8");

describe("Delivery Clock — the 24/48 hour guaranteed Speed Post briefing", () => {
  it("presents the three premium tiers with their promises", () => {
    expect(clock).toContain('"24 Speed Post"');
    expect(clock).toContain("24 Speed Post Parcel");
    expect(clock).toContain('"48 Speed Post"');
    expect(clock).toContain("D+1");
    expect(clock).toContain("D+2");
    // Sunday delivery in the metros — the premium-clock distinction.
    expect(clock).toContain("Sundays");
  });

  it("names the six metros and the 4 PM cut-off exactly", () => {
    for (const city of ["New Delhi", "Mumbai", "Bengaluru", "Chennai", "Kolkata", "Hyderabad"]) {
      expect(clock).toContain(city);
    }
    expect(clock).toContain("4 PM");
    // The guarantee runs metro-to-metro — all pin codes of the six cities.
    expect(clock).toContain("metro-to-metro");
  });

  it("carries the money-back promise with its 7-day claim window", () => {
    expect(clock).toContain("full postage");
    expect(clock).toContain("within 7 days");
    expect(clock).toContain("money-back");
  });

  it("carries the retail price ladder with the notified anchors", () => {
    expect(clock).toContain("₹38");
    expect(clock).toContain("₹94");
    expect(clock).toContain("₹61");
    expect(clock).toContain("₹140");
    expect(clock).toContain("S.O. 4241(E)");
    expect(clock).toContain("1 August 2026");
    // GST extra — the honest arithmetic.
    expect(clock).toContain("GST extra");
  });

  it("teaches the first-ever document vs parcel definition", () => {
    expect(clock).toContain("420 × 297 × 24 mm");
    expect(clock).toContain("500 g");
    expect(clock).toContain("Rakhi envelopes");
    expect(clock).toContain("document lane");
    expect(clock).toContain("parcel lane");
  });

  it("keeps the honest corner and the exam corner", () => {
    expect(clock).toContain("Honest corner");
    expect(clock).toContain("indicative");
    expect(clock).toContain("Gazette");
    expect(clock).toContain("Exam corner");
    expect(clock).toContain("17 March 2026");
    expect(clock).toContain("Scindia");
  });

  it("stays original — verify line and portal hand-off, no copied-page feel", () => {
    expect(clock).toContain("Our own summary for orientation");
    expect(clock).toContain("indiapost.gov.in");
    // Points back at the Academy drills, like every counter guide.
    expect(clock).toContain("Academy exam practice");
  });
});
