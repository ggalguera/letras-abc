// Offline support: cache the app files so it opens without internet.
// Bump VERSION whenever any app file changes so devices pick up the update.
const VERSION = 'v7';
const CACHE = `letras-abc-${VERSION}`;
// Voice clips live in their own cache that survives app updates: their file
// names change whenever their content does, so old ones never go stale.
const CLIPS = 'letras-abc-clips';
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

const isClip = url => /\/audio\/(en|es)\/[0-9a-f]+\.mp3$/.test(new URL(url).pathname);

// Download every clip listed in audio/manifest.json that isn't saved yet,
// a few at a time. A failed clip is skipped (it's fetched when first played)
// so one bad connection moment doesn't break offline mode.
let caching = null;
function cacheClips() {
  caching ??= (async () => {
    let manifest;
    try {
      manifest = await (await fetch('audio/manifest.json', { cache: 'no-cache' })).json();
    } catch {
      return;
    }
    const wanted = new Set(Object.values(manifest.clips).flatMap(c => Object.values(c))
      .map(p => new URL(p, self.registration.scope).href));
    const cache = await caches.open(CLIPS);
    // Remove clips no longer used, keep the rest.
    for (const req of await cache.keys()) if (!wanted.has(req.url)) await cache.delete(req);
    const have = new Set((await cache.keys()).map(r => r.url));
    const todo = [...wanted].filter(u => !have.has(u));
    const worker = async () => {
      while (todo.length) {
        const url = todo.pop();
        try {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        } catch { /* try again on a later visit */ }
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  })().finally(() => { caching = null; });
  return caching;
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE && k !== CLIPS).map(k => caches.delete(k)));
    await self.clients.claim();
    await cacheClips();
  })());
});

// The page asks for this on each start, so clips missed earlier get filled in.
self.addEventListener('message', e => {
  if (e.data === 'cache-clips') e.waitUntil(cacheClips());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;

  // Clips never change: serve from cache first.
  if (isClip(e.request.url)) {
    e.respondWith((async () => {
      const cached = await caches.match(e.request.url, { cacheName: CLIPS });
      if (cached) return cached;
      const res = await fetch(e.request);
      if (res.ok && res.status === 200) {
        const copy = res.clone();
        caches.open(CLIPS).then(c => c.put(e.request.url, copy)).catch(() => {});
      }
      return res;
    })());
    return;
  }

  // App files: network first (so updates show up when online), cache as fallback.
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
