// Offline cache. Bump VERSION on every release so phones pick up the update.
const VERSION="latin-v4";
const CORE=["./","index.html","data/vocab.js","data/ch03-10.js","data/ch11-16.js","data/ch17-22.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&(k.startsWith("latin-")||/^v\d+$/.test(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
    if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));}
    return r;}).catch(()=>caches.match("index.html"))));
});
