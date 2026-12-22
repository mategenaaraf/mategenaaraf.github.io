/* Legacy /houses/ service worker retired: root /sw.js (scope /) is the only worker.
   v3 (19 Dec 2026): preserves current root caches (mgn-v89 and newer) instead of deleting them,
   clears every older cache, unregisters, reloads its clients once. */
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keep=k=>{const m=k.match(/^mgn-(?:runtime-)?v(\d+)$/);return (m&&+m[1]>=89)||k.indexOf('mgn-pack-')===0;};
  const ks=await caches.keys();
  await Promise.all(ks.filter(k=>!keep(k)).map(k=>caches.delete(k)));
  await self.clients.claim();
  await self.registration.unregister();
  /* v84: بلا client.navigate أثناء التفعيل (يعلّق الصفحة) — الفتح التالي يأخذه /sw.js */
})())});
