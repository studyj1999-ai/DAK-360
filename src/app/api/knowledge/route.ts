import { NextRequest, NextResponse } from 'next/server'
import { KNOWLEDGE_BASE, KNOWLEDGE_SECTIONS, type KnowledgeSection } from '@/server/knowledge'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — GET /api/knowledge
 *
 * Serves the verified knowledge brain to the frontend.
 *  • GET /api/knowledge            → the complete knowledge base
 *  • GET /api/knowledge?section=x  → a single section
 *    (meta | rates | savings | ippb | pli | products | rules | study |
 *     quiz | feed)
 * ═══════════════════════════════════════════════════════════════════ */

export async function GET(req: NextRequest) {
  try {
    const section = req.nextUrl.searchParams.get('section') as KnowledgeSection | null

    if (!section) {
      return NextResponse.json(KNOWLEDGE_BASE, {
        headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600' },
      })
    }

    if (!KNOWLEDGE_SECTIONS.includes(section)) {
      return NextResponse.json(
        { error: `Unknown section "${section}". Valid sections: ${KNOWLEDGE_SECTIONS.join(', ')}` },
        { status: 400 },
      )
    }

    return NextResponse.json(
      { [section]: KNOWLEDGE_BASE[section] },
      { headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600' } },
    )
  } catch {
    return NextResponse.json({ error: 'Knowledge base unavailable right now. Please retry.' }, { status: 500 })
  }
}
