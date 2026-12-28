// Musiqa, tovush effektlari va ovozlarni aralashtirish (hammasi kod bilan yaratiladi, mualliflik huquqi muammosi yo'q)
const SR=44100,TAU=Math.PI*2,hz=m=>440*2**((m-69)/12);
const rng=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
function yarat(N){const L=new Float32Array(N),R=new Float32Array(N);const add=(at,d,f,g=1,p=0)=>{const i0=Math.round(at*SR),n=Math.round(d*SR);for(let i=0;i<n;i++){const j=i0+i;if(j<0||j>=N)continue;const t=i/SR,e=Math.min(1,t/.004)*Math.min(1,(d-t)/.02),v=f(t)*g*e;L[j]+=v*Math.min(1,1-p);R[j]+=v*Math.min(1,1+p)}};return{L,R,add}}
const cholgu={piano:f=>t=>{let s=0;for(let k=1;k<7;k++)s+=Math.sin(TAU*f*k*t*(1+.0003*k*k))*Math.exp(-t*(1.8+k*1.4))/k**1.35;return s},chert:f=>t=>{let s=0;for(let k=1;k<9;k++)s+=Math.sin(TAU*f*k*t)*Math.exp(-t*(7+k*3.5))/k;return s},qongiroq:f=>t=>(Math.sin(TAU*f*t)*Math.exp(-t*3)+.35*Math.sin(TAU*f*2.76*t)*Math.exp(-t*6)+.15*Math.sin(TAU*f*5.4*t)*Math.exp(-t*11)),yostiq:(f,d)=>t=>{const e=Math.min(1,t/.8,(d-t)/.8);return e*(Math.sin(TAU*f*t)+.5*Math.sin(TAU*f*1.004*t)+.3*Math.sin(TAU*f*2*t+.3*Math.sin(TAU*4.6*t)))},bas:f=>t=>(Math.sin(TAU*f*t)+.35*Math.sin(TAU*2*f*t))*Math.exp(-t*2.6)};
const KUY={// [bpm, akkordlar (midi), uslub]
 iliq:[84,[[48,55,64,67,71],[45,52,60,64,67],[41,53,57,60,64],[43,55,59,62,67]],'piano'],sirli:[76,[[45,52,60,64,71],[41,53,57,60,67],[50,53,57,62,69],[40,52,56,59,64]],'qongiroq'],quvnoq:[118,[[48,55,60,64,67],[43,55,59,62,67],[45,57,60,64,69],[41,53,57,60,65]],'chert'],gamgin:[66,[[45,52,57,60,64],[41,48,57,60,65],[48,55,60,64,67],[40,52,55,59,64]],'piano'],xavotir:[96,[[45,52,57,58,64],[45,52,56,57,63],[44,51,56,57,63],[45,52,57,60,63]],'past'],tantanali:[100,[[48,55,64,67,72],[43,55,62,67,71],[45,57,64,69,72],[41,53,60,65,69]],'piano']};
function musiqa(b,tur,a,z,G=.5){const k=KUY[tur];if(!k)return;const[bpm,ak,u]=k,q=60/bpm;let i=0;for(let t=a;t<z-.05;t+=q/2,i++){const c=ak[Math.floor(i/8)%4],s=i%8,qol=z-t,D=x=>Math.min(x,qol+.6);
  if(s===0){for(const n of c.slice(1,4))b.add(t,D(q*4+.4),cholgu.yostiq(hz(n),q*4+.4),.028*G,.25*((n%3)-1));b.add(t,D(1.6),cholgu.bas(hz(c[0]-12)),.17*G)}if(s===4&&u!=='past')b.add(t,D(1.2),cholgu.bas(hz(c[0]-12)),.11*G);
  if(u==='piano'){const n=[c[1],c[2],c[3],c[4],c[3]+12,c[4],c[3],c[2]][s]+12;b.add(t,D(1.9),cholgu.piano(hz(n)),.105*G,(s%2?.25:-.25))}
  if(u==='qongiroq'&&[0,2,3,5,7].includes(s))b.add(t,D(1.9),cholgu.qongiroq(hz(c[[4,3,2,4,3,1,2,3][s]]+12)),.07*G,(s%3-1)*.4);
  if(u==='chert'){b.add(t,D(.5),cholgu.chert(hz(c[[1,3,4,3,2,4,3,4][s]]+12)),.15*G,(s%2?.3:-.3));if(s%4===2){const r=rng(i+9);b.add(t,.09,x=>(r()*2-1)*Math.exp(-x*55),.13*G)}if(s%4===0)b.add(t,.25,x=>Math.sin(TAU*(48*x+16*(1-Math.exp(-x*30))/3))*Math.exp(-x*14),.4*G)}
  if(u==='past'){b.add(t,.3,x=>Math.sin(TAU*(hz(c[0]-12)*x))*Math.exp(-x*9),(s%2?.16:.3)*G);if(s===6)b.add(t,1.2,cholgu.qongiroq(hz(c[4]+12)),.045*G,.4)}}}
