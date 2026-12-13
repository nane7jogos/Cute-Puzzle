// Cute Puzzle — service worker
// Cache só deste jogo, prefixo cute-puzzle- (nunca apaga cache de outros jogos).
// As 8 fotos prontas já estão embutidas no index.html (data URI), por isso não entram aqui.
const CACHE = "cute-puzzle-v4";
const PREFIX = "cute-puzzle-";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./%C3%8Dcone%20192%20nuvem%20branca%20(1).png", "./%C3%8Dcone%20512%20nuvem%20branca.png", "./%C3%8Dcone%20maskable%20nuvem%20branca.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
