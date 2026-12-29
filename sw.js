// Arvelis 2026.12.29-14 : prend toujours la derniere version en ligne ; sans internet, ressort la derniere copie gardee
const CACHE = 'arvelis';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'multi.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(u.href, { cache: 'no-store' }).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(u.origin + u.pathname, copy))); } return r; })
    .catch(() => caches.match(u.origin + u.pathname).then(r => r || Response.error())));
});
