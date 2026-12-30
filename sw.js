/* Guarda la app para que abra sin conexión. Las ciudades las descarga y las guarda la página. V y BASE los pone hacer.js */
const V='7d2f9cc2';
const BASE=["./","estilo.css?v=fe5e0c05","sonido.js?v=6f752a7f","lib/leaflet.css","lib/leaflet.js","lib/letra-400-latin-ext.woff2","lib/letra-400-latin.woff2","lib/letra-400i-latin-ext.woff2","lib/letra-400i-latin.woff2","lib/letra-500-latin-ext.woff2","lib/letra-500-latin.woff2","lib/letra-700-latin-ext.woff2","lib/letra-700-latin.woff2","lib/letra-800-latin-ext.woff2","lib/letra-800-latin.woff2","lib/letra.css","arte/botas.webp","arte/brujula.webp","arte/cabildo.webp","arte/cafe.webp","arte/carta.webp","arte/casas.webp","arte/cementerio.webp","arte/ciudad.webp","arte/escuela.webp","arte/estacion.webp","arte/estadio.webp","arte/grano.webp","arte/hospital.webp","arte/iglesia.webp","arte/mercado.webp","arte/moneda.webp","arte/monumento.webp","arte/museo.webp","arte/pala.webp","arte/palacio.webp","arte/pampa.webp","arte/parque.webp","arte/pincel.webp","arte/plaza.webp","arte/puente.webp","arte/teatro.webp","arte/tierra.webp"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const k=await caches.open('app-'+V);
 await Promise.all(BASE.map(async u=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);await k.put(u,r)}));
 self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('app-')&&k!=='app-'+V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate'){ // la última versión si hay red; si tarda o no hay, la guardada
  if(!q.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const k=await caches.open('app-'+V);try{const r=await fetch(q,{signal:AbortSignal.timeout(4000)});if(r.ok)return r}catch(x){}return await k.match('./')||Response.error()})());return;
 }
 const u=new URL(q.url);if(u.origin!==location.origin)return;
 if(/\/ciudades/.test(u.pathname))return;
 if(/\/fotos\//.test(u.pathname)){e.respondWith(caches.match(q.url).then(r=>r||Response.error()));return} // las bajó la página; si falta, la imagen vuelve a la de la red
 e.respondWith((async()=>await (await caches.open('app-'+V)).match(q.url)||fetch(q))());
});
