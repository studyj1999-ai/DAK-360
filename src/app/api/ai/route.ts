import { NextRequest, NextResponse } from 'next/server'
import ZAI, { ChatMessage } from 'z-ai-web-dev-sdk'
import { buildBrainPrompt } from '@/server/knowledge/brain'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — POST /api/ai (DAK AI)
 *
 * The grounding prompt is BUILT from the server knowledge modules
 * (src/server/knowledge) — the same data /api/knowledge serves. When a
 * rate changes in the knowledge brain, the AI updates with it: one
 * source of truth, no hand-typed prompts that can go stale.
 * ═══════════════════════════════════════════════════════════════════ */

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

    const zai = await ZAI.create()
    const response = await zai.chat.completions.create({
      messages: [{ role: 'system' as never, content: systemPrompt }, ...messages],
      stream: false,
      thinking: { type: 'disabled' },
    })

    const reply = response.choices?.[0]?.message?.content ?? ''
    return NextResponse.json({ reply })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'DAK AI is unavailable right now. Please try again.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
