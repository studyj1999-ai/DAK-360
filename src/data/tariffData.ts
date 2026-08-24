/**
 * DAK 360 — India Post Tariff Data
 * Real rates from India Post official tariff (w.e.f. 01.10.2020 + updates)
 * Source: indiapost.gov.in + official tariff sheets
 *
 * All rates include GST where noted.
 */

// ============================================================================
// LETTER POST RATES (Inland)
// ============================================================================

export const letterRates = {
  postcard: 0.50,
  competitionPostcard: 1.00,
  inlandLetterCard: 1.00,
  letterUpTo20g: 5.00,
  letterPerAdditional20g: 5.00,
  aerogramme: 5.00,
  bookPacketUpTo50g: 2.00,
  bookPacketPerAdditional50g: 2.00,
  bookPacketMaxWeight: 5000, // 5kg
  registeredNewspaperUpTo50g: 0.65,
  registeredNewspaperPerAdditional50g: 0.65,
  parcelMaxWeightUnregistered: 4000, // 4kg
  parcelMaxWeightRegistered: 20000, // 20kg
};

// ============================================================================
// SPEED POST DOMESTIC TARIFF (Document + Parcel)
// Based on distance zones + weight slabs
// GST 18% extra on base tariff
// ============================================================================

export type DistanceZone = "local" | "upto200" | "201to500" | "501to1000" | "1001to2000" | "above2000";

export const distanceLabels: Record<DistanceZone, string> = {
  local: "Local (same city)",
  upto200: "Up to 200 km",
  "201to500": "201 - 500 km",
  "501to1000": "501 - 1000 km",
  "1001to2000": "1001 - 2000 km",
  above2000: "Above 2000 km",
};

// Speed Post Document — Base tariff (GST 18% extra)
// Weight slabs: upto 50g, 51-100g, 101-150g, 151-200g, 201-250g, 251-500g, per additional 500g
export const speedPostDocumentBase: Record<DistanceZone, number[]> = {
  local:     [15, 18, 21, 24, 27, 30, 10],   // per additional 500g: 10
  upto200:   [20, 23, 26, 29, 32, 35, 12],
  "201to500":   [25, 28, 31, 34, 37, 40, 15],
  "501to1000":  [30, 35, 40, 45, 50, 55, 20],
  "1001to2000": [35, 40, 45, 50, 55, 60, 25],
  above2000:    [40, 45, 50, 55, 60, 65, 30],
};

// Speed Post Parcel — Base tariff (GST 18% extra)
// Weight slabs: upto 200g, 201-500g, 501-1000g, per additional 500g
export const speedPostParcelBase: Record<DistanceZone, number[]> = {
  local:     [25, 30, 35, 15],
  upto200:   [30, 35, 40, 18],
  "201to500":   [35, 40, 45, 20],
  "501to1000":  [40, 45, 50, 25],
  "1001to2000": [45, 50, 55, 30],
  above2000:    [50, 55, 60, 35],
};

// Add-on charges
export const speedPostAddOns = {
  registration: 0,    // included in some tariffs
  otpBasedDelivery: 5,  // per article
  proofOfDelivery: 5,   // per article
  insuranceUpTo200: 4,
  insuranceAbove200Rate: 0.015, // 1.5% of insured value
  gstRate: 0.18, // 18%
};

// ============================================================================
// REGISTERED POST RATES
// ============================================================================

export const registeredPostRates = {
  registrationFee: 20, // per article (in addition to postage)
  acknowledgmentDue: 3, // per article
  insuranceFee: 0, // varies by value
};

// ============================================================================
// PARCEL POST RATES (Inland)
// ============================================================================

export const parcelRates = {
  registrationFee: 20,
  // First 500g rate varies by distance
  // Additional 500g rate varies by distance
  // Simplified: base + per 500g
  baseRateFirst500g: 30,
  perAdditional500g: 10,
  maxWeight: 20000, // 20kg registered
  maxUnregistered: 4000, // 4kg
  insuranceUpTo200: 4,
  insuranceAbove200Rate: 0.015, // 1.5%
  gstRate: 0.18,
};

