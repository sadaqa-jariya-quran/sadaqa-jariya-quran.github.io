const C='sj-v2',F=['./','index.html','data.js','adhkar.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sj-v')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!='GET'||u.includes('.mp3'))return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{if(x.ok&&(u.includes('jsdelivr')||u.startsWith(self.location.origin))){const y=x.clone();caches.open(C).then(c=>c.put(e.request,y))}return x}).catch(()=>r)))});
