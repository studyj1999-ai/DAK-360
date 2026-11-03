import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const advisor = readFileSync(new URL("./PostalAdvisoryIntelligence.tsx", import.meta.url), "utf8");
const booking = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");
const rates = readFileSync(new URL("../../data/currentSchemeRates.ts", import.meta.url), "utf8");

describe("restored Advisor and current-rate journey", () => {
  it("shows ranked suitable schemes with one clear headline figure before any detail", () => {
    expect(advisor).toContain("Recommended for this customer");
    expect(advisor).toContain("BEST FIT");
    expect(advisor).toContain("Other matching schemes");
    expect(advisor).toContain("How to open the discussion");
    expect(advisor).toContain("buildAdvisorSchemeComparisons");
  });

  it("keeps the Booking post-office search off the rate page and calculates rates in-app", () => {
    // The rate page is a pure calculator now — the post-office lookup moved
    // to the Send Desk, so pricing leads and the office finder only tells
    // you where to go once the item is cleared to post.
    expect(booking).not.toContain("PostOfficeLookup");
    expect(booking).toContain("quoteBooking");
    expect(booking).toContain("the rate appears here instantly");
    const sendDesk = readFileSync(new URL("./business/SendDesk.tsx", import.meta.url), "utf8");
    expect(sendDesk.indexOf("Find post office")).toBeGreaterThan(sendDesk.indexOf("<SendChecker />"));
    expect(sendDesk).toContain("Cleared to send? Find your post office");
  });

  it("records the current rate window and explicit next-period start", () => {
    expect(rates).toContain('effectiveTo: "2026-12-31"');
    expect(rates).toContain('nextPeriodStarts: "2027-01-01"');
  });
});
