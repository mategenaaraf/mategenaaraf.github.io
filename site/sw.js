/* مذكّر صلة الرحم — service worker (push + offline fallback) */
const CACHE = 'sila-v1';
const ASSETS = ['/site/sila.html', '/site/icons/sila-192.png', '/site/icons/sila-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/site/sila.html')));
  }
});

self.addEventListener('push', (e) => {
  let d = { title: 'مذكّر صلة الرحم', body: 'كلمة طيبة لحد من حبايبك النهارده 💛' };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title, {
    body: d.body,
    icon: '/site/icons/sila-192.png',
    badge: '/site/icons/sila-192.png',
    dir: 'rtl',
    lang: 'ar',
    data: { url: '/site/sila.html' }
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow((e.notification.data && e.notification.data.url) || '/site/sila.html'));
});
