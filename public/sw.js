/*
 * sw.js - Service Worker for KempiZzz PWA
 * Theme: Agile Dashboard inspired updates
 */

const CACHE_NAME = "kempi-zzz-v1";
const PRECACHE_URLS = [
  "/",
  "/src/index.css",
  "/src/main.tsx",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const currentCachename = CACHE_NAME;
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== currentCachename) {
            return caches.delete(name);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then((fetchResponse) => {
        // Don't cache non-GET requests or non-200 responses
        if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== "basic") {
          return fetchResponse;
        }

        // Clone the response
        const responseToCache = fetchResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return fetchResponse;
      });
    })
  );
});