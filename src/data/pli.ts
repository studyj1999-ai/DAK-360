/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — Postal Life Insurance (PLI) & Rural Postal Life Insurance
 * (RPLI) data — verified 3 Nov 2026.
 *
 * Bonus rates: FY 2026-27 (effective 1 April 2026) — PLI Gazette
 * notification (WLA ₹76, EA ₹52, AEA ₹48 per ₹1,000 SA; terminal bonus
 * ₹20 per ₹10,000 capped at ₹1,000 for 20-year+ WLA/EA policies).
 * RPLI: latest declared reversionary bonus (WLA ₹60, EA ₹48, AEA ₹45).
 * Eligibility expansion: from 14 Aug 2026 an operative savings account
 * (POSB or any scheduled bank) is an additional RPLI eligibility route.
 * ═══════════════════════════════════════════════════════════════════ */

export const PLI_INTRO = {
  history:
    'Postal Life Insurance (PLI) started on 1 February 1884 as a welfare scheme for postal employees — making it the oldest life insurer in India. Over 140 years later it covers central/state government and semi-government employees, defence and paramilitary personnel, PSU and bank employees, professionals, graduates and employees of listed companies.',
  rpliHistory:
    'Rural Postal Life Insurance (RPLI) was introduced on 24 October 1995 on the recommendations of the Malhotra Committee, to provide life insurance to rural India at low premiums with high bonus.',
  admin:
    'Both funds are administered by the Directorate of Postal Life Insurance, Department of Posts. Policies are traditional participating plans — they earn simple reversionary bonuses declared annually.',
}

export interface InsurancePolicy {
  id: string
  name: string
  hindiName: string
  plan: string
  family: 'PLI' | 'RPLI'
  entryAge: string
  maxSa: string
  term: string
  bonus: string
  features: string[]
}

export const PLI_POLICIES: InsurancePolicy[] = [
  {
    id: 'suraksha',
    name: 'Suraksha',
    hindiName: 'Whole Life Assurance',
    plan: 'WLA',
    family: 'PLI',
    entryAge: '19–55 years',
    maxSa: '₹50 lakh',
    term: 'Whole life (maturity/claim at 80 or death)',
    bonus: '₹76 per ₹1,000 SA per year (FY 2026-27)',
    features: [
      'Lowest premium for the highest bonus — the flagship PLI plan',
      'Sum assured + accrued bonus payable on death, or to the policyholder at 80',
      'Loan facility and surrender after specified periods',
      'Optional conversion to Endowment Assurance at any time before 58',
    ],
  },
  {
    id: 'santosh',
    name: 'Santosh',
    hindiName: 'Endowment Assurance',
    plan: 'EA',
    family: 'PLI',
    entryAge: '19–55 years',
    maxSa: '₹50 lakh',
    term: '5–40 years (maturity age up to 60)',
    bonus: '₹52 per ₹1,000 SA per year (FY 2026-27)',
    features: [
      'Lump sum on survival to maturity or on death within the term',
      'The most popular savings-plus-protection PLI plan',
      'Eligible for terminal bonus on 20-year-plus terms',
    ],
  },
  {
    id: 'suvidha',
    name: 'Suvidha',
    hindiName: 'Convertible Whole Life Assurance',
    plan: 'CWLA',
    family: 'PLI',
    entryAge: '19–50 years',
    maxSa: '₹50 lakh',
    term: 'Whole life, convertible after 5 years into Endowment',
    bonus: '₹76 (as WLA) before conversion · ₹52 (as EA) after conversion',
    features: [
      'Starts as whole life at low premium; convert to endowment after 5 completed years',
      'Conversion is automatic at the end of the 6th year unless declined',
      'Ideal for young earners who want to lock low premiums early',
    ],
  },
  {
    id: 'sumangal',
    name: 'Sumangal',
    hindiName: 'Anticipated Endowment Assurance (Money Back)',
    plan: 'AEA',
    family: 'PLI',
    entryAge: '19–45 years (15-yr term) · 19–40 years (20-yr term)',
    maxSa: '₹50 lakh',
    term: '15 or 20 years',
    bonus: '₹48 per ₹1,000 SA per year (FY 2026-27)',
    features: [
      'Money back: 20% of SA at 6, 9, 12 years (15-yr plan) or at 6, 9, 12, 15 years (20-yr plan)',
      'Balance 40% of SA + accrued bonus paid at maturity or on death',
      'Survival benefits are paid even if a claim is pending — no, they lapse on death claim; the balance SA + full bonus is paid',
    ],
  },
  {
    id: 'yugal',
    name: 'Yugal Suraksha',
    hindiName: 'Joint Life Assurance',
    plan: 'JLA',
    family: 'PLI',
    entryAge: '21–45 years (both spouses)',
    maxSa: '₹50 lakh (on either/both lives)',
    term: '5–20 years',
    bonus: '₹52 per ₹1,000 SA per year (FY 2026-27)',
    features: [
      'One policy covering both spouses; premium at 10% discount vs two separate EA policies',
      'Sum assured payable on the death of either spouse; maturity benefit on survival of both',
      'Both must be eligible for PLI',
    ],
  },
  {
    id: 'baljeevan',
    name: 'Bal Jeevan Bima',
    hindiName: "Children's Policy",
    plan: 'CJP',
    family: 'PLI',
    entryAge: '5–20 years (child)',
    maxSa: '₹1 lakh or equal to the parent’s SA, whichever is less (as per current schedule)',
    term: 'Maturity at 25 years of age or policy term, as applicable',
    bonus: '₹52 per ₹1,000 SA per year (FY 2026-27)',
    features: [
      'For children of PLI-insured parents — the parent remains the proposer',
      'Premiums stop on the parent’s death (waiver) and the policy runs to maturity',
      'Sum assured + bonus paid to the child at maturity',
    ],
  },
]

