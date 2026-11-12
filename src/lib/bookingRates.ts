/* ─────────────────────────────────────────────────────────────────────
 * bookingRates.ts — India Post domestic tariff engine (verified source)
 *
 * All rates come from the first-party pages harvested from the official
 * website (indiapost.gov.in, pages last updated 30.10.2026, retrieved
 * 12 November 2026):
 *   · Domestic Tariff page (letters, cards, book post, periodicals,
 *     newspapers, Gyan Post, supplementary fees)
 *   · India Post Parcel (Retail) — effective 01.08.2026 (S.O. 4241(E))
 *   · Speed Post Parcel (Retail & Contractual) — effective 01.08.2026
 *   · Speed Post Document — full 3-slab × 6-band tariff structure
 *   · Money Remittance Services — Domestic Money Order provisions
 * Every quote returns its own method note, source and effective date.
 * ───────────────────────────────────────────────────────────────────── */

export type BookingServiceId =
  | "letter"
  | "letter-card"
  | "postcard"
  | "book-post"
  | "gyan-post"
  | "parcel"
  | "speed-document"
  | "speed-parcel";

export type DestinationBand = "local" | "within-state" | "zone-metro" | "other-states";

export const DESTINATION_BANDS: Array<{
  id: DestinationBand;
  label: string;
  hint: string;
}> = [
  { id: "local", label: "Local", hint: "Within the same city / town" },
  { id: "within-state", label: "Within State", hint: "Origin and destination in the same state" },
  { id: "zone-metro", label: "Zone / Metro", hint: "Same postal zone or a metro destination" },
  { id: "other-states", label: "Other States", hint: "Any other state across India" },
];

export const GST_RATE = 0.18;
export const SPEED_POD_FEE = 10;

const DOMESTIC_TARIFF_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/domestictariff";
const PARCEL_RETAIL_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/indiapostparcel";
const SPEED_POST_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/premiumservices/speedpostparcel";
const SPEED_DOC_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/premiumservices/speedpost";

/* ── Retail parcel tariff slabs — effective 01.08.2026 ──
 * columns: Local · Within State · Zone / Metro · Other States (₹) */

export interface ParcelSlab {
  maxGrams: number;
  label: string;
  local: number;
  withinState: number;
  zoneMetro: number;
  otherStates: number;
}

export const PARCEL_SLABS: ParcelSlab[] = [
  { maxGrams: 500, label: "Up to 500 g", local: 28, withinState: 65, zoneMetro: 70, otherStates: 72 },
  { maxGrams: 1000, label: "501–1000 g", local: 48, withinState: 91, zoneMetro: 106, otherStates: 114 },
  { maxGrams: 1500, label: "1001–1500 g", local: 60, withinState: 117, zoneMetro: 142, otherStates: 171 },
  { maxGrams: 2000, label: "1501–2000 g", local: 87, withinState: 160, zoneMetro: 198, otherStates: 239 },
  { maxGrams: 3000, label: "2001–3000 g", local: 116, withinState: 219, zoneMetro: 277, otherStates: 337 },
  { maxGrams: 4000, label: "3001–4000 g", local: 145, withinState: 268, zoneMetro: 344, otherStates: 420 },
  { maxGrams: 5000, label: "4001–5000 g", local: 174, withinState: 324, zoneMetro: 420, otherStates: 515 },
];

export const PARCEL_ADDL_PER_KG: Record<DestinationBand, number> = {
  local: 30,
  "within-state": 50,
  "zone-metro": 70,
  "other-states": 90,
};
export const SPEED_PARCEL_ADDL_PER_KG: Record<DestinationBand, number> = {
  local: 35,
  "within-state": 60,
  "zone-metro": 95,
  "other-states": 120,
};

export const SPEED_PARCEL_SLABS: ParcelSlab[] = [
  { maxGrams: 500, label: "Up to 500 g", local: 28, withinState: 76, zoneMetro: 82, otherStates: 90 },
  { maxGrams: 1000, label: "501–1000 g", local: 48, withinState: 101, zoneMetro: 137, otherStates: 143 },
  { maxGrams: 1500, label: "1001–1500 g", local: 60, withinState: 130, zoneMetro: 182, otherStates: 228 },
  { maxGrams: 2000, label: "1501–2000 g", local: 87, withinState: 178, zoneMetro: 254, otherStates: 319 },
  { maxGrams: 3000, label: "2001–3000 g", local: 116, withinState: 243, zoneMetro: 355, otherStates: 450 },
  { maxGrams: 4000, label: "3001–4000 g", local: 145, withinState: 298, zoneMetro: 441, otherStates: 560 },
  { maxGrams: 5000, label: "4001–5000 g", local: 174, withinState: 361, zoneMetro: 539, otherStates: 686 },
];

