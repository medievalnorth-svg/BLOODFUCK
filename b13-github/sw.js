const C='b13-v1';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||/\.(mp4|mp3)$/.test(r.url))return;
e.respondWith(fetch(r).then(s=>{if(s.ok){const k=s.clone();caches.open(C).then(c=>c.put(r,k))}return s}).catch(()=>caches.match(r)))});
