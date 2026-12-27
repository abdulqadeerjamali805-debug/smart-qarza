const N='smartqarza-v1',LIBS=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(async c=>{await c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png']);for(const u of LIBS)await c.put(u,await fetch(u,{mode:'no-cors'}))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!='GET'||!(u.startsWith(self.location.origin)||LIBS.includes(u)))return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
