/* معاينة: عامل الخدمة ده بيلغي نفسه ويسيب الصفحة تجيب آخر نسخة من الشبكة.
   كاشات الموقع مش بتتمسح (اللعبة الحية بتستخدم نفس الأسماء). */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil((async () => { try { await self.registration.unregister(); } catch (err) {} })()); });
