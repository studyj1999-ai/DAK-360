/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · official updates feed (backend)
 * Sourced updates, Nov 2026. Newest: the Pan-India IMS rollout
 * (OM 25-09/2026-LI, effective 25 Nov 2026) and the PostGPT
 * employee AI assistant. Earlier: 24/48 Speed Post launch, the
 * notified document definition, Q3 FY 2026-27 rate continuation.
 * ═══════════════════════════════════════════════════════════════════ */

import type { FeedItem } from './types'

export const FEED: FeedItem[] = [
  {
    id: 'f-ims-rollout',
    tag: 'Insurance',
    title: 'IMS — Insurance Management Solution rolls out Pan-India from 25 November 2026',
    date: '23 November 2026',
    sortDate: '2026-11-23',
    summary:
      'OM No. 25-09/2026-LI dated 23.11.2026: after a successful proof of concept at 6 CPCs, all PLI/RPLI processing moves to IMS — an end-to-end platform with an Agent Portal (eKYC onboarding, STP of eligible non-medical proposals, commission tracking) and a Customer Portal (online policy purchase, premium payment, grievance redressal). POLI Rules 2011 continue to govern operations; exceptional transactions are reported through APIT, and migrated-data discrepancies go to CEPT.',
    link: { label: 'DOP Forum — WhatsApp channel', href: 'https://whatsapp.com/channel/0029VaZCmci4inoxXG5Kul3X' },
  },
  {
    id: 'f-postgpt',
    tag: 'Product',
    title: 'PostGPT — India Post launches an AI knowledge assistant for employees',
    date: 'November 2026',
    sortDate: '2026-11-23',
    summary:
      'PostGPT answers postal rules, SOPs, manual and service-matter questions with document references — Postal Manual, SOP documents, Office Orders, Rule Books. Voice input, past chats grouped by day (Ctrl+K), Save-as-PDF with references, answer rating. For India Post employees only, at app.indiapost.gov.in/postgpt/home.',
    link: { label: 'Open PostGPT', href: 'https://app.indiapost.gov.in/postgpt/home' },
  },
  {
    id: 'f1',
    tag: 'Tariff',
    title: 'Parcels move to a uniform zonal tariff from 1 August 2026',
    date: '1 August 2026',
    sortDate: '2026-08-01',
    summary:
      'S.O. 4241(E) dated 31.07.2026 replaced flat/state/distance parcel pricing with four columns — Local, Within State, Zone/Metro, Other States — for India Post Parcel and Speed Post Parcel (Retail & Contractual). The contractual-only “Last Mile” service was introduced for local e-commerce delivery, and monthly-revenue discounts now run 5–17%.',
    link: { label: 'Parcel Directorate OM (PDF)', href: 'https://utilities.cept.gov.in/dop/pdfbind.ashx?id=15332' },
  },
  {
    id: 'f2',
    tag: 'Banking',
    title: 'IPPB celebrates 9th Foundation Day — 13.25 crore customers, three new platforms',
    date: '1 September 2026',
    sortDate: '2026-09-01',
    summary:
      'As on 31.03.2026 IPPB serves 13.25 crore customers (77% rural, 49% women) with ₹29,104 crore deposits. It launched the DakPay Sound Box for merchants, a Digital Insurance Technology Platform and a Digital Mutual Fund Platform.',
    link: { label: 'PIB release', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2305689' },
  },
  {
    id: 'f3',
    tag: 'Insurance',
    title: 'PLI bonus declared for FY 2026-27: ₹76 / ₹52 / ₹48 per ₹1,000',
    date: 'April 2026',
    sortDate: '2026-04-01',
    summary:
      'Whole Life (Suraksha) earns ₹76, Endowment (Santosh/Yugal/Bal Jeevan) ₹52 and Anticipated Endowment (Sumangal) ₹48 per ₹1,000 sum assured for FY 2026-27, effective 1 April 2026. Terminal bonus stays ₹20 per ₹10,000 (max ₹1,000) for 20-year-plus WLA/EA terms.',
  },
  {
    id: 'f4',
    tag: 'Insurance',
    title: 'RPLI eligibility expanded from 14 August 2026',
    date: '14 August 2026',
    sortDate: '2026-08-14',
    summary:
      'An operative savings account with POSB or any scheduled bank is now an additional eligibility route for Rural Postal Life Insurance — rural residence is no longer the only way to qualify. Age, sum-assured and underwriting norms continue to apply.',
  },
  {
    id: 'f5',
    tag: 'Tariff',
    title: 'Speed Post document tariff revised after 13 years — effective 1 October 2025',
    date: '1 October 2025',
    sortDate: '2025-10-01',
    summary:
      'First revision since October 2012: up to 50 g now ₹19 local / ₹47 anywhere; 51–250 g ₹24–₹77; 251–500 g ₹28–₹93 (GST extra). New VAS: ₹5 registration (addressee-specific) and ₹5 OTP-based delivery; 10% student discount; 5% new-bulk discount.',
    link: { label: 'PIB release', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2171937' },
  },
  {
    id: 'f6',
    tag: 'Notification',
    title: 'Small savings rates unchanged for Oct–Dec 2026 (Q3 FY 2026-27)',
    date: '30 September 2026',
    sortDate: '2026-09-30',
    summary:
      'The Ministry of Finance kept all small savings rates unchanged for the October–December 2026 quarter — the streak running since 1 April 2021. SCSS & SSA stay at 8.2%, NSC 7.7%, 5-yr TD & KVP 7.5%, PPF 7.1%.',
  },
  {
    id: 'f7',
    tag: 'Product',
    title: 'Gyan Post — the educational-books product on the tariff page',
    date: '2025',
    sortDate: '2025-06-01',
    summary:
      'Gyan Post carries syllabus books, government correspondence-course material, socially/culturally significant literature and competitive-exam textbooks from 300 g to 5 kg — always trackable, address-specific, surface mode. ₹20 up to 300 g and ₹25 for 301–500 g (GST extra).',
  },
  {
    id: 'f-2448',
    tag: 'Product',
    title: '24/48 Speed Post launched — time-definite delivery in six cities',
    date: '27 July 2026',
    sortDate: '2026-07-27',
    summary:
      'Alongside the parcel reform effective 01.08.2026, the Department notified 24 Speed Post (24-hour delivery) and 48 Speed Post (48-hour) — retail ₹38–₹186 (24) and ₹61–₹121 (48), contractual ₹38–₹100 and ₹48–₹72, GST extra. Features: money-back guarantee, OTP secure delivery, Sunday delivery. Regular retail Speed Post document rates are unchanged. The same notification defined “document” for the first time — everything without resale value beyond letters (banking kits, PAN/Aadhaar, greeting items ≤500 g) stays in the cheaper document category.',
    link: { label: 'Official 24/48 Speed Post page', href: 'https://www.indiapost.gov.in/speedpost/homepage' },
  },
  {
    id: 'f-rates-q3',
    tag: 'Notification',
    title: 'Small savings rates unchanged for October–December 2026',
    date: '30 September 2026',
    sortDate: '2026-09-30',
    summary:
      'The Ministry of Finance kept all small savings rates unchanged for Q3 FY 2026-27 — the run of stable rates continues since 1 April 2021: SB 4.0%, TD 6.9–7.5%, RD 6.7%, NSC 7.7%, KVP 7.5% (115 months), MIS 7.4%, SCSS 8.2%, PPF 7.1%, SSA 8.2%.',
  },
]
