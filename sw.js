// =====================================================================
// SERVICE WORKER (sw.js)
// A background script the browser runs for the installed app. It keeps a
// copy of the app's files on the phone so the app opens instantly and
// works with no internet. It only runs when the app is served over
// http(s), e.g. GitHub Pages, not when index.html is opened as a file.
// Your workout data is NOT here: it lives in localStorage (see index.html).
// =====================================================================
// Minimal offline support: serve the app shell from cache, refresh it in the background.
// Bump CACHE when shipping changes so phones pick up the new version.
const CACHE = 'fitness-tracker-v2';
// The files saved for offline use
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

/**
 * install: runs once when a new version of this file is found.
 * Downloads every file in ASSETS into the cache, and activates straight
 * away instead of waiting for all app tabs to close.
 */
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

/**
 * activate: runs after install. Deletes caches from older versions
 * (any name other than CACHE) and takes control of open pages.
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

/**
 * fetch: runs for every file the app requests.
 * Returns the cached copy straight away if there is one, and at the same
 * time downloads a fresh copy in the background for next time. With no
 * cached copy it waits for the network. Non-GET requests are left alone.
 */
// Stale-while-revalidate: instant load from cache, update cache from network when online
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(event.request);
      const network = fetch(event.request)
        .then((res) => { if (res.ok) cache.put(event.request, res.clone()); return res; })
        .catch(() => cached);
      return cached || network;
    })
  );
});
