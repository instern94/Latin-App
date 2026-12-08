const VERSION="fitness-v9";const CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&(k.startsWith("fitness-")||/^w\d+$/.test(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const page=e.request.mode==="navigate"||/\/(index\.html)?$/.test(new URL(e.request.url).pathname);
 if(page){e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put("index.html",c));}return r;}).catch(()=>caches.match("index.html")));return;}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque")){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match("index.html"))));});
