// FoxFlow Reply · la page vient toujours du réseau quand c'est possible (mises à jour immédiates), copie de secours hors ligne
const C='ffreply-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok&&((r.mode==='navigate'&&new URL(r.url).pathname==='/')||/\.png$/.test(r.url))){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'/':r,cp))}return res}).catch(()=>caches.match(r.mode==='navigate'&&new URL(r.url).pathname==='/'?'/':r)))});
