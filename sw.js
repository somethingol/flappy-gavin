const V='flappy-gavin-v6';
const FILES=['./','./index.html','./manifest.webmanifest','./bg.png','./pipe.png','./base.png','./head.png','./tophat.png','./hat_crown.png','./hat_prop.png','./hat_party.png','./hat_patch.png','./audio/music.mp3','./audio/fall.mp3','./audio/whistle.mp3','./audio/cu.mp3','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n;}).catch(()=>caches.match('./index.html'))));});
