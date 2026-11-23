import { NextRequest, NextResponse } from 'next/server'
import { checkName } from '@/lib/nameGuard'
import { appendSignature, hasSigned, isSeen, markSeen } from '@/server/doorbook/ledger'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — the Door Book
 *
 * Every first sign at the door counts once and records the name in the
 * owner's private register (register.json on the private `doorbook`
 * branch — admin-only view via the Developer section):
 *
 *  • POST /api/visit { h, n }  → validate server-side, dedupe by hash,
 *    append to the register, count → { count }
 *  • GET  /api/visit           → the anonymous count → { count }
 *
 * The count rides the no-account counter; the names ride the repo.
 * The hash is a non-reversible fingerprint of the name — dedupe only.
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = 'nodejs'

const ABACUS = 'https://abacus.jasoncameron.dev'
const NS = 'dak360_door'
const KEY = 'signatures-launch'

async function readCount(): Promise<number> {
  const res = await fetch(`${ABACUS}/get/${NS}/${KEY}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  })
  if (res.status === 404) return 0 // the register is empty — nobody has signed yet
  if (!res.ok) throw new Error(`counter read failed: ${res.status}`)
  const data = (await res.json()) as { value?: number; error?: string }
  if (data.error === 'Key not found') return 0
  return typeof data.value === 'number' ? data.value : 0
}

async function increment(): Promise<number> {
  const res = await fetch(`${ABACUS}/hit/${NS}/${KEY}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`counter write failed: ${res.status}`)
  const data = (await res.json()) as { value?: number }
  return typeof data.value === 'number' ? data.value : 0
}

export async function GET() {
  try {
    return NextResponse.json({ count: await readCount() })
  } catch {
    // The door never blocks on the counter — report unreachable as -1
    return NextResponse.json({ count: -1 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const h = typeof body?.h === 'string' ? body.h.slice(0, 32) : ''
    const n = typeof body?.n === 'string' ? body.n : ''
    // The device token rides along so its entry can later be struck by
    // POST /api/visit/forget with the same token as the credential.
    const sig = typeof body?.sig === 'string' ? body.sig.slice(0, 64) : ''

    if (!/^[a-z0-9]{4,32}$/.test(h)) {
      return NextResponse.json({ error: 'bad hash' }, { status: 400 })
    }

    // The name is re-validated on the server — the client's word is not
    // enough. Abusive or junk input is refused the same gentle way.
    const checked = checkName(n)
    if (!checked.ok) {
      return NextResponse.json({ error: 'name not accepted' }, { status: 400 })
    }

    // Dedupe: this process, then the register itself (survives restarts)
    if (isSeen(h)) {
      try {
        return NextResponse.json({ count: await readCount(), deduped: true })
      } catch {
        return NextResponse.json({ count: -1, deduped: true })
      }
    }
    const inRegister = await hasSigned(h)
    if (inRegister === true) {
      markSeen(h)
      try {
        return NextResponse.json({ count: await readCount(), deduped: true })
      } catch {
        return NextResponse.json({ count: -1, deduped: true })
      }
    }

    // Count first (the number must never lag the ledger), then record.
    // If the ledger write fails, the count still stands — the welcome
    // moment works and the admin sees the honest count.
    let count = -1
    try {
      count = await increment()
    } catch { /* counter unreachable — continue to the ledger */ }

    markSeen(h)
    await appendSignature({ h, n: checked.name, t: Date.now(), ...(sig ? { sig } : {}) }).catch(() => false)

    return NextResponse.json({ count })
  } catch {
    return NextResponse.json({ count: -1 })
  }
}
