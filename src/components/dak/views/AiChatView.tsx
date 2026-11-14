'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Bot, ShieldCheck, Sparkles, Stamp } from 'lucide-react'
import { AppShell } from '../AppShell'
import { ViewHeader, Card } from '../ui/bits'
import type { Navigate } from '../types'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTIONS = [
  'Speed Post rate for a 40 g document to another state?',
  'Postage for a 45 g letter and a 300 g book packet?',
  'IPPB doorstep banking — is there a charge?',
  'PLI bonus on ₹5 lakh Santosh policy for 2026-27?',
  'KVP doubles money in how many months?',
  'Difference between India Post Parcel and Speed Post Parcel?',
]

export default function AiChatView({ navigate }: { navigate: Navigate }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Namaste! I am DAK AI — grounded in the verified November 2026 rate book (Gazette notifications, PIB releases and official portals). Ask me anything about postal products, tariffs, savings schemes, IPPB, PLI/RPLI or exam facts.',
    },
  ])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  async function send(text: string) {
    const question = text.trim()
    if (!question || busy) return
    setError(null)
    const next: ChatMessage[] = [...messages, { role: 'user', content: question }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.filter((m) => m.role !== 'assistant' || m.content.length < 4000).slice(-12) }),
      })
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error || 'DAK AI could not answer right now.')
      setMessages((m) => [...m, { role: 'assistant', content: data.reply ?? '' }])
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Something went wrong.'
      setError(msg)
      setMessages((m) => [...m, { role: 'assistant', content: 'Sorry — I could not fetch an answer just now. Please try again, or use the Rate book for verified numbers.' }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <AppShell title="DAK AI" subtitle="Cited, grounded answers" onBack={() => navigate({ name: 'dashboard' })} navigate={navigate}>
      <ViewHeader
        kicker="Postal assistant"
        title="Ask DAK AI"
        sub="Answers grounded in the verified Nov 2026 rate book — the same data behind every calculator and manual in this app."
      />

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_300px]">
        {/* chat column */}
        <Card className="flex h-[62vh] min-h-[420px] flex-col p-0">
          <div className="flex items-center gap-2.5 border-b border-white/8 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#BE185D] to-[#EC4899]">
              <Bot className="h-4 w-4 text-white" />
            </span>
            <p className="text-[13px] font-black">DAK AI</p>
            <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Online
            </span>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <span className="mr-2 mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#BE185D] to-[#EC4899]">
                    <Stamp className="h-3.5 w-3.5 text-white" />
                  </span>
                )}
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-gradient-to-br from-[#C8102E] to-[#E4572E] text-white'
                      : 'border border-white/8 bg-white/[0.05] text-slate-200'
                  }`}
                >
                  {m.content}
                </div>
              </motion.div>
            ))}
            {busy && (
              <div className="flex items-center gap-2 text-[12px] text-slate-400">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#BE185D] to-[#EC4899]">
                  <Stamp className="h-3.5 w-3.5 animate-pulse text-white" />
                </span>
                <span className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#F5C542]" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#F5C542]" style={{ animationDelay: '120ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#F5C542]" style={{ animationDelay: '240ms' }} />
                </span>
              </div>
            )}
          </div>

          {error && (
            <p className="border-t border-amber-400/20 bg-amber-400/10 px-4 py-2 text-[11.5px] text-amber-200">{error}</p>
          )}

          <form
            className="flex items-center gap-2 border-t border-white/8 p-3"
            onSubmit={(e) => {
              e.preventDefault()
              void send(input)
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything postal — rates, rules, schemes, claims…"
              aria-label="Your question"
              className="min-h-[44px] flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-[13px] text-white placeholder:text-slate-500 focus:border-[#F5C542]/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send question"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#E4572E] text-white shadow-lg transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </button>
          </form>
        </Card>

        {/* suggestions column */}
        <div className="space-y-4">
          <Card>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#F5C542]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">Try asking</p>
            </div>
            <div className="mt-3 space-y-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  className="min-h-[44px] w-full rounded-xl border border-white/8 bg-white/[0.03] p-3 text-left text-[12px] font-medium leading-snug text-slate-300 transition-colors hover:border-[#F5C542]/40 hover:bg-[#F5C542]/10 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300">How it stays accurate</p>
            </div>
            <p className="mt-2.5 text-[12px] leading-relaxed text-slate-300">
              Every answer runs against the same verified rate book that powers the app’s manuals and calculators —
              domestic tariff (Schedule I, Post Office Regulations 2024), the Speed Post Gazette of 25.09.2025, the
              parcel S.O. 4241(E) of 31.07.2026, quarterly small-savings notifications, IPPB schedules and the
              FY 2026-27 PLI/RPLI bonus declarations.
            </p>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
