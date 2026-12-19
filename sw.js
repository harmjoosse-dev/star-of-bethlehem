const VERSION = 'bethlehem-v6';
const SHELL = [
  './',
  './index.html',
  './css/style.css',
  './js/main.js',
  './js/data.js',
  './js/content-en.js',
  './js/content-nl.js',
  './js/content-de.js',
  './js/quests-en-a.js',
  './js/quests-en-b.js',
  './js/quests-nl-a.js',
  './js/quests-nl-b.js',
  './js/quests-de-a.js',
  './js/quests-de-b.js',
  './js/i18n.js',
  './js/save.js',
  './js/audio.js',
  './js/minigames.js',
  './js/quest.js',
  './js/scene.js',
  './js/view.js',
  './js/backdrop.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(SHELL)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
  );
});

function isCodeRequest(request) {
  if (request.mode === 'navigate') return true;
  const url = new URL(request.url);
  return /\.(html|js|mjs|css|webmanifest)$/.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const sameOrigin = new URL(event.request.url).origin === location.origin;
  if (!sameOrigin) return;

  if (isCodeRequest(event.request)) {
    // Network-first for code and navigations: players get updates immediately,
    // cache is only the offline fallback.
    event.respondWith(
      fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return Response.error();
        })
      )
    );
    return;
  }

  // Cache-first for static assets (icons, images).
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
