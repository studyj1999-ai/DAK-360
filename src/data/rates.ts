/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — India Post rate book (verified 3 November 2026)
 *
 * Sources (all verified from official publications):
 *  • Domestic tariff — indiapost.gov.in "Domestic Tariff" (Schedule I,
 *    Post Office Regulations, 2024) — page current as on 30.10.2026
 *  • Speed Post (documents) — Gazette No. 4256 dated 25.09.2025,
 *    effective 01.10.2025 (PIB Release ID 2171937)
 *  • Parcels & Speed Post Parcel — S.O. 4241(E) dated 31.07.2026,
 *    effective 01.08.2026 (Parcel Directorate OM No. 13-07/2026-PD
 *    dated 10.08.2026, with clarification letter dated 05.08.2026)
 *  • Value-added service fees — India Post official postage calculator
 *  • International fees/limits — indiapost.gov.in international tariff
 * ═══════════════════════════════════════════════════════════════════ */

export const RATES_UPDATED = '3 November 2026'

/* ── 1. First-class mail & printed matter (domestic) ─────────────── */

export interface TariffRow {
  label: string
  rate: string
  note?: string
}
export interface TariffItem {
  id: string
  item: string
  rows: TariffRow[]
  note?: string
}

export const DOMESTIC_TARIFF: TariffItem[] = [
  {
    id: 'letters',
    item: 'Letters',
    rows: [
      { label: 'Weight not exceeding 20 g', rate: '₹5' },
      { label: 'Every 20 g or fraction thereof after 20 g', rate: '₹5' },
    ],
    note: 'A letter may weigh up to 500 g (0.5 kg) for domestic transmission.',
  },
  {
    id: 'letter-card',
    item: 'Letter Card (Inland Letter Card)',
    rows: [{ label: 'For a letter card', rate: '₹2.50' }],
  },
  {
    id: 'postcard',
    item: 'Postcards',
    rows: [
      { label: 'Single postcard', rate: '₹0.50' },
      { label: 'Reply postcard (double)', rate: '₹1' },
      { label: 'Printed / picture postcard', rate: '₹6' },
    ],
    note: 'Postcard size: 14 cm × 9 cm. Competition postcards (with entry coupons) are booked under event-specific terms.',
  },
  {
    id: 'book-post',
    item: 'Book Post (printed books & similar printed matter)',
    rows: [
      { label: 'First 50 g or fraction thereof', rate: '₹4' },
      { label: 'Every additional 50 g or fraction thereof', rate: '₹3' },
    ],
  },
  {
    id: 'periodical-post',
    item: 'Periodical Post (registered periodicals)',
    rows: [
      { label: 'Value ₹1–₹20 · first 100 g', rate: '₹2' },
      { label: 'Value ₹1–₹20 · each additional 100 g', rate: '₹3' },
      { label: 'Value ₹21–₹50 · first 100 g', rate: '₹4' },
      { label: 'Value ₹21–₹50 · each additional 100 g', rate: '₹5' },
      { label: 'Value ₹51 & above · first 100 g', rate: '₹8' },
      { label: 'Value ₹51 & above · each additional 100 g', rate: '₹9' },
    ],
  },
  {
    id: 'blind-literature',
    item: 'Literature for the Blind',
    rows: [{ label: 'Literature for the blind', rate: 'Free (exempted)' }],
  },
  {
    id: 'newspapers',
    item: 'Registered Newspapers',
    rows: [
      { label: 'Single copy · up to 50 g', rate: '₹0.25' },
      { label: 'Single copy · 51–100 g', rate: '₹0.50' },
      { label: 'Single copy · each additional 100 g', rate: '₹0.20' },
      { label: 'Multiple copies · first 100 g', rate: '₹0.50' },
      { label: 'Multiple copies · each additional 100 g', rate: '₹0.20' },
    ],
    note: 'Packets of newspapers are delivered to a recognised agent at the post office, not at residences.',
  },
  {
    id: 'gyan-post',
    item: 'Gyan Post (educational books, 300 g – 5 kg)',
    rows: [
      { label: 'Up to 300 g', rate: '₹20 (+GST)' },
      { label: '301–500 g', rate: '₹25 (+GST)' },
    ],
    note: 'Minimum booking weight 300 g, maximum 5 kg. Surface mode, trackable and address-specific. VAS (registration, POD, insurance) available at applicable fees. For higher weights the counter applies the published Gyan Post scale.',
  },
]

