import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./BookingRateFinder.tsx", import.meta.url), "utf8");

describe("Article & Booking desk — in-app calculators, one per booking type", () => {
  it("calculates the verified tariff inside the app instead of redirecting to an official calculator", () => {
    expect(source).toContain("quoteBooking");
    expect(source).toContain("the verified current tariff is");
    // The primary action must never be a redirect to the official calculator:
    expect(source).not.toContain("window.open");
    expect(source).not.toContain("calculate-postage");
    expect(source).not.toContain("Check official current rate");
  });

  it("presents booking types as expandable rows — the rate finder inside each", () => {
    expect(source).toContain("DESK_ROWS");
    expect(source).toContain("BookingTypePanel");
    expect(source).toContain("aria-expanded");
    expect(source).toContain("Weight (grams)");
    expect(source).toContain("weightChips");
    expect(source).toContain("verified tariff");
    expect(source).toContain("indicative payable");
    // The flat classics carry their price on the spine and in the panel.
    expect(source).toContain("Letter Card");
    expect(source).toContain("Post Card");
    expect(source).toContain("one flat price");
  });

  it("keeps the item list and prohibited list inside the same section", () => {
    expect(source).toContain('<SendChecker />');
    expect(source).toContain("What can you post?");
    expect(source).toContain("the item list & the prohibited list");
    // The Send Checker focus jump lives in the desk.
    expect(source).toContain('focus?: "types" | "items"');
    expect(source).toContain("scrollIntoView");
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

describe("Article & Booking desk — money transfer, volumetric weight & international 2026", () => {
  it("prices eMO money transfer in-app with the ₹1-per-₹20 commission", () => {
    expect(source).toContain("quoteEMO");
    expect(source).toContain("eMO rate calculator");
    expect(source).toContain("₹1 per ₹20 or part");
    expect(source).toContain("EMO_AMOUNT_CHIPS");
  });

  it("keeps eMO capped at ₹5,000 and offers iMO as the larger-amount route", () => {
    expect(source).toContain("EMO_MAX_AMOUNT");
    expect(source).toContain("IMO_MIN_AMOUNT");
    expect(source).toContain("IMO_MAX_AMOUNT");
    expect(source).toContain("iMO covers");
  });

  it("computes volumetric weight for boxes and cylindrical rolls", () => {
    expect(source).toContain("volumetricWeightKg");
    expect(source).toContain("billableWeight");
    expect(source).toContain("Box / cuboid");
    expect(source).toContain("Cylindrical roll");
    expect(source).toContain("VOLUMETRIC_DIVISOR");
  });

  it("bills on the higher weight and says so on the quote", () => {
    expect(source).toContain("billable.billableGrams");
    expect(source).toContain("Quote uses the billable weight");
    expect(source).toContain("higher");
  });

  it("shows the 1 January 2026 international rationalization with live vs withdrawn services", () => {
    expect(source).toContain("Sending abroad");
    expect(source).toContain("INTL_LIVE_SERVICES");
    expect(source).toContain("INTL_DISCONTINUED_SERVICES");
    expect(source).toContain("International EMS / Speed Post");
    expect(source).toContain("Registered Small Packets");
    expect(source).toContain("Rationalization of International Letter Mail Services");
    expect(source).toContain("international-services");
  });
});
