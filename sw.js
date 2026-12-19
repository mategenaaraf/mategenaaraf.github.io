/* ماتيجي نعرف — Service Worker واحد لجذر النطاق (scope: /) — v79 دفع كاش بعد البريميوم والترقيع والتباين 18 ديسمبر 2026
   سبب v69: v68 كان cache-first للتنقل وcaches.match العام قدّم نسخة precache القديمة
   قبل أي نسخة محدّثة، ففضل الشكل القديم على موبايل مستر أحمد رغم التحديث.
   v69: تفعيل فوري، مسح كل الكاشات القديمة، network-first للتنقل وCSS/JS،
   مطابقة كاش مقصورة على كاشات النسخة الحالية، وإعادة تحميل الصفحات المفتوحة مرة عند الترقية. */
const CACHE='mgn-v79';
const RUNTIME='mgn-runtime-v79';
const OFFLINE='/offline.html';
const CORE=[OFFLINE,'/','/site/','/site/index.html','/site/offline.html','/site/nav.js','/site/install.js','/site/pwa.js','/site/theme.css','/site/theme.js','/site/v7.css','/site/v7.js','/site/manifest.webmanifest','/site/icons/icon-192.png','/site/icons/icon-512.png'];
const SHELL=[OFFLINE,'/','/site/','/site/offline.html','/site/offline.js','/site/index.html','/site/today.html','/site/today.js','/site/nav.js','/site/install.js','/site/pwa.js','/site/continue-bar.js','/site/journey-progress.js','/site/daily.js','/site/daily-data.js','/site/counts-data.js','/site/ep-data.js','/site/theme.css','/site/theme.js','/site/v7.css','/site/v7.js','/site/v7-img-mosque.js','/site/v7-img-mushaf.js','/site/v7-img-lantern.js','/site/v7-img-kaaba.js','/site/v7-img-tools.js','/site/v7-img-episodes.js','/site/v7-img-stories.js','/site/v7-img-study.js','/site/v7-img-games.js','/site/premium.css','/site/premium-sections.css','/site/premium.js','/site/mategenaaraf-premium.css','/site/mategenaaraf-premium.js','/site/mn-patch.css','/site/mn-patch.js','/site/manifest.webmanifest','/site/icons/icon-192.png','/site/icons/icon-512.png','/site/icons/icon-maskable-192.png','/site/icons/icon-maskable-512.png','/site/icons/icon.svg','/site/icons/icon-maskable.svg','/site/icons/favicon.svg','/site/icons/sila-192.png','/site/icons/sila-512.png',
'/site/cards/quran.html','/site/cards/study.html','/site/cards/games.html','/site/cards/tools.html','/site/cards/episodes.html','/site/cards/stories.html','/site/cards/books.html','/site/cards/audio-books.html','/site/listen.html',
'/site/quran.html','/site/adhkar.html','/site/tasbih.html','/site/prayer.html','/site/worship.html','/site/search.html','/site/episodes.html','/site/imsakiya.html','/site/sources.html','/site/privacy.html','/site/sila.html',
'/mozakra-belaaba/index.html','/mozakra-belaaba/azhar-prep/index.html','/mozakra-belaaba/azhar/index.html','/azhari-saghir/index.html',
'/site/crossword.html','/site/true-false.html','/site/who-am-i.html','/site/order-events.html','/site/family-challenge.html','/site/complete-text.html',
'/four-houses/data.js','/four-houses/extra.js','/four-houses/batch02.js','/four-houses/batch04.js','/four-houses/batch05.js','/four-houses/batch06.js','/four-houses/batch07.js','/four-houses/batch08.js','/site/games-rotation.js',
'/site/find.html','/site/my.html','/site/mawqif.html','/site/search-index.js','/site/qr-lib.js','/site/share-card.js',
'/site/ideas.css','/site/ideas.js','/site/hasad.html','/site/challenge.html','/site/reminders.html','/site/mategenaaraf-reminders.ics','/site/mistakes.html','/site/exam.html','/site/poster.html','/site/family-sheet.html','/site/rajab.html','/site/topic.html','/site/stickers.html',
'/site/remove-bg.html','/site/id-photo.html','/site/passport.html','/site/flashcards.html','/site/pdf-tools.html','/site/image-tools.html','/site/ocr.html','/site/qr.html','/site/worksheets.html','/sitemap.xml'];
const NAV_TIMEOUT=2500;
function precache(list){return caches.open(CACHE).then(c=>Promise.all(list.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>null))));}
self.addEventListener('install',e=>{
  /* skipWaiting فورًا: التفعيل لا ينتظر precache الكامل (كان بيعلّق الترقية) */
  e.waitUntil(Promise.all([self.skipWaiting(),precache(CORE)]));
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const ks=await caches.keys();
    const hadOld=ks.some(k=>k!==CACHE&&k!==RUNTIME&&k.indexOf('mgn-pack-')!==0);
    await Promise.all(ks.filter(k=>k!==CACHE&&k!==RUNTIME&&k.indexOf('mgn-pack-')!==0).map(k=>caches.delete(k)));
    await self.clients.claim();
    precache(SHELL).catch(()=>null); /* باقي الأساسي في الخلفية بعد التفعيل */
    if(hadOld){
      /* ترقية من نسخة قديمة: أعد تحميل الصفحات المفتوحة مرة لتدخل الشكل الجديد فورًا */
      const cs=await self.clients.matchAll({type:'window'});
      await Promise.all(cs.map(c=>c.navigate(c.url).catch(()=>null)));
    }
  })());
});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});
function cachePut(req,res){if(!res||(res.status!==200&&res.type!=='opaque'))return;const copy=res.clone();caches.open(RUNTIME).then(c=>c.put(req,copy)).catch(()=>{});}
/* مطابقة مقصورة على كاشات النسخة الحالية فقط: لا نسخة قديمة تظلّل الجديدة أبدًا */
async function matchCurrent(req,opts){
  for(const name of [RUNTIME,CACHE]){
    try{const c=await caches.open(name);const hit=await c.match(req,opts);if(hit)return hit;}catch(_){}
  }
  return null;
}
function timeout(ms){return new Promise(r=>setTimeout(r,ms));}
const CDN=/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)$/;
const CRITICAL='<script>try{var t=localStorage.getItem("mgn-theme-v7");document.documentElement.setAttribute("data-mgn-theme",(t==="ivory"||t==="bronze")?t:"emerald");var d=localStorage.getItem("mbtheme:v1");if(d)document.documentElement.setAttribute("data-theme",d)}catch(e){}</'+'script><link rel="stylesheet" href="/site/v7.css?v=8"><style>html{background:#fdf6e0}html[data-mgn-theme="bronze"],html[data-theme="dark"]{background:#10182e}</style>';
async function withCritical(res){
 try{
  if(!res||!res.ok)return res;
  const ct=res.headers.get('content-type')||'';
  if(ct.indexOf('text/html')<0)return res;
  let html=await res.clone().text();
  if(html.indexOf('mgn-theme-v7')>=0&&html.indexOf('v7.css?v=8')>=0)return res;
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
 if(req.headers.has('range')||media)return;
 if(url.origin!==self.location.origin&&!CDN.test(url.hostname))return;
 if(req.mode==='navigate'){
  /* network-first دائمًا: الصفحة الجديدة تصل في نفس التحديث، والكاش للانقطاع فقط */
  e.respondWith((async()=>{
   const net=fetch(req).then(res=>{if(res&&res.ok)cachePut(req,res.clone());return res;}).catch(()=>null);
   const res=await Promise.race([net,timeout(NAV_TIMEOUT).then(()=>null)]);
   if(res&&res.ok)return withCritical(res);
   const hit=await matchCurrent(req,{ignoreSearch:true});
   if(hit){e.waitUntil(net.catch(()=>null));return withCritical(hit);}
   if(url.pathname==='/'||url.pathname==='/site/'||url.pathname==='/site/index.html'){const home=await matchCurrent('/site/index.html')||await matchCurrent('/site/');if(home)return withCritical(home);}
   const off=await matchCurrent(OFFLINE);if(off)return withCritical(off);
   const late=await net;if(late)return withCritical(late);
   return new Response('غير متصل — الفيديو والصوت يحتاجان إنترنت، وحمّل الحزم من صفحة التحميل دون إنترنت وأنت متصل.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  })());return;}
 if(!/\.(css|js|png|jpg|jpeg|svg|webp|ico|woff2?|webmanifest|json|xml)$/.test(url.pathname)&&url.origin===self.location.origin)return;
 if(/\.(css|js|webmanifest)$/.test(url.pathname)&&url.origin===self.location.origin){
  /* network-first للكود والثيم: لا nav/theme/v7 قديم بعد اليوم */
  e.respondWith((async()=>{
   const net=fetch(req).then(res=>{if(res&&res.ok)cachePut(req,res.clone());return res;}).catch(()=>null);
   const res=await Promise.race([net,timeout(NAV_TIMEOUT).then(()=>null)]);
   if(res&&res.ok)return res;
   const hit=await matchCurrent(req,{ignoreSearch:true});
   if(hit){e.waitUntil(net.catch(()=>null));return hit;}
   const late=await net;if(late)return late;
   throw new Error('offline asset');})());return;}
 e.respondWith((async()=>{const hit=await matchCurrent(req,{ignoreSearch:true});const net=fetch(req).then(res=>{cachePut(req,res);return res;}).catch(()=>hit);return hit||net;})());
});
self.addEventListener('push',e=>{let d={title:'مذكّر صلة الرحم',body:'كلمة طيبة لحد من حبايبك النهارده 💛'};try{if(e.data)d=Object.assign(d,e.data.json());}catch(_){}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'/site/icons/sila-192.png',badge:'/site/icons/sila-192.png',dir:'rtl',lang:'ar',data:{url:(d.data&&d.data.url)||'/site/sila.html'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||'/site/sila.html'));});
