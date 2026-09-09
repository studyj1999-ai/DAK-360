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

  it("keeps the main Booking post-office search above service selection and calculates rates in-app", () => {
    expect(booking.indexOf("Find Post Office")).toBeGreaterThan(0);
    expect(booking.indexOf("Find Post Office")).toBeLessThan(booking.indexOf("BOOKING_SERVICES_META.map"));
    expect(booking).toContain("Search a PIN or place before entering booking details");
    expect(booking).toContain("quoteBooking");
    expect(booking).toContain("the rate appears here instantly");
  });

  it("records the current rate window and explicit next-period start", () => {
    expect(rates).toContain('effectiveTo: "2026-09-30"');
    expect(rates).toContain('nextPeriodStarts: "2026-10-01"');
  });
});
