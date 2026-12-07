/**
 * DAK 360 — Academy reading progress (client-side, localStorage)
 *
 * Tracks which chapters have been marked as read and the last chapter
 * opened, so the shelf can show "Continue reading" and each book can
 * show per-chapter read state.
 *
 * Exposed as an external store (snapshot + subscribe) so components can
 * read it with React's useSyncExternalStore — SSR-safe, lint-clean and
 * always current. All access is guarded for server rendering.
 */

import { findBookOfChapter } from "@/data/academyLibrary";
import { resolveChapterId } from "@/data/academySyllabusMts";

export interface AcademyProgress {
  read: string[];
  last: { bookId: string; chapterId: string } | null;
}

const STORAGE_KEY = "dak360.academy.progress.v1";

export const EMPTY_PROGRESS: AcademyProgress = { read: [], last: null };

type Listener = (progress: AcademyProgress) => void;
const listeners = new Set<Listener>();

/** Parsed-snapshot cache — keeps getSnapshot referentially stable. */
let cached: AcademyProgress | null = null;

function isProgress(value: unknown): value is AcademyProgress {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<AcademyProgress>;
  return Array.isArray(candidate.read) && (candidate.last === null || typeof candidate.last === "object");
}

export function loadProgress(): AcademyProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  if (cached) return cached;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isProgress(parsed)) {
        // Chapters saved before the syllabus re-arrangement carry old ids:
        // move them onto the topic chapter that now holds their content.
        const read = Array.from(
          new Set(parsed.read.filter((id): id is string => typeof id === "string").map(resolveChapterId))
        );
        let last = parsed.last ?? null;
        if (last && typeof last.chapterId === "string") {
          const chapterId = resolveChapterId(last.chapterId);
          const book = findBookOfChapter(chapterId);
          last = book ? { bookId: book.id, chapterId } : null;
        }
        cached = { read, last };
        return cached;
      }
    }
  } catch {
    // Corrupt storage is treated as no progress — never break studying.
  }
  cached = EMPTY_PROGRESS;
  return cached;
}

function persist(progress: AcademyProgress) {
  cached = progress;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Private browsing / quota: reading still works, saving silently skipped.
    }
  }
  for (const listener of listeners) listener(progress);
}

export function markRead(chapterId: string, bookId: string) {
  const progress = loadProgress();
  if (!progress.read.includes(chapterId)) {
    persist({ ...progress, read: [...progress.read, chapterId] });
  }
}

export function markUnread(chapterId: string) {
  const progress = loadProgress();
  persist({ ...progress, read: progress.read.filter((id) => id !== chapterId) });
}

export function setLastOpened(bookId: string, chapterId: string) {
  const progress = loadProgress();
  persist({ ...progress, last: { bookId, chapterId } });
}

export function resetProgress() {
  persist(EMPTY_PROGRESS);
}

/** useSyncExternalStore subscription: this tab's updates + other-tab storage events. */
export function subscribeAcademyProgress(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cached = null;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Server / hydration snapshot — no progress before the client loads. */
export function getServerProgress(): AcademyProgress {
  return EMPTY_PROGRESS;
}