const TOVUSH={
 pop:(b,t)=>b.add(t,.12,x=>Math.sin(TAU*(260*x+1500*x*x))*Math.exp(-x*32),.35),
 ding:(b,t)=>{b.add(t,1.1,cholgu.qongiroq(hz(88)),.14);b.add(t+.09,1.1,cholgu.qongiroq(hz(93)),.12)},
 sehr:(b,t)=>{for(let i=0;i<9;i++)b.add(t+i*.055,.9,cholgu.qongiroq(hz([76,79,83,86,88,91,95,98,100][i])),.055,(i%3-1)*.6)},
 shuv:(b,t)=>{const r=rng(7);let l=0;b.add(t-.12,.36,x=>{l+=.22*((r()*2-1)-l);return l*Math.sin(Math.PI*x/.36)**2},.8)},
 gup:(b,t)=>{const r=rng(3);b.add(t,1.1,x=>Math.tanh(1.7*Math.sin(TAU*(40*x+24*(1-Math.exp(-x*16))/3)))*Math.exp(-x*4)+.25*(r()*2-1)*Math.exp(-x*32),.6)},
 yurak:(b,t)=>{for(const d of[0,.24])b.add(t+d,.24,x=>Math.sin(TAU*(50*x+15*(1-Math.exp(-x*30))/3))*Math.exp(-x*15)+.4*Math.sin(TAU*98*x)*Math.exp(-x*22),.65)},
 qadam:(b,t,d)=>{const r=rng(5);for(let u=0;u<(d||1.6);u+=.42)b.add(t+u,.09,x=>(Math.sin(TAU*110*x)*.6+(r()*2-1)*.35)*Math.exp(-x*52),.3)},
 yugur:(b,t,d)=>{const r=rng(6);for(let u=0;u<(d||1.6);u+=.235)b.add(t+u,.08,x=>(Math.sin(TAU*125*x)*.6+(r()*2-1)*.4)*Math.exp(-x*58),.3)},
 xabar:(b,t)=>{b.add(t,.5,cholgu.qongiroq(hz(84)),.2);b.add(t+.13,.7,cholgu.qongiroq(hz(91)),.2)},
 qongiroq:(b,t)=>{for(let i=0;i<14;i++)b.add(t+i*.07,.2,cholgu.qongiroq(hz(i%2?86:90)),.09)},
 shamol:(b,t,d=2.4)=>{const r=rng(12);let l=0,m=0;b.add(t,d,x=>{l+=.05*((r()*2-1)-l);m+=.3*(l-m);return m*Math.sin(Math.PI*x/d)*(1+.5*Math.sin(TAU*.7*x))},1.7)},
 xafa:(b,t)=>{[67,66,65,64].forEach((n,i)=>b.add(t+i*.28,i===3?.9:.3,x=>{let s=0;for(let k=1;k<6;k++)s+=Math.sin(TAU*hz(n)*k*x+.25*k*Math.sin(TAU*5.5*x))/k;return s*Math.min(1,x/.03)*Math.exp(-x*1.2)},.09))},
 quvonch:(b,t)=>[72,76,79,84].forEach((n,i)=>b.add(t+i*.1,i===3?1.1:.35,cholgu.chert(hz(n)),.26)),
 chertki:(b,t)=>{const r=rng(2);b.add(t,.03,x=>(r()*2-1)*Math.exp(-x*220),.5)}};
module.exports={SR,yarat,musiqa,TOVUSH,KUY};
