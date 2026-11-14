/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · parcel tariffs & regulations (backend)
 *
 * All parcel tariffs: S.O. 4241(E) dated 31.07.2026, effective
 * 01.08.2026 — cross-verified 3 Nov 2026 against the official product
 * pages indiapost.gov.in/…/indiapostparcel and …/speedpostparceldomestic
 * (page current as on 30.10.2026). GST extra on all parcel tariffs.
 * ═══════════════════════════════════════════════════════════════════ */

import type { ParcelSlab, ParcelTable, ParcelZone } from './types'

export const PARCEL_ZONE_LABELS: Record<ParcelZone, string> = {
  local: 'Local',
  withinState: 'Within State',
  zoneMetro: 'Zone / Metro',
  otherStates: 'Other States',
}

export const PARCEL_ZONES = [
  {
    zone: 'North',
    areas: 'Jammu & Kashmir, Himachal Pradesh, Punjab, Uttarakhand, Haryana, Delhi, Uttar Pradesh',
  },
  { zone: 'South', areas: 'Andhra Pradesh, Karnataka, Kerala, Tamil Nadu, Telangana' },
  { zone: 'East', areas: 'Bihar, West Bengal, Assam, North East, Jharkhand, Chhattisgarh, Odisha' },
  { zone: 'West', areas: 'Rajasthan, Madhya Pradesh, Gujarat, Maharashtra' },
  {
    zone: 'Metro cities',
    areas: 'Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad (Metro and Zone tariffs are identical at present; Zone takes priority)',
  },
  {
    zone: 'Union Territories',
    areas: 'North: J&K, Ladakh, Chandigarh, Delhi · West: Dadra & Nagar Haveli and Daman · East: Andaman & Nicobar · South: Lakshadweep, Puducherry',
  },
]

