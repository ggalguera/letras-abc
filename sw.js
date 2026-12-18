// Offline support: cache the app files so it opens without internet.
// Bump VERSION whenever any file changes so devices pick up the update.
const VERSION = 'v6';
const CACHE = `letras-abc-${VERSION}`;
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'js/app.js',
  'js/data.js',
  'js/speech.js',
  'js/recorder.js',
  'js/store.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'img/flag-en.svg',
  'img/flag-es.svg',
  'audio/manifest.json',
  'audio/silence.mp3',
];

// Every recorded voice clip listed in audio/manifest.json.
async function clipFiles() {
  try {
    const m = await (await fetch('audio/manifest.json', { cache: 'no-cache' })).json();
    return Object.values(m.clips).flatMap(c => Object.values(c));
  } catch {
    return [];
  }
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll([...FILES, ...(await clipFiles())]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first (so updates show up when online), cache as fallback.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // 'no-cache' makes the browser check for a newer file instead of
    // silently reusing an old copy, so updates reach the iPad.
    fetch(e.request.url, { cache: 'no-cache' })
      .then(res => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
