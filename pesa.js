// node pesa.js: mide las fotos que aún no tienen peso y lo guarda en pesos.json. Despacio, porque Wikimedia frena las prisas.
const fs=require('fs'),{fotosDe,claveFoto}=require('./fotos.js');
const P=fs.existsSync('pesos.json')?JSON.parse(fs.readFileSync('pesos.json')):{},pon=()=>fs.writeFileSync('pesos.json',JSON.stringify(P,Object.keys(P).sort(),0)+'\n');
(async()=>{
 const l=[...new Set(JSON.parse(fs.readFileSync('ciudades.json')).flatMap(c=>fotosDe(c.id)))].filter(u=>!P[claveFoto(u)]);let mal=0;
 for(const u of l){
  for(let i=0;i<4;i++)try{const r=await fetch(u,{method:'HEAD',headers:{'User-Agent':'estratos-guide/1.0'},signal:AbortSignal.timeout(12000)}),b=+r.headers.get('content-length');
   if(r.ok&&b){P[claveFoto(u)]=b;break}if(r.status===404){console.log('no existe',u);mal++;break}throw 0}catch(e){await new Promise(s=>setTimeout(s,3000*(i+1)))}
  pon();await new Promise(s=>setTimeout(s,250));
 }
 console.log(`${l.length} por medir, ${l.filter(u=>P[claveFoto(u)]).length} medidas, ${mal} no existen`);
})();
