import { NextRequest, NextResponse } from 'next/server'
import { anonymizeSignature, findSignature, unmarkSeen } from '@/server/doorbook/ledger'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — POST /api/visit/forget (the Door Book, "delete my identity")
 *
 * The visitor asks to be struck from the register. The entry keeps its
 * slot and first-seen date (the visit count never shrinks), but:
 *   • the name becomes "user" in the owner's name list
 *   • the dedupe hash and device token are struck (anon: true)
 *   • a later sign of the same name counts as a brand-new visitor
 *
 * Credential: the device signing token (sig) that signed the entry.
 * A hash alone is not enough to strike an entry that carries a sig —
 * names are guessable, tokens are not. Entries signed before tokens
 * existed (no sig) may be struck by hash alone, rate-limited.
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = 'nodejs'

/** ip → timestamps of forget attempts in this process (griefing guard). */
const attempts = new Map<string, number[]>()
const WINDOW_MS = 60 * 60 * 1000 // one hour
const MAX_ATTEMPTS = 10

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_ATTEMPTS) {
    attempts.set(ip, recent)
    return true
  }
  recent.push(now)
  attempts.set(ip, recent)
  return false
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local'
    if (rateLimited(ip)) {
      return NextResponse.json(
        { status: 'error', error: 'Too many requests — try again later.' },
        { status: 429 },
      )
    }

    const body = await req.json().catch(() => ({}))
    const h = typeof body?.h === 'string' ? body.h.slice(0, 32) : ''
    const sig = typeof body?.sig === 'string' ? body.sig.slice(0, 64) : ''

    if (!/^[a-z0-9]{4,32}$/.test(h)) {
      return NextResponse.json({ status: 'error', error: 'bad hash' }, { status: 400 })
    }

    const found = await findSignature(h)
    if (!found) {
      // Never signed, or already struck — an idempotent success. Nothing
      // in this process should block a fresh sign of the name either.
      unmarkSeen(h)
      return NextResponse.json({ status: 'success', forgotten: true, already: true })
    }

    // The strike credential: the device token that signed the entry.
    if (found.entry.sig && found.entry.sig !== sig) {
      return NextResponse.json(
        { status: 'error', error: 'This name was signed from another device.' },
        { status: 403 },
      )
    }

    const result = await anonymizeSignature(h)
    if (result === 'error') {
      return NextResponse.json(
        { status: 'error', error: 'The register could not be reached. Nothing was deleted.' },
        { status: 502 },
      )
    }

    // 'struck' (entry anonymised) or 'missing' (raced — already struck)
    return NextResponse.json({ status: 'success', forgotten: true, no: found.no })
  } catch (err) {
    console.error('[forget] unexpected failure:', err)
    return NextResponse.json(
      { status: 'error', error: 'The register could not be reached. Nothing was deleted.' },
      { status: 502 },
    )
  }
}
