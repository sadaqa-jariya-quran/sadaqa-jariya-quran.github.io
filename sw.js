const C='sj-v10',F=['./','index.html','names.js','data.js','adhkar.js','quran.js','tafsir.js','manifest.json','icon-192-v2.png','icon-512-v2.png','icon-maskable-512-v2.png','apple-touch-icon-v2.png'];
const HAD=['ara-bukhari','ara-muslim'].map(x=>'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/'+x+'.min.json');
const okHost=h=>h==self.location.hostname||h=='cdn.jsdelivr.net'||h=='fonts.googleapis.com'||h=='fonts.gstatic.com';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sj-v')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data=='prefetch')e.waitUntil(caches.open(C).then(c=>Promise.all(HAD.map(u=>c.match(u).then(m=>m||fetch(u).then(r=>r.ok&&c.put(u,r)))))).catch(()=>{}))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.pathname.endsWith('.mp3')||q.headers.has('range')||!okHost(u.hostname))return;
e.respondWith((async()=>{const c=await caches.open(C);let m=await c.match(q,{ignoreSearch:true});
if(!m&&q.mode=='navigate')m=await c.match('index.html');
const net=fetch(q).then(r=>{if(r&&(r.ok||r.type=='opaque'))c.put(q,r.clone());return r});
if(m){e.waitUntil(net.catch(()=>{}));return m}
try{return await net}catch(err){return Response.error()}})())});
