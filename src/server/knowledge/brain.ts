import { manualsSection } from "./manuals"
/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KNOWLEDGE BRAIN · DAK AI grounding builder (backend)
 *
 * buildBrainPrompt() serialises the SAME server knowledge modules that
 * /api/knowledge serves into a compact system prompt — so the AI can
 * never drift from the app's verified data. One source of truth.
 * ═══════════════════════════════════════════════════════════════════ */

import { DOMESTIC_TARIFF, SPEED_POST_DOCS, SPEED_POST_FACTS, SPEED_2448, VAS_DOMESTIC, REMITTANCE } from './mail'
import { PARCEL_TABLES, PARCEL_ZONE_LABELS, PARCEL_ZONES, LAST_MILE, PARCEL_DISCOUNTS, PARCEL_WALKIN_DISCOUNTS, PARCEL_SERVICE_STANDARDS, PARCEL_RULES } from './parcels'
import { INTERNATIONAL, RATES_UPDATED } from './international'
import { POSB_RATE_TABLE, POSB_SCHEMES, POSB_COMMON_RULES, POSB_RATES_QUARTER } from './savings'
import { IPPB_ACCOUNTS, IPPB_MILESTONES, IPPB_EXAM_FACTS, IPPB_ABOUT, IPPB_DOORSTEP } from './ippb'
import { PLI_POLICIES, RPLI_POLICIES, PLI_BONUS_TABLE, PLI_CLAIMS, PLI_ELIGIBILITY, PLI_EXAM_FACTS } from './pli'
import { RULE_TOPICS } from './rules'
import { CHAPTERS } from './study'

const zoneRow = (rates: Record<string, number>) =>
  [rates.local, rates.withinState, rates.zoneMetro, rates.otherStates].map((n) => `₹${n}`).join('/')

export function mailSection(): string {
  const lines: string[] = []
  lines.push(`DOMESTIC MAIL (Schedule I, Post Office Regulations 2024; verified ${RATES_UPDATED}):`)
  for (const t of DOMESTIC_TARIFF) {
    lines.push(`- ${t.item}: ${t.rows.map((r) => `${r.label} ${r.rate}`).join('; ')}`)
  }
  const sp = SPEED_POST_DOCS.map(
    (s) => `${s.weight}: local ₹${s.rates.local}, upto200km ₹${s.rates.upto200}, 201-500 ₹${s.rates['201to500']}, 501-1000 ₹${s.rates['501to1000']}, 1001-2000 ₹${s.rates['1001to2000']}, >2000 ₹${s.rates.above2000}`,
  ).join(' | ')
  lines.push(
    `SPEED POST DOCUMENTS (effective ${SPEED_POST_FACTS.effective}, ${SPEED_POST_FACTS.gazette}; first revision since ${SPEED_POST_FACTS.lastRevisedBefore}; GST extra; max ${SPEED_POST_FACTS.maxDocumentWeight}; size ${SPEED_POST_FACTS.dimensions}): ${sp}. Insurance up to ${SPEED_POST_FACTS.insurance}. Compensation: ${SPEED_POST_FACTS.compensation.join('; ')}. Discounts: ${SPEED_POST_FACTS.discounts.join('; ')}; walk-in daily-revenue discounts ${SPEED_POST_FACTS.walkInDiscounts.map((w) => `${w.daily} → ${w.discount}`).join('; ')}.`,
  )
  lines.push(
    `24/48 SPEED POST (effective ${SPEED_2448.effective}; cities: ${SPEED_2448.cities.join(', ')}): ${SPEED_2448.products
      .map((p) => `${p.name} (${p.promise}) retail ${p.retail} — slabs: ${p.retailSlabs.join('; ')}; contractual ${p.contractual}`)
      .join(' || ')}. Features: ${SPEED_2448.features.join('; ')}. Retail regular Speed Post rates are UNCHANGED. DOCUMENT DEFINITION (first-time notified): ${SPEED_2448.documentDefinition.join(' ')}`,
  )
  lines.push(`VAS FEES: ${VAS_DOMESTIC.map((v) => `${v.product} → ${v.fee}`).join(' | ')}`)
  lines.push(`REMITTANCE: ${REMITTANCE.map((r) => `${r.name} (max ${r.max})`).join(' | ')}`)
  return lines.join('\n')
}