/* ── 2. Speed Post — documents (effective 1 Oct 2025) ─────────────── */

export type SpeedZone = 'local' | 'upto200' | '201to500' | '501to1000' | '1001to2000' | 'above2000'

export const SPEED_DOC_ZONES: { id: SpeedZone; label: string }[] = [
  { id: 'local', label: 'Local' },
  { id: 'upto200', label: 'Up to 200 km' },
  { id: '201to500', label: '201–500 km' },
  { id: '501to1000', label: '501–1000 km' },
  { id: '1001to2000', label: '1001–2000 km' },
  { id: 'above2000', label: 'Above 2000 km' },
]

export interface SpeedSlab {
  weight: string
  maxG: number
  rates: Record<SpeedZone, number>
}

/** Speed Post (document) tariff — Gazette No. 4256 dated 25.09.2025, effective 01.10.2025. GST extra. */
export const SPEED_POST_DOCS: SpeedSlab[] = [
  {
    weight: 'Up to 50 g',
    maxG: 50,
    rates: { local: 19, upto200: 47, '201to500': 47, '501to1000': 47, '1001to2000': 47, above2000: 47 },
  },
  {
    weight: '51–250 g',
    maxG: 250,
    rates: { local: 24, upto200: 59, '201to500': 63, '501to1000': 68, '1001to2000': 72, above2000: 77 },
  },
  {
    weight: '251–500 g',
    maxG: 500,
    rates: { local: 28, upto200: 70, '201to500': 75, '501to1000': 82, '1001to2000': 86, above2000: 93 },
  },
]

export const SPEED_POST_FACTS = {
  effective: '1 October 2025',
  gazette: 'Gazette Notification No. 4256 dated 25.09.2025',
  lastRevisedBefore: 'October 2012',
  maxDocumentWeight: '500 g (documents); heavier merchandise moves as Speed Post Parcel',
  vas: [
    { name: 'Registration (addressee-specific delivery)', fee: '₹5 per item + GST' },
    { name: 'OTP-based secure delivery', fee: '₹5 per item + GST' },
    { name: 'Insurance (up to ₹200)', fee: '₹10 + ₹6 for every additional ₹100 of declared value' },
    { name: 'Proof of Delivery (POD)', fee: '₹10' },
    { name: 'Cash on Delivery (COD)', fee: '₹10 (1.6% of amount, min ₹10)' },
    { name: 'Acknowledgement Due (AD)', fee: '₹3' },
  ],
  discounts: [
    '10% on Speed Post tariff for students',
    '5% special discount for new bulk customers',
  ],
  features: [
    'OTP-based secure delivery',
    'Online payment facility',
    'SMS-based delivery notifications',
    'Convenient online booking',
    'Real-time delivery updates',
    'Registration facility for users',
  ],
}

/* ── 3. Parcels (effective 1 Aug 2026) ────────────────────────────── */

export type ParcelZone = 'local' | 'withinState' | 'zoneMetro' | 'otherStates'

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

export interface ParcelSlab {
  weight: string
  maxG: number
  rates: Record<ParcelZone, number>
}

export interface ParcelTable {
  id: string
  name: string
  who: string
  slabs: ParcelSlab[]
  addlPerKg: Record<ParcelZone, number>
}

/** All parcel tariffs below: S.O. 4241(E) dated 31.07.2026, effective 01.08.2026. GST extra. */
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
  note: 'Credit-facility and advance-deposit-facility discounts apply on monthly revenue slabs. GST extra on all parcel tariffs.',
}

export const PARCEL_RULES = [
  'Only two parcel categories now exist end-to-end: India Post Parcel and Speed Post Parcel — each in Retail and Contractual variants (the old Express Parcel and Business Parcel brands were subsumed in the new structure).',
  'Zonal pricing replaces the old flat (retail) and distance-based (Speed Post Parcel) structures.',
  'APS (Army Postal Service) shipments are classified under “Other States” irrespective of booking location.',
  'NCR municipal areas — all Delhi districts, Faridabad, Ghaziabad, Gurgaon and Gautam Budh Nagar — are treated as Local.',
  'Metro and Zone tariffs are identical at present; if they ever differ, Zone takes priority over Metro.',
]

/* ── 4. Value-added service fees (domestic) ───────────────────────── */

