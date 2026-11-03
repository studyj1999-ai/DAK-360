/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · international mail + rate-book meta
 *
 * International fees/limits — indiapost.gov.in international tariff
 * (verified Nov 2026). Country- and weight-specific postage is computed
 * live on the official India Post postage calculator.
 * ═══════════════════════════════════════════════════════════════════ */

export const RATES_UPDATED = '3 November 2026'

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
  note: 'Country- and weight-specific postage (letters, EMS, air/surface parcels, tracked packets) is computed live on the official India Post postage calculator — DAK 360 links to it for exact amounts.',
}

export const RATE_SOURCES = [
  {
    label: 'India Post — Domestic Tariff (Schedule I, Post Office Regulations 2024)',
    href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/domestictariff',
  },
  {
    label: 'India Post — India Post Parcel (Retail) — official product page & tariff',
    href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/indiapostparcel',
  },
  {
    label: 'India Post — Speed Post Parcel (Domestic) — official product page & tariff',
    href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/speedpostparceldomestic',
  },
  { label: 'India Post — 24/48 Speed Post (official product page)', href: 'https://www.indiapost.gov.in/speedpost/homepage' },
  { label: 'PIB — Speed Post (Document) tariff revision, 01.10.2025', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2171937' },
  { label: 'India Post — Calculate Postage (official VAS fee schedule)', href: 'https://www.indiapost.gov.in/calculate-postage' },
  { label: 'India Post — International Tariff', href: 'https://www.indiapost.gov.in/mail&Parcel/mailproducts/internationalservices/internationaltariff' },
]
