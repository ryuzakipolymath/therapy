const C="therapy-v2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/therapy.mp3","/manifest.webmanifest","/icons/192.png","/icons/512.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    if(r.mode==="navigate")return fetch(r).then(n=>{if(n.ok)c.put("/",n.clone());return n}).catch(()=>c.match("/"));
    const hit=await c.match(r.url,{ignoreVary:true});
    if(hit)return hit;
    const n=await fetch(r);
    if(n.status===200)c.put(r.url,n.clone());
    return n;
  })());
});
