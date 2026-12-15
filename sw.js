// Режим приложения (PWA). Страницы и version.json — всегда из сети (кэш только без интернета),
// поэтому установленное приложение сразу показывает последнюю опубликованную версию.
// Файлы с отпечатком в имени (_astro/) неизменны — из кэша.
const C = 'qd-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const u = new URL(r.url);
  if (u.pathname.includes('/_astro/')) {
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(C).then((x) => x.put(r, c)); } return res; })));
    return;
  }
  if (r.mode === 'navigate' || u.pathname.endsWith('version.json')) {
    e.respondWith(fetch(r, { cache: 'no-store' }).then((res) => { if (res.ok && r.mode === 'navigate') { const c = res.clone(); caches.open(C).then((x) => x.put(r, c)); } return res; }).catch(() => caches.match(r)));
  }
});
