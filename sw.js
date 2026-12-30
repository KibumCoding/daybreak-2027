const cache='daybreak-day1-v1';
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./dawn.png','./icon.png','./small.png','./app.webmanifest'])));
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin===location.origin&&e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))}
