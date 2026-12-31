const CACHE_NAME = "diapolab-desktop-v3";
const STATIC_PRECACHE = [
  "/",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/favicon.ico",
  "/pwa-192x192.png",
  "/pwa-512x512.png",
  "/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_PRECACHE).catch(() => {}))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Never cache API calls, auth callbacks, MCP endpoints, source files, or Vite HMR modules.
  if (
    url.origin === self.location.origin &&
    (url.pathname === "/sw.js" ||
      url.pathname.startsWith("/api/") ||
      url.pathname.startsWith("/mcp") ||
      url.pathname.startsWith("/.mcp") ||
      url.pathname.startsWith("/.well-known") ||
      url.pathname.startsWith("/auth") ||
      url.pathname.startsWith("/src/") ||
      url.pathname.startsWith("/@") ||
      url.pathname.startsWith("/node_modules/") ||
      url.searchParams.has("t") ||
      url.searchParams.has("v"))
  ) {
    return;
  }

  // Cache-first for Google Fonts and immutable hashed assets.
  const isGoogleFont =
    url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com";
  const isStaticAsset =
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/assets/") ||
      url.pathname.startsWith("/illustrations/") ||
      /\.(png|jpg|jpeg|svg|ico|webp|woff2?)$/i.test(url.pathname));

  if (isGoogleFont || isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const compatibleCached =
          cached && !(request.mode === "cors" && cached.type === "opaque") ? cached : null;
        if (compatibleCached) return compatibleCached;
        return fetch(request)
          .then((response) => {
            const canCache =
              response &&
              (response.status === 200 ||
                (!isGoogleFont && request.mode !== "cors" && response.type === "opaque"));
            if (canCache) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => compatibleCached || Response.error());
      }),
    );
    return;
  }

  // Network-first for HTML navigations so fresh builds load immediately.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("/")),
        ),
    );
  }
});