export const PARCEL_MAX_GRAMS = 35000;        // 35 kg gross/volumetric cap
export const SPEED_DOC_MAX_GRAMS = 500;       // documents up to 500 g
export const GYAN_POST_MAX_GRAMS = 5000;      // Gyan Post bookable up to 5 kg (min 300 g)
export const GYAN_POST_MIN_GRAMS = 300;       // minimum booking weight
export const SPEED_REGISTRATION_FEE = 5;      // Registration VAS per Speed Post item (Document/Parcel)
export const SPEED_OTP_DELIVERY_FEE = 5;      // OTP-based delivery VAS per Speed Post item

/* ── Gyan Post slabs — Domestic Tariff page (rates exclusive of taxes) ── */
export const GYAN_POST_SLABS: Array<{ maxGrams: number; label: string; rate: number }> = [
  { maxGrams: 300, label: "Up to 300 g", rate: 20 },
  { maxGrams: 500, label: "301–500 g", rate: 25 },
  { maxGrams: 1000, label: "501–1000 g", rate: 35 },
  { maxGrams: 2000, label: "1001–2000 g", rate: 50 },
  { maxGrams: 3000, label: "2001–3000 g", rate: 65 },
  { maxGrams: 4000, label: "3001–4000 g", rate: 80 },
  { maxGrams: 5000, label: "4001–5000 g", rate: 100 },
];

/* ── Speed Post Document tariff — official Tariff Structure table ──
 * rows: weight bands · columns: Local, Up to 200 km, 201–500 km,
 * 501–1000 km, 1001–2000 km, Above 2000 km (₹, GST extra) */
export type SpeedDocBand = "local" | "upto-200km" | "201-500km" | "501-1000km" | "1001-2000km" | "above-2000km";

export interface SpeedDocSlab {
  maxGrams: number;
  label: string;
  rates: Record<SpeedDocBand, number>;
}

export const SPEED_DOC_SLABS: SpeedDocSlab[] = [
  { maxGrams: 50, label: "Up to 50 g", rates: { local: 19, "upto-200km": 47, "201-500km": 47, "501-1000km": 47, "1001-2000km": 47, "above-2000km": 47 } },
  { maxGrams: 250, label: "51–250 g", rates: { local: 24, "upto-200km": 59, "201-500km": 63, "501-1000km": 68, "1001-2000km": 72, "above-2000km": 77 } },
  { maxGrams: 500, label: "251–500 g", rates: { local: 28, "upto-200km": 70, "201-500km": 75, "501-1000km": 82, "1001-2000km": 86, "above-2000km": 93 } },
];

export const SPEED_DOC_BANDS: Array<{ id: SpeedDocBand; label: string }> = [
  { id: "local", label: "Local" },
  { id: "upto-200km", label: "Up to 200 km" },
  { id: "201-500km", label: "201–500 km" },
  { id: "501-1000km", label: "501–1000 km" },
  { id: "1001-2000km", label: "1001–2000 km" },
  { id: "above-2000km", label: "Above 2000 km" },
];

/* ── Speed Post Parcel — Contractual tariff (effective 01.08.2026) ── */
export const SPEED_PARCEL_CONTRACT_SLABS: ParcelSlab[] = [
  { maxGrams: 500, label: "Up to 500 g", local: 28, withinState: 36, zoneMetro: 40, otherStates: 47 },
  { maxGrams: 1000, label: "501–1000 g", local: 31, withinState: 49, zoneMetro: 65, otherStates: 71 },
  { maxGrams: 1500, label: "1001–1500 g", local: 36, withinState: 64, zoneMetro: 110, otherStates: 150 },
  { maxGrams: 2000, label: "1501–2000 g", local: 45, withinState: 89, zoneMetro: 140, otherStates: 190 },
  { maxGrams: 3000, label: "2001–3000 g", local: 57, withinState: 111, zoneMetro: 190, otherStates: 250 },
  { maxGrams: 4000, label: "3001–4000 g", local: 69, withinState: 133, zoneMetro: 235, otherStates: 305 },
  { maxGrams: 5000, label: "4001–5000 g", local: 81, withinState: 156, zoneMetro: 275, otherStates: 350 },
];
export const SPEED_PARCEL_CONTRACT_ADDL_PER_KG: Record<DestinationBand, number> = {
  local: 15,
  "within-state": 25,
  "zone-metro": 60,
  "other-states": 65,
};