export const PARCEL_TABLES: ParcelTable[] = [
  {
    id: 'ipp-retail',
    name: 'India Post Parcel — Retail',
    who: 'Walk-in customers at counters',
    slabs: [
      { weight: 'Up to 500 g', maxG: 500, rates: { local: 28, withinState: 65, zoneMetro: 70, otherStates: 72 } },
      { weight: '501–1000 g', maxG: 1000, rates: { local: 48, withinState: 91, zoneMetro: 106, otherStates: 114 } },
      { weight: '1001–1500 g', maxG: 1500, rates: { local: 60, withinState: 117, zoneMetro: 142, otherStates: 171 } },
      { weight: '1501–2000 g', maxG: 2000, rates: { local: 87, withinState: 160, zoneMetro: 198, otherStates: 239 } },
      { weight: '2001–3000 g', maxG: 3000, rates: { local: 116, withinState: 219, zoneMetro: 277, otherStates: 337 } },
      { weight: '3001–4000 g', maxG: 4000, rates: { local: 145, withinState: 268, zoneMetro: 344, otherStates: 420 } },
      { weight: '4001–5000 g', maxG: 5000, rates: { local: 174, withinState: 324, zoneMetro: 420, otherStates: 515 } },
    ],
    addlPerKg: { local: 30, withinState: 50, zoneMetro: 70, otherStates: 90 },
  },
  {
    id: 'ipp-contract',
    name: 'India Post Parcel — Contractual',
    who: 'Bulk / contractual customers with agreement',
    slabs: [
      { weight: 'Up to 500 g', maxG: 500, rates: { local: 27, withinState: 31, zoneMetro: 34, otherStates: 35 } },
      { weight: '501–1000 g', maxG: 1000, rates: { local: 31, withinState: 44, zoneMetro: 51, otherStates: 57 } },
      { weight: '1001–1500 g', maxG: 1500, rates: { local: 36, withinState: 58, zoneMetro: 70, otherStates: 80 } },
      { weight: '1501–2000 g', maxG: 2000, rates: { local: 45, withinState: 80, zoneMetro: 100, otherStates: 115 } },
      { weight: '2001–3000 g', maxG: 3000, rates: { local: 57, withinState: 100, zoneMetro: 125, otherStates: 145 } },
      { weight: '3001–4000 g', maxG: 4000, rates: { local: 69, withinState: 120, zoneMetro: 150, otherStates: 175 } },
      { weight: '4001–5000 g', maxG: 5000, rates: { local: 81, withinState: 140, zoneMetro: 175, otherStates: 205 } },
    ],
    addlPerKg: { local: 15, withinState: 20, zoneMetro: 25, otherStates: 30 },
  },
  {
    id: 'sp-retail',
    name: 'Speed Post Parcel — Retail',
    who: 'Walk-in customers · express, air-priority transmission',
    slabs: [
      { weight: 'Up to 500 g', maxG: 500, rates: { local: 28, withinState: 76, zoneMetro: 82, otherStates: 90 } },
      { weight: '501–1000 g', maxG: 1000, rates: { local: 48, withinState: 101, zoneMetro: 137, otherStates: 143 } },
      { weight: '1001–1500 g', maxG: 1500, rates: { local: 60, withinState: 130, zoneMetro: 182, otherStates: 228 } },
      { weight: '1501–2000 g', maxG: 2000, rates: { local: 87, withinState: 178, zoneMetro: 254, otherStates: 319 } },
      { weight: '2001–3000 g', maxG: 3000, rates: { local: 116, withinState: 243, zoneMetro: 355, otherStates: 450 } },
      { weight: '3001–4000 g', maxG: 4000, rates: { local: 145, withinState: 298, zoneMetro: 441, otherStates: 560 } },
      { weight: '4001–5000 g', maxG: 5000, rates: { local: 174, withinState: 361, zoneMetro: 539, otherStates: 686 } },
    ],
    addlPerKg: { local: 35, withinState: 60, zoneMetro: 95, otherStates: 120 },
  },
  {
    id: 'sp-contract',
    name: 'Speed Post Parcel — Contractual',
    who: 'Bulk / contractual customers · express, air-priority transmission',
    slabs: [
      { weight: 'Up to 500 g', maxG: 500, rates: { local: 28, withinState: 36, zoneMetro: 40, otherStates: 47 } },
      { weight: '501–1000 g', maxG: 1000, rates: { local: 31, withinState: 49, zoneMetro: 65, otherStates: 71 } },
      { weight: '1001–1500 g', maxG: 1500, rates: { local: 36, withinState: 64, zoneMetro: 110, otherStates: 150 } },
      { weight: '1501–2000 g', maxG: 2000, rates: { local: 45, withinState: 89, zoneMetro: 140, otherStates: 190 } },
      { weight: '2001–3000 g', maxG: 3000, rates: { local: 57, withinState: 111, zoneMetro: 190, otherStates: 250 } },
      { weight: '3001–4000 g', maxG: 4000, rates: { local: 69, withinState: 133, zoneMetro: 235, otherStates: 305 } },
      { weight: '4001–5000 g', maxG: 5000, rates: { local: 81, withinState: 156, zoneMetro: 275, otherStates: 350 } },
    ],
    addlPerKg: { local: 15, withinState: 25, zoneMetro: 60, otherStates: 65 },
  },
]

export const LAST_MILE = {
  name: 'India Post Parcel Last Mile',
  intro:
    'Introduced w.e.f. 01.08.2026 for bulk/contractual customers who need only last-mile delivery — parcels booked/inducted at the delivery office or an identified parcel hub, for delivery within the local jurisdiction of that office.',
  rules: [
    'Only for bulk or corporate customers with an agreement with the Department of Posts',
    'Maximum permissible weight: 5 kg',
    'Charged on volumetric weight or gross weight, whichever is higher',
    'POD, insurance, COD and other value-added services available at India Post Parcel fees',
    'Delivered at the given address unless otherwise specified',
    'Compensation as per Table V of Schedule I (India Post Parcel) applies mutatis mutandis',
  ],
  slabs: [
    { weight: 'Up to 2000 g', deliveryOffice: 15, hub: 20 },
    { weight: '2001–5000 g', deliveryOffice: 22, hub: 35 },
  ],
}

export const PARCEL_DISCOUNTS = {
  title: 'Contractual discount structure (effective 01.08.2026)',
  rows: [
    { monthly: '₹50,000 – ₹5,00,000', credit: '5%', advance: '7%' },
    { monthly: '₹5,00,001 – ₹25,00,000', credit: '7%', advance: '9%' },
    { monthly: '₹25,00,001 – ₹1,00,00,000', credit: '10%', advance: '12%' },
    { monthly: '₹1,00,00,001 – ₹5,00,00,000', credit: '12%', advance: '14%' },
    { monthly: '₹5,00,00,001 and above', credit: '15%', advance: '17%' },
  ],
  note: 'Applicable to contractual customers of India Post Parcel and Speed Post Parcel with effect from 01.08.2026, and subject to review from time to time. GST extra on all parcel tariffs.',
}

