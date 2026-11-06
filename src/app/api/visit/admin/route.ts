import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { readRegister } from '@/server/doorbook/ledger'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — GET /api/visit/admin (the Door Book, admin view)
 *
 * Header: Authorization: Bearer <admin token> — the same 2FA-issued
 * JWT the Developer Console holds. After admin login, the Developer
 * section shows the register: how many walked in, and their names.
 *
 * Public visitors get nothing from this route — only the count, from
 * the plain GET /api/visit.
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ status: 'error', error: 'No token provided.' }, { status: 401 })
  }

  const payload = verifyToken(authHeader.substring(7))
  if (!payload) {
    return NextResponse.json({ status: 'error', error: 'Token invalid or expired.' }, { status: 401 })
  }
  if (payload.role !== 'admin') {
    return NextResponse.json({ status: 'error', error: 'Admin access required.' }, { status: 403 })
  }

  const register = await readRegister()
  if (!register) {
    return NextResponse.json(
      { status: 'error', error: 'The register could not be read right now. Please retry.' },
      { status: 502 },
    )
  }

  const entries = register.signatures
    .slice()
    .sort((a, b) => b.t - a.t)
    .map((s) => ({ name: s.n, firstSeen: s.t }))

  return NextResponse.json({
    status: 'success',
    count: register.signatures.length,
    entries,
  })
}
