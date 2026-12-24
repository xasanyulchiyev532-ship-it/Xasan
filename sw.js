const C='qm-v1';
const SHELL=['./','index.html','pdf.js','pdf.worker.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{const keep=e.data&&e.data.keep;if(!keep)return;
  e.waitUntil(caches.open(C).then(async c=>{for(const r of await c.keys())if(r.url.includes('/docs/')&&!keep.includes(r.url))await c.delete(r)}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const save=r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r};
  const fixed=u.pathname.includes('/docs/')||/pdf(\.worker)?\.js$/.test(u.pathname);
  e.respondWith(fixed?caches.match(e.request).then(h=>h||fetch(e.request).then(save))
    :fetch(e.request,{cache:'no-cache'}).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
