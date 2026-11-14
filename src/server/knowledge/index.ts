/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · assembler (backend entry point)
 *
 * Assembles every knowledge module into one typed KnowledgeBase.
 * Consumed by:
 *  • GET /api/knowledge        → serves any section to the frontend
 *  • POST /api/ai              → grounds DAK AI via brain.ts
 *
 * To add or correct a fact, edit the relevant module in this folder —
 * the API, the frontend and DAK AI all update together.
 * ═══════════════════════════════════════════════════════════════════ */

import type { KnowledgeBase } from './types'
import { DOMESTIC_TARIFF, SPEED_DOC_ZONES, SPEED_POST_DOCS, SPEED_POST_FACTS, SPEED_2448, VAS_DOMESTIC, REMITTANCE } from './mail'
import { PARCEL_TABLES, PARCEL_ZONE_LABELS, PARCEL_ZONES, LAST_MILE, PARCEL_DISCOUNTS, PARCEL_WALKIN_DISCOUNTS, PARCEL_SERVICE_STANDARDS, PARCEL_RULES, PARCEL_REGULATIONS } from './parcels'
import { INTERNATIONAL, RATES_UPDATED, RATE_SOURCES } from './international'
import { POSB_RATES_QUARTER, POSB_RATES_NOTE, POSB_RATE_TABLE, POSB_SCHEMES, POSB_COMMON_RULES, POSB_SOURCE } from './savings'
import { IPPB_ABOUT, IPPB_MILESTONES, IPPB_ACCOUNTS, IPPB_DOORSTEP, IPPB_SERVICES, IPPB_CHARGES_NOTE, IPPB_APP, IPPB_EXAM_FACTS } from './ippb'
import { PLI_INTRO, PLI_POLICIES, RPLI_POLICIES, PLI_BONUS_TABLE, PLI_ELIGIBILITY, PLI_CLAIMS, PLI_OPERATIONS, PLI_EXAM_FACTS } from './pli'
import { CATEGORY_META, PRODUCTS } from './products'
import { RULES_INTRO, RULE_TOPICS, RULES_LIBRARY } from './rules'
import { TRACKS, SUBJECTS, CHAPTERS } from './study'
import { QUIZ_BANK } from './quiz'
import { FEED } from './feed'

export * from './types'

/** The complete, verified knowledge base (assembled once at import). */
export const KNOWLEDGE_BASE: KnowledgeBase = {
  meta: {
    app: 'DAK 360',
    updatedAt: RATES_UPDATED,
    version: '2.1.0',
  },

  rates: {
    updatedAt: RATES_UPDATED,
    domesticTariff: DOMESTIC_TARIFF,
    speedDocZones: SPEED_DOC_ZONES,
    speedPostDocs: SPEED_POST_DOCS,
    speedPostFacts: SPEED_POST_FACTS,
    speed2448: SPEED_2448,
    vasDomestic: VAS_DOMESTIC,
    remittance: REMITTANCE,
    parcelZoneLabels: PARCEL_ZONE_LABELS,
    parcelZones: PARCEL_ZONES,
    parcelTables: PARCEL_TABLES,
    lastMile: LAST_MILE,
    parcelDiscounts: PARCEL_DISCOUNTS,
    parcelWalkinDiscounts: PARCEL_WALKIN_DISCOUNTS,
    parcelServiceStandards: PARCEL_SERVICE_STANDARDS,
    parcelRules: PARCEL_RULES,
    parcelRegulations: PARCEL_REGULATIONS,
    international: INTERNATIONAL,
    sources: RATE_SOURCES,
  },

  savings: {
    quarter: POSB_RATES_QUARTER,
    note: POSB_RATES_NOTE,
    rateTable: POSB_RATE_TABLE,
    schemes: POSB_SCHEMES,
    commonRules: POSB_COMMON_RULES,
    source: POSB_SOURCE,
  },

  ippb: {
    about: IPPB_ABOUT,
    milestones: IPPB_MILESTONES,
    accounts: IPPB_ACCOUNTS,
    doorstep: IPPB_DOORSTEP,
    services: IPPB_SERVICES,
    chargesNote: IPPB_CHARGES_NOTE,
    apps: IPPB_APP,
    examFacts: IPPB_EXAM_FACTS,
  },

  pli: {
    intro: PLI_INTRO,
    policies: [...PLI_POLICIES, ...RPLI_POLICIES],
    bonus: PLI_BONUS_TABLE,
    eligibility: PLI_ELIGIBILITY,
    claims: PLI_CLAIMS,
    operations: PLI_OPERATIONS,
    examFacts: PLI_EXAM_FACTS,
  },

  products: {
    categories: CATEGORY_META,
    items: PRODUCTS,
  },

  rules: {
    intro: RULES_INTRO,
    topics: RULE_TOPICS,
    library: RULES_LIBRARY,
  },

  study: {
    tracks: TRACKS,
    subjects: SUBJECTS,
    chapters: CHAPTERS,
  },

  quiz: {
    bank: QUIZ_BANK,
  },

  feed: {
    items: FEED,
  },
}

/** Sections the API can serve individually (?section=…). */
export const KNOWLEDGE_SECTIONS = [
  'meta',
  'rates',
  'savings',
  'ippb',
  'pli',
  'products',
  'rules',
  'study',
  'quiz',
  'feed',
] as const

export type KnowledgeSection = (typeof KNOWLEDGE_SECTIONS)[number]
