const CACHE_NAME = "heimburg-erzaehlt-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./images/heimburg-pavillon.jpg",
  "./images/heimburg-luftaufnahme.jpg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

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

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Nur gleich-origin GET-Anfragen behandeln. POST/Formulare und Supabase-
  // API-Aufrufe dürfen niemals in den Offline-Cache gelangen.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          // Einladungs-, Login- und andere Token-URLs nicht zwischenspeichern.
          if (response.ok && !url.search) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          // Bei einer Navigation mit Token/Query niemals eine andere Seite
          // aus dem Cache als vermeintlich passende Antwort ausliefern.
          if (url.search) return Response.error();
          return (await caches.match(request)) || (await caches.match("./index.html")) || Response.error();
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && !url.search) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});


/* Web Push: gleicher Worker und gleicher Scope wie der Offline-PWA-Cache. */
self.addEventListener("push",event=>{
  let data={};
  try{data=event.data?event.data.json():{};}catch(_){data={body:event.data?.text()||"Neue Nachricht im Redaktionschat"};}
  event.waitUntil(self.registration.showNotification(data.title||"Heimburg erzählt",{
    body:data.body||"Es gibt eine neue Nachricht im Redaktionschat.",
    icon:"./icons/icon-192.png",
    badge:"./icons/icon-192.png",
    data:{url:data.url||"https://appfabrik.github.io/Heimburg-erzaehlt/chronisten.html"},
    tag:"heimburg-chat",
    renotify:true
  }));
});
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  const target=event.notification.data?.url||"https://appfabrik.github.io/Heimburg-erzaehlt/chronisten.html";
  event.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    for(const client of list){if("focus" in client)return client.navigate(target).then(()=>client.focus());}
    return self.clients.openWindow(target);
  }));
});
