import { describe, expect, it } from "vitest";
import {
  quoteBooking,
  quoteEMO,
  volumetricWeightKg,
  billableWeight,
  PARCEL_SLABS,
  SPEED_PARCEL_SLABS,
  DESTINATION_BANDS,
  EMO_MAX_AMOUNT,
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

describe("bookingRates — eMO money transfer commission", () => {
  it("charges ₹1 per ₹20 or part thereof", () => {
    expect(quoteEMO(20)).toMatchObject({ valid: true, units: 1, commission: 1, total: 21 });
    expect(quoteEMO(100)).toMatchObject({ valid: true, units: 5, commission: 5, total: 105 });
    expect(quoteEMO(21)).toMatchObject({ valid: true, units: 2, commission: 2, total: 23 });
    expect(quoteEMO(501)).toMatchObject({ valid: true, units: 26, commission: 26, total: 527 });
  });

  it("caps a single eMO at ₹5,000 and points to iMO above it", () => {
    const over = quoteEMO(EMO_MAX_AMOUNT + 1);
    expect(over.valid).toBe(false);
    expect(over.warnings.join(" ")).toContain("iMO");
    const edge = quoteEMO(EMO_MAX_AMOUNT);
    expect(edge.valid).toBe(true);
    expect(edge.commission).toBe(250);
    expect(edge.total).toBe(5250);
  });

  it("returns an entry quote for invalid amounts", () => {
    const empty = quoteEMO(0);
    expect(empty.valid).toBe(false);
    expect(empty.commission).toBe(0);
    expect(quoteEMO(-100).valid).toBe(false);
  });
});

describe("bookingRates — volumetric weight engine", () => {
  it("computes box volume as L × B × H ÷ 6000", () => {
    expect(volumetricWeightKg({ shape: "box", lengthCm: 40, breadthCm: 30, heightCm: 20 }).volumetricKg).toBe(4);
    expect(volumetricWeightKg({ shape: "box", lengthCm: 60, breadthCm: 40, heightCm: 50 }).volumetricKg).toBe(20);
    expect(volumetricWeightKg({ shape: "box", lengthCm: 100, breadthCm: 60, heightCm: 60 }).volumetricKg).toBe(60);
  });

  it("computes cylindrical roll volume as π × (D/2)² × H ÷ 6000", () => {
    // π × 5² × 60 ÷ 6000 = 0.785... → 0.79 kg rounded to 2 places
    expect(volumetricWeightKg({ shape: "roll", diameterCm: 10, heightCm: 60 }).volumetricKg).toBeCloseTo(0.79, 2);
  });

  it("asks for dimensions when anything is missing", () => {
    expect(volumetricWeightKg({ shape: "box", lengthCm: 40 }).volumetricKg).toBeNull();
    expect(volumetricWeightKg({ shape: "roll", diameterCm: 10 }).volumetricKg).toBeNull();
  });

  it("bills on the higher of gross and volumetric weight", () => {
    // 2 kg gross vs 4 kg volumetric → volumetric wins
    const volWins = billableWeight(2000, 4);
    expect(volWins?.basis).toBe("volumetric");
    expect(volWins?.billableGrams).toBe(4000);
    // 5 kg gross vs 4 kg volumetric → gross wins
    const grossWins = billableWeight(5000, 4);
    expect(grossWins?.basis).toBe("gross");
    expect(grossWins?.billableGrams).toBe(5000);
    // no volumetric data → gross passes through
    const noVol = billableWeight(1500, null);
    expect(noVol?.basis).toBe("gross");
    expect(noVol?.billableGrams).toBe(1500);
  });

  it("rejects invalid gross weight", () => {
    expect(billableWeight(0, 4)).toBeNull();
    expect(billableWeight(-5, 4)).toBeNull();
  });

  it("feeds the billable weight into the parcel quote", () => {
    // 1 kg gross, 40×30×20 cm box → 4 kg volumetric → billed on 4 kg other-states
    const b = billableWeight(1000, 4)!;
    const q = quoteBooking({ service: "parcel", weightGrams: b.billableGrams, band: "other-states" });
    // 4000 g falls in the 3001–4000 g slab
    expect(q?.baseAmount).toBe(420);
    expect(q?.slabLabel).toContain("3001");
  });

  it("warns about oversized dimensions", () => {
    expect(volumetricWeightKg({ shape: "box", lengthCm: 120, breadthCm: 30, heightCm: 20 }).warnings.length).toBeGreaterThan(0);
    expect(volumetricWeightKg({ shape: "roll", diameterCm: 30, heightCm: 120 }).warnings.length).toBeGreaterThan(0);
  });
});
