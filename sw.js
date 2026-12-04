// Retired. Latin Mastery moved to latin/. This worker clears the old root cache and removes itself
// so the old root app stops covering faria/ and fitness/.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^v\d+$/.test(k)).map(k=>caches.delete(k)))).then(()=>self.registration.unregister()));});
