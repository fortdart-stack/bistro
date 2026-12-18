const V='bistro-v14',F=['./','index.html','manifest.json','xlsx.full.min.js','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bistro-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* сначала кэш (работает без сети), в фоне тихо обновляем файлы */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const nav=r.mode==='navigate',c=await caches.open(V);
const m=nav?(await c.match('index.html')||await c.match('./')):await c.match(r,{ignoreSearch:true});
const net=fetch(nav?'index.html':r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(nav?'index.html':r,x.clone());return x});
if(m){e.waitUntil(net.catch(()=>{}));return m}
return net})())});
