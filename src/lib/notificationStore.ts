/**
 * DAK 360 — Notification read/dismiss state (client-side, localStorage)
 *
 * The notification bell is fed by a curated static feed (src/data/dakOSData.ts).
 * This store records which notifications the user has already read or
 * dismissed, so the bell can show an honest unread count, the panel can
 * highlight new items, and "Mark all read" survives a reload.
 *
 * Exposed as an external store (snapshot + subscribe) so components can read
 * it with React's useSyncExternalStore — SSR-safe, lint-clean, and synced
 * across tabs via storage events. Mirrors academyProgress.ts.
 */

export interface NotificationState {
  read: string[];
  dismissed: string[];
}

const STORAGE_KEY = "dak360.notifications.state.v1";

export const EMPTY_NOTIFICATION_STATE: NotificationState = { read: [], dismissed: [] };

type Listener = (state: NotificationState) => void;
const listeners = new Set<Listener>();

/** Parsed-snapshot cache — keeps getSnapshot referentially stable. */
let cached: NotificationState | null = null;

function isNotificationState(value: unknown): value is NotificationState {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<NotificationState>;
  return Array.isArray(candidate.read) && Array.isArray(candidate.dismissed);
}

export function loadNotificationState(): NotificationState {
  if (typeof window === "undefined") return EMPTY_NOTIFICATION_STATE;
  if (cached) return cached;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isNotificationState(parsed)) {
        cached = {
          read: parsed.read.filter((id): id is string => typeof id === "string"),
          dismissed: parsed.dismissed.filter((id): id is string => typeof id === "string"),
        };
        return cached;
      }
    }
  } catch {
    // Corrupt storage is treated as fresh state — never break the bell.
  }
  cached = EMPTY_NOTIFICATION_STATE;
  return cached;
}

function persist(state: NotificationState) {
  cached = state;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Private browsing / quota: the bell still works, saving silently skipped.
    }
  }
  for (const listener of listeners) listener(state);
}

export function markNotificationRead(id: string) {
  const state = loadNotificationState();
  if (!state.read.includes(id)) {
    persist({ ...state, read: [...state.read, id] });
  }
}

export function markAllNotificationsRead(ids: string[]) {
  const state = loadNotificationState();
  const additions = ids.filter((id) => !state.read.includes(id));
  if (additions.length > 0) {
    persist({ ...state, read: [...state.read, ...additions] });
  }
}

export function dismissNotification(id: string) {
  const state = loadNotificationState();
  if (!state.dismissed.includes(id)) {
    persist({
      read: state.read.filter((r) => r !== id),
      dismissed: [...state.dismissed, id],
    });
  }
}

export function resetNotificationState() {
  persist(EMPTY_NOTIFICATION_STATE);
}

/** useSyncExternalStore subscription: this tab's updates + other-tab storage events. */
export function subscribeNotificationState(onChange: () => void): () => void {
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

/** Server / hydration snapshot — no read state before the client loads. */
export function getServerNotificationState(): NotificationState {
  return EMPTY_NOTIFICATION_STATE;
}
