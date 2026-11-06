import { NextRequest, NextResponse } from 'next/server'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — the Door Book count
 *
 * Every first sign at the door increments one anonymous counter:
 * how many people have walked in. No names, no IPs, no ids stored —
 * the payload is a non-reversible 16-char hash used only to ignore
 * duplicate pings within this process's lifetime.
 *
 *  • POST /api/visit { h: "hash" }  → count one signature → { count }
 *  • GET  /api/visit                → read the count → { count }
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = 'nodejs'

const ABACUS = 'https://abacus.jasoncameron.dev'
const NS = 'dak360_door'
const KEY = 'signatures-door'

/** Hashes seen recently in this process — a best-effort dedupe so a
 *  double-tap or replayed request does not count twice. Resets on
 *  cold start, which is honest for an anonymous tally. */
const seen = new Set<string>()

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

    if (!/^[a-z0-9]{4,32}$/.test(h)) {
      return NextResponse.json({ error: 'bad hash' }, { status: 400 })
    }
    if (seen.has(h)) {
      // Duplicate ping — return the current count without counting again
      try {
        return NextResponse.json({ count: await readCount(), deduped: true })
      } catch {
        return NextResponse.json({ count: -1, deduped: true })
      }
    }

    const count = await increment()
    seen.add(h)
    return NextResponse.json({ count })
  } catch {
    return NextResponse.json({ count: -1 })
  }
}