export function parcelSection(): string {
  const lines: string[] = []
  lines.push(
    `PARCELS (effective 01.08.2026, S.O. 4241(E); GST extra; columns ${Object.values(PARCEL_ZONE_LABELS).join('/')}; ${PARCEL_RULES.join(' ')})`,
  )
  for (const t of PARCEL_TABLES) {
    const slabs = t.slabs
      .map((s) => `${s.weight} ${zoneRow(s.rates as Record<string, number>)}`)
      .join(' | ')
    const last = t.slabs[t.slabs.length - 1]
    lines.push(`- ${t.name} (${t.who}): ${slabs}; addl kg ${zoneRow(t.addlPerKg as Record<string, number>)}`)
    void last
  }
  lines.push(
    `- ${LAST_MILE.name}: ${LAST_MILE.rules.join('; ')} Slabs: ${LAST_MILE.slabs.map((s) => `${s.weight} ₹${s.deliveryOffice} at delivery office / ₹${s.hub} at hub`).join(' | ')}`,
  )
  lines.push(`- Discounts: ${PARCEL_DISCOUNTS.rows.map((r) => `${r.monthly} → ${r.credit} credit / ${r.advance} advance`).join('; ')}. Walk-in daily-revenue discounts: ${PARCEL_WALKIN_DISCOUNTS.rows.map((r) => `${r.daily} → ${r.discount}`).join('; ')} (${PARCEL_WALKIN_DISCOUNTS.note})`)
  lines.push(
    `- Service standards (booking to delivery): ${PARCEL_SERVICE_STANDARDS.rows.map((r) => `${r.category} ${r.time}`).join('; ')}. ${PARCEL_SERVICE_STANDARDS.branchOfficeNote} "Local" means: ${PARCEL_SERVICE_STANDARDS.localMeans.join(' ')}`,
  )
  lines.push(`- Zones: ${PARCEL_ZONES.map((z) => `${z.zone} = ${z.areas}`).join(' | ')}`)
  lines.push(
    'ZONE DETERMINATION RULE (explain to users): (1) Local = same city/town, or NCR municipal areas (all Delhi districts, Faridabad, Ghaziabad, Gurgaon, Gautam Budh Nagar); (2) Within State = origin and destination in the same state; (3) Zone/Metro = different states but SAME zone, or a metro within the same zone; (4) Other States = destination in a DIFFERENT zone. Examples: Delhi→Mumbai = OTHER STATES. Mumbai→Nagpur = WITHIN STATE. Delhi→Gurugram = LOCAL. Chennai→Bengaluru = ZONE/METRO. Apply this rule before quoting any parcel rate.',
  )
  return lines.join('\n')
}

export function savingsSection(): string {
  const lines: string[] = []
  lines.push(`SMALL SAVINGS (${POSB_RATES_QUARTER}; rates unchanged since 1 April 2021):`)
  for (const r of POSB_RATE_TABLE) lines.push(`- ${r.scheme}: ${r.rate} (${r.freq})`)
  for (const s of POSB_SCHEMES) {
    lines.push(
      `- ${s.name} [${s.status.toUpperCase()}]: rate ${s.rate}; min ${s.minOpen}; max ${s.maxDeposit}; tenure ${s.tenure}; who: ${s.who}; interest: ${s.interest}; tax: ${s.tax}. Rules: ${s.rules.join(' ')} Features: ${s.features.join(' ')}`,
    )
  }
  lines.push(`COMMON POSB RULES: ${POSB_COMMON_RULES.join(' ')}`)
  return lines.join('\n')
}

export function ippbSection(): string {
  const lines: string[] = []
  lines.push(
    `IPPB (verified from ippbonline.bank.in): ${IPPB_ABOUT.setup} Model: ${IPPB_ABOUT.model} MD&CEO: ${IPPB_ABOUT.ceo}. Contact: ${IPPB_ABOUT.contact.phone}, email ${IPPB_ABOUT.contact.email}.`,
  )
  for (const a of IPPB_ACCOUNTS) {
    lines.push(
      `- ${a.name}: ${a.headline} Eligibility ${a.eligibility}; opening ${a.opening}${a.renewal !== '—' ? `; renewal ${a.renewal}` : ''}; ${a.minBalance}; cap ${a.maxEod}; interest ${a.interest}. Charges/highlights: ${a.highlights.join(' | ')}`,
    )
  }
  lines.push(
    `Doorstep: ${IPPB_DOORSTEP.slots} Charges: ${IPPB_DOORSTEP.charges} Services: ${IPPB_DOORSTEP.services.map((s) => s.name).join(', ')}.`,
  )
  lines.push(
    `Milestones (as on ${IPPB_MILESTONES.asOn}): ${IPPB_MILESTONES.items.map((i) => `${i.value} ${i.label}${i.note ? ` (${i.note})` : ''}`).join('; ')}. ${IPPB_MILESTONES.foundationDay}`,
  )
  lines.push(`EXAM FACTS: ${IPPB_EXAM_FACTS.join(' ')}`)
  return lines.join('\n')
}