/** Walk-in customer discounts — official Speed Post Parcel product page. */
export const PARCEL_WALKIN_DISCOUNTS = {
  title: 'Walk-in customer discounts — daily revenue',
  rows: [
    { daily: '₹2,000 – ₹1,00,000', discount: '5%' },
    { daily: 'Above ₹1,00,000', discount: '10%' },
  ],
  note: 'Applicable with the same sender’s address, irrespective of the number of bookings in a day.',
}

/**
 * Service standards for delivery (from booking to delivery) — official
 * product pages, indiapost.gov.in (Speed Post Parcel, Domestic).
 */
export const PARCEL_SERVICE_STANDARDS = {
  title: 'Service Standards for Delivery (Booking to Delivery)',
  rows: [
    { category: 'Local *', time: '1–2 Days' },
    { category: 'Metro–Metro', time: '1–3 Days' },
    { category: 'State Capital to State Capital', time: '1–4 Days' },
    { category: 'Same State', time: '1–4 Days' },
    { category: 'Rest of the Country', time: '4–5 Days' },
  ],
  branchOfficeNote: 'For all categories of parcel, delivery in Branch Offices takes one additional day.',
  localMeans: [
    'Articles booked and to be delivered within identified PIN codes for Metro Cities.',
    'Articles booked and to be delivered within Municipality limits for cities other than Metro cities.',
    'Articles booked and to be delivered within the same PIN-code delivery jurisdiction for Small Towns (Kasbas) or Mufussil areas having no defined town delivery area.',
  ],
}

export const PARCEL_RULES = [
  'Only two parcel categories now exist end-to-end: India Post Parcel and Speed Post Parcel — each in Retail and Contractual variants (the old Express Parcel and Business Parcel brands were subsumed in the new structure).',
  'Zonal pricing replaces the old flat (retail) and distance-based (Speed Post Parcel) structures.',
  'APS (Army Postal Service) shipments are classified under “Other States” irrespective of booking location.',
  'NCR municipal areas — all Delhi districts, Faridabad, Ghaziabad, Gurgaon and Gautam Budh Nagar — are treated as Local.',
  'Metro and Zone tariffs are identical at present; if they ever differ, Zone takes priority over Metro.',
]

/** Regulatory text — Post Office Regulations, 2024 (official product pages). */
export const PARCEL_REGULATIONS = [
  'India Post Parcel (Retail) is the reintroduced Registered Parcel Service — every parcel is an accountable item.',
  'An item is a parcel if it weighs more than 500 g, OR has minimum dimensions of 100 mm in roll form (sum of length and twice the diameter 170 mm) / 140 × 90 mm in other than roll form (tolerance ±2 mm).',
  'Parcel size limit: length must not exceed 1.5 metres and length + girth combined must not exceed 3 metres.',
  'Parcel weight limit: gross weight must not exceed 35 kg (or the volumetric weight as defined).',
  'An item that is not a letter item (Regulation 87) — or, for Speed Post, not a document item (Regulation 99) — must be declared “merchandise” by the customer.',
  'Every parcel presented at the window must bear the inscription “India Post Parcel” (or “Speed Post Parcel”) along with any value additions paid for.',
  'Postage must be fully pre-paid through the modes in rule 9 of the Post Office Regulations, 2024 (approved franking-machine impressions also count as prepayment).',
  'India Post Parcel moves ordinarily by surface; Speed Post Parcel is transmitted by air (surface only where faster, and then prioritised over India Post Parcel at every stage).',
  'Value-added services on parcels: addressee-specific delivery, cash on delivery, insurance (up to ₹5 lakh) and proof of delivery, at the notified fees.',
  'Parcels must be packed to specification (by the sender or the post office) — non-conforming packets are not accepted for booking.',
  'Parcels carrying prohibited contents are detained at the nearest post office and dealt with as instructed.',
  'Every parcel addressed to any part of India must be accompanied by a declaration in the specified form.',
]
