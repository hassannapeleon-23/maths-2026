const CACHE='math1_v1-v2';
const ASSETS=['./','./index.html','./manifest.json', './katex.min.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(fetch(r).then(x=>{const c=x.clone();if(x.ok)caches.open(CACHE).then(k=>k.put(r,c));return x;}).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))));});