/* ── India Post Parcel Last Mile (effective 01.08.2026) ── */
export const PARCEL_LAST_MILE_RATES = [
  { label: "Up to 2000 g", deliveryOffice: 15, parcelHub: 20 },
  { label: "2001–5000 g", deliveryOffice: 22, parcelHub: 35 },
];

/* ── Service standards for delivery (booking → delivery) — official
 * product pages, indiapost.gov.in (India Post Parcel / Speed Post Parcel) ── */

export interface ServiceStandardRow {
  category: string;
  time: string;
}

export const PARCEL_SERVICE_STANDARDS: {
  title: string;
  rows: ServiceStandardRow[];
  branchOfficeNote: string;
  localMeans: string[];
} = {
  title: "Service Standards for Delivery (Booking to Delivery)",
  rows: [
    { category: "Local *", time: "1–2 Days" },
    { category: "Metro–Metro", time: "1–3 Days" },
    { category: "State Capital to State Capital", time: "1–4 Days" },
    { category: "Same State", time: "1–4 Days" },
    { category: "Rest of the Country", time: "4–5 Days" },
  ],
  branchOfficeNote:
    "For all categories of parcel, delivery in Branch Offices takes one additional day.",
  localMeans: [
    "Articles booked and to be delivered within identified PIN codes for Metro Cities.",
    "Articles booked and to be delivered within Municipality limits for cities other than Metro cities.",
    "Articles booked and to be delivered within the same PIN-code delivery jurisdiction for Small Towns (Kasbas) or Mufussil areas having no defined town delivery area.",
  ],
};

/* ── Walk-in customer discounts — daily revenue (official product page) ── */

export const PARCEL_WALKIN_DISCOUNTS: {
  title: string;
  rows: Array<{ daily: string; discount: string }>;
  note: string;
} = {
  title: "Walk-in customer discounts — daily revenue",
  rows: [
    { daily: "₹2,000 – ₹1,00,000", discount: "5%" },
    { daily: "Above ₹1,00,000", discount: "10%" },
  ],
  note: "Applicable with the same sender’s address, irrespective of the number of bookings in a day.",
};

/* ── Contractual discount structure — effective 01.08.2026 ── */

export const PARCEL_CONTRACT_DISCOUNTS: {
  title: string;
  rows: Array<{ monthly: string; credit: string; advance: string }>;
  note: string;
} = {
  title: "Contractual discount structure (effective 01.08.2026)",
  rows: [
    { monthly: "₹50,000 – ₹5,00,000", credit: "5%", advance: "7%" },
    { monthly: "₹5,00,001 – ₹25,00,000", credit: "7%", advance: "9%" },
    { monthly: "₹25,00,001 – ₹1,00,00,000", credit: "10%", advance: "12%" },
    { monthly: "₹1,00,00,001 – ₹5,00,00,000", credit: "12%", advance: "14%" },
    { monthly: "₹5,00,00,001 and above", credit: "15%", advance: "17%" },
  ],
  note: "Applicable to contractual customers of India Post Parcel and Speed Post Parcel with effect from 01.08.2026, and subject to review from time to time. GST extra on all parcel tariffs.",
};

/* ── Quote result ── */

export interface BookingQuote {
  service: BookingServiceId;
  baseAmount: number;            // exact verified tariff (slab + step math)
  podFee: number | null;         // Speed Post Proof of Delivery ₹10, when requested
  gstRate: number | null;        // 0.18 where the page states GST; null when unstated
  gstAmount: number | null;      // rounded to the paisa
  totalWithGst: number | null;   // indicative payable with 18% GST
  slabLabel: string;
  methodNote: string;
  referenceUrl: string;
  effectiveNote: string;
  warnings: string[];
}

export interface BookingQuoteInput {
  service: BookingServiceId;
  weightGrams: number;
  band?: DestinationBand;         // required for parcel family
  localDelivery?: boolean;        // speed-document: local vs across the country (legacy)
  speedDocBand?: SpeedDocBand;    // speed-document: distance band (overrides localDelivery)
  withPod?: boolean;              // speed-parcel only
}

