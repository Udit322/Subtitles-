const C='subs-v2',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|huggingface\.co|cdn-lfs[^/]*\.huggingface\.co|cdn-lfs[^/]*\.hf\.co)\//;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('subs-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const same=r.url.startsWith(self.location.origin);
  if(!same&&!CDN.test(r.url))return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&(res.type==='basic'||res.type==='cors')){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
