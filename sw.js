const cache='bible-trail-year-v5'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./dawn.png','./icon.png','./small.png','./app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all(['bible-trail-year-v4','bible-trail-year-v3','bible-trail-year-v2','bible-trail-year-v1','bible-trail-jan-v1','daybreak-day1-v4','daybreak-day1-v3','daybreak-day1-v1','daybreak-day1-v2'].map(name=>caches.delete(name))).then(()=>clients.claim()))
self.onfetch=e=>{const u=new URL(e.request.url);if(u.href.startsWith(self.registration.scope)&&e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.open(cache).then(c=>c.match(e.request.mode==='navigate'?'./':e.request))))}
