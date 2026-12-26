/* غيّر الرقم مع كل نشر حتى يحمّل المتصفح النسخة الجديدة. */
const CACHE = "watani-6";
const FILES = ["./", "index.html", "css/app.css", "maker-card.js", "maker-portrait.webp", "js/store.js", "js/hall.js", "js/app.js", "data/refs.js", "data/arabic.js", "data/english.js", "data/computer.js", "data/arabic-2.js", "data/english-2.js", "data/computer-2.js",
  "fonts/plex-400.ttf", "fonts/plex-700.ttf", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("watani-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
