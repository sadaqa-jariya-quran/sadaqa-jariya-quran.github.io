const C='sj-v11',F=['./','index.html','names.js','data.js','adhkar.js','duas.js','quran.js','tafsir.js','manifest.json','icon-192-v2.png','icon-512-v2.png','icon-maskable-512-v2.png','apple-touch-icon-v2.png'];
const okHost=h=>h==self.location.hostname||h=='fonts.googleapis.com'||h=='fonts.gstatic.com';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sj-v')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.pathname.endsWith('.mp3')||q.headers.has('range')||!okHost(u.hostname))return;
e.respondWith((async()=>{const c=await caches.open(C);let m=await c.match(q,{ignoreSearch:true});
if(!m&&q.mode=='navigate')m=await c.match('index.html');
const net=fetch(q).then(r=>{if(r&&(r.ok||r.type=='opaque'))c.put(q,r.clone());return r});
if(m){e.waitUntil(net.catch(()=>{}));return m}
try{return await net}catch(err){return Response.error()}})())});
