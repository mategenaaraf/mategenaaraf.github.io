/* Legacy /site/ service worker retired 18 Dec 2026: it served stale pre-theme pages.
   Root /sw.js (scope /) is the only worker. This killer clears caches and unregisters. */
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.indexOf('mgn-pack-')!==0).map(k=>caches.delete(k)));await self.clients.claim();await self.registration.unregister();const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>c.navigate(c.url));})())});