/* map band ids to slab table keys */
const BAND_KEY: Record<DestinationBand, "local" | "withinState" | "zoneMetro" | "otherStates"> = {
  local: "local",
  "within-state": "withinState",
  "zone-metro": "zoneMetro",
  "other-states": "otherStates",
};

const round2 = (n: number) => Math.round(n * 100) / 100;

function parcelSlabQuote(
  weight: number,
  band: DestinationBand,
  slabs: ParcelSlab[],
  addlPerKg: Record<DestinationBand, number>
): { amount: number; slabLabel: string; extraKg: number } | null {
  const key = BAND_KEY[band];
  const slab = slabs.find((s) => weight <= s.maxGrams);
  if (slab) return { amount: slab[key], slabLabel: slab.label, extraKg: 0 };

  const last = slabs[slabs.length - 1];
  const extraGrams = weight - last.maxGrams;
  const extraKg = Math.ceil(extraGrams / 1000);
  const amount = last[key] + extraKg * addlPerKg[band];
  const extraLabel = `${last.label} + ${extraKg} × ₹${addlPerKg[band]} per additional kg`;
  return { amount, slabLabel: extraLabel, extraKg };
}

/* ── Main engine ── */

export function quoteBooking(input: BookingQuoteInput): BookingQuote | null {
  const { service } = input;
  const weight = Math.round(input.weightGrams);
  if (!Number.isFinite(weight) || weight <= 0) return null;

  /* Letter — ₹5 up to 20 g, ₹5 per additional 20 g or fraction */
  if (service === "letter") {
    const steps = weight <= 20 ? 1 : 1 + Math.ceil((weight - 20) / 20);
    const amount = steps * 5;
    return {
      service,
      baseAmount: amount,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: weight <= 20 ? "Up to 20 g" : `${steps} × 20 g steps`,
      methodNote:
        weight <= 20
          ? "Letter not exceeding 20 g — flat ₹5 from the Domestic Tariff page."
          : "₹5 for the first 20 g and ₹5 for every further 20 g or fraction thereof.",
      referenceUrl: DOMESTIC_TARIFF_URL,
      effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
      warnings: [],
    };
  }

  /* Letter Card — flat */
  if (service === "letter-card") {
    return {
      service,
      baseAmount: 2.5,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: "Per letter card",
      methodNote: "Letter Card — ₹2.50 each, from the Domestic Tariff page.",
      referenceUrl: DOMESTIC_TARIFF_URL,
      effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
      warnings: [],
    };
  }

  /* Post Card — flat */
  if (service === "postcard") {
    return {
      service,
      baseAmount: 0.5,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: "Per post card",
      methodNote: "Post Card — 50 paise each, from the Domestic Tariff page.",
      referenceUrl: DOMESTIC_TARIFF_URL,
      effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
      warnings: [],
    };
  }

  /* Book Post — ₹4 first 50 g, ₹3 per additional 50 g or fraction */
  if (service === "book-post") {
    const steps = weight <= 50 ? 1 : 1 + Math.ceil((weight - 50) / 50);
    const amount = 4 + (steps - 1) * 3;
    return {
      service,
      baseAmount: amount,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: weight <= 50 ? "First 50 g or fraction" : `${steps} × 50 g steps`,
      methodNote:
        weight <= 50
          ? "Book Post — first fifty grams or fraction thereof, ₹4."
          : "₹4 for the first 50 g and ₹3 for every additional 50 g or fraction thereof.",
      referenceUrl: DOMESTIC_TARIFF_URL,
      effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
      warnings: ["Book packets must be open for inspection at booking; maximum 5 kg."],
    };
  }

  /* Gyan Post — seven slabs to 5 kg, exclusive of taxes */
  if (service === "gyan-post") {
    if (weight > GYAN_POST_MAX_GRAMS) {
      return {
        service,
        baseAmount: 0,
        podFee: null,
        gstRate: null,
        gstAmount: null,
        totalWithGst: null,
        slabLabel: "Over 5 kg",
        methodNote: "Gyan Post can be booked only up to five kilograms.",
        referenceUrl: DOMESTIC_TARIFF_URL,
        effectiveNote: "Domestic Tariff page, reviewed 12 November 2026.",
        warnings: ["The maximum weight for which a packet under Gyan Post may be booked is 5 kg — heavier printed matter travels as India Post Parcel (Retail)."],
      };
    }
    const slab = GYAN_POST_SLABS.find((s) => weight <= s.maxGrams) ?? GYAN_POST_SLABS[GYAN_POST_SLABS.length - 1];
    const belowMin = weight < GYAN_POST_MIN_GRAMS;
    return {
      service,
      baseAmount: slab.rate,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: slab.label,
      methodNote: `Gyan Post ${slab.label} — ₹${slab.rate}, exclusive of applicable taxes.`,
      referenceUrl: DOMESTIC_TARIFF_URL,
      effectiveNote: "Domestic Tariff page, reviewed 12 November 2026.",
      warnings: [
        "Gyan Post rates are stated exclusive of applicable taxes.",
        ...(belowMin ? ["The minimum weight for booking a packet under Gyan Post is 300 grams."] : []),
        "Gyan Post items are trackable, address specific and travel by surface mode.",
      ],
    };
  }

  /* Speed Post Document — official tariff structure (3 slabs × 6 bands) */
  if (service === "speed-document") {
    if (weight > SPEED_DOC_MAX_GRAMS) {
      return {
        service,
        baseAmount: 0,
        podFee: null,
        gstRate: null,
        gstAmount: null,
        totalWithGst: null,
        slabLabel: "Over 500 g",
        methodNote: "Speed Post document items are accepted up to 500 grams.",
        referenceUrl: SPEED_DOC_URL,
        effectiveNote: "Speed Post (Document) Tariff Structure, reviewed 12 November 2026.",
        warnings: ["Maximum weight for a Speed Post document item is 500 g — heavier goods travel as Speed Post Parcel."],
      };
    }
    const bandId = input.speedDocBand ?? (input.localDelivery === false ? "above-2000km" : "local");
    const slab = SPEED_DOC_SLABS.find((s) => weight <= s.maxGrams) ?? SPEED_DOC_SLABS[SPEED_DOC_SLABS.length - 1];
    const amount = slab.rates[bandId];
    const gst = round2(amount * GST_RATE);
    const bandLabel = SPEED_DOC_BANDS.find((b) => b.id === bandId)?.label ?? "Local";
    return {
      service,
      baseAmount: amount,
      podFee: null,
      gstRate: GST_RATE,
      gstAmount: gst,
      totalWithGst: round2(amount + gst),
      slabLabel: `${slab.label} — ${bandLabel}`,
      methodNote: `Speed Post document ${slab.label}, ${bandLabel} — ₹${amount} plus GST as applicable.`,
      referenceUrl: SPEED_DOC_URL,
      effectiveNote: "Speed Post (Document) tariff structure, reviewed 12 November 2026.",
      warnings: [
        "Registration (₹5 per item) and OTP-based delivery (₹5 per item) are value-added services charged in addition, GST extra.",
        "Proof of Delivery is ₹10 per article in addition to Speed Post Document charges.",
      ],
    };
  }

  /* Parcel family — slab × destination band, GST applicable */
  const band: DestinationBand | undefined = input.band;
  if (!band) return null;

  if (service === "parcel") {
    if (weight > PARCEL_MAX_GRAMS) {
      return {
        service,
        baseAmount: 0,
        podFee: null,
        gstRate: null,
        gstAmount: null,
        totalWithGst: null,
        slabLabel: "Over 35 kg",
        methodNote: "India Post Parcel (Retail) is capped at 35 kg gross or volumetric weight.",
        referenceUrl: PARCEL_RETAIL_URL,
        effectiveNote: "Retail tariff effective 1 August 2026 (S.O. 4241(E)).",
        warnings: ["Maximum gross or defined volumetric weight is 35 kg — heavier articles cannot be booked as retail parcels."],
      };
    }
    const q = parcelSlabQuote(weight, band, PARCEL_SLABS, PARCEL_ADDL_PER_KG);
    if (!q) return null;
    const gst = round2(q.amount * GST_RATE);
    return {
      service,
      baseAmount: q.amount,
      podFee: null,
      gstRate: GST_RATE,
      gstAmount: gst,
      totalWithGst: round2(q.amount + gst),
      slabLabel: q.slabLabel,
      methodNote: `India Post Parcel (Retail) ${q.slabLabel}, ${DESTINATION_BANDS.find((b) => b.id === band)?.label} column — GST is stated as applicable.`,
      referenceUrl: PARCEL_RETAIL_URL,
      effectiveNote: "Retail tariff effective 1 August 2026 vide S.O. 4241(E), Gazette dated 31.07.2026.",
      warnings: [
        "Packaging, declaration, inscription and prepayment conditions apply before booking.",
        "Volumetric weight may apply — the higher of gross and volumetric weight sets the slab.",
      ],
    };
  }

  if (service === "speed-parcel") {
    if (weight > PARCEL_MAX_GRAMS) {
      return {
        service,
        baseAmount: 0,
        podFee: null,
        gstRate: null,
        gstAmount: null,
        totalWithGst: null,
        slabLabel: "Over 35 kg",
        methodNote: "Speed Post Parcel is capped at 35 kg.",
        referenceUrl: SPEED_POST_URL,
        effectiveNote: "Retail tariff effective 1 August 2026 (S.O. 4241(E)).",
        warnings: ["Maximum weight is 35 kg — heavier articles cannot be booked."],
      };
    }
    const q = parcelSlabQuote(weight, band, SPEED_PARCEL_SLABS, SPEED_PARCEL_ADDL_PER_KG);
    if (!q) return null;
    const pod = input.withPod ? SPEED_POD_FEE : null;
    const basePlusPod = pod ? q.amount + pod : q.amount;
    const gst = round2(basePlusPod * GST_RATE);
    return {
      service,
      baseAmount: q.amount,
      podFee: pod,
      gstRate: GST_RATE,
      gstAmount: gst,
      totalWithGst: round2(basePlusPod + gst),
      slabLabel: q.slabLabel,
      methodNote: `Speed Post Parcel (Retail) ${q.slabLabel}, ${DESTINATION_BANDS.find((b) => b.id === band)?.label} column — GST as applicable${pod ? `, Proof of Delivery ₹${SPEED_POD_FEE} per article added on request` : ""}.`,
      referenceUrl: SPEED_POST_URL,
      effectiveNote: "Retail tariff effective 1 August 2026 vide S.O. 4241(E); page reviewed 12 August 2026.",
      warnings: pod
        ? ["Proof of Delivery is ₹10 per article in addition to Speed Post charges."]
        : ["Proof of Delivery (₹10 per article) is available on request and is not part of the slab rate."],
    };
  }

  return null;
}

