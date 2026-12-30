// Antes de subir: node hacer.js. Pone tamaño y versión a cada ciudad, y versión a la app.
const fs=require('fs'),cr=require('crypto'),hash=b=>cr.createHash('sha1').update(b).digest('hex').slice(0,8);
const {fotosDe,claveFoto}=require('./fotos.js'),PESOS=fs.existsSync('pesos.json')?JSON.parse(fs.readFileSync('pesos.json')):{};
const cat=JSON.parse(fs.readFileSync('ciudades.json'));
for(const c of cat){
 c.archivos=['ciudad.json','barrios.json','guia.json','paradas.json','fichas.json','piezas.webp','portada.webp'].filter(n=>fs.existsSync(`ciudades/${c.id}/${n}`)).map(n=>{const b=fs.readFileSync(`ciudades/${c.id}/${n}`);return {n,b:b.length,v:hash(b)}});
 c.b=c.archivos.reduce((s,f)=>s+f.b,0);c.v=hash(c.archivos.map(f=>f.v).join());
 const l=fotosDe(c.id);c.nf=l.length;c.bf=l.reduce((s,u)=>s+(PESOS[claveFoto(u)]||216000),0); // sin medir (node pesa.js), la media
 let k=[99,999,-99,-999];for(const z of JSON.parse(fs.readFileSync(`ciudades/${c.id}/barrios.json`)))for(const p of z.g)for(const [lo,la] of p[0])k=[Math.min(k[0],la),Math.min(k[1],lo),Math.max(k[2],la),Math.max(k[3],lo)];
 c.caja=k.map(x=>+x.toFixed(4));
}
fs.writeFileSync('ciudades.json',JSON.stringify(cat,null,1));
let h=fs.readFileSync('index.html','utf8').replace(/(estilo\.css|sonido\.js)\?v=\w+/g,(_,n)=>`${n}?v=${hash(fs.readFileSync(n))}`);fs.writeFileSync('index.html',h);
const arte=fs.readdirSync('arte').filter(f=>f.endsWith('.webp')).map(f=>'arte/'+f),base=['./',...h.match(/(estilo\.css|sonido\.js)\?v=\w+/g),...fs.readdirSync('lib').filter(f=>/\.(css|js|woff2)$/.test(f)).map(f=>'lib/'+f),...arte];
const v=hash(h+base.slice(3).map(f=>hash(fs.readFileSync(f))).join());
const s=fs.readFileSync('sw.js','utf8').replace(/const V=.*/,`const V='${v}';`).replace(/const BASE=.*/,`const BASE=${JSON.stringify(base)};`);fs.writeFileSync('sw.js',s);
console.log('app',v,'·',cat.map(c=>`${c.n} ${c.v} ${(c.b/1e6).toFixed(2)} MB`).join(', '));
