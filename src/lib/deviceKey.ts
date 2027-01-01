/**
 * Anonymous per-device key for syncing a visitor's own saved items
 * (bookmarks, calculator quotes) without an account. Every read, write
 * and delete on those tables is scoped to this key, so one visitor can
 * never list or remove another visitor's items.
 */
const STORAGE_KEY = "dak360_device_key";
export const DEVICE_HEADER = "x-dak-device";

export function getDeviceKey(): string {
  if (typeof window === "undefined") return "";
  try {
    let key = localStorage.getItem(STORAGE_KEY);
    if (!key || !/^[a-z0-9-]{16,64}$/.test(key)) {
      key =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : Array.from({ length: 32 }, () => Math.floor(Math.random() * 36).toString(36)).join("");
      localStorage.setItem(STORAGE_KEY, key);
    }
    return key;
  } catch {
    return "";
  }
}

/** Headers for fetch() calls to /api/bookmarks and /api/quotes. */
export function deviceHeaders(json = false): Record<string, string> {
  const h: Record<string, string> = { [DEVICE_HEADER]: getDeviceKey() };
  if (json) h["Content-Type"] = "application/json";
  return h;
}

/** Server side: read and validate the device key from a request. */
export function readDeviceKey(headers: Headers): string | null {
  const key = (headers.get(DEVICE_HEADER) || "").trim().toLowerCase();
  return /^[a-z0-9-]{16,64}$/.test(key) ? key : null;
}
