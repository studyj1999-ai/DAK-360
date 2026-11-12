'use client'

/* DAK 360 — localStorage-backed study progress (chapters, quizzes, streaks) */

import { useCallback, useState } from 'react'
import { chapterIndex as indexOf, getChapter } from '@/lib/knowledge'
import type { Chapter } from '@/lib/knowledge'

const KEY = 'dak360:progress:v1'
const STREAK_KEY = 'dak360:streak:v1'
const STATS_KEY = 'dak360:stats:v1'

export interface ProgressState {
  read: string[] // chapter ids marked complete
  lastChapter?: string
}

export interface StreakState {
  last: string // yyyy-mm-dd of last activity
  days: number
}

export interface StatsState {
  quizAnswered: number
  quizCorrect: number
}

function load<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — degrade gracefully */
  }
}

const today = () => new Date().toISOString().slice(0, 10)

/**
 * Lazy localStorage hydration is safe here: the initial server/hydration
 * render always shows the landing view (which renders no progress UI), so
 * stored values never leak into the first paint — no hydration mismatch.
 * Chapters arrive from the backend knowledge base via the caller.
 */
export function useProgress(chapters: Chapter[] = []) {
  const [progress, setProgress] = useState<ProgressState>(() => load<ProgressState>(KEY, { read: [] }))
  const [streak, setStreak] = useState<StreakState>(() => load<StreakState>(STREAK_KEY, { last: '', days: 0 }))
  const [stats, setStats] = useState<StatsState>(() => load<StatsState>(STATS_KEY, { quizAnswered: 0, quizCorrect: 0 }))

  const touchStreak = useCallback(() => {
    setStreak((prev) => {
      const t = today()
      if (prev.last === t) return prev
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
      const days = prev.last === yesterday ? prev.days + 1 : 1
      const next = { last: t, days }
      save(STREAK_KEY, next)
      return next
    })
  }, [])

  const markRead = useCallback(
    (chapterId: string) => {
      setProgress((prev) => {
        if (prev.read.includes(chapterId)) return prev
        const next = { read: [...prev.read, chapterId], lastChapter: chapterId }
        save(KEY, next)
        return next
      })
      touchStreak()
    },
    [touchStreak],
  )

  const unmarkRead = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const next = { ...prev, read: prev.read.filter((c) => c !== chapterId) }
      save(KEY, next)
      return next
    })
  }, [])

  const recordQuiz = useCallback(
    (correct: boolean) => {
      setStats((prev) => {
        const next = { quizAnswered: prev.quizAnswered + 1, quizCorrect: prev.quizCorrect + (correct ? 1 : 0) }
        save(STATS_KEY, next)
        return next
      })
      touchStreak()
    },
    [touchStreak],
  )

  const readSet = new Set(progress.read)
  const pct = chapters.length ? Math.round((progress.read.length / chapters.length) * 100) : 0

  const nextChapter = progress.lastChapter
    ? chapters[(indexOf(chapters, progress.lastChapter) + 1) % chapters.length]
    : chapters[0]

  const resumeChapter = progress.lastChapter
    ? getChapter(chapters, progress.lastChapter) ?? chapters[0]
    : chapters[0]

  return { ready: true, progress, readSet, pct, streak, stats, markRead, unmarkRead, recordQuiz, nextChapter, resumeChapter }
}

export type ProgressApi = ReturnType<typeof useProgress>
