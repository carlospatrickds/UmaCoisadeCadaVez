/* Abre sem internet. Com internet, busca sempre a versão mais nova. */
const C='umdecadavez-v1';
const BASE=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('umdecadavez-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const guarda=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>guarda(q,x))));return}
  if(u.origin!==location.origin)return;
  const k=q.mode==='navigate'?'./':q;
  const rede=fetch(q,{cache:'no-cache'}).then(r=>guarda(k,r));
  const espera=new Promise((_,no)=>setTimeout(no,4000));
  e.respondWith(Promise.race([rede,espera]).catch(()=>caches.match(k).then(r=>r||rede)));
});
