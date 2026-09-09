/* ─────────────────────────────────────────────────────────────────────
 * bookingRates.ts — India Post domestic tariff engine (verified source)
 *
 * All rates come from the first-party pages harvested into the platform:
 *   · Domestic Tariff page (letters, cards, book post, Gyan Post)
 *   · India Post Parcel (Retail) — effective 01.08.2026 (S.O. 4241(E))
 *   · Speed Post Parcel (Retail) — effective 01.08.2026 (S.O. 4241(E))
 *   · Speed Post Document — current listed opening slab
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

const DOMESTIC_TARIFF_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff";
const PARCEL_RETAIL_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/indiapostparcel";
const SPEED_POST_URL = "https://www.indiapost.gov.in/mailproducts/premiumservices/speedpostparcel";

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
export const GYAN_POST_MAX_GRAMS = 500;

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
  localDelivery?: boolean;        // speed-document: local vs across the country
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

  /* Gyan Post — two slabs, exclusive of taxes */
  if (service === "gyan-post") {
    if (weight > GYAN_POST_MAX_GRAMS) {
      return {
        service,
        baseAmount: 25,
        podFee: null,
        gstRate: null,
        gstAmount: null,
        totalWithGst: null,
        slabLabel: "301–500 g",
        methodNote: "Gyan Post is only listed up to 500 g.",
        referenceUrl: DOMESTIC_TARIFF_URL,
        effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
        warnings: ["Gyan Post is listed only up to 500 g — choose Parcel for heavier printed matter."],
      };
    }
    const amount = weight <= 300 ? 20 : 25;
    return {
      service,
      baseAmount: amount,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: weight <= 300 ? "Up to 300 g" : "301–500 g",
      methodNote:
        weight <= 300
          ? "Gyan Post up to 300 g — ₹20, exclusive of applicable taxes."
          : "Gyan Post between 301 and 500 g — ₹25, exclusive of applicable taxes.",
      referenceUrl: DOMESTIC_TARIFF_URL,
      effectiveNote: "Domestic Tariff page, reviewed 12 August 2026.",
      warnings: ["Gyan Post rates are stated exclusive of applicable taxes."],
    };
  }

  /* Speed Post Document — verified opening slab up to 50 g */
  if (service === "speed-document") {
    const local = input.localDelivery !== false;
    if (weight <= 50) {
      const amount = local ? 19 : 47;
      const gst = round2(amount * GST_RATE);
      return {
        service,
        baseAmount: amount,
        podFee: null,
        gstRate: GST_RATE,
        gstAmount: gst,
        totalWithGst: round2(amount + gst),
        slabLabel: `Up to 50 g — ${local ? "Local" : "across the country"}`,
        methodNote: `Speed Post document up to 50 g — ₹${amount} plus GST as applicable (${local ? "local" : "across the country"}).`,
        referenceUrl: SPEED_POST_URL,
        effectiveNote: "Speed Post document page, reviewed 12 August 2026.",
        warnings: [],
      };
    }
    return {
      service,
      baseAmount: 0,
      podFee: null,
      gstRate: null,
      gstAmount: null,
      totalWithGst: null,
      slabLabel: "Above 50 g",
      methodNote: "The reviewed source lists only the opening 50 g document slab (₹19 local / ₹47 across the country plus GST).",
      referenceUrl: SPEED_POST_URL,
      effectiveNote: "Speed Post document page, reviewed 12 August 2026.",
      warnings: [
        "Documents above 50 g follow the full official document slab table, which this reviewed source does not carry.",
        `Speed Post accepts documents up to ${SPEED_DOC_MAX_GRAMS / 1000} kg — a Speed Post Parcel booking is the verified express alternative for the same weight.`,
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
    description: "Educational material up to 500 g",
    icon: "🎓",
    color: "from-teal-500 to-cyan-600",
    needsBand: false,
    weightChips: [100, 200, 300, 400, 500],
    counterSteps: [
      "For educational and study material",
      "Two slabs: up to 300 g and 301–500 g",
      "Rates are exclusive of applicable taxes",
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
      "Opening slab ₹19 local / ₹47 across India + GST",
      "Keep the receipt for tracking",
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
