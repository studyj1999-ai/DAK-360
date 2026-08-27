import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const advisor = readFileSync(new URL("./PostalAdvisoryIntelligence.tsx", import.meta.url), "utf8");
const booking = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");
const rates = readFileSync(new URL("../../data/currentSchemeRates.ts", import.meta.url), "utf8");

describe("restored Advisor and current-rate journey", () => {
  it("renders automatic multiple suitable schemes and direct selection controls before the one-scheme detail", () => {
    expect(advisor).toContain("Suitable schemes for this profile");
    expect(advisor).toContain("AUTO-UPDATED");
    expect(advisor).toContain("Scheme comparison");
    expect(advisor).toContain("Tap any scheme tab above to include or remove it");
    expect(advisor).toContain("Open one suitable scheme detail");
  });

  it("keeps the main Booking post-office search above service selection", () => {
    expect(booking.indexOf("Find Post Office")).toBeLessThan(booking.indexOf("BOOKING_SERVICES.map"));
    expect(booking).toContain("Search a PIN or place before entering booking details.");
  });

  it("records the current rate window and explicit next-period start", () => {
    expect(rates).toContain('effectiveTo: "2026-09-30"');
    expect(rates).toContain('nextPeriodStarts: "2026-10-01"');
  });
});
