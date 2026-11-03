/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · official rules & reference compendium
 *
 * Extracted and verified 3 November 2026 from:
 *  • Post Office Act, 2023 (in force 18 June 2024, S.O. 2352(E))
 *  • Post Office Regulations, 2024 (incl. Schedule I tariff tables and
 *    the parcel regulations reproduced on the official product pages)
 *  • Government Savings Promotion Act, 1873 & PPF Act, 1968
 *  • DoP complaint-registration guidelines (helpline 1924 / call centre
 *    1800-266-66868) and CPGRAMS
 *  • The Documents → Publications / e-Books / Handbooks sections of
 *    indiapost.gov.in (where the official books are stored)
 * ═══════════════════════════════════════════════════════════════════ */

import type { RuleTopic } from './types'

export const RULES_INTRO =
  'The rulebook behind every counter decision — the Acts, the Regulations, the claim and compensation rules, and where each official book lives. Every rule below is drawn from official publications; the linked portals carry the authoritative text.'

export const RULE_TOPICS: RuleTopic[] = [
  {
    id: 'post-office-act-2023',
    title: 'Post Office Act, 2023',
    source: 'Act 14 of 2023 · in force 18 June 2024 (S.O. 2352(E) dated 17.06.2024)',
    points: [
      'Repeals and replaces the Indian Post Office Act, 1898 — a 125-year-old law — with a simple 16-section framework.',
      'Purpose: consolidate and amend the law relating to Post Offices in India and provide for matters connected or incidental thereto.',
      'Enables the Central Government and the Director General (Postal Services) to specify services, standards and rates by notification — the mechanism behind the 2025–26 tariff revisions.',
      'The Post Office retains the exclusive privilege of ISSUING POSTAGE STAMPS (including envelopes, letter cards and postcards bearing imprinted stamps). The 1898 letter-conveyance monopoly is gone.',
      'Provides for interception of postal articles in specified circumstances (public emergency, public safety) on authorised grounds.',
      'Removes the old penal provisions; keeps a single penal provision — a fine up to ₹50,000 for a postal officer opening an article in the course of transmission.',
      'Recognises modern realities: electronic money, electronic stamps, and the Post Office as a delivery partner for citizen services of other bodies.',
      'Consumer protection: the Department specifies standards of service and a complaint redressal mechanism for deficiency in service.',
    ],
  },
  {
    id: 'post-office-regulations-2024',
    title: 'Post Office Regulations, 2024',
    source: 'S.O. 2694(E) dated 16.10.2024 · as amended by Gazette notifications',
    points: [
      'The operational rulebook under the 2023 Act — Rule 9 lists the modes of prepayment of postage (postage stamps, franking impressions of approved machines, and other permitted modes).',
      'Schedule I carries the tariff tables (Table I = domestic postage); the 2025–26 revisions (Speed Post documents w.e.f. 01.10.2025; parcels w.e.f. 01.08.2026) amend these schedules by Gazette notification.',
      'Regulation 87 defines a letter item; Regulation 99 defines the Speed Post document item — the anchors of the new document-vs-parcel classification.',
      'Parcel rules: an item is a parcel if it weighs over 500 g or meets minimum size (100 mm roll / 140 × 90 mm, ±2 mm tolerance); max length 1.5 m, length + girth max 3 m, gross weight max 35 kg.',
      'Every parcel must bear the inscription “India Post Parcel” / “Speed Post Parcel”; non-letter items must be declared “merchandise”.',
      'India Post Parcel moves ordinarily by surface; Speed Post Parcel moves by air (surface only where faster — and then prioritised over India Post Parcel).',
      'Value-added services on parcels: addressee-specific delivery, cash on delivery, insurance and proof of delivery at notified fees.',
      'Parcels must be packed to specification — non-conforming packets are refused at booking; prohibited contents are detained at the nearest office.',
    ],
  },
  {
    id: 'gsp-act-1873',
    title: 'Government Savings Promotion Act, 1873 & PPF Act, 1968',
    source: 'GSP Act 1873 (as amended) · Public Provident Fund Act, 1968',
    points: [
      'The GSP Act, 1873 is the parent law of the National Savings Schemes: Savings Account, Time Deposit, Recurring Deposit, NSC, KVP, MIS, SCSS (SCSS Rules, 2019), Sukanya Samriddhi (SSA Rules, 2016) and MSSC (Scheme of 2023).',
      'PPF runs under its own Public Provident Fund Act, 1968 and the PPF Scheme framed under it — one account per person across post offices and banks.',
      'Nomination is provided under Section 57 of the GSP Act — register at opening or later; change any time during the account’s currency.',
      'Minor accounts: a guardian opens for a minor; a minor of 10 years or more may open and operate independently.',
      'Joint holdings: up to three adults in eligible schemes; single-account limits still apply per adult.',
    ],
  },
  {
    id: 'posb-operations',
    title: 'POSB Operational Rules',
    source: 'DoP SB Orders & scheme rules as amended (2023–2026)',
    points: [
      'KYC under PMLA: Aadhaar-based eKYC or an Officially Valid Document (passport, voter ID, driving licence, NREGA job card) with address proof.',
      'Silent account: no operation for 3 complete financial years → dormant; revival needs fresh KYC and a transaction.',
      'Deceased claims: with nomination — pay the nominee on ID proof; without nomination — up to ₹5 lakh on indemnity bond + affidavit (no succession certificate); above ₹5 lakh — legal evidence required.',
      'Interest: SB on the minimum balance between the 10th and the last day of the month, credited annually; PPF/SSA on the minimum balance between the 5th and the last day, credited 31 March.',
      'The Department generally does not deduct TDS on POSB interest; SCSS interest attracts TDS above the threshold.',
      'PAN quoting: deposits over ₹10 lakh in a financial year; cash transactions over ₹50,000 in a day.',
      'Accounts are transferable between any two post offices in India on request.',
    ],
  },
  {
    id: 'mail-booking-claims',
    title: 'Mail Booking, Insurance & Compensation Rules',
    source: 'Post Office Regulations, 2024 · official product pages & claims guidelines',
    points: [
      'Registration makes an article accountable — trackable from booking to delivery with a unique number.',
      'Insurance: Speed Post and parcel consignments can be insured up to ₹5.00 lakh; the basic insurance fee is ₹10 for value up to ₹200 plus ₹6 per additional ₹100 of declared value.',
      'Speed Post compensation: delay — refund of Speed Post charges; loss/pilferage/damage — double the Speed Post charges or ₹1,000, whichever is less.',
      'Insured articles: compensation is the lower of actual value or insured value.',
      'International registered letter-post: contents value or 30 SDR whichever is less, plus postage paid; M bags 150 SDR; 1 SDR = ₹115.2060 for 2026.',
      'VPP (Value Payable Post) and eMO: maximum ₹50,000 per transaction.',
      'Prohibited articles (explosives, dangerous, filthy items, etc.) are refused at booking and detained if detected in transit.',
    ],
  },
  {
    id: 'prohibited-items',
    title: 'Prohibited & Restricted Articles',
    source: 'Post Office Regulations, 2024 · official Prohibited Items guidance (indiapost.gov.in)',
    points: [
      'Postal articles must not contain explosives (gunpowder, dynamite, detonators and the like), or any inflammable, dangerous or filthy substance.',
      'Prohibited classes of goods: corrosives (acids, alkalis), flammable liquids and solids, compressed/liquefied gases, oxidising substances, poisonous or infectious substances, and radioactive material.',
      'Narcotic drugs and psychotropic substances must not be sent by post.',
      'Obscene or indecent articles — and any article whose transmission by post is an offence — are prohibited.',
      'Live animals are generally prohibited; the classic permitted exceptions are bees, leeches and silkworms, accepted only under prescribed conditions.',
      'Indian currency notes and coins are subject to RBI/Government restrictions and may not be posted except as specially permitted.',
      'Counterfeit or fictitious stamps, and counterfeit coins or currency notes, are refused; lottery tickets and advertisements are subject to the Lottery (Regulation) Act, 1998.',
      'Prohibited articles are refused at booking; if detected in transit they are detained at the nearest post office and dealt with as instructed.',
      'For international mail, the prohibitions of the destination postal administration and Indian customs rules apply in addition.',
    ],
  },
  {
    id: 'grievance',
    title: 'Grievance Redressal',
    source: 'India Post complaint-registration guidelines · CPGRAMS',
    points: [
      'Helpline: 1924 (toll-free from most networks) for registering and tracking complaints.',
      'All-India call centre: 1800-266-66868, 8 AM to 8 PM (all days except holidays).',
      'Online: India Post website “Register Complaint” and CPGRAMS (cpgrams.gov.in) for escalation to the Department.',
      'Escalation ladder: sub/post office → Divisional Head → Regional Head (PMG) → Chief Postmaster General of the Circle → Department of Posts.',
      'Track any complaint with the registration number; service standards for different mail classes are published by the Department.',
    ],
  },
]

