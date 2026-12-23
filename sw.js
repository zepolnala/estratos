/* Guarda la app para que abra sin conexión. Las ciudades las descarga y las guarda la página. V y BASE los pone hacer.js */
const V='2cb56df9';
const BASE=["./","estilo.css?v=ddf54b81","sonido.js?v=18cdec74","arte/botas.webp","arte/brujula.webp","arte/cabildo.webp","arte/cafe.webp","arte/carta.webp","arte/casas.webp","arte/cementerio.webp","arte/ciudad.webp","arte/escuela.webp","arte/estacion.webp","arte/estadio.webp","arte/grano.webp","arte/hospital.webp","arte/iglesia.webp","arte/mercado.webp","arte/moneda.webp","arte/monumento.webp","arte/museo.webp","arte/pala.webp","arte/palacio.webp","arte/pampa.webp","arte/parque.webp","arte/pincel.webp","arte/plaza.webp","arte/puente.webp","arte/teatro.webp","arte/tierra.webp"];
const FUERA=['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
const LETRA='https://fonts.googleapis.com/css2?family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;0,800;1,400&display=swap';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const k=await caches.open('app-'+V);
 await Promise.all([...BASE,...FUERA].map(async u=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);await k.put(u,r)}));
 try{const r=await fetch(LETRA),t=await r.clone().text();await k.put(LETRA,r);await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(async m=>k.put(m[1],await fetch(m[1]))))}catch(x){}
 self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('app-')&&k!=='app-'+V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate'){ // la última versión si hay red; si tarda o no hay, la guardada
  if(!q.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const k=await caches.open('app-'+V);try{const r=await fetch(q,{signal:AbortSignal.timeout(4000)});if(r.ok)return r}catch(x){}return await k.match('./')||Response.error()})());return;
 }
 const u=new URL(q.url);if(u.origin!==location.origin&&!/unpkg\.com$|fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 if(/\/ciudades/.test(u.pathname))return;
 e.respondWith((async()=>await (await caches.open('app-'+V)).match(q.url)||fetch(q))());
});
