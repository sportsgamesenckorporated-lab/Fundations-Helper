
const CACHE='fundations-20-teacher-v3-'+self.registration.scope;
const FILES=["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "mobile.css", "mobile.js", "qr.js", "lesson21.js", "lesson21.css"];
const urls=FILES.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('fundations-20-teacher-')&&k.endsWith(self.registration.scope)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const base=new URL(self.registration.scope);if(!u.pathname.startsWith(base.pathname))return;
 if(u.pathname.startsWith(new URL('student/',base).pathname))return;
 if(e.request.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===new URL('index.html',base).pathname)){
  e.respondWith(fetch(e.request).then(r=>r.ok?r: caches.open(CACHE).then(c=>c.match(urls[0]))).catch(()=>caches.open(CACHE).then(c=>c.match(urls[0]))));return
 }
 if(urls.includes(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)));
});