/** The official reference library — where the books and manuals are stored. */
export const RULES_LIBRARY = [
  {
    name: 'India Post — Documents section',
    what: 'Acts & Policies, Annual Reports, Customs Declarations, e-Books, Forms, Gazette Notifications, Guidelines, Orders & Notices, Press Releases, Publications, Recruitment Rules',
    where: 'indiapost.gov.in → Documents',
  },
  {
    name: 'Post Office Guide & Postal Manuals',
    what: 'The classic reference set — Post Office Guide (mail rules), Postal Manual volumes and handbooks, carried in the e-Books / Handbooks / Publications shelves',
    where: 'indiapost.gov.in → Documents → e-Books / Handbooks / Publications',
  },
  {
    name: 'Domestic & international tariff pages',
    what: 'Schedule I tariff tables (letters, cards, book post, periodicals, Gyan Post) and international products and fees',
    where: 'indiapost.gov.in → Mail Products → Domestic Tariff / International Tariff',
  },
  {
    name: 'Postage calculator',
    what: 'Official live calculator for exact postage by product, weight, PIN codes and destination — the authority for country-wise international rates',
    where: 'indiapost.gov.in → Calculate Postage',
  },
  {
    name: 'IPPB — Rates & Charges',
    what: 'The complete, current IPPB schedule: interest rates by account and balance slab, and every service charge',
    where: 'ippbonline.bank.in → Rates & Charges',
  },
  {
    name: 'PLI / RPLI portals',
    what: 'Policy servicing, premium calculators, claim forms, bonus notifications and FAQs for both PLI and RPLI',
    where: 'pli.indiapost.gov.in / rpli.indiapost.gov.in',
  },
  {
    name: 'Ministry of Finance — small savings notifications',
    what: 'Quarterly interest-rate notifications for all National Savings Schemes (also carried by PIB)',
    where: 'finmin.nic.in / pib.gov.in',
  },
  {
    name: 'National Savings Institute',
    what: 'Scheme rules, agent portal and small-savings literature',
    where: 'nsiindia.gov.in',
  },
]