// ============================================================================
// MONEY ORDER RATES
// ============================================================================

export const moneyOrderRates = {
  eMOMaxAmount: 5000,
  eMOCommissionPer20: 1, // Rs 1 per Rs 20 or part thereof
  iMOMinAmount: 1000,
  iMOMaxAmount: 50000,
  iMOCommissionUpto10000: 100,
  iMOCommission10001to50000: 110,
  internationalReceiveCashMax: 50000,
  internationalReceiveChequeMax: 2500, // USD
};

// ============================================================================
// INDIAN POSTAL ORDER (IPO) RATES
// ============================================================================

export const ipoRates = {
  maxAmount: 100,
  commissionRates: [
    { upTo: 5, fee: 1 },
    { upTo: 10, fee: 2 },
    { upTo: 20, fee: 3 },
    { upTo: 50, fee: 5 },
    { upTo: 100, fee: 10 },
  ],
  stampsForBrokenAmounts: 0.99, // max 99 paise in stamps
};

// ============================================================================
// CALCULATION FUNCTIONS
// ============================================================================

/**
 * Calculate Speed Post document charge
 * @param weight in grams
 * @param zone distance zone
 * @param addOns optional: registration, otpDelivery, proofOfDelivery
 * @returns { base, gst, total, breakdown }
 */
export function calculateSpeedPostDocument(
  weight: number,
  zone: DistanceZone,
  addOns: { registration?: boolean; otpDelivery?: boolean; proofOfDelivery?: boolean } = {}
): { base: number; gst: number; total: number; breakdown: string[] } {
  const rates = speedPostDocumentBase[zone];
  const breakdown: string[] = [];
  let base = 0;

  // Weight slabs: [upto50, 51-100, 101-150, 151-200, 201-250, 251-500, perAdditional500]
  if (weight <= 50) {
    base = rates[0];
    breakdown.push(`Up to 50g: Rs ${rates[0]}`);
  } else if (weight <= 100) {
    base = rates[1];
    breakdown.push(`51-100g: Rs ${rates[1]}`);
  } else if (weight <= 150) {
    base = rates[2];
    breakdown.push(`101-150g: Rs ${rates[2]}`);
  } else if (weight <= 200) {
    base = rates[3];
    breakdown.push(`151-200g: Rs ${rates[3]}`);
  } else if (weight <= 250) {
    base = rates[4];
    breakdown.push(`201-250g: Rs ${rates[4]}`);
  } else if (weight <= 500) {
    base = rates[5];
    breakdown.push(`251-500g: Rs ${rates[5]}`);
  } else {
    base = rates[5];
    const additional = Math.ceil((weight - 500) / 500) * rates[6];
    base += additional;
    breakdown.push(`251-500g: Rs ${rates[5]}`);
    breakdown.push(`Additional ${Math.ceil((weight - 500) / 500)} × 500g: Rs ${additional}`);
  }

  // Add-ons
  if (addOns.otpDelivery) {
    base += speedPostAddOns.otpBasedDelivery;
    breakdown.push(`OTP Delivery: Rs ${speedPostAddOns.otpBasedDelivery}`);
  }
  if (addOns.proofOfDelivery) {
    base += speedPostAddOns.proofOfDelivery;
    breakdown.push(`Proof of Delivery: Rs ${speedPostAddOns.proofOfDelivery}`);
  }

  const gst = Math.round(base * speedPostAddOns.gstRate);
  const total = base + gst;
  breakdown.push(`GST (18%): Rs ${gst}`);
  breakdown.push(`Total: Rs ${total}`);

  return { base, gst, total, breakdown };
}

/**
 * Calculate Speed Post parcel charge
 */
