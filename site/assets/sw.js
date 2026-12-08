// © 2026 Riadh MNASRI. MIT License.
// Makes the site installable and readable offline: pages from the network first, then from the cache.
const CACHE = "site-v1";
const IMMUTABLE = /^\/(_next\/static\/|icons\/)/;
const STATIC = /\.(css|js|png|svg|ico|woff2?|webmanifest)$/;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && !response.redirected) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("/", { ignoreSearch: true }))),
    );
    return;
  }

  if (IMMUTABLE.test(url.pathname)) {
    // Hashed or versioned files never change: serve from cache first.
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(request).then((hit) =>
          hit ||
          fetch(request).then((response) => {
            if (response.ok) cache.put(request, response.clone());
            return response;
          }),
        ),
      ),
    );
    return;
  }

  if (STATIC.test(url.pathname)) {
    // Other files: answer from cache at once, refresh it in the background.
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(request).then((hit) => {
          const update = fetch(request)
            .then((response) => {
              if (response.ok) cache.put(request, response.clone());
              return response;
            })
            .catch(() => hit);
          return hit || update;
        }),
      ),
    );
  }
});
