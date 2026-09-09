import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");

describe("Booking Rate Finder — in-app calculator", () => {
  it("calculates the verified tariff inside the app instead of redirecting to an official calculator", () => {
    expect(source).toContain("quoteBooking");
    expect(source).toContain("the verified current tariff is");
    expect(source).toContain("no external page needed");
    // The primary action must never be a redirect to the official calculator:
    expect(source).not.toContain("window.open");
    expect(source).not.toContain("calculate-postage");
    expect(source).not.toContain("Check official current rate");
  });

  it("keeps compact article choices with weight chips and the live result card", () => {
    expect(source).toContain("grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6");
    expect(source).toContain("Weight (grams)");
    expect(source).toContain("weightChips");
    expect(source).toContain("verified tariff");
    expect(source).toContain("indicative payable");
  });

  it("offers the official destination bands for the parcel family", () => {
    expect(source).toContain("DestinationBand");
    expect(source).toContain("DESTINATION_BANDS");
    expect(source).toContain("DESTINATION_BANDS.map");
    expect(source).toContain("Local");
  });

  it("shows how every number was produced — method note, effective note and warnings", () => {
    expect(source).toContain("quote.methodNote");
    expect(source).toContain("quote.effectiveNote");
    expect(source).toContain("quote.warnings");
    expect(source).toContain("S.O. 4241(E)");
  });

  it("keeps official pages as secondary reference links, never as the primary action", () => {
    expect(source).toContain("Reference sources");
    expect(source).toContain("domestictariff");
    expect(source).toContain("text-primary hover:underline");
  });

  it("offers the detailed PIN or place lookup without using it to infer a tariff", () => {
    expect(source).toContain("PostOfficeLookup");
    expect(source).toContain("Find post office");
    expect(source).toContain("does not set a tariff zone or rate");
  });
});
