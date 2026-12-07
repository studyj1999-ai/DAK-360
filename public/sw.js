// DAK 360 service worker — intentionally minimal.
// Goal: let the app be "installed" and survive a flaky connection for static
// assets. It deliberately does NOT cache API routes (/api/*) so circulars,
// knowledge search, and AI responses are never served stale.

// Bump this whenever a deploy must invalidate previously cached static
// assets for returning visitors (the activate handler purges older names).
const CACHE_NAME = "dakos-static-v20";
const PRECACHE_URLS = ["/manifest.json", "/offline.html", "/icons/india-post-mark.svg", "/icons/dak360-icon-192.png", "/icons/dak360-icon-512.png", "/icons/dak360-icon-maskable-512.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/icon-maskable-512.png", "/icons/apple-touch-icon.png"];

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
  // so a flaky connection doesn't produce a blank screen. Navigations that
  // have never been cached fall back to the branded offline page instead of
  // the browser's error screen — the installed app itself works offline.
  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      })
      .catch(() =>
        caches.match(request).then((cached) => {
          if (cached) return cached;
          if (request.mode === "navigate") return caches.match("/offline.html");
          return Response.error();
        })
      )
  );
});
