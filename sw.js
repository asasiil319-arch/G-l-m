const C='planner-v1',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONT='https://fonts.googleapis.com/css2?family=Markazi+Text:wght@500;600&family=Tajawal:wght@400;500;700&display=swap';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(FILES);
try{const r=await fetch(FONT);const css=await r.clone().text();await c.put(FONT,r);await c.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))}catch{}
self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode=='navigate',ignoreVary:true}).then(r=>r||fetch(e.request)))});