/* ─────────────────────────────────────────────────────────────────────
 * Money transfer & volumetric weight — counter-verified companions
 *
 * eMO: India Post Money Remittance Services page — ₹1 per ₹20 or part
 * thereof, a single money order capped at ₹10,000 (no fraction of a
 * rupee). iMO: ₹1,000–₹50,000 at ₹100 / ₹110 flat.
 * Volumetric weight: L × B × H (cm) ÷ 6000 for cuboids, and for
 * cylindrical rolls π × (diameter ÷ 2)² × height (cm) ÷ 6000 — the
 * higher of gross vs volumetric weight sets the billed weight.
 * ───────────────────────────────────────────────────────────────────── */

export const EMO_PER_20_COMMISSION = 1;   // ₹ per ₹20 or part thereof
export const EMO_MAX_AMOUNT = 10000;      // single money order ceiling (₹10,000, no fraction of a rupee)
export const IMO_MIN_AMOUNT = 1000;
export const IMO_MAX_AMOUNT = 50000;

const MONEY_REMITTANCE_URL = "https://www.indiapost.gov.in/banking-services/moneyremittance";

export interface EMOQuote {
  valid: boolean;
  amount: number;
  units: number;               // ₹20 units (rounded up)
  commission: number;          // ₹1 × units
  total: number;               // amount + commission
  methodNote: string;
  referenceUrl: string;
  effectiveNote: string;
  warnings: string[];
}

