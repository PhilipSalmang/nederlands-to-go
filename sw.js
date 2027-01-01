const C="nl-b2d5ac1f",F=["./","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 const alt=(await caches.keys()).filter(x=>x!==C&&x.startsWith("nl-"));await Promise.all(alt.map(x=>caches.delete(x)));await self.clients.claim();if(!alt.length)return;
 // Offene Seite fragen. Antwortet sie nicht (aeltere Version), direkt neu laden.
 // navigate nicht abwarten: die neue Seite wartet ihrerseits auf das Ende von activate.
 for(const c of await self.clients.matchAll({type:"window"})){const m=new MessageChannel(),ok=await new Promise(r=>{m.port1.onmessage=()=>r(true);setTimeout(()=>r(false),1500);c.postMessage({neu:1},[m.port2])});if(!ok)c.navigate(c.url).catch(()=>{})}
})()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(C).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==="navigate"&&await c.match("./"))||fetch(e.request)))});
