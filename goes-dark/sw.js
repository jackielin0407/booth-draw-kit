const N='goes-dark-11',A=['guest.html','app.css?v=11','guest.js?v=11'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!/guest|app\.css|\/f\//.test(u.pathname))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(N).then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
