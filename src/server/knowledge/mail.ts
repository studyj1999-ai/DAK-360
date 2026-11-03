/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · mail tariffs & rules (backend)
 *
 * Verified 3 November 2026 from official publications:
 *  • Domestic tariff — indiapost.gov.in "Domestic Tariff" (Schedule I,
 *    Post Office Regulations, 2024) — page current as on 30.10.2026
 *  • Speed Post (documents) — Gazette No. 4256 dated 25.09.2025,
 *    effective 01.10.2025 (PIB Release ID 2171937) — reconfirmed on the
 *    official Premium Services page (30.10.2026): retail rates unchanged
 *  • 24/48 Speed Post — notified July 2026 (PTI), official product page
 *    indiapost.gov.in/speedpost/homepage; effective 01.08.2026
 *  • Value-added service fees — India Post official postage calculator
 * ═══════════════════════════════════════════════════════════════════ */

import type { TariffItem, SpeedSlab, SpeedZone } from './types'

/* ── 1. First-class mail & printed matter (domestic) ─────────────── */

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

export const SPEED_DOC_ZONES: { id: SpeedZone; label: string }[] = [
  { id: 'local', label: 'Local' },
  { id: 'upto200', label: 'Up to 200 km' },
  { id: '201to500', label: '201–500 km' },
  { id: '501to1000', label: '501–1000 km' },
  { id: '1001to2000', label: '1001–2000 km' },
  { id: 'above2000', label: 'Above 2000 km' },
]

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
  dimensions: 'Speed Post document size must not exceed 420 mm × 297 mm × 24 mm (length × breadth × thickness)',
  insurance: 'Insurance facility available up to ₹5.00 lakh',
  vas: [
    { name: 'Registration (addressee-specific delivery)', fee: '₹5 per item + GST' },
    { name: 'OTP-based secure delivery', fee: '₹5 per item + GST' },
    { name: 'Insurance (up to ₹200 basic scale)', fee: '₹10 + ₹6 for every additional ₹100 of declared value' },
    { name: 'Proof of Delivery (POD)', fee: '₹10' },
    { name: 'Cash on Delivery (COD)', fee: '₹10 (1.6% of amount, min ₹10)' },
    { name: 'Acknowledgement Due (AD)', fee: '₹3' },
  ],
  discounts: [
    '10% on Speed Post tariff for students',
    '5% special discount for new bulk customers',
  ],
  walkInDiscounts: [
    { daily: '₹2,000 – ₹1,00,000 booked in a day', discount: '5% (same sender address, any number of bookings)' },
    { daily: 'Above ₹1,00,000 booked in a day', discount: '10% (same sender address, any number of bookings)' },
  ],
  features: [
    'OTP-based secure delivery',
    'Online payment facility',
    'SMS-based delivery notifications',
    'Convenient online booking',
    'Real-time delivery updates',
    'Registration facility for users',
    '24-hour booking facility in selected offices of major cities',
    'Free pick-up for corporate and bulk customers',
    'Book Now Pay Later credit facility for eligible corporate/contract customers',
  ],
  compensation: [
    'Delay in delivery: refund of Speed Post charges',
    'Loss of article, pilferage or damage: double the Speed Post charges or ₹1,000, whichever is less',
  ],
}

/* ── 3. 24/48 Speed Post (time-definite premium, from 1 Aug 2026) ─── */

export const SPEED_2448 = {
  effective: '1 August 2026 (notified July 2026)',
  cities: ['Delhi', 'Mumbai', 'Chennai', 'Kolkata', 'Bengaluru', 'Hyderabad'],
  features: [
    'Next-day delivery promise (24 Speed Post) / 48-hour delivery promise (48 Speed Post)',
    'OTP-based secure delivery — SMS OTP verifies the recipient before handover',
    '7-days-a-week delivery, including Sundays',
    'Money-back guarantee for delayed deliveries',
    'Priority handling from booking to final delivery',
    'Priority air transmission',
    'Real-time tracking across the delivery journey',
  ],
  products: [
    {
      id: 'sp24' as const,
      name: '24 Speed Post',
      promise: 'Delivery within 24 hours',
      retail: '₹38 – ₹186 per item (GST extra), by weight and distance',
      retailSlabs: [
        'Up to 50 g — ₹38 local · ₹94 for delivery across India',
        '51–250 g — ₹118 to ₹154',
        '251–500 g — ₹140 to ₹186',
      ],
      contractual: '₹38 – ₹100 per item for contractual bulk customers',
    },
    {
      id: 'sp48' as const,
      name: '48 Speed Post',
      promise: 'Delivery within 48 hours',
      retail: '₹61 – ₹121 per item (GST extra), by weight and destination',
      retailSlabs: ['Slabs notified by weight and shipping destination — ₹61 to ₹121 apiece'],
      contractual: '₹48 – ₹72 per item for contractual bulk customers',
    },
  ],
  documentDefinition: [
    'For the first time the Department of Posts has notified the DEFINITION OF A DOCUMENT: a letter and any printed or complimentary items without resale value — these attract the lower document-category rates; all other items fall under the parcel category.',
    'Documents include banking, financial services and insurance items: welcome kits or letters, passbooks, cheque books, bank statements, plastic cards, debit cards and credit cards.',
    'Documents include government documents: PAN cards, Aadhaar cards, Electoral Photo Identity cards, passports and driving licences.',
    'Items up to 500 grams like Rakhi envelopes or packages and greeting cards or packages also count as documents — except merchandise or commercial items.',
    'All items other than the defined document items are dealt with under the parcel category.',
  ],
}

/* ── 4. Value-added service fees (domestic) ───────────────────────── */

export const VAS_DOMESTIC = [
  {
    product: 'Letters / Letter Cards / Postcards (registered)',
    fee: 'Registration ₹5 · Insurance ₹10 (≤₹200, then ₹6 per ₹100) · POD ₹10 · COD ₹10 · AD ₹3 · Redirection ₹10',
  },
  {
    product: 'Speed Post (documents & parcels)',
    fee: 'Registration included; addressee-specific Registration VAS ₹5 + GST; OTP delivery ₹5 + GST; insurance from ₹10 (up to ₹5 lakh); POD ₹10; COD ₹10 (1.6%, min ₹10); AD ₹3',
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

/* ── 5. Money remittance ──────────────────────────────────────────── */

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
