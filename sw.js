const C="monbudget-v13",FILES=["./","index.html","manifest.webmanifest","icon.svg","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{
  // seules les réponses réussies entrent en cache ; sur une erreur du serveur, on sert la copie
  e.respondWith(fetch(e.request.url,{cache:"no-store"}).then(r=>{
    if(!r.ok)return caches.match(e.request).then(c=>c||r);
    const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;
  }).catch(()=>caches.match(e.request)));
});