export const VAS_DOMESTIC = [
  {
    product: 'Letters / Letter Cards / Postcards (registered)',
    fee: 'Registration ₹5 · Insurance ₹10 (≤₹200, then ₹6 per ₹100) · POD ₹10 · COD ₹10 · AD ₹3 · Redirection ₹10',
  },
  {
    product: 'Speed Post (documents & parcels)',
    fee: 'Registration included; addressee-specific Registration VAS ₹5 + GST; OTP delivery ₹5 + GST; insurance from ₹10; POD ₹10; COD ₹10 (1.6%, min ₹10); AD ₹3',
  },
  {
    product: 'India Post Parcel (Retail)',
    fee: 'Registration ₹17 (mandatory) · Insurance ₹10 (≤₹200, then ₹6 per ₹100) · POD ₹10 · COD ₹10 (1.6%, min ₹10) · AD ₹3 · Redirection ₹10 · RTS ₹5 · Pickup ₹10',
  },
  {
    product: 'India Post Parcel (Contractual)',
    fee: 'Registration included (SLA) · Insurance at declared value · POD ₹5 (e-POD) · COD ₹10 (1.6%, min ₹10, remitted via eMO) · Pickup included · RTS ₹5',
  },
  {
    product: 'Gyan Post',
    fee: 'Registration ₹5 · OTP delivery ₹5 · POD ₹10 · Insurance at applicable fee · COD ₹10',
  },
]

/* ── 5. International ─────────────────────────────────────────────── */

export const INTERNATIONAL = {
  destinations: 219,
  weightLimits: [
    'Letters — up to 2 kg',
    'Printed papers — up to 2 kg',
    'Literature for the blind — up to 7 kg',
    'M Bags (special bags of newspapers, periodicals, books) — up to 30 kg',
  ],
  sizeLimits: [
    'Letters: max 900 mm combined L+W+D (no single dimension over 600 mm); min surface 90 × 140 mm',
    'Postcards: 14 × 9 cm',
  ],
  fees: [
    { product: 'International Letter / Postcard / Aerogramme (registration)', fee: '₹150' },
    { product: 'International Tracked Packet (registration)', fee: '₹20 · insurance up to ₹50,000 at ₹35' },
    { product: 'International Air / Surface Parcel (registration)', fee: '₹30 · track & trace ₹25 · insurance from ₹50' },
    { product: 'M Bag (registration)', fee: '₹25 · insurance ₹40 · advice of delivery ₹20' },
    { product: 'Acknowledgement / Advice of Delivery', fee: '₹15–₹35 depending on product' },
  ],
  compensation: [
    'Loss / total theft / total damage of registered letter-post item: value of contents or 30 SDR, whichever is less, plus postage paid',
    'M Bag: 150 SDR',
    '1 SDR = ₹115.2060 (for 2026)',
  ],
  note: 'Country- and weight-specific postage (letters, EMS, air/surface parcels, tracked packets) is computed live on the official India Post postage calculator — DAK-360 links to it for exact amounts.',
}

/* ── 6. Money remittance ──────────────────────────────────────────── */

export const REMITTANCE = [
  {
    name: 'eMO (electronic Money Order)',
    max: '₹50,000 per transaction',
    how: 'Booked at any counter or doorstep via postman; money delivered to the addressee’s address or credited to a bank account (IFSC-based)',
  },
  {
    name: 'IMO (Instant Money Order)',
    max: 'Amount as permitted under current limits',
    how: 'Instant transfer between iMO counters; recipient collects against an IMO number and ID proof',
  },
  {
    name: 'International Money Transfer',
    max: 'As per partner limits',
    how: 'Inbound remittances through Western Union / MoneyGram partnerships, paid at post office counters in INR',
  },
  {
    name: 'Mobile / DakPay remittances (IPPB)',
    max: 'UPI / IMPS / NEFT / RTGS limits',
    how: 'IPPB app, DakPay app, assisted mode at counters or doorstep via postman/GDS',
  },
]

export const RATE_SOURCES = [
  {
    label: 'India Post — Domestic Tariff (Schedule I, Post Office Regulations 2024)',
    href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/domestictariff',
  },
  { label: 'PIB — Speed Post (Document) tariff revision, 01.10.2025', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2171937' },
  { label: 'India Post — Calculate Postage (official VAS fee schedule)', href: 'https://www.indiapost.gov.in/calculate-postage' },
  { label: 'India Post — International Tariff', href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/internationalservices/internationaltariff' },
]