export const RPLI_POLICIES: InsurancePolicy[] = [
  {
    id: 'gram-suraksha',
    name: 'Gram Suraksha',
    hindiName: 'Whole Life Assurance',
    plan: 'WLA',
    family: 'RPLI',
    entryAge: '19–55 years',
    maxSa: '₹10 lakh',
    term: 'Whole life (maturity/claim at 80 or death)',
    bonus: '₹60 per ₹1,000 SA per year (latest declaration)',
    features: [
      'The rural flagship — lowest premium, highest RPLI bonus',
      'Sum assured + bonus on death, or to the policyholder at 80',
      'Loan and surrender facilities available',
    ],
  },
  {
    id: 'gram-santosh',
    name: 'Gram Santosh',
    hindiName: 'Endowment Assurance',
    plan: 'EA',
    family: 'RPLI',
    entryAge: '19–55 years',
    maxSa: '₹10 lakh',
    term: '5–40 years (maturity age up to 60)',
    bonus: '₹48 per ₹1,000 SA per year (latest declaration)',
    features: ['Savings plus protection for rural families', 'Terminal bonus on 20-year-plus terms'],
  },
  {
    id: 'gram-suvidha',
    name: 'Gram Suvidha',
    hindiName: 'Convertible Whole Life Assurance',
    plan: 'CWLA',
    family: 'RPLI',
    entryAge: '19–50 years',
    maxSa: '₹10 lakh',
    term: 'Whole life, convertible to Endowment after 5 years',
    bonus: '₹60 as WLA before conversion · ₹48 as EA after conversion',
    features: ['Whole life rates now, endowment certainty later', 'Conversion at the end of the 6th year unless declined'],
  },
  {
    id: 'gram-sumangal',
    name: 'Gram Sumangal',
    hindiName: 'Anticipated Endowment Assurance (Money Back)',
    plan: 'AEA',
    family: 'RPLI',
    entryAge: '19–45 years (15-yr) · 19–40 years (20-yr)',
    maxSa: '₹10 lakh',
    term: '15 or 20 years',
    bonus: '₹45 per ₹1,000 SA per year (latest declaration)',
    features: [
      'Periodic money back — 20% of SA at intervals, balance 40% + bonus at maturity',
      'Popular with farmers and self-help groups for periodic liquidity',
    ],
  },
  {
    id: 'gram-priya',
    name: 'Gram Priya',
    hindiName: '10-Year Anticipated Endowment',
    plan: '10-Yr AEA',
    family: 'RPLI',
    entryAge: '19–50 years',
    maxSa: '₹10 lakh',
    term: '10 years',
    bonus: 'AEA rates as declared (10-year plan)',
    features: [
      'Short 10-year money-back plan — 20% at intervals, balance + bonus at maturity',
      'Ideal for short-horizon savings with life cover',
    ],
  },
  {
    id: 'bal-jeevan-rpli',
    name: 'Bal Jeevan Bima',
    hindiName: "Children's Policy",
    plan: 'CJP',
    family: 'RPLI',
    entryAge: '5–20 years (child)',
    maxSa: '₹1 lakh or equal to the parent’s SA, whichever is less (as per current schedule)',
    term: 'Maturity as per schedule',
    bonus: 'EA rates as declared',
    features: ['For children of RPLI-insured parents', 'Premium waiver on parent’s death — policy continues to maturity'],
  },
]

