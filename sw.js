const C="carnet-v4",P=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","config.js","https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js","https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(P.map(u=>fetch(u,u.startsWith("http")?{mode:"no-cors"}:{cache:"reload"}).then(r=>{if(r.ok||r.type==="opaque")return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||q.url.indexOf("revoque.json")>-1)return;
 e.respondWith(new Promise(res=>{let done=false;const fc=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==="navigate"?caches.match("index.html"):undefined));
  const t=setTimeout(()=>fc().then(r=>{if(r&&!done){done=true;res(r)}}),4000);
  fetch(q).then(r=>{clearTimeout(t);if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}if(!done){done=true;res(r)}}).catch(()=>{clearTimeout(t);fc().then(r=>{if(!done){done=true;res(r||Response.error())}})})}))});
