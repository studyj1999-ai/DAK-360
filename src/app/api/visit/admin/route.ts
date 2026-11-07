import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { readRegister, clearRegister } from '@/server/doorbook/ledger'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — /api/visit/admin (the Door Book, admin view)
 *
 * Header: Authorization: Bearer <admin token> — the same 2FA-issued
 * token the Developer Console holds.
 *
 *  • GET  → the register: every stored signature (newest first) plus the
 *    PERMANENT visitor counter (Abacus) and how many dedupe hashes are
 *    kept. Public visitors get nothing from this route — only the count,
 *    from the plain GET /api/visit.
 *
 *  • POST { action: "clear-names" } → privacy wipe: names are deleted,
 *    hashes + timestamps stay (already-signed visitors stay deduped),
 *    the permanent counter is NEVER touched.
 *  • POST { action: "wipe-all" }    → the stored register is emptied
 *    completely. The permanent counter still stands and keeps growing —
 *    only per-visitor dedupe is lost (a cleared visitor may sign again).
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = 'nodejs'

const ABACUS = 'https://abacus.jasoncameron.dev'
const NS = 'dak360_door'
const KEY = 'signatures-launch'

/** The permanent counter — read-only here. It only ever goes up. */
async function readCount(): Promise<number> {
  try {
    const res = await fetch(`${ABACUS}/get/${NS}/${KEY}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (res.status === 404) return 0
    if (!res.ok) return -1
    const data = (await res.json()) as { value?: number }
    return typeof data.value === 'number' ? data.value : -1
  } catch {
    return -1
  }
}

function requireAdmin(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false
  const payload = verifyToken(authHeader.substring(7))
  return payload !== null && payload.role === 'admin'
}

export async function GET(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ status: 'error', error: 'Admin access required.' }, { status: 401 })
  }

  const [register, counter] = await Promise.all([readRegister(), readCount()])
  if (!register) {
    return NextResponse.json(
      { status: 'error', error: 'The register could not be read right now. Please retry.' },
      { status: 502 },
    )
  }

  const named = register.signatures.filter((s) => s.n)
  const anonymised = register.signatures.length - named.length
  const entries = named
    .slice()
    .sort((a, b) => b.t - a.t)
    .map((s) => ({ name: s.n, firstSeen: s.t }))

  return NextResponse.json({
    status: 'success',
    count: named.length, // names still stored (kept for the old panel)
    counter, // the PERMANENT total (never decreases)
    anonymised, // dedupe hashes kept after a privacy wipe
    entries,
  })
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ status: 'error', error: 'Admin access required.' }, { status: 401 })
  }
  const body = await req.json().catch(() => ({}))
  const action = body?.action

  if (action !== 'clear-names' && action !== 'wipe-all') {
    return NextResponse.json(
      { status: 'error', error: 'Unknown action — use "clear-names" or "wipe-all".' },
      { status: 400 },
    )
  }

  // Map the API action to the ledger mode ("names" keeps dedupe hashes)
  const mode = action === 'clear-names' ? 'names' : 'all'
  const result = await clearRegister(mode)
  if (!result.ok) {
    return NextResponse.json(
      { status: 'error', error: 'The register could not be updated right now. Please retry.' },
      { status: 502 },
    )
  }

  const counterAfter = await readCount() // proof the permanent count still stands
  return NextResponse.json({
    status: 'success',
    action,
    namesCleared: result.namesCleared,
    hashesKept: result.hashesKept,
    counter: counterAfter,
    message:
      action === 'clear-names'
        ? `Cleared ${result.namesCleared} stored name(s). ${result.hashesKept} dedupe hashes kept — the visitor count (${counterAfter}) is untouched and keeps growing.`
        : `Register wiped completely. The permanent visitor count (${counterAfter}) still stands and keeps growing.`,
  })
}
