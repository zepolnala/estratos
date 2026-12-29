/* Los sonidos de Estratos: tierra, piedra, cerdas y papel, hechos aquí mismo, sin archivos. */
const suena=(()=>{
 let a=null,sal=null,on=()=>true,bajo=()=>false;
 const listo=()=>{
  if(!on())return null;
  try{
   if(!a){a=new(window.AudioContext||window.webkitAudioContext)();const c=a.createDynamicsCompressor();sal=a.createGain();sal.connect(c);c.connect(a.destination)}
   if(a.state!=='running')a.resume().catch(()=>{});
   sal.gain.value=bajo()?.28:.8;return a;
  }catch(e){return null}
 };
 addEventListener('pointerdown',()=>listo(),{passive:true});
 function ruido(dura,corte,fuerza,espera=0,tipo='lowpass'){
  const c=listo();if(!c)return;const n=Math.floor(c.sampleRate*dura),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2*Math.min(1,i/200)*(.5+.5*Math.random());
  const s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain();s.buffer=b;f.type=tipo;f.frequency.value=corte;v.gain.value=fuerza;s.connect(f);f.connect(v);v.connect(sal);s.start(c.currentTime+espera);
 }
 function tono(de,a2,dura,fuerza,espera=0,onda='sine'){
  const c=listo();if(!c)return;const t=c.currentTime+espera,o=c.createOscillator(),v=c.createGain();o.type=onda;
  o.frequency.setValueAtTime(de,t);o.frequency.exponentialRampToValueAtTime(a2,t+dura);
  v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(fuerza,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+dura);
  o.connect(v);v.connect(sal);o.start(t);o.stop(t+dura+.05);
 }
 const nota=(f,e,v=.16,d=.8)=>{tono(f,f,d,v,e);tono(f*2.76,f*2.76,d*.4,v*.25,e)};
 return{
  prepara(encendido,hablando){on=encendido;bajo=hablando},
  estado:()=>a&&a.state,
  toca(){ruido(.05,1800,.25);tono(210,140,.07,.12)},
  tierra(){[0,.09,.18,.27].forEach((e,i)=>{ruido(.3,900-i*150,.4,e);tono(120-i*14,55,.25,.18,e)})},
  piedra(k=0){tono(520+k%5*70,300,.09,.3);ruido(.04,3200,.25)},
  cava(k=0){ruido(.28,Math.max(500,2400-k*500),.55);ruido(.4,Math.max(380,1500-k*320),.4,.16);tono(Math.max(70,150-k*22),50,.35,.3,.05)},
  acerca(){nota(587,0);nota(880,.2)},
  cerdas(){ruido(.13,2600,.22,0,'bandpass')},
  brillo(){[784,988,1175,1568].forEach((f,i)=>nota(f,i*.09,.13,.9))},
  rompe(){ruido(.12,2600,.5,.55);ruido(.9,900,.7,.75);ruido(.7,420,.6,.95);[0,.1,.2,.32].forEach((e,i)=>tono(130-i*16,46,.34,.3,.8+e));[523,659,784,1047].forEach((f,i)=>nota(f,1.6+i*.12))},
  sello(){tono(110,42,.3,.8,.42);ruido(.09,3000,.6,.42);[523,659,784].forEach((f,i)=>nota(f,.7+i*.13))},
  pulso(t){tono(70+t*40,48,.16,.35);tono(62+t*40,45,.14,.22,.17)},
  cierre(){[392,494,587,784].forEach((f,i)=>nota(f,i*.24,.17,1.3))}
 };
})();