/* eMO — Electronic Money Order commission engine */
export function quoteEMO(amount: number): EMOQuote {
  const rounded = Math.round(amount);
  const base = {
    referenceUrl: MONEY_REMITTANCE_URL,
    effectiveNote: "Money Remittance service pages, reviewed 13 September 2026.",
  };
  if (!Number.isFinite(rounded) || rounded <= 0) {
    return {
      valid: false, amount: rounded, units: 0, commission: 0, total: 0,
      methodNote: "Enter the amount to send — the commission appears here.",
      ...base, warnings: [],
    };
  }
  if (rounded > EMO_MAX_AMOUNT) {
    return {
      valid: false, amount: rounded, units: 0, commission: 0, total: 0,
      methodNote: `A single eMO is capped at ₹${EMO_MAX_AMOUNT.toLocaleString("en-IN")}.`,
      ...base,
      warnings: [
        `Split amounts above ₹${EMO_MAX_AMOUNT.toLocaleString("en-IN")} across multiple eMOs, or use iMO (₹${IMO_MIN_AMOUNT.toLocaleString("en-IN")}–₹${IMO_MAX_AMOUNT.toLocaleString("en-IN")} at ₹100 / ₹110 flat).`,
      ],
    };
  }
  const units = Math.ceil(rounded / 20);
  const commission = units * EMO_PER_20_COMMISSION;
  return {
    valid: true,
    amount: rounded,
    units,
    commission,
    total: rounded + commission,
    methodNote: `eMO commission — ₹${EMO_PER_20_COMMISSION} for every ₹20 or part thereof (${units} unit${units === 1 ? "" : "s"}).`,
    ...base,
    warnings: [],
  };
}