export const PLI_BONUS_TABLE = {
  heading: 'Bonus rates — FY 2026-27 (effective 1 April 2026)',
  pli: [
    { plan: 'Whole Life Assurance (Suraksha)', rate: '₹76 per ₹1,000 SA / year' },
    { plan: 'Endowment Assurance (Santosh)', rate: '₹52 per ₹1,000 SA / year' },
    { plan: 'Convertible WLA (Suvidha) — before conversion', rate: '₹76 per ₹1,000 SA / year' },
    { plan: 'Anticipated EA (Sumangal)', rate: '₹48 per ₹1,000 SA / year' },
    { plan: 'Joint Life (Yugal Suraksha)', rate: '₹52 per ₹1,000 SA / year' },
    { plan: 'Children (Bal Jeevan Bima)', rate: '₹52 per ₹1,000 SA / year' },
    { plan: 'Terminal bonus (WLA & EA, term ≥ 20 years)', rate: '₹20 per ₹10,000 SA, capped at ₹1,000' },
  ],
  rpli: [
    { plan: 'Whole Life Assurance (Gram Suraksha)', rate: '₹60 per ₹1,000 SA / year' },
    { plan: 'Endowment Assurance (Gram Santosh)', rate: '₹48 per ₹1,000 SA / year' },
    { plan: 'Anticipated EA (Gram Sumangal / Gram Priya)', rate: '₹45 per ₹1,000 SA / year' },
    { plan: 'Convertible WLA (Gram Suvidha)', rate: 'WLA rate before conversion · EA rate after' },
    { plan: 'Terminal bonus (WLA & EA, term ≥ 20 years)', rate: '₹20 per ₹10,000 SA, capped at ₹1,000' },
  ],
  note: 'Bonuses are simple reversionary and declared annually by the Department of Posts; once vested they are guaranteed. Future rates may change. Interim bonus at the same rate is payable for claims in the current year. Verify the current notification at pli.indiapost.gov.in.',
}

export const PLI_ELIGIBILITY = {
  pli: [
    'Central and State Government employees (including defence services and paramilitary)',
    'Employees of local bodies, PSUs, financial institutions, nationalised and scheduled commercial banks, and eligible cooperative societies',
    'Employees of educational institutions (government-recognised)',
    'Professionals: doctors, engineers, CAs, lawyers, architects, journalists',
    'Employees of NSE / BSE listed companies',
    'Graduates and diploma holders from recognised institutions',
  ],
  rpli: [
    'Persons ordinarily resident in rural areas of India (traditional route), and',
    'From 14 August 2026: any person holding an operative savings account with the Post Office Savings Bank or any Scheduled Bank in India is additionally eligible — rural residence is no longer the only route (age, sum-assured and underwriting norms still apply)',
  ],
  pliMax: '₹50 lakh (adult plans) · ₹10 lakh (RPLI)',
  minSa: '₹20,000 (as per current schedule)',
}

export const PLI_CLAIMS = [
  {
    step: '1. Intimation',
    detail:
      'Inform the servicing post office (or pli.indiapost.gov.in / PLI customer portal) within 30 days of the event (death) or before maturity. Death claims: submit claim form, original policy, death certificate, NEFT mandate and KYC.',
  },
  {
    step: '2. Documentation',
    detail:
      'Maturity/ survival claim: policy bond, discharge voucher, ID/address proof, NEFT mandate. Death claim additionally: death certificate, claimant statement, nomination/ legal heir proof, medical attendant’s certificate (early claims).',
  },
  {
    step: '3. Processing',
    detail:
      'Claims are normally settled within 30 days of receipt of complete papers. Early death claims (within 3 years of policy/ revival) require deeper investigation and may take up to 90-120 days.',
  },
  {
    step: '4. Settlement',
    detail:
      'Payment is credited by NEFT/ AADHAAR-enabled credit to the claimant. Accrued bonus (including interim bonus for the claim year) is paid with the sum assured. Terminal bonus applies to eligible 20-year-plus WLA/EA terms.',
  },
]

export const PLI_OPERATIONS = [
  'Premium modes: monthly (salary deduction for employees), quarterly, half-yearly, yearly; grace period one month (30 days)',
  'Rebate: ~2% for yearly and ~1% for half-yearly modes (as per current schedule)',
  'Loan against policy: after 3 completed years (EA) / 4 years (WLA) — up to a percentage of surrendered value',
  'Surrender: EA after 3 years; WLA after 4 years — surrender value is a percentage of paid premiums/ accrued bonus as per tables',
  'Revival of lapsed policy: within 5 years of the first unpaid premium, with arrears and interest',
  'Duplicate policy: issued on indemnity bond in case of loss',
  'Nomination: allowed at inception or later (Section 128 / policy conditions); change recorded by endorsement',
  'Tax: premiums qualify for deduction under §80C; maturity/ death proceeds are tax-free subject to prevailing rules (§10(10D) conditions)',
  'Transfer of policy between circles / post offices on request, free of charge',
]

export const PLI_EXAM_FACTS = [
  'PLI was introduced on 1 February 1884 — the oldest life insurance in India (for postal employees then).',
  'RPLI was introduced on 24 October 1995 (Malhotra Committee recommendation).',
  'PLI max sum assured ₹50 lakh; RPLI ₹10 lakh (adult plans).',
  'FY 2026-27 bonus: Suraksha ₹76, Santosh ₹52, Sumangal ₹48 per ₹1,000 SA.',
  'Terminal bonus: ₹20 per ₹10,000 SA, maximum ₹1,000 — only for WLA & EA with 20+ year terms.',
  'Suvidha (CWLA) converts to endowment after 5 years (automatically at the end of the 6th year unless declined).',
  'Yugal Suraksha covers both spouses with a ~10% premium discount.',
  'Sumangal pays 20% money-back at intervals with 40% + bonus at the end.',
  'From 14 August 2026, an operative POSB/scheduled-bank savings account makes a customer eligible for RPLI.',
  'PLI/RPLI claim settlement window: 30 days for complete papers.',
]
