const C='king-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const save=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>save(q,r)).catch(()=>caches.match(q,{ignoreSearch:true})));
 else if(['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname)||(u.origin===location.origin))e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>save(q,r))));
});
