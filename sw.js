// מאפשר עבודה בלי אינטרנט. כשיש רשת, תמיד נטענת הגרסה החדשה.
const CACHE = 'ilona-app-3ba27ee2c4', ENGINE = 'ilona-engine-1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ilona-') && k !== CACHE && k !== ENGINE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const q = e.request;
  if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    if (q.url.includes('/engine/')) { // large files that never change: downloaded once
      const c = await caches.open(ENGINE), hit = await c.match(q); if (hit) return hit;
      const r = await fetch(q); if (r.ok) e.waitUntil(c.put(q, r.clone()).catch(() => {})); return r;
    }
    const c = await caches.open(CACHE), nav = q.mode === 'navigate';
    try { const r = await fetch(q, { cache: 'no-cache', signal: AbortSignal.timeout(6000) }); if (r.ok) e.waitUntil(c.put(nav ? './' : q, r.clone())); return r; }
    catch { return (await c.match(nav ? './' : q, { ignoreSearch: true })) || Response.error(); }
  })());
});
