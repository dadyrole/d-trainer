const prefix='vahta-'+self.registration.scope+'-',name=prefix+'1';
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./192.png','./512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(name).then(async c=>{
 if(e.request.mode==='navigate'){
 try{let r=await fetch(e.request);if(r.ok){await c.put('./index.html',r.clone());return r}}catch{}
 return c.match('./index.html')}
 return await c.match(e.request)||fetch(e.request)
 }))
})
