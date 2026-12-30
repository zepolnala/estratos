// Las fotos elegidas de una ciudad y el nombre con que se guardan. La misma clave está en index.html (claveFoto)
const fs=require('fs');
const claveFoto=u=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<u.length;i++){const c=u.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)+'.'+(/\.(png|webp|gif)$/i.exec(u)?.[1].toLowerCase()||'jpg')};
const fotosDe=id=>[...new Set(['ciudad.json','fichas.json'].filter(n=>fs.existsSync(`ciudades/${id}/${n}`)).flatMap(n=>[...fs.readFileSync(`ciudades/${id}/${n}`,'utf8').matchAll(/"src":"(https:[^"]+)"/g)].map(m=>m[1])))];
module.exports={claveFoto,fotosDe};
