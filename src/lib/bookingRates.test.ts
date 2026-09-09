import { describe, expect, it } from "vitest";
import {
  quoteBooking,
  PARCEL_SLABS,
  SPEED_PARCEL_SLABS,
  DESTINATION_BANDS,
  type DestinationBand,
} from "./bookingRates";

describe("bookingRates — basic article tariff", () => {
  it("prices letters in exact 20 g steps", () => {
    expect(quoteBooking({ service: "letter", weightGrams: 20 })?.baseAmount).toBe(5);
    expect(quoteBooking({ service: "letter", weightGrams: 21 })?.baseAmount).toBe(10);
    expect(quoteBooking({ service: "letter", weightGrams: 45 })?.baseAmount).toBe(15);
    expect(quoteBooking({ service: "letter", weightGrams: 100 })?.baseAmount).toBe(25);
  });

  it("prices book post in exact 50 g steps", () => {
    expect(quoteBooking({ service: "book-post", weightGrams: 50 })?.baseAmount).toBe(4);
    expect(quoteBooking({ service: "book-post", weightGrams: 51 })?.baseAmount).toBe(7);
    expect(quoteBooking({ service: "book-post", weightGrams: 120 })?.baseAmount).toBe(10);
  });

  it("prices letter cards, post cards and Gyan Post from the flat tables", () => {
    expect(quoteBooking({ service: "letter-card", weightGrams: 10 })?.baseAmount).toBe(2.5);
    expect(quoteBooking({ service: "postcard", weightGrams: 10 })?.baseAmount).toBe(0.5);
    expect(quoteBooking({ service: "gyan-post", weightGrams: 300 })?.baseAmount).toBe(20);
    expect(quoteBooking({ service: "gyan-post", weightGrams: 301 })?.baseAmount).toBe(25);
    expect(quoteBooking({ service: "gyan-post", weightGrams: 501 })?.warnings.length).toBeGreaterThan(0);
  });

  it("rejects invalid weight", () => {
    expect(quoteBooking({ service: "letter", weightGrams: 0 })).toBeNull();
    expect(quoteBooking({ service: "letter", weightGrams: -5 })).toBeNull();
  });
});

describe("bookingRates — Speed Post document", () => {
  it("uses the verified opening slab for up to 50 g", () => {
    const local = quoteBooking({ service: "speed-document", weightGrams: 50, localDelivery: true });
    const country = quoteBooking({ service: "speed-document", weightGrams: 50, localDelivery: false });
    expect(local?.baseAmount).toBe(19);
    expect(country?.baseAmount).toBe(47);
    expect(local?.gstRate).toBe(0.18);
    expect(local?.totalWithGst).toBe(22.42);
  });

  it("does not invent document rates above 50 g", () => {
    const q = quoteBooking({ service: "speed-document", weightGrams: 200 });
    expect(q?.baseAmount).toBe(0);
    expect(q?.warnings.join(" ")).toContain("full official document slab table");
  });
});

describe("bookingRates — retail parcel tariff (effective 01.08.2026)", () => {
  const band = (b: DestinationBand) => b;

  it("matches the published India Post Parcel slab cells", () => {
    expect(quoteBooking({ service: "parcel", weightGrams: 500, band: band("local") })?.baseAmount).toBe(28);
    expect(quoteBooking({ service: "parcel", weightGrams: 750, band: band("within-state") })?.baseAmount).toBe(91);
    expect(quoteBooking({ service: "parcel", weightGrams: 2000, band: band("other-states") })?.baseAmount).toBe(239);
    expect(quoteBooking({ service: "parcel", weightGrams: 2500, band: band("zone-metro") })?.baseAmount).toBe(277);
  });

  it("extends past 5 kg with the additional-per-kg rate", () => {
    expect(quoteBooking({ service: "parcel", weightGrams: 6000, band: band("zone-metro") })?.baseAmount).toBe(490);
    expect(quoteBooking({ service: "parcel", weightGrams: 7000, band: band("local") })?.baseAmount).toBe(234);
    expect(quoteBooking({ service: "parcel", weightGrams: 35000, band: band("local") })?.baseAmount).toBe(1074);
  });

  it("caps at 35 kg and states GST separately", () => {
    const over = quoteBooking({ service: "parcel", weightGrams: 36000, band: band("local") });
    expect(over?.warnings.join(" ")).toContain("35 kg");
    const q = quoteBooking({ service: "parcel", weightGrams: 500, band: band("local") });
    expect(q?.gstAmount).toBe(5.04);
    expect(q?.totalWithGst).toBe(33.04);
  });

  it("requires a destination band for the parcel family", () => {
    expect(quoteBooking({ service: "parcel", weightGrams: 500 })).toBeNull();
  });
});

describe("bookingRates — Speed Post parcel tariff", () => {
  it("matches the published Speed Post Parcel slab cells", () => {
    expect(quoteBooking({ service: "speed-parcel", weightGrams: 500, band: "local" })?.baseAmount).toBe(28);
    expect(quoteBooking({ service: "speed-parcel", weightGrams: 1000, band: "other-states" })?.baseAmount).toBe(143);
    expect(quoteBooking({ service: "speed-parcel", weightGrams: 2500, band: "other-states" })?.baseAmount).toBe(450);
    expect(quoteBooking({ service: "speed-parcel", weightGrams: 1500, band: "zone-metro" })?.baseAmount).toBe(182);
  });

  it("adds Proof of Delivery ₹10 on request and taxes it", () => {
    const withPod = quoteBooking({ service: "speed-parcel", weightGrams: 500, band: "local", withPod: true });
    expect(withPod?.podFee).toBe(10);
    expect(withPod?.baseAmount).toBe(28);
    expect(withPod?.totalWithGst).toBe(44.84);
    const withoutPod = quoteBooking({ service: "speed-parcel", weightGrams: 500, band: "local" });
    expect(withoutPod?.podFee).toBeNull();
    expect(withoutPod?.totalWithGst).toBe(33.04);
  });

  it("carries four destination bands and seven published slabs", () => {
    expect(DESTINATION_BANDS.length).toBe(4);
    expect(PARCEL_SLABS.length).toBe(7);
    expect(SPEED_PARCEL_SLABS.length).toBe(7);
  });
});
