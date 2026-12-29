// Serve the saved copy first so a bad connection at 4am can't lock you out, then refresh it for next time.
const CACHE = 'morning-goals';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'logic.js']))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(e.request);
    const fresh = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
  }));
});
