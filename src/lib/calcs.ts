/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — pure calculators over the rate tables
 *
 * Every function takes its rate data as a parameter, so this module
 * stays pure: the tables come from the backend knowledge base
 * (useKnowledge() → kb.rates) at call time and can never go stale.
 * ═══════════════════════════════════════════════════════════════════ */

import type { ParcelTable, ParcelZone, SpeedSlab, SpeedZone } from '@/server/knowledge/types'

export const inr = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 })

/* ── Letters / book post ── */

export function letterPostage(weightG: number): number {
  if (weightG <= 0) return 0
  if (weightG > 500) return -1 // beyond letter limits
  return Math.ceil(weightG / 20) * 5
}

export function bookPostage(weightG: number): number {
  if (weightG <= 0) return 0
  if (weightG <= 50) return 4
  return 4 + Math.ceil((weightG - 50) / 50) * 3
}

/* ── Speed Post documents ── */

export function speedPostDoc(slabs: SpeedSlab[], weightG: number, zone: SpeedZone): number {
  if (weightG <= 0 || weightG > 500) return -1
  const slab = slabs.find((s) => weightG <= s.maxG) ?? slabs[slabs.length - 1]
  return slab.rates[zone]
}

/* ── Parcels ── */

export function parcelRate(tables: ParcelTable[], tableId: string, weightG: number, zone: ParcelZone): number {
  const table = tables.find((t) => t.id === tableId)
  if (!table || weightG <= 0) return -1
  if (weightG > 20000) return -1 // 20 kg counter cap
  const slab = table.slabs.find((s) => weightG <= s.maxG)
  if (slab) return slab.rates[zone]
  // beyond 5 kg: 5-kg slab + additional kg steps
  const base = table.slabs[table.slabs.length - 1].rates[zone]
  const extraKg = Math.ceil((weightG - 5000) / 1000)
  return base + extraKg * table.addlPerKg[zone]
}

export function insuranceFee(declaredValue: number): number {
  if (declaredValue <= 0) return 0
  if (declaredValue <= 200) return 10
  return 10 + Math.ceil((declaredValue - 200) / 100) * 6
}

export function codFee(amount: number): number {
  if (amount <= 0) return 0
  return Math.max(10, Math.round(amount * 0.016 * 100) / 100)
}

/* ── Savings calculators ── */

/** TD maturity — annual compounding. */
export function tdMaturity(principal: number, years: number, ratePct: number): number {
  const r = ratePct / 100
  return principal * Math.pow(1 + r, years)
}

/** RD maturity — quarterly compounding over n months of equal deposits. */
export function rdMaturity(monthly: number, months: number, ratePct: number): number {
  const i = ratePct / 400 // quarterly rate
  let total = 0
  for (let m = 1; m <= months; m++) {
    const remaining = months - m + 1
    total += monthly * Math.pow(1 + i, Math.floor(remaining / 3) + (remaining % 3) / 3 * 0.99)
  }
  return Math.round(total * 100) / 100
}

/** NSC maturity at 7.7% for 5 years. */
export function nscMaturity(principal: number, ratePct = 7.7): number {
  return principal * Math.pow(1 + ratePct / 100, 5)
}

/** MIS monthly payout. */
export function misMonthly(principal: number, ratePct = 7.4): number {
  return Math.round(((principal * ratePct) / 100 / 12) * 100) / 100
}

/** SCSS quarterly payout. */
export function scssQuarterly(principal: number, ratePct = 8.2): number {
  return Math.round(((principal * ratePct) / 100 / 4) * 100) / 100
}

/** PPF maturity after 15 years with annual deposits (deposits each year before Apr 5). */
export function ppfProjection(annual: number, ratePct = 7.1, years = 15): { total: number; interest: number } {
  const r = ratePct / 100
  let bal = 0
  for (let y = 0; y < years; y++) {
    bal = (bal + annual) * (1 + r)
  }
  return { total: Math.round(bal * 100) / 100, interest: Math.round((bal - annual * years) * 100) / 100 }
}

/** SSA projection — deposits for 15 years, account runs 21. */
export function ssaProjection(annual: number, ratePct = 8.2): { total: number; interest: number } {
  const r = ratePct / 100
  let bal = 0
  for (let y = 0; y < 15; y++) bal = (bal + annual) * (1 + r)
  for (let y = 15; y < 21; y++) bal = bal * (1 + r)
  return { total: Math.round(bal * 100) / 100, interest: Math.round((bal - annual * 15) * 100) / 100 }
}

/** KVP maturity months. */
export const KVP_MONTHS = 115

/* ── PLI maturity estimate (bonus × years, simple reversionary) ── */

export function pliEstimate(sumAssured: number, bonusPer1000: number, years: number, terminalEligible = false): number {
  const bonus = (sumAssured / 1000) * bonusPer1000 * years
  const terminal = terminalEligible ? Math.min(1000, (sumAssured / 10000) * 20) : 0
  return Math.round((sumAssured + bonus + terminal) * 100) / 100
}
