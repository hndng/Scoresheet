// Hält die App offline bereit. Spielstände liegen nicht hier, sondern im Speicher des Browsers.
const C='kartenrunde-1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kartenrunde-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // sofort aus dem Speicher, im Hintergrund aktualisieren: Neues erscheint beim übernächsten Öffnen
  const fresh=caches.open(C).then(c=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}));
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fresh));
});