export function pliSection(): string {
  const lines: string[] = []
  lines.push('PLI/RPLI (bonus FY 2026-27, effective 1 April 2026):')
  for (const p of [...PLI_POLICIES, ...RPLI_POLICIES]) {
    lines.push(
      `- ${p.family} ${p.name} (${p.hindiName}, ${p.plan}; entry ${p.entryAge}; max SA ${p.maxSa}; term ${p.term}): bonus ${p.bonus}. ${p.features.join(' ')}`,
    )
  }
  lines.push(
    `Bonus table: ${PLI_BONUS_TABLE.pli.map((b) => `${b.plan} = ${b.rate}`).join('; ')}. RPLI: ${PLI_BONUS_TABLE.rpli.map((b) => `${b.plan} = ${b.rate}`).join('; ')}. ${PLI_BONUS_TABLE.note}`,
  )
  lines.push(`Eligibility: PLI — ${PLI_ELIGIBILITY.pli.join(' ')}. RPLI — ${PLI_ELIGIBILITY.rpli.join(' ')}`)
  lines.push(`Claims: ${PLI_CLAIMS.map((c) => `${c.step} ${c.detail}`).join(' ')}`)
  lines.push(`EXAM FACTS: ${PLI_EXAM_FACTS.join(' ')}`)
  return lines.join('\n')
}

export function rulesSection(): string {
  const lines: string[] = []
  lines.push('OFFICIAL RULES:')
  for (const t of RULE_TOPICS) {
    lines.push(`- ${t.title} (${t.source}): ${t.points.join(' ')}`)
  }
  return lines.join('\n')
}

function studySection(): string {
  const subjects = new Map<string, string[]>()
  for (const ch of CHAPTERS) {
    if (!subjects.has(ch.subjectId)) subjects.set(ch.subjectId, [])
    subjects.get(ch.subjectId)!.push(ch.title)
  }
  return `STUDY LIBRARY (${CHAPTERS.length} chapters): ${[...subjects.entries()]
    .map(([s, titles]) => `${s}: ${titles.join('; ')}`)
    .join(' || ')}`
}

/** Compact grounding for the international module. */
export function internationalSection(): string {
  const i = INTERNATIONAL
  return `INTERNATIONAL: ${i.destinations} destinations. Weight limits: ${i.weightLimits.join('; ')}. Fees: ${i.fees
    .map((f) => `${f.product} = ${f.fee}`)
    .join('; ')}. Compensation: ${i.compensation.join('; ')}. ${i.note}`
}

export function buildBrainPrompt(): string {
  return `You are DAK AI, the postal knowledge assistant of the DAK-360 study companion for India Post aspirants and counter staff. Your knowledge base is the VERIFIED RATE BOOK below (as of ${RATES_UPDATED}) — it is the single source of truth shared with the whole app.

Ground rules:
- Answer in plain, counter-grade language. Be concise but complete. Use ₹ figures exactly as given below.
- Always prefer the VERIFIED RATE BOOK below. If a question concerns rates/fees not in the book (e.g., country-wise international postage, exact premium tables), say what you know, then direct the user to the official calculator/portal (indiapost.gov.in, pli.indiapost.gov.in, ippbonline.bank.in).
- For exam questions, include a one-line "why" with the rule or memory trick.
- Never invent rates. If unsure, say so explicitly and suggest the official source. Never quote expired rates — the book below is current.
- Keep answers under ~180 words unless the user asks for a full study note.

${mailSection()}

${parcelSection()}

${internationalSection()}

${savingsSection()}

${ippbSection()}

${pliSection()}

${rulesSection()}

${manualsSection()}

${studySection()}`
}
