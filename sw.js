/* © Um Al-bnaeen Basim. All rights reserved. */
/* Update strategy (v1.88.0): the shell (page, version, worker) is ALWAYS fetched from the network first and never from the HTTP cache;
   every other same-origin file is network-first too, with the cache only as an offline fallback.
   A new release (new V) takes over at once (skipWaiting + clients.claim) and deletes every older "sat-" cache.
   Only Cache Storage is touched: localStorage / IndexedDB (student data) are never read or removed here. */
const V='sat-1.90.0';
const FRESH=/(^|\/)(index\.html|version\.json|sw\.js)$|\/$/;
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 try{for(const k of await caches.keys())if(k.startsWith('sat-')&&k!==V)await caches.delete(k)}catch(_){}
 await self.clients.claim()})())});
self.addEventListener('message',e=>{
 if(e.data==='skipWaiting')self.skipWaiting();
 else if(e.data==='clearCaches')e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sat-')).map(x=>caches.delete(x)))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const shell=r.mode==='navigate'||FRESH.test(u.pathname);
 /* 'reload' = go to the network and refresh the HTTP cache; 'no-cache' = always revalidate */
 e.respondWith(fetch(r,{cache:shell?'reload':'no-cache'}).then(res=>{
   if(res&&res.ok&&res.status===200){const c=res.clone();e.waitUntil(caches.open(V).then(ch=>ch.put(r,c)).catch(()=>{}))}
   return res}).catch(()=>caches.match(r,{ignoreSearch:shell}).then(m=>m||caches.match('index.html')||caches.match('./'))))});
