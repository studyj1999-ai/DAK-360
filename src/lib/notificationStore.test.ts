import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  EMPTY_NOTIFICATION_STATE,
  dismissNotification,
  getServerNotificationState,
  loadNotificationState,
  markAllNotificationsRead,
  markNotificationRead,
  resetNotificationState,
  subscribeNotificationState,
} from "./notificationStore";

const STORAGE_KEY = "dak360.notifications.state.v1";

/**
 * Minimal Node-safe browser stubs — the store only touches
 * window.localStorage / addEventListener / removeEventListener /
 * dispatchEvent, so a tiny fake is enough (no jsdom needed).
 */
class FakeStorage {
  private map = new Map<string, string>();
  get length() {
    return this.map.size;
  }
  key(index: number) {
    return Array.from(this.map.keys())[index] ?? null;
  }
  getItem(key: string) {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.map.set(key, value);
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
  clear() {
    this.map.clear();
  }
}

const storage = new FakeStorage();
const storageListeners = new Set<(event: { key: string | null }) => void>();
const fakeWindow = {
  localStorage: storage,
  addEventListener: (_type: string, listener: (event: { key: string | null }) => void) => {
    storageListeners.add(listener);
  },
  removeEventListener: (_type: string, listener: (event: { key: string | null }) => void) => {
    storageListeners.delete(listener);
  },
  dispatchEvent: (event: { key: string | null }) => {
    for (const listener of storageListeners) listener(event);
    return true;
  },
};

/** Fire a synthetic storage event for our key (as another tab's write would). */
function fireStorageEvent(key: string | null) {
  fakeWindow.dispatchEvent({ key });
}

/** Drop the store's in-memory cache — needs an active subscriber, like a real tab. */
function invalidateCache() {
  const unsubscribe = subscribeNotificationState(() => {});
  fireStorageEvent(STORAGE_KEY);
  unsubscribe();
}

describe("notificationStore — read/dismiss state behind the bell", () => {
  beforeEach(() => {
    vi.stubGlobal("window", fakeWindow);
    storage.clear();
    resetNotificationState();
  });

  afterEach(() => {
    resetNotificationState();
    vi.unstubAllGlobals();
  });

  it("starts fresh: nothing read, nothing dismissed", () => {
    const state = loadNotificationState();
    expect(state).toEqual(EMPTY_NOTIFICATION_STATE);
    expect(state.read).toHaveLength(0);
    expect(state.dismissed).toHaveLength(0);
  });

  it("marks a single notification read and persists it", () => {
    markNotificationRead("n-latest-1");
    expect(loadNotificationState().read).toEqual(["n-latest-1"]);
    // idempotent — no duplicates
    markNotificationRead("n-latest-1");
    expect(loadNotificationState().read).toEqual(["n-latest-1"]);
    expect(JSON.parse(storage.getItem(STORAGE_KEY) ?? "{}").read).toContain("n-latest-1");
  });

  it("marks all visible notifications read in one call", () => {
    markAllNotificationsRead(["n-1", "n-2", "n-3"]);
    expect(loadNotificationState().read).toEqual(["n-1", "n-2", "n-3"]);
    // second call adds nothing
    markAllNotificationsRead(["n-1", "n-2", "n-3"]);
    expect(loadNotificationState().read).toHaveLength(3);
  });

  it("dismisses a notification, hiding it and clearing its read state", () => {
    markNotificationRead("n-latest-2");
    dismissNotification("n-latest-2");
    const state = loadNotificationState();
    expect(state.dismissed).toContain("n-latest-2");
    expect(state.read).not.toContain("n-latest-2");
  });

  it("resets to a clean slate (Restore dismissed alerts)", () => {
    markNotificationRead("n-1");
    dismissNotification("n-2");
    resetNotificationState();
    expect(loadNotificationState()).toEqual(EMPTY_NOTIFICATION_STATE);
  });

  it("notifies subscribers when state changes and on storage events from other tabs", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeNotificationState(listener);

    markNotificationRead("n-1");
    expect(listener).toHaveBeenCalledTimes(1);

    // Simulate another tab writing the same key — cache invalidated, subscriber pinged.
    storage.setItem(STORAGE_KEY, JSON.stringify({ read: ["n-9"], dismissed: ["n-8"] }));
    fireStorageEvent(STORAGE_KEY);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(loadNotificationState().read).toEqual(["n-9"]);
    expect(loadNotificationState().dismissed).toEqual(["n-8"]);

    // Unrelated keys do not wake the store.
    fireStorageEvent("some-other-key");
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    markNotificationRead("n-2");
    expect(listener).toHaveBeenCalledTimes(2); // unsubscribed — silent
  });

  it("treats corrupt storage as fresh state instead of crashing the bell", () => {
    storage.setItem(STORAGE_KEY, "{not json at all");
    invalidateCache();
    expect(loadNotificationState()).toEqual(EMPTY_NOTIFICATION_STATE);
  });

  it("survives partial/corrupt shapes by filtering to strings", () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({ read: ["ok-1", 42, null], dismissed: [7, { deep: true }] })
    );
    invalidateCache();
    const state = loadNotificationState();
    expect(state.read).toEqual(["ok-1"]);
    expect(state.dismissed).toEqual([]);
  });

  it("gives the server an empty snapshot (SSR-safe)", () => {
    expect(getServerNotificationState()).toEqual(EMPTY_NOTIFICATION_STATE);
  });
});
