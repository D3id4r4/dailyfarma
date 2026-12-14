/* =========================================
   SERVICE WORKER

   Maakt DailyFarma installeerbaar en zorgt
   dat de app (en de Leren-samenvattingen)
   ook zonder internet opent.

   Strategie: eerst het netwerk, dan de cache.
   Online krijg je dus altijd de nieuwste
   versie; offline de laatst bewaarde.

   Supabase (inloggen, vragen, streaks) wordt
   nooit gecachet.
========================================= */

const CACHE_NAME = "dailyfarma-v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./learning-data.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];


self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});


self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});


self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  const isOwnFile =
    url.origin === self.location.origin;

  const isSupabaseLibrary =
    url.hostname === "cdn.jsdelivr.net";

  if (!isOwnFile && !isSupabaseLibrary) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true })
          .then(cached =>
            cached ||
            (request.mode === "navigate"
              ? caches.match("./index.html")
              : Response.error())
          )
      )
  );
});