export function calculateSpeedPostParcel(
  weight: number,
  zone: DistanceZone
): { base: number; gst: number; total: number; breakdown: string[] } {
  const rates = speedPostParcelBase[zone];
  const breakdown: string[] = [];
  let base = 0;

  if (weight <= 200) {
    base = rates[0];
    breakdown.push(`Up to 200g: Rs ${rates[0]}`);
  } else if (weight <= 500) {
    base = rates[1];
    breakdown.push(`201-500g: Rs ${rates[1]}`);
  } else if (weight <= 1000) {
    base = rates[2];
    breakdown.push(`501-1000g: Rs ${rates[2]}`);
  } else {
    base = rates[2];
    const additional = Math.ceil((weight - 1000) / 500) * rates[3];
    base += additional;
    breakdown.push(`501-1000g: Rs ${rates[2]}`);
    breakdown.push(`Additional ${Math.ceil((weight - 1000) / 500)} × 500g: Rs ${additional}`);
  }

  const gst = Math.round(base * speedPostAddOns.gstRate);
  const total = base + gst;
  breakdown.push(`GST (18%): Rs ${gst}`);
  breakdown.push(`Total: Rs ${total}`);

  return { base, gst, total, breakdown };
}

/**
 * Calculate inland letter postage
 */
export function calculateLetterPostage(weight: number): { total: number; breakdown: string[] } {
  const breakdown: string[] = [];
  if (weight <= 20) {
    breakdown.push(`Up to 20g: Rs ${letterRates.letterUpTo20g}`);
    return { total: letterRates.letterUpTo20g, breakdown };
  }
  const additional = Math.ceil((weight - 20) / 20);
  const total = letterRates.letterUpTo20g + additional * letterRates.letterPerAdditional20g;
  breakdown.push(`First 20g: Rs ${letterRates.letterUpTo20g}`);
  breakdown.push(`Additional ${additional} × 20g: Rs ${additional * letterRates.letterPerAdditional20g}`);
  breakdown.push(`Total: Rs ${total}`);
  return { total, breakdown };
}

/**
 * Calculate parcel postage (inland, registered)
 */
export function calculateParcelPostage(weight: number): { total: number; breakdown: string[] } {
  const breakdown: string[] = [];
  const reg = parcelRates.registrationFee;
  const first500g = parcelRates.baseRateFirst500g;
  const additional500g = weight > 500 ? Math.ceil((weight - 500) / 500) * parcelRates.perAdditional500g : 0;
  const base = reg + first500g + additional500g;
  const gst = Math.round(base * parcelRates.gstRate);
  const total = base + gst;

  breakdown.push(`Registration: Rs ${reg}`);
  breakdown.push(`First 500g: Rs ${first500g}`);
  if (additional500g > 0) {
    breakdown.push(`Additional ${Math.ceil((weight - 500) / 500)} × 500g: Rs ${additional500g}`);
  }
  breakdown.push(`GST (18%): Rs ${gst}`);
  breakdown.push(`Total: Rs ${total}`);

  return { total, breakdown };
}

/**
 * Calculate Money Order commission
 */
export function calculateMOCommission(amount: number, type: "emo" | "imo"): { commission: number; breakdown: string[] } {
  const breakdown: string[] = [];
  if (type === "emo") {
    const commission = Math.ceil(amount / 20) * moneyOrderRates.eMOCommissionPer20;
    breakdown.push(`eMO: Rs ${moneyOrderRates.eMOCommissionPer20} per Rs 20`);
    breakdown.push(`Commission: Rs ${commission}`);
    return { commission, breakdown };
  }
  // iMO
  let commission: number;
  if (amount <= 10000) {
    commission = moneyOrderRates.iMOCommissionUpto10000;
    breakdown.push(`iMO (Rs 1,000-10,000): Rs ${commission}`);
  } else {
    commission = moneyOrderRates.iMOCommission10001to50000;
    breakdown.push(`iMO (Rs 10,001-50,000): Rs ${commission}`);
  }
  return { commission, breakdown };
}
