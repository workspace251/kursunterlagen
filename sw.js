// Version 7cb20e409a
const C="stunden";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-180.png","icon-192.png"])).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  u.hash=""; u.search=""; const key=u.href;
  e.respondWith((async()=>{
    const c=await caches.open(C); const hit=await c.match(key);
    const net=fetch(r.url.split("#")[0],{cache:"no-cache"}).then(res=>{if(res.ok)c.put(key,res.clone());return res;});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
    try{return await net;}catch(err){return (await c.match(new URL("./",location.href).href))||Response.error();}
  })());
});
