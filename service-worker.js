
const CACHE_NAME = "heimburg-erzaehlt-v1";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json"
];

// App-Dateien beim Installieren zwischenspeichern
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// Alte Cache-Versionen entfernen
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Anfragen behandeln
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Nur eigene Dateien und Seiten behandeln
  if (url.origin !== self.location.origin) {
    return;
  }

  // Seitenaufrufe: Netzwerk bevorzugen
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then(cache => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(async () => {
          return await caches.match(request)
            || await caches.match("./index.html");
        })
    );
    return;
  }

  // Andere eigene Dateien: Cache bevorzugen
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
