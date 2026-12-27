// الشبكة أولًا دائمًا، والنسخة المحفوظة عند انقطاعها فقط
const C = 'tz-app';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.txt')) return;
  const k = u.origin + u.pathname;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(k, c)); } return r; }).catch(() => caches.open(C).then(x => x.match(k)).then(r => r || Response.error())));
});
