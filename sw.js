const cacheName='munggi-note-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./icon.png','./manifest.webmanifest','./SUIT-Variable.woff2']))));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.searchParams.has('check'))return;
 if(!u.href.startsWith(self.registration.scope)||e.request.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);try{const res=await fetch(e.request,{cache:"no-store"});if(res.ok)await c.put(e.request,res.clone());return res}catch{return await c.match(e.request)||await c.match('./')}})())
});
