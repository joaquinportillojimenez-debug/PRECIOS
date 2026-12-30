// Primero la red (para recibir los cambios) y, sin conexión, la última versión guardada.
// Solo guarda los archivos de esta web: los datos que se piden a GitHub nunca pasan por esta caché.
const C='vuelta-4'
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png','manifest.webmanifest'])).then(()=>skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['vuelta','vuelta-2','vuelta-3'].map(k=>caches.delete(k))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))})
