/* Con conexión manda siempre la red, para que los cambios lleguen al momento. Sin conexión, la última copia guardada. */
const C='planner-2',BASE=['./','app.webmanifest','icono-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 const k=q.mode==='navigate'?'./':q,red=fetch(q.mode==='navigate'?new Request(q.url,{cache:'no-cache'}):q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}),copia=()=>caches.match(k,{ignoreSearch:true});
 e.respondWith(Promise.race([red,new Promise((_,no)=>setTimeout(no,4000))]).catch(async()=>await copia()||red))});
