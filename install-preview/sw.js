/* ماتيجي نعرف — service worker
   بيدير تلات حاجات: تثبيت الموقع على الموبايل، فتح الصفحات بدون نت، وإشعارات مذكّر صلة الرحم.
   لو حصل تعديل في الملف ده، غيّر رقم النسخة في CACHE. */
const CACHE = 'site-v10';
const SHELL = [
  '/site/',
  '/site/index.html',
  '/site/sila.html',
  '/site/meds.html',
  '/site/manifest.webmanifest',
  '/site/sila.webmanifest',
  '/site/cv/manifest.webmanifest',
  '/site/install.js',
  '/site/pwa.js',
  '/site/icons/icon-192.png',
  '/site/icons/icon-512.png',
  '/site/icons/apple-touch-icon.png',
  '/site/icons/sila-192.png',
  '/site/icons/sila-512.png',
  '/site/icons/cv-192.png',
  '/site/icons/cv-512.png'
];
const FALLBACK = '/site/';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.indexOf('site-v')===0 && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // فتح صفحة: من الشبكة الأول، ولو النت واقف من الكاش، وأخيرًا الصفحة الرئيسية
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match(FALLBACK)))
    );
    return;
  }

  // ملفات الموقع نفسها (شكل، سكربتات، صور): من الكاش فورًا مع تحديث في الخلفية
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.headers.has('range')) return; // الصوت والفيديو بيفضلوا من الشبكة
  if (!/\.(css|js|png|jpg|jpeg|svg|webp|ico|woff2?|webmanifest)$/.test(url.pathname)) return;

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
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
    data: { url: (d.data && d.data.url) || '/site/sila.html' }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow((e.notification.data && e.notification.data.url) || '/site/sila.html'));
});