/* ── Volumetric weight — the billable weight for parcel bookings ── */

export const VOLUMETRIC_DIVISOR = 6000;   // cm³ per kg — India Post standard
export const PARCEL_MAX_DIMENSION_CM = 100; // standard article cap guidance

export type ParcelShape = "box" | "roll";

export interface VolumetricInput {
  shape: ParcelShape;
  /** box: length, breadth, height in cm */
  lengthCm?: number;
  breadthCm?: number;
  heightCm?: number;
  /** roll: outer diameter in cm (optional convenience — height doubles as the roll length) */
  diameterCm?: number;
}

export interface VolumetricResult {
  volumetricKg: number | null;
  formulaNote: string;
  warnings: string[];
}

/* L × B × H ÷ 6000 for boxes; π × (D/2)² × H ÷ 6000 for cylindrical rolls */
export function volumetricWeightKg(input: VolumetricInput): VolumetricResult {
  const positive = (n: number | undefined) => (typeof n === "number" && Number.isFinite(n) && n > 0);
  const warnings: string[] = [];

  if (input.shape === "box") {
    if (!positive(input.lengthCm) || !positive(input.breadthCm) || !positive(input.heightCm)) {
      return { volumetricKg: null, formulaNote: "Enter length, breadth and height in centimetres.", warnings };
    }
    const l = input.lengthCm!;
    const b = input.breadthCm!;
    const h = input.heightCm!;
    const vol = (l * b * h) / VOLUMETRIC_DIVISOR;
    const note = `${l} × ${b} × ${h} cm ÷ ${VOLUMETRIC_DIVISOR} = ${vol.toFixed(2)} kg`;
    if (Math.max(l, b, h) > PARCEL_MAX_DIMENSION_CM) {
      warnings.push(`Any side above ${PARCEL_MAX_DIMENSION_CM} cm may need prior booking-counter confirmation — oversized articles are accepted at the counter's discretion.`);
    }
    return { volumetricKg: Math.round(vol * 100) / 100, formulaNote: note, warnings };
  }

  if (!positive(input.diameterCm) || !positive(input.heightCm)) {
    return { volumetricKg: null, formulaNote: "Enter the roll's outer diameter and length in centimetres.", warnings };
  }
  const d = input.diameterCm!;
  const h = input.heightCm!;
  const vol = (Math.PI * Math.pow(d / 2, 2) * h) / VOLUMETRIC_DIVISOR;
  const note = `π × (${d} ÷ 2)² × ${h} cm ÷ ${VOLUMETRIC_DIVISOR} = ${vol.toFixed(2)} kg`;
  if (Math.max(d, h) > PARCEL_MAX_DIMENSION_CM) {
    warnings.push(`Rolls longer or wider than ${PARCEL_MAX_DIMENSION_CM} cm may need prior booking-counter confirmation.`);
  }
  return { volumetricKg: Math.round(vol * 100) / 100, formulaNote: note, warnings };
}

export interface BillableWeightResult {
  billableGrams: number;
  basis: "gross" | "volumetric" | "tie";
  volumetricKg: number;
  note: string;
}

