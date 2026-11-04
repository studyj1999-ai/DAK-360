// DAK 360 service worker — intentionally minimal.
// Goal: let the app be "installed" and survive a flaky connection for static
// assets. It deliberately does NOT cache API routes (/api/*) so circulars,
// knowledge search, and AI responses are never served stale.

const CACHE_NAME = "dakos-static-v2";
const PRECACHE_URLS = ["/manifest.json", "/icons/india-post-mark.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Never intercept anything but GET, and never touch API routes —
  // those must always hit the network so data stays current.
  if (request.method !== "GET" || request.url.includes("/api/")) return;

  const url = new URL(request.url);

  // Static, fingerprinted Next.js assets: cache-first (they never change
  // under the same filename, so this is safe and fast).
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          return response;
        });
      })
    );
    return;
  }

  // Everything else (pages, data): network-first, cache as a fallback only
  // so a flaky connection doesn't produce a blank screen.
  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(request))
  );
});
