// 네트워크 우선: 새 배포가 바로 반영되고, 오프라인일 때만 캐시를 씁니다.
const C='afterlife-v3';
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||!r.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(r,cp)); } return res; }).catch(()=>caches.match(r))); });
