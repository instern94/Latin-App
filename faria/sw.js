const VERSION="faria-v6";const CORE=["./","index.html","data.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&(k.startsWith("faria-")||/^f\d+$/.test(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Network first, so updates show up on the next open; the cache is only the offline fallback.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r&&(r.ok||r.type==="opaque")){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match("index.html"))));});
