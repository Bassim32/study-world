/* © Um Al-bnaeen Basim. All rights reserved. */
const V='sat-1.73.1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
/* v1.61.2: the shell (page, version, worker) always comes from the network, never from the HTTP cache; everything else is network-first with cache fallback */
const FRESH=/(^|\/)(index\.html|version\.json|sw\.js)$|\/$/;
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const u=new URL(r.url),mode=(r.mode==='navigate'||FRESH.test(u.pathname))?'no-store':'no-cache';
 e.respondWith(fetch(r,{cache:mode}).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(ch=>ch.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
