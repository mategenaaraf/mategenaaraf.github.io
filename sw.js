/* ماتيجي نعرف — Service Worker واحد لجذر النطاق (scope: /)
   أساسي تلقائي + حزم اختيارية من /site/offline.html (mgn-pack-*)
   الفيديو/الصوت يحتاج إنترنت. */
const CACHE='mgn-v68';
const RUNTIME='mgn-runtime-v68'; /* versioned with CACHE: old runtime HTML/JS must never survive an update */
const OFFLINE='/offline.html';
const SHELL=[OFFLINE,'/','/site/','/site/offline.html','/site/offline.js','/site/index.html','/site/today.html','/site/today.js','/site/nav.js','/site/install.js','/site/pwa.js','/site/continue-bar.js','/site/journey-progress.js','/site/daily.js','/site/daily-data.js','/site/counts-data.js','/site/ep-data.js','/site/theme.css','/site/theme.js','/site/v7.css','/site/v7.js','/site/v7-img-mosque.js','/site/v7-img-mushaf.js','/site/v7-img-lantern.js','/site/v7-img-kaaba.js','/site/v7-img-tools.js','/site/v7-img-episodes.js','/site/v7-img-stories.js','/site/v7-img-study.js','/site/v7-img-games.js','/site/premium.css','/site/premium-sections.css','/site/premium.js','/site/manifest.webmanifest','/site/icons/icon-192.png','/site/icons/icon-512.png','/site/icons/icon-maskable-192.png','/site/icons/icon-maskable-512.png','/site/icons/icon.svg','/site/icons/icon-maskable.svg','/site/icons/favicon.svg','/site/icons/sila-192.png','/site/icons/sila-512.png',
'/site/cards/quran.html','/site/cards/study.html','/site/cards/games.html','/site/cards/tools.html','/site/cards/episodes.html','/site/cards/stories.html','/site/cards/books.html',
'/site/quran.html','/site/adhkar.html','/site/prayer.html','/site/worship.html','/site/search.html','/site/episodes.html','/site/imsakiya.html','/site/sources.html','/site/privacy.html','/site/sila.html',
'/mozakra-belaaba/index.html','/mozakra-belaaba/azhar-prep/index.html','/mozakra-belaaba/azhar/index.html','/azhari-saghir/index.html',
'/site/crossword.html','/site/true-false.html','/site/who-am-i.html','/site/order-events.html','/site/family-challenge.html','/site/complete-text.html',
'/four-houses/data.js','/four-houses/extra.js','/four-houses/batch02.js','/four-houses/batch04.js','/four-houses/batch05.js','/four-houses/batch06.js','/four-houses/batch07.js','/four-houses/batch08.js','/site/games-rotation.js',
'/site/find.html','/site/my.html','/site/mawqif.html','/site/search-index.js','/site/qr-lib.js','/site/share-card.js',
'/site/ideas.css','/site/ideas.js','/site/hasad.html','/site/challenge.html','/site/reminders.html','/site/mategenaaraf-reminders.ics','/site/mistakes.html','/site/exam.html','/site/poster.html','/site/family-sheet.html','/site/rajab.html','/site/topic.html','/site/stickers.html',
'/site/remove-bg.html','/site/id-photo.html','/site/passport.html','/site/flashcards.html','/site/pdf-tools.html','/site/image-tools.html','/site/ocr.html','/site/qr.html','/site/worksheets.html','/sitemap.xml'];
const NAV_TIMEOUT=3500;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>null)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==RUNTIME&&k.indexOf('mgn-pack-')!==0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
function cachePut(req,res){if(!res||(res.status!==200&&res.type!=='opaque'))return;const copy=res.clone();caches.open(RUNTIME).then(c=>c.put(req,copy)).catch(()=>{});}
function timeout(ms){return new Promise(r=>setTimeout(r,ms));}
const CDN=/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)$/;

const CRITICAL='<script>try{var t=localStorage.getItem("mgn-theme-v7");document.documentElement.setAttribute("data-mgn-theme",(t==="ivory"||t==="bronze")?t:"emerald");var d=localStorage.getItem("mbtheme:v1");if(d)document.documentElement.setAttribute("data-theme",d)}catch(e){}</'+'script><link rel="stylesheet" href="/site/v7.css?v=5"><style>html{background:#fdf6e0}html[data-mgn-theme="bronze"],html[data-theme="dark"]{background:#10182e}</style>';
async function withCritical(res){
 try{
  if(!res||!res.ok)return res;
  const ct=res.headers.get('content-type')||'';
  if(ct.indexOf('text/html')<0)return res;
  let html=await res.clone().text();
  if(html.indexOf('mgn-theme-v7')>=0&&html.indexOf('v7.css?v=5')>=0)return res;
  const i=html.search(/<head[^>]*>/i);
  if(i<0)return res;
  const j=html.indexOf('>',i)+1;
  html=html.slice(0,j)+CRITICAL+html.slice(j);
  const h=new Headers(res.headers);h.delete('content-length');h.delete('content-encoding');
  return new Response(html,{status:res.status,statusText:res.statusText,headers:h});
 }catch(_){return res;}
}
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
 const media=/\.(mp4|webm|mp3|m4a|wav|ogg)$/i.test(url.pathname);
 if(req.headers.has('range')||media)return; // فيديو/صوت: شبكة فقط
 if(url.origin!==self.location.origin&&!CDN.test(url.hostname))return;
 if(req.mode==='navigate'){
  e.respondWith((async()=>{
   const hit=await caches.match(req,{ignoreSearch:true});
   const net=fetch(req).then(res=>{if(res&&res.ok)cachePut(req,res.clone());return res;}).catch(()=>null);
   if(hit){e.waitUntil(net.catch(()=>null));return withCritical(hit);}
   const res=await Promise.race([net,timeout(NAV_TIMEOUT).then(()=>null)]);
   if(res&&res.ok)return withCritical(res);
   if(url.pathname==='/'||url.pathname==='/site/'||url.pathname==='/site/index.html'){const home=await caches.match('/site/index.html')||await caches.match('/site/');if(home)return withCritical(home);}
   const off=await caches.match(OFFLINE);if(off)return withCritical(off);
   return new Response('غير متصل — الفيديو والصوت يحتاجان إنترنت، وحمّل الحزم من صفحة التحميل دون إنترنت وأنت متصل.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  })());return;}
 if(!/\.(css|js|png|jpg|jpeg|svg|webp|ico|woff2?|webmanifest|json|xml)$/.test(url.pathname)&&url.origin===self.location.origin)return;
 if(/\.(css|js)$/.test(url.pathname)&&url.origin===self.location.origin){
  e.respondWith((async()=>{const hit=await caches.match(req,{ignoreSearch:true});
   const net=fetch(req).then(res=>{if(res&&res.ok)cachePut(req,res.clone());return res;}).catch(()=>null);
   if(hit){e.waitUntil(net.catch(()=>null));return hit;}
   const res=await net;if(res)return res;throw new Error('offline asset');})());return;}
 e.respondWith((async()=>{const hit=await caches.match(req,{ignoreSearch:true});const net=fetch(req).then(res=>{cachePut(req,res);return res;}).catch(()=>hit);return hit||net;})());
});
self.addEventListener('push',e=>{let d={title:'مذكّر صلة الرحم',body:'كلمة طيبة لحد من حبايبك النهارده 💛'};try{if(e.data)d=Object.assign(d,e.data.json());}catch(_){}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'/site/icons/sila-192.png',badge:'/site/icons/sila-192.png',dir:'rtl',lang:'ar',data:{url:(d.data&&d.data.url)||'/site/sila.html'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||'/site/sila.html'));});
