const CACHE='tibyan-shell-v3';
const AUDIO_CACHE='tibyan-maher-audio-v2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('tibyan-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
 if(u.origin===location.origin){e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return res;}).catch(()=>caches.match('./index.html'))));}
 else if(u.hostname.endsWith('mp3quran.net')&&/\.mp3($|\?)/i.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(AUDIO_CACHE);const hit=await c.match(req);return hit||fetch(req);})());}
});
