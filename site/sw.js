/* Legacy /site/ service worker retired: root /sw.js (scope /) is the only worker.
   v3 (19 Dec 2026): preserves current root caches (mgn-v83) instead of deleting them,
   clears every older cache, unregisters, reloads its clients once. */
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keep=k=>k==='mgn-v83'||k==='mgn-runtime-v83'||k.indexOf('mgn-pack-')===0;
  const ks=await caches.keys();
  await Promise.all(ks.filter(k=>!keep(k)).map(k=>caches.delete(k)));
  await self.clients.claim();
  await self.registration.unregister();
  /* v83: بلا client.navigate أثناء التفعيل (يعلّق الصفحة) — الفتح التالي يأخذه /sw.js */
})())});
