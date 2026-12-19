/* Legacy /site/ service worker retired: root /sw.js (scope /) is the only worker.
   v2 (18 Dec 2026): preserves current root caches (mgn-v79) instead of deleting them,
   clears every older cache, unregisters, reloads its clients once. */
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keep=k=>k==='mgn-v79'||k==='mgn-runtime-v79'||k.indexOf('mgn-pack-')===0;
  const ks=await caches.keys();
  await Promise.all(ks.filter(k=>!keep(k)).map(k=>caches.delete(k)));
  await self.clients.claim();
  await self.registration.unregister();
  const cs=await self.clients.matchAll({type:'window'});
  await Promise.all(cs.map(c=>c.navigate(c.url).catch(()=>null)));
})())});
