// DAK 360 service worker — the offline layer.
// Strategy:
//   • /api/* is never intercepted — circulars, knowledge search and AI
//     answers must always hit the network so data is never served stale.
//   • Code chunks (css/, chunks/) are network-first with a cache backup —
//     their filenames are stable in dev builds, so cache-first could hand
//     back stale code after a fix.
//   • Other fingerprinted assets (/_next/static media, /icons) are
//     cache-first — they never change under the same filename.
//   • Everything else (pages, data) is network-first with a cache fallback,
//     so a flaky connection never produces a blank screen. A page navigation
//     that was never cached ends on the brand offline page.
// Bump CACHE_NAME whenever a deploy must invalidate previously cached static
// assets for returning visitors (the activate handler purges older names).
const CACHE_NAME = "dakos-static-v9";
const PRECACHE_URLS = [
  "/manifest.json",
  "/offline.html",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/icons/dak360-stamp.svg",
];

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

  // CSS/JS code chunks are served under stable filenames in dev builds, so
  // cache-first would keep handing back stale code after a fix. They are
  // excluded here and fall through to the network-first branch below — the
  // cache still backs them up offline, so the app shell keeps working.
  const isCodeChunk =
    url.pathname.startsWith("/_next/static/css/") || url.pathname.startsWith("/_next/static/chunks/");

  // Other static, fingerprinted Next.js assets (media, wasm) and icons:
  // cache-first (they never change under the same filename, so this is
  // safe and fast).
  if (!isCodeChunk && (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/"))) {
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
  // so a flaky connection doesn't produce a blank screen. A navigation that
  // was never cached ends on the brand offline page instead of a browser
  // error — the visitor is told what to do, in DAK 360's own colours.
  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      })
      .catch(() =>
        caches
          .match(request)
          .then((cached) => cached || (request.mode === "navigate" ? caches.match("/offline.html") : undefined))
      )
  );
});
