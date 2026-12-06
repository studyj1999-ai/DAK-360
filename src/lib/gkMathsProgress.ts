/**
 * DAK 360 — GK & Maths study progress (client-side, localStorage)
 *
 * Tracks which of the Paper I · Part B quick-note topics (General
 * Awareness + Basic Arithmetic) have been marked studied, so the
 * syllabus study path can count Part B progress alongside the chapter
 * lessons of Part A and Paper II.
 *
 * Exposed as an external store (snapshot + subscribe) so components can
 * read it with React's useSyncExternalStore — SSR-safe, lint-clean and
 * always current, following the same pattern as academyProgress.ts.
 * All access is guarded for server rendering and corrupt storage.
 */

export interface GkMathsProgress {
  read: string[];
}

const STORAGE_KEY = "dak360.academy.gkmaths.progress.v1";

export const EMPTY_GK_MATHS_PROGRESS: GkMathsProgress = { read: [] };

type Listener = (progress: GkMathsProgress) => void;
const listeners = new Set<Listener>();

/** Parsed-snapshot cache — keeps getSnapshot referentially stable. */
let cached: GkMathsProgress | null = null;

function isGkMathsProgress(value: unknown): value is GkMathsProgress {
  if (!value || typeof value !== "object") return false;
  return Array.isArray((value as Partial<GkMathsProgress>).read);
}

export function loadGkMathsProgress(): GkMathsProgress {
  if (typeof window === "undefined") return EMPTY_GK_MATHS_PROGRESS;
  if (cached) return cached;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isGkMathsProgress(parsed)) {
        cached = {
          read: parsed.read.filter((id): id is string => typeof id === "string"),
        };
        return cached;
      }
    }
  } catch {
    // Corrupt storage is treated as no progress — never break studying.
  }
  cached = EMPTY_GK_MATHS_PROGRESS;
  return cached;
}

function persist(progress: GkMathsProgress) {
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

export function markGkMathsStudied(topicId: string) {
  const progress = loadGkMathsProgress();
  if (!progress.read.includes(topicId)) {
    persist({ ...progress, read: [...progress.read, topicId] });
  }
}

export function markGkMathsUnstudied(topicId: string) {
  const progress = loadGkMathsProgress();
  persist({ ...progress, read: progress.read.filter((id) => id !== topicId) });
}

export function resetGkMathsProgress() {
  persist(EMPTY_GK_MATHS_PROGRESS);
}

/** useSyncExternalStore subscription: this tab's updates + other-tab storage events. */
export function subscribeGkMathsProgress(onChange: () => void): () => void {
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
export function getServerGkMathsProgress(): GkMathsProgress {
  return EMPTY_GK_MATHS_PROGRESS;
}
