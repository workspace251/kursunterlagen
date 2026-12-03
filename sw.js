// Version 5f28ae1522
const C="stunden";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-180.png","icon-192.png"])).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  u.hash=""; u.search=""; const key=u.href;
  // Netz zuerst (immer aktuelle Fassung), ohne Netz aus dem Offline-Speicher
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{
      const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),6000);
      const res=await fetch(r.url.split("#")[0],{cache:"no-cache",signal:ctl.signal}); clearTimeout(t);
      if(res.ok){ if(await c.match(key) || r.mode==="navigate" || /\/(index\.html)?$/.test(u.pathname)) c.put(key,res.clone()); }
      return res;
    }catch(err){
      const hit=await c.match(key); if(hit)return hit;
      return (await c.match(new URL("./",location.href).href))||Response.error();
    }
  })());
});