/* The booked weight is the higher of gross and volumetric weight. */
export function billableWeight(grossGrams: number, volumetricKg: number | null): BillableWeightResult | null {
  if (!Number.isFinite(grossGrams) || grossGrams <= 0) return null;
  if (volumetricKg === null || !Number.isFinite(volumetricKg)) {
    return { billableGrams: Math.round(grossGrams), basis: "gross", volumetricKg: 0, note: "Billed on the gross weight you entered." };
  }
  const volGrams = volumetricKg * 1000;
  if (volGrams <= grossGrams) {
    return {
      billableGrams: Math.round(grossGrams),
      basis: volGrams === grossGrams ? "tie" : "gross",
      volumetricKg,
      note: volGrams === grossGrams
        ? "Gross and volumetric weight are equal — billed at that weight."
        : `Gross weight is higher (${(grossGrams / 1000).toFixed(2)} kg vs ${volumetricKg.toFixed(2)} kg volumetric) — billed on gross.`,
    };
  }
  return {
    billableGrams: Math.ceil(volGrams),
    basis: "volumetric",
    volumetricKg,
    note: `Volumetric weight is higher (${volumetricKg.toFixed(2)} kg vs ${(grossGrams / 1000).toFixed(2)} kg gross) — billed on volumetric.`,
  };
}

/* ── Service catalog for the UI ── */

export interface BookingServiceMeta {
  id: BookingServiceId;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  color: string;
  needsBand: boolean;
  weightChips: number[];
  counterSteps: string[];
}

export const BOOKING_SERVICES_META: BookingServiceMeta[] = [
  {
    id: "letter",
    title: "Letter",
    shortTitle: "Letter",
    description: "Documents & correspondence",
    icon: "✉️",
    color: "from-sky-500 to-blue-600",
    needsBand: false,
    weightChips: [20, 40, 60, 100],
    counterSteps: [
      "Weigh the letter — postage steps every 20 g",
      "Affix stamps or frank at the counter",
      "Drop in the letter box, or register it for proof",
    ],
  },
  {
    id: "book-post",
    title: "Book Post",
    shortTitle: "Book Post",
    description: "Books & printed matter (max 5 kg)",
    icon: "📚",
    color: "from-amber-500 to-orange-500",
    needsBand: false,
    weightChips: [50, 100, 250, 500, 1000],
    counterSteps: [
      "Packet must be open for inspection at booking",
      "Max 5 kg for book packets",
      "Weigh — steps every 50 g after the first 50 g",
    ],
  },
  {
    id: "gyan-post",
    title: "Gyan Post",
    shortTitle: "Gyan Post",
    description: "Educational books, 300 g – 5 kg",
    icon: "🎓",
    color: "from-teal-500 to-cyan-600",
    needsBand: false,
    weightChips: [300, 500, 1000, 2000, 3000, 5000],
    counterSteps: [
      "For educational and study material",
      "Seven slabs from 300 g up to 5 kg (minimum 300 g)",
      "Trackable, address specific, surface mode; rates exclusive of taxes",
    ],
  },
  {
    id: "parcel",
    title: "India Post Parcel",
    shortTitle: "Parcel",
    description: "Surface parcel up to 35 kg",
    icon: "📦",
    color: "from-violet-500 to-purple-600",
    needsBand: true,
    weightChips: [500, 1000, 2000, 3000, 5000],
    counterSteps: [
      "Pack and seal; declare contents as merchandise",
      "Write 'India Post Parcel' on the packet and prepay postage",
      "Keep the accountable booking record for tracking",
    ],
  },
  {
    id: "speed-document",
    title: "Speed Post Document",
    shortTitle: "Speed Doc",
    description: "Express documents up to 500 g",
    icon: "⚡",
    color: "from-emerald-500 to-teal-600",
    needsBand: false,
    weightChips: [50, 100, 250, 500],
    counterSteps: [
      "Time-bound delivery with tracking number",
      "Three slabs: up to 50 g, 51–250 g, 251–500 g — by distance band",
      "Registration ₹5 and OTP delivery ₹5 optional; POD ₹10; GST extra",
    ],
  },
  {
    id: "speed-parcel",
    title: "Speed Post Parcel",
    shortTitle: "Speed Parcel",
    description: "Express parcel up to 35 kg",
    icon: "🚚",
    color: "from-rose-500 to-red-600",
    needsBand: true,
    weightChips: [500, 1000, 2000, 3000, 5000],
    counterSteps: [
      "Time-bound parcel with tracking",
      "Volumetric weight may apply; insurance optional",
      "Proof of Delivery ₹10 per article on request",
    ],
  },
];
