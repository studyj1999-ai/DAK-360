import { NextRequest, NextResponse } from 'next/server'
import { chatWithEnglishGuard, type ChatMessage } from '@/lib/ai-fallback'
import { buildBrainPrompt } from '@/server/knowledge/brain'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — POST /api/ai (DAK AI)
 *
 * The grounding prompt is BUILT from the server knowledge modules
 * (src/server/knowledge) — the same data /api/knowledge serves. When a
 * rate changes in the knowledge brain, the AI updates with it: one
 * source of truth, no hand-typed prompts that can go stale.
 *
 * The engine rides the same provider chain as /api/study-assistant
 * (GLM first, free providers as backup) so it answers wherever the
 * app is deployed.
 * ═══════════════════════════════════════════════════════════════════ */

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const messages: ChatMessage[] = (body.messages ?? [])
      .filter((m: { role: string; content: string }) => m?.role && m?.content)
      .slice(-12)

    if (!messages.length) {
      return NextResponse.json({ error: 'No messages provided' }, { status: 400 })
    }

    const systemPrompt = buildBrainPrompt()
    const result = await chatWithEnglishGuard(
      [{ role: 'system', content: systemPrompt }, ...messages],
      { temperature: 0.4, max_tokens: 1200 },
    )

    if (!result.text) {
      return NextResponse.json(
        { error: 'DAK AI is unavailable right now. Please try again.' },
        { status: 503 },
      )
    }

    return NextResponse.json({ reply: result.text, provider: result.provider })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'DAK AI is unavailable right now. Please try again.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
