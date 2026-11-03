/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · shared types (backend)
 *
 * This folder (src/server/knowledge) is the single source of truth for
 * every fact, rate and rule served by the app. It is SERVER-ONLY data:
 *  • /api/knowledge      serves it to the frontend as JSON
 *  • /api/ai             grounds DAK AI on it (see brain.ts)
 * The frontend never imports these files directly — only their types,
 * which are erased at compile time.
 * ═══════════════════════════════════════════════════════════════════ */

/* ── Mail & tariffs ───────────────────────────────────────────────── */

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

export type SpeedZone =
  | 'local'
  | 'upto200'
  | '201to500'
  | '501to1000'
  | '1001to2000'
  | 'above2000'

export interface SpeedSlab {
  weight: string
  maxG: number
  rates: Record<SpeedZone, number>
}

export interface Speed2448Product {
  id: 'sp24' | 'sp48'
  name: string
  promise: string
  retail: string
  retailSlabs: string[]
  contractual: string
}

export type ParcelZone = 'local' | 'withinState' | 'zoneMetro' | 'otherStates'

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

/* ── Savings (POSB) ───────────────────────────────────────────────── */

export interface PosbRateRow {
  scheme: string
  rate: string
  freq: string
}

export type SchemeStatus = 'open' | 'closed'

export interface PosbScheme {
  id: string
  name: string
  short: string
  status: SchemeStatus
  headline: string
  rate: string
  minOpen: string
  maxDeposit: string
  tenure: string
  who: string
  interest: string
  tax: string
  features: string[]
  rules: string[]
  goodToKnow: string
}

/* ── IPPB ─────────────────────────────────────────────────────────── */

export interface IppbAccount {
  id: string
  name: string
  tag: 'core' | 'premium' | 'special'
  headline: string
  eligibility: string
  opening: string
  renewal: string
  minBalance: string
  maxEod: string
  interest: string
  highlights: string[]
}

/* ── PLI / RPLI ───────────────────────────────────────────────────── */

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

/* ── Products catalogue ───────────────────────────────────────────── */

export type ProductCategory = 'mail' | 'international' | 'business' | 'financial' | 'citizen'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  tagline: string
  what: string
  features: string[]
  rates?: string[]
  ratesNote?: string
  rules?: string[]
  link?: { label: string; href: string }
}

/* ── Study material ───────────────────────────────────────────────── */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'note'; tone: 'info' | 'warn' | 'exam' | 'trick'; text: string }
  | { type: 'qa'; q: string; a: string }

export interface Chapter {
  id: string
  subjectId: string
  title: string
  minutes: number
  summary: string
  blocks: Block[]
}

export interface Subject {
  id: string
  name: string
  icon: string
  blurb: string
}

export interface Track {
  id: string
  name: string
  full: string
  pattern: string
  eligibility: string
  accent: string
}

/* ── Quiz & feed ──────────────────────────────────────────────────── */

export interface QuizQuestion {
  id: string
  subjectId: string
  q: string
  options: string[]
  answer: number
  explain: string
}

export interface FeedItem {
  id: string
  tag: 'Tariff' | 'Banking' | 'Insurance' | 'Product' | 'Notification'
  title: string
  date: string
  sortDate: string
  summary: string
  link?: { label: string; href: string }
}

/* ── Rules compendium ─────────────────────────────────────────────── */

export interface RuleTopic {
  id: string
  title: string
  source: string
  points: string[]
}

/* ── Assembled knowledge base (the API response shape) ────────────── */

export interface KnowledgeBase {
  meta: {
    app: string
    updatedAt: string
    version: string
  }
  rates: {
    updatedAt: string
    domesticTariff: TariffItem[]
    speedDocZones: { id: SpeedZone; label: string }[]
    speedPostDocs: SpeedSlab[]
    speedPostFacts: {
      effective: string
      gazette: string
      lastRevisedBefore: string
      maxDocumentWeight: string
      vas: { name: string; fee: string }[]
      discounts: string[]
      features: string[]
      walkInDiscounts: { daily: string; discount: string }[]
      compensation: string[]
      dimensions: string
      insurance: string
    }
    speed2448: {
      effective: string
      cities: string[]
      features: string[]
      products: Speed2448Product[]
      documentDefinition: string[]
    }
    vasDomestic: { product: string; fee: string }[]
    remittance: { name: string; max: string; how: string }[]
    parcelZoneLabels: Record<ParcelZone, string>
    parcelZones: { zone: string; areas: string }[]
    parcelTables: ParcelTable[]
    lastMile: {
      name: string
      intro: string
      rules: string[]
      slabs: { weight: string; deliveryOffice: number; hub: number }[]
    }
    parcelDiscounts: {
      title: string
      rows: { monthly: string; credit: string; advance: string }[]
      note: string
    }
    parcelWalkinDiscounts: {
      title: string
      rows: { daily: string; discount: string }[]
      note: string
    }
    parcelServiceStandards: {
      title: string
      rows: { category: string; time: string }[]
      branchOfficeNote: string
      localMeans: string[]
    }
    parcelRules: string[]
    parcelRegulations: string[]
    international: {
      destinations: number
      weightLimits: string[]
      sizeLimits: string[]
      fees: { product: string; fee: string }[]
      compensation: string[]
      note: string
    }
    sources: { label: string; href: string }[]
  }
  savings: {
    quarter: string
    note: string
    rateTable: PosbRateRow[]
    schemes: PosbScheme[]
    commonRules: string[]
    source: { rates: string; rules: string }
  }
  ippb: {
    about: {
      name: string
      tagline: string
      setup: string
      model: string
      ceo: string
      contact: { phone: string; email: string; unauthorizedTxn: string }
    }
    milestones: {
      asOn: string
      items: { value: string; label: string; note?: string }[]
      foundationDay: string
    }
    accounts: IppbAccount[]
    doorstep: {
      headline: string
      intro: string
      slots: string
      charges: string
      services: { name: string; detail: string }[]
    }
    services: { id: string; name: string; icon: string; what: string; points: string[] }[]
    chargesNote: string
    apps: { name: string; detail: string }[]
    examFacts: string[]
  }
  pli: {
    intro: { history: string; rpliHistory: string; admin: string }
    policies: InsurancePolicy[]
    bonus: {
      heading: string
      pli: { plan: string; rate: string }[]
      rpli: { plan: string; rate: string }[]
      note: string
    }
    eligibility: {
      pli: string[]
      rpli: string[]
      pliMax: string
      minSa: string
    }
    claims: { step: string; detail: string }[]
    operations: string[]
    examFacts: string[]
  }
  products: {
    categories: Record<ProductCategory, { label: string; blurb: string; tile: string }>
    items: Product[]
  }
  rules: {
    intro: string
    topics: RuleTopic[]
    library: { name: string; what: string; where: string }[]
  }
  study: {
    tracks: Track[]
    subjects: Subject[]
    chapters: Chapter[]
  }
  quiz: {
    bank: QuizQuestion[]
  }
  feed: {
    items: FeedItem[]
  }
}
