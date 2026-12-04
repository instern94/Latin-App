// Offline cache. Bump VERSION on every release so phones pick up the update.
const VERSION="v1";
const CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png",
 "audio/c1a.ogg","audio/c1b.ogg","audio/c2a.ogg","audio/c2b.ogg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
    if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));}
    return r;}).catch(()=>caches.match("index.html"))));
});
