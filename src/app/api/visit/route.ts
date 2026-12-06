import { NextRequest, NextResponse } from 'next/server'
import { checkName } from '@/lib/nameGuard'
import { appendSignature, hasSigned, isSeen, markSeen } from '@/server/doorbook/ledger'
import { db, isDatabaseConfigured } from '@/lib/db'

export const runtime = 'nodejs'

const ABACUS = 'https://abacus.jasoncameron.dev'
const NS = 'dak360_door'
const KEY = 'signatures-launch'

async function readCount(): Promise<number> {
  if (isDatabaseConfigured()) {
    try {
      const counter = await db.appCounter.findUnique({
        where: { key: 'signatures' },
      })
      if (counter) return Number(counter.value)
      const sigCount = await db.doorSignature.count()
      if (sigCount > 0) return sigCount
    } catch {
      // Fallback to external counter
    }
  }

  try {
    const res = await fetch(`${ABACUS}/get/${NS}/${KEY}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    })
    if (res.status === 404) return 0
    if (!res.ok) throw new Error(`counter read failed: ${res.status}`)
    const data = (await res.json()) as { value?: number; error?: string }
    if (data.error === 'Key not found') return 0
    return typeof data.value === 'number' ? data.value : 0
  } catch {
    return 0
  }
}

async function increment(): Promise<number> {
  if (isDatabaseConfigured()) {
    try {
      const updated = await db.appCounter.upsert({
        where: { key: 'signatures' },
        update: { value: { increment: 1 } },
        create: { key: 'signatures', value: 1 },
      })
      return Number(updated.value)
    } catch {
      // Fallback to external counter
    }
  }

  try {
    const res = await fetch(`${ABACUS}/hit/${NS}/${KEY}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) throw new Error(`counter write failed: ${res.status}`)
    const data = (await res.json()) as { value?: number }
    return typeof data.value === 'number' ? data.value : 0
  } catch {
    return -1
  }
}

/** Which store is really answering — "database" only when the
 *  Supabase door_signature table is reachable, so a missing table or a
 *  bad DATABASE_URL shows up instead of silently using the fallback. */
async function storeInUse(): Promise<'database' | 'fallback'> {
  if (!isDatabaseConfigured()) return 'fallback'
  try {
    await db.doorSignature.count()
    return 'database'
  } catch (err) {
    console.error('[doorbook] Supabase table unreachable:', err)
    return 'fallback'
  }
}

export async function GET() {
  try {
    const [count, store] = await Promise.all([readCount(), storeInUse()])
    return NextResponse.json({ count, store })
  } catch {
    return NextResponse.json({ count: -1, store: 'fallback' })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const h = typeof body?.h === 'string' ? body.h.slice(0, 32) : ''
    const n = typeof body?.n === 'string' ? body.n : ''
    const sig = typeof body?.sig === 'string' ? body.sig.slice(0, 64) : ''

    if (!/^[a-z0-9]{4,32}$/.test(h)) {
      return NextResponse.json({ error: 'bad hash' }, { status: 400 })
    }

    const checked = checkName(n)
    if (!checked.ok) {
      return NextResponse.json({ error: 'name not accepted' }, { status: 400 })
    }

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

    let count = -1
    try {
      count = await increment()
    } catch { /* proceed */ }

    markSeen(h)
    await appendSignature({ h, n: checked.name, t: Date.now(), ...(sig ? { sig } : {}) }).catch(() => false)

    return NextResponse.json({ count })
  } catch {
    return NextResponse.json({ count: -1 })
  }
}
