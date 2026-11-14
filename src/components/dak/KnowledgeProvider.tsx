'use client'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — KnowledgeProvider
 *
 * Fetches the verified knowledge brain from the BACKEND once
 * (GET /api/knowledge) and serves it to every view through context.
 * The response is cached in sessionStorage (keyed by knowledge
 * version), so navigating between views never re-fetches.
 * ═══════════════════════════════════════════════════════════════════ */

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { KnowledgeBase } from '@/lib/knowledge'

const CACHE_KEY = 'dak360:knowledge:v2'

/** Must match KNOWLEDGE_BASE.meta.version — bump both when content ships. */
const KB_VERSION = '2.1.0'

interface KnowledgeCtx {
  kb: KnowledgeBase | null
  ready: boolean
  error: string | null
  reload: () => void
}

const Ctx = createContext<KnowledgeCtx>({ kb: null, ready: false, error: null, reload: () => {} })

function readCache(): KnowledgeBase | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as KnowledgeBase
    // invalidate when the backend ships a new version
    if (parsed?.meta?.version !== KB_VERSION) return null
    return parsed
  } catch {
    return null
  }
}

function writeCache(kb: KnowledgeBase) {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(kb))
  } catch {
    /* quota exceeded — degrade to memory-only */
  }
}

export function KnowledgeProvider({ children }: { children: ReactNode }) {
  const [kb, setKb] = useState<KnowledgeBase | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const cached = readCache()
    if (cached) {
      setKb(cached)
      return
    }
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch('/api/knowledge')
        if (!res.ok) throw new Error(`Knowledge service responded ${res.status}`)
        const data = (await res.json()) as KnowledgeBase
        if (!data?.meta) throw new Error('Malformed knowledge base')
        if (!cancelled) {
          setKb(data)
          setError(null)
          writeCache(data)
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Could not load the knowledge base.')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = useCallback(() => {
    try {
      window.sessionStorage.removeItem(CACHE_KEY)
    } catch {
      /* ignore */
    }
    setKb(null)
    setError(null)
    setAttempt((a) => a + 1)
  }, [])

  const value = useMemo<KnowledgeCtx>(() => ({ kb, ready: kb !== null, error, reload }), [kb, error, reload])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** Access the knowledge brain fetched from the backend. */
export function useKnowledge(): KnowledgeCtx {
  return useContext(Ctx)
}
