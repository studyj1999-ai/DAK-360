/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — client-side knowledge helpers (shared, pure)
 *
 * The knowledge DATA lives in the backend (src/server/knowledge,
 * served by /api/knowledge). This module holds only:
 *  • type re-exports (erased at compile time — no server code ships
 *    to the browser)
 *  • pure helper functions that operate on the fetched knowledge base
 * ═══════════════════════════════════════════════════════════════════ */

import type {
  Block,
  Chapter,
  FeedItem,
  IppbAccount,
  KnowledgeBase,
  ParcelSlab,
  ParcelTable,
  ParcelZone,
  PosbScheme,
  Product,
  ProductCategory,
  QuizQuestion,
  SpeedSlab,
  SpeedZone,
  Subject,
  Track,
} from '@/server/knowledge/types'

export type {
  Block,
  Chapter,
  FeedItem,
  IppbAccount,
  KnowledgeBase,
  ParcelSlab,
  ParcelTable,
  ParcelZone,
  PosbScheme,
  Product,
  ProductCategory,
  QuizQuestion,
  SpeedSlab,
  SpeedZone,
  Subject,
  Track,
}

/* ── Study helpers ────────────────────────────────────────────────── */

export const chapterCount = (chapters: Chapter[]) => chapters.length

export const getChapter = (chapters: Chapter[], id: string) => chapters.find((c) => c.id === id)

export const chapterIndex = (chapters: Chapter[], id: string) => chapters.findIndex((c) => c.id === id)

export const chaptersBySubject = (chapters: Chapter[], subjectId: string) =>
  chapters.filter((c) => c.subjectId === subjectId)

/** Total study minutes across chapters of a subject. */
export const subjectMinutes = (chapters: Chapter[], subjectId: string) =>
  chaptersBySubject(chapters, subjectId).reduce((sum, c) => sum + c.minutes, 0)

/* ── Quiz helpers ─────────────────────────────────────────────────── */

/** Deterministic daily drill — same set all day, new set tomorrow. */
export function dailyDrill(bank: QuizQuestion[], n = 5, seed = new Date().toISOString().slice(0, 10)): QuizQuestion[] {
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const arr = [...bank]
  for (let i = arr.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0
    const j = h % (i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.slice(0, n)
}

/** Questions of one subject, capped. */
export const quizBySubject = (bank: QuizQuestion[], subjectId: string, cap = 10) =>
  bank.filter((q) => q.subjectId === subjectId).slice(0, cap)

/* ── Feed helpers ─────────────────────────────────────────────────── */

export const feedSorted = (items: FeedItem[]) => [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate))

/* ── Savings helpers ──────────────────────────────────────────────── */

export const openSchemes = (schemes: PosbScheme[]) => schemes.filter((s) => s.status === 'open')
export const closedSchemes = (schemes: PosbScheme[]) => schemes.filter((s) => s.status === 'closed')
