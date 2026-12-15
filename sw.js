/* ماتيجي نعرف — Service Worker واحد لجذر النطاق (scope: /)
<<<<<<< HEAD
   أساسي تلقائي + حزم اختيارية من /site/offline.html (mgn-pack-*)
   الفيديو/الصوت يحتاج إنترنت. */
const CACHE='mgn-v44';
const RUNTIME='mgn-runtime-v44';
const OFFLINE='/offline.html';
const SHELL=[OFFLINE,'/site/offline.html','/site/offline.js','/site/index.html','/site/today.html','/site/today.js','/site/nav.js','/site/install.js','/site/pwa.js','/site/continue-bar.js','/site/journey-progress.js','/site/daily.js','/site/daily-data.js','/site/counts-data.js','/site/ep-data.js','/site/theme.css','/site/theme.js','/site/premium.css','/site/premium.js','/site/manifest.webmanifest','/site/icons/icon-192.png','/site/icons/icon-512.png','/site/icons/icon.svg','/site/icons/icon-maskable.svg','/site/icons/favicon.svg','/site/icons/sila-192.png','/site/icons/sila-512.png',
'/site/cards/quran.html','/site/cards/study.html','/site/cards/games.html','/site/cards/tools.html','/site/cards/episodes.html','/site/cards/stories.html','/site/cards/books.html',
'/site/quran.html','/site/adhkar.html','/site/prayer.html','/site/worship.html','/site/search.html','/site/episodes.html',
'/mozakra-belaaba/index.html','/mozakra-belaaba/azhar-prep/index.html','/mozakra-belaaba/azhar/index.html','/azhari-saghir/index.html',
'/site/crossword.html','/site/true-false.html','/site/who-am-i.html','/site/order-events.html','/site/family-challenge.html','/site/complete-text.html',
'/four-houses/data.js','/four-houses/extra.js','/four-houses/batch02.js','/four-houses/batch04.js','/four-houses/batch05.js','/four-houses/batch06.js','/four-houses/batch07.js','/four-houses/batch08.js','/site/games-rotation.js',
'/site/remove-bg.html','/site/id-photo.html','/site/passport.html','/site/flashcards.html','/site/pdf-tools.html','/site/image-tools.html','/site/ocr.html','/site/qr.html','/site/worksheets.html','/sitemap.xml'];
const NAV_TIMEOUT=3500;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>null)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==RUNTIME&&k.indexOf('mgn-pack-')!==0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
function cachePut(req,res){if(!res||(res.status!==200&&res.type!=='opaque'))return;const copy=res.clone();caches.open(RUNTIME).then(c=>c.put(req,copy)).catch(()=>{});}
function timeout(ms){return new Promise(r=>setTimeout(r,ms));}
const CDN=/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)$/;
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
 const media=/\.(mp4|webm|mp3|m4a|wav|ogg)$/i.test(url.pathname);
 if(req.headers.has('range')||media)return; // فيديو/صوت: شبكة فقط
 if(url.origin!==self.location.origin&&!CDN.test(url.hostname))return;
 if(req.mode==='navigate'){
  e.respondWith((async()=>{try{const res=await Promise.race([fetch(req),timeout(NAV_TIMEOUT).then(()=>{throw new Error('timeout');})]);if(res&&res.ok)cachePut(req,res);return res;}
  catch(_){const hit=await caches.match(req,{ignoreSearch:true});if(hit)return hit;const off=await caches.match(OFFLINE);if(off)return off;return new Response('غير متصل — الفيديو والصوت يحتاجان إنترنت، وحمّل الحزم من صفحة التحميل دون إنترنت وأنت متصل.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());return;}
 if(!/\.(css|js|png|jpg|jpeg|svg|webp|ico|woff2?|webmanifest|json|xml)$/.test(url.pathname)&&url.origin===self.location.origin)return;
 if(/\.(css|js)$/.test(url.pathname)&&url.origin===self.location.origin){
  e.respondWith((async()=>{try{const res=await Promise.race([fetch(req),timeout(2500).then(()=>{throw new Error('timeout');})]);if(res&&res.ok)cachePut(req,res);return res;}
  catch(err){const hit=await caches.match(req,{ignoreSearch:true});if(hit)return hit;throw err;}})());return;}
 e.respondWith((async()=>{const hit=await caches.match(req,{ignoreSearch:true});const net=fetch(req).then(res=>{cachePut(req,res);return res;}).catch(()=>hit);return hit||net;})());
=======
   الهدف: الموقع يفتح أوفلاين بعد أول زيارة، من غير ما أول تحميل يبقى تقيل.
   - تخزين مسبق: الهيكل الأساسي + صفحات الدخول المهمة (صغير ومحدود)
   - التنقل: من الشبكة الأول، ولو النت واقف من الكاش، وأخيرًا صفحة /offline.html
   - الأصول الثابتة (js/css/صور/خطوط): من الكاش فورًا مع تحديث في الخلفية
   - مفيش تخزين للفيديو/الصوت (range) ولا لمصادر خارجية
   لو غيّرت الملف ده، غيّر رقم النسخة في CACHE. */
const CACHE = 'mgn-v45';
const OFFLINE = '/offline.html';

const SHELL = [
  OFFLINE,
  '/site/index.html',
  '/site/today.html',
  '/site/today.js',
  '/site/nav.js',
  '/site/install.js',
  '/site/pwa.js',
  '/site/continue-bar.js',
  '/site/journey-progress.js',
  '/site/daily.js',
  '/site/daily-data.js',
  '/site/counts-data.js',
  '/site/ep-data.js',
  '/site/theme.css',
  '/site/theme.js',
  '/site/premium.css',
  '/site/premium.js',
  '/site/manifest.webmanifest',
  '/site/icons/icon-192.png',
  '/site/icons/icon-512.png',
  '/site/icons/icon.svg',
  '/site/icons/icon-maskable.svg',
  '/site/icons/favicon.svg',
  '/site/icons/sila-192.png',
  '/site/icons/sila-512.png',
  /* صفحات دخول المذاكرة — أهم حاجة بعد الرئيسية */
  '/mozakra-belaaba/index.html',
  '/mozakra-belaaba/azhar-prep/index.html',
  '/mozakra-belaaba/azhar/index.html',
  '/site/cards/tools.html',
  '/site/cards/study.html',
  '/site/cards/games.html',
  '/site/crossword.html',
  '/site/true-false.html',
  '/site/who-am-i.html',
  '/site/order-events.html',
  '/site/family-challenge.html',
  '/site/complete-text.html',
  '/four-houses/data.js',
  '/four-houses/extra.js',
  '/four-houses/batch02.js',
  '/four-houses/batch04.js',
  '/four-houses/batch05.js',
  '/four-houses/batch06.js',
  '/four-houses/batch07.js',
  '/four-houses/batch08.js',
  '/site/games-rotation.js',
  '/site/cards/books.html',
  '/site/cards/episodes.html',
  '/site/remove-bg.html',
  '/site/id-photo.html',
  '/site/passport.html',
  '/site/flashcards.html',
  '/azhari-saghir/index.html'
];

const NAV_TIMEOUT = 3500;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function cachePut(req, res) {
  if (!res || res.status !== 200 || res.type === 'opaque') return;
  const copy = res.clone();
  caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
}

function timeout(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;        // المصادر الخارجية زي ما هي
  if (req.headers.has('range')) return;                    // فيديو/صوت: من الشبكة
  if (/^\/(archive|assets)\//.test(url.pathname) && /\.(mp4|webm|mp3|m4a|wav|ogg)$/i.test(url.pathname)) return;

  // فتح صفحة
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req), timeout(NAV_TIMEOUT).then(() => { throw new Error('timeout'); })]);
        if (res && res.ok) cachePut(req, res);
        return res;
      } catch (_) {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        const off = await cache.match(OFFLINE);
        if (off) return off;
        return new Response('غير متصل', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  // أصول ثابتة
  if (!/\.(css|js|png|jpg|jpeg|svg|webp|ico|woff2?|webmanifest|json)$/.test(url.pathname)) return;

  /* CSS/JS: الشبكة الأول — الكاش أولًا كان بيخلي الهاتف شايف نسخة قديمة
     (زر المظلم تحت المشاركة وزر التثبيت مخفي) بعد نشر الإصلاح. */
  if (/\.(css|js)$/.test(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req), timeout(2500).then(() => { throw new Error('timeout'); })]);
        if (res && res.ok) cachePut(req, res);
        return res;
      } catch (_) {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        throw _;
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then((res) => { cachePut(req, res); return res; }).catch(() => hit);
    return hit || net;
  })());
});

/* إشعارات مذكّر صلة الرحم — كانت في /site/sw.js ونقلناها هنا عشان يبقى فيه SW واحد */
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
>>>>>>> 2f3f39f (كاش mgn-v21 (مراجعة يناير أزهر))
});
self.addEventListener('push',e=>{let d={title:'مذكّر صلة الرحم',body:'كلمة طيبة لحد من حبايبك النهارده 💛'};try{if(e.data)d=Object.assign(d,e.data.json());}catch(_){}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'/site/icons/sila-192.png',badge:'/site/icons/sila-192.png',dir:'rtl',lang:'ar',data:{url:(d.data&&d.data.url)||'/site/sila.html'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||'/site/sila.html'));});
