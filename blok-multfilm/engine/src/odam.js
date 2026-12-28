import {T,V,M,RB,mesh,grp,tex,decal,cyl,sph,cap,rnd,cl,sm,mix} from './base.js';
import {yuz} from './yuz.js';
// Tayyor qahramonlar. story.json ichidagi "chars" bilan istalgan maydonni o'zgartirish mumkin.
export const TAYYOR={
 qahramon:{teri:'#f3c08d',kofta:'#5ed12a',shim:'#1c1c22',oyoq:'#26262c',bosh:'maxluq',boshRang:'#93d63a',sumka:'#3b3e46'},
 bola:{teri:'#f5bf90',kofta:'#b9bcc2',shim:'#3f6f9e',oyoq:'#d0322c',soch:'tutam',sochRang:'#7a3b16',boy:.8},
 qiz:{teri:'#f5c49a',kofta:'#ff7eb0',shim:'#6a4fa0',oyoq:'#ffffff',soch:'uzun',sochRang:'#3a2016',kiprik:1,boy:.92},
 dost:{teri:'#d99a68',kofta:'#2f7de0',shim:'#2a2d3a',oyoq:'#ffffff',soch:'kalta',sochRang:'#1c1412'},
 bobo:{teri:'#eab387',kofta:'#1d2b52',shim:'#1d2b52',oyoq:'#6b3d20',bosh:'doppi',soqol:'#f1f3f6',qosh:'#eceff3',qalin:26,kozoynak:'#e2b23c',chopon:'#1d2b52',jiyak:'#d9a63c',belbog:'#b3261e',boy:1.08},
 buvi:{teri:'#eab48c',kofta:'#8a3a6a',shim:'#5a2a4a',oyoq:'#4a2a20',bosh:'romol',boshRang:'#f4f0e6',qosh:'#b9b4ae',chopon:'#8a3a6a',jiyak:'#f0c66a',boy:.95},
 ona:{teri:'#f0bd94',kofta:'#1f8a70',shim:'#1f8a70',oyoq:'#3a2a26',soch:'uzun',sochRang:'#20130e',kiprik:1,chopon:'#1f8a70',jiyak:'#f3e2b0'},
 ota:{teri:'#dfa577',kofta:'#e8e8ea',shim:'#2c3347',oyoq:'#1b1b1f',soch:'kalta',sochRang:'#17110f',moylov:'#17110f',boy:1.06},
 sotuvchi:{teri:'#e3ab7c',kofta:'#c8442e',shim:'#33343c',oyoq:'#222',soch:'kalta',sochRang:'#4a2a18',fartuk:'#f2efe6',moylov:'#4a2a18'},
 robot:{teri:'#b9c6d4',kofta:'#7f90a6',shim:'#55637a',oyoq:'#333c4c',bosh:'antenna',boshRang:'#ff6a3a',koz:'#0aa6ff',metall:.55}};
const puff=(w,h,d,n,m,par,y0)=>{for(let i=0;i<n;i++)mesh(RB(w+.02*(i%2),h/n*1.22,d,.09),m,[0,y0+h*(i+.5)/n,0],par)};
export function odam(o,seed=1){const root=new T.Group(),all=grp([0,0,0],root),k=o.boy||1;all.scale.setScalar(k);const mt=o.metall?{metalness:o.metall,roughness:.35}:{},sk=M(o.teri,{roughness:.5,...mt}),ko=M(o.kofta,mt),sh=M(o.shim,mt),oy=M(o.oyoq,{roughness:.4});
  const LEG=.74,hip=grp([0,LEG,0],all),tor=grp([0,0,0],hip);mesh(RB(.8,.78,.42,.07),ko,[0,.39,0],tor);mesh(cyl(.13,.15,.14),sk,[0,.8,0],tor);
  const c={root,all,hip,tor,o,k,seed,LEG,mood:'oddiy'};
  // qo'l va oyoqlar
  c.qol=[-1,1].map(s=>{const a=grp([s*.565,.7,0],tor),up=mesh(RB(.31,.46,.34,.08),ko,[0,-.13,0],a),el=grp([0,-.32,0],a);const lo=mesh(RB(.3,.4,.33,.08),o.yeng?ko:sk,[0,-.16,0],el);const hand=grp([0,-.4,.02],el);mesh(RB(.29,.16,.32,.08),sk,[0,.02,0],hand);return{a,el,hand,s,up,lo}});
  c.oyoq=[-1,1].map(s=>{const a=grp([s*.205,.02,0],hip);mesh(RB(.375,.44,.39,.06),sh,[0,-.18,0],a);const kn=grp([0,-.36,0],a);mesh(RB(.37,.36,.385,.06),sh,[0,-.12,0],kn);mesh(RB(.385,.17,.5,.07),oy,[0,-.3,.055],kn);mesh(RB(.39,.05,.51,.02),M('#f2f2f2'),[0,-.37,.055],kn);return{a,kn,s}});
  // bosh
  const H=c.bosh=grp([0,.85,0],tor),hw=.74,hh=.68,hd=.68;mesh(RB(hw,hh,hd,.2),sk,[0,hh/2,0],H);
  const cv=document.createElement('canvas');cv.width=cv.height=512;c.g=cv.getContext('2d');c.ft=new T.CanvasTexture(cv);c.ft.colorSpace=T.SRGBColorSpace;c.ft.anisotropy=8;decal(c.ft,.7,.7,[0,.325,hd/2+.004],H);
  const r=rnd(seed*77+5);
  if(o.soch){const h=M(o.sochRang,{roughness:.42});mesh(RB(hw+.07,.26,hd+.08,.13),h,[0,.64,-.01],H);mesh(RB(hw+.06,.5,.26,.11),h,[0,.42,-.26],H);
    if(o.soch==='tutam'){for(let i=0;i<9;i++){const s=mesh(RB(.13,.3+r()*.1,.1,.05),h,[-.34+i*.085,.6-(i%2)*.04,.33+.03*(i%3)],H);s.rotation.set(-.25,0,(i-4)*.12+(r()-.5)*.25)}for(const s of[-1,1])for(let i=0;i<4;i++){const q=mesh(RB(.1,.4+r()*.1,.15,.05),h,[s*.39,.47-.02*i,.22-i*.15],H);q.rotation.z=s*(.1+r()*.12)}for(let i=0;i<7;i++){const q=mesh(RB(.14,.13,.5,.06),h,[-.3+i*.1,.78+.02*(i%2),-.02],H);q.rotation.set(.1,0,(i-3)*.1)}}
    if(o.soch==='kalta'){for(let i=0;i<6;i++){const q=mesh(RB(.15,.17,.62,.06),h,[-.29+i*.115,.76+.015*(i%2),.02],H);q.rotation.x=-.06}for(const s of[-1,1])mesh(RB(.07,.3,.4,.03),h,[s*.375,.54,-.08],H)}
    if(o.soch==='uzun'){for(const s of[-1,1]){mesh(RB(.14,.85,.42,.07),h,[s*.39,.28,-.07],H);const q=mesh(RB(.36,.16,.1,.05),h,[s*.17,.62,.34],H);q.rotation.z=s*-.28}mesh(RB(.76,.95,.18,.08),h,[0,.2,-.34],H)}}
  if(o.bosh==='maxluq'){const g=M(o.boshRang,{roughness:.6}),g2=M('#7dbb2c');mesh(RB(hw+.13,.34,hd+.14,.16),g,[0,.7,-.01],H);mesh(RB(hw+.12,.62,.3,.13),g,[0,.42,-.26],H);for(const s of[-1,1]){mesh(RB(.13,.62,.52,.06),g,[s*.4,.36,-.05],H);const e=mesh(new T.ConeGeometry(.16,.5,20),g,[s*.56,.74,-.02],H);e.rotation.z=s*-1.02;e.scale.z=.45;const e2=mesh(new T.ConeGeometry(.09,.32,16),g2,[s*.555,.735,.035],H);e2.rotation.z=s*-1.02;e2.scale.z=.35;
      // qurbaqa ko'zlari
      const b=grp([s*.19,.9,.2],H);mesh(sph(.13),g,[0,0,0],b);mesh(sph(.105),M('#fff',{roughness:.15}),[0,.015,.055],b);mesh(sph(.05),M('#111',{roughness:.1}),[-s*.01,.02,.125],b);const tl=mesh(cap(.022,.22),g,[s*.41,-.02,.12],H);mesh(sph(.05),g2,[s*.41,-.17,.12],H)}
    mesh(cap(.028,.16),g,[0,.95,-.06],H);mesh(sph(.075),g2,[0,1.1,-.06],H);const sm_=mesh(new T.TorusGeometry(.13,.014,8,24,Math.PI),M('#2e5a14'),[0,.77,.345],H);sm_.rotation.z=Math.PI}
  if(o.bosh==='doppi'){const t=tex(1024,256,g=>{g.fillStyle='#14161d';g.fillRect(0,0,1024,256);g.strokeStyle=g.fillStyle='#f4f4f0';g.lineWidth=7;g.fillRect(0,236,1024,9);for(let i=0;i<8;i++){const x=64+i*128;g.beginPath();g.moveTo(x-46,214);g.lineTo(x-46,150);g.quadraticCurveTo(x,92,x+46,150);g.lineTo(x+46,214);g.closePath();g.stroke();g.beginPath();g.moveTo(x,196);g.bezierCurveTo(x-40,170,x-10,128,x+16,120);g.bezierCurveTo(x+8,140,x+34,166,x,196);g.fill()}});
    const m=M('#fff',{map:t,roughness:.75}),q=mesh(cyl(.4,.435,.3,4),m,[0,.76,0],H);q.geometry=q.geometry.toNonIndexed();q.rotation.y=Math.PI/4;q.scale.set(1.24,1,1.18);q.geometry.computeVertexNormals();mesh(RB(.72,.08,.69,.04),M('#14161d'),[0,.91,0],H)}
  if(o.bosh==='romol'){const g=M(o.boshRang,{roughness:.8});mesh(RB(hw+.12,.3,hd+.12,.15),g,[0,.66,-.02],H);mesh(RB(hw+.12,.7,.3,.13),g,[0,.36,-.27],H);for(const s of[-1,1])mesh(RB(.12,.62,.56,.06),g,[s*.4,.33,-.05],H);const q=mesh(RB(.6,.14,.2,.06),g,[0,-.02,.26],H)}
  if(o.bosh==='antenna'){const g=M(o.boshRang,{emissive:o.boshRang,emissiveIntensity:.6});mesh(cyl(.02,.02,.26),M('#8894a4',{metalness:.7}),[0,.8,0],H);mesh(sph(.07),g,[0,.95,0],H);for(const s of[-1,1]){const e=mesh(cyl(.11,.11,.1),M('#5a6880',{metalness:.6}),[s*.4,.36,0],H);e.rotation.z=Math.PI/2}}
  if(o.bosh==='shapka'){const g=M(o.boshRang||'#e0483a',{roughness:.85});mesh(RB(hw+.1,.34,hd+.1,.17),g,[0,.72,0],H);mesh(RB(hw+.15,.14,hd+.15,.07),M(o.boshJiyak||'#fff',{roughness:.9}),[0,.58,0],H);mesh(sph(.12),M(o.boshJiyak||'#fff',{roughness:.95}),[0,.95,0],H)}
  if(o.moylov){const m=M(o.moylov);for(const s of[-1,1]){const q=mesh(cap(.045,.12),m,[s*.09,.19,.36],H);q.rotation.z=s*1.25}}
  if(o.soqol){const m=M(o.soqol,{roughness:.75});mesh(RB(.62,.26,.2,.09),m,[0,.02,.27],H);for(const s of[-1,1]){mesh(RB(.12,.36,.3,.05),m,[s*.34,.16,.17],H);const q=mesh(cap(.062,.16),m,[s*.105,.155,.365],H);q.rotation.z=s*1.12}for(let i=0;i<13;i++){const u=i/12*2-1,l=.62*(1-.55*u*u)+r()*.06,q=mesh(new T.ConeGeometry(.095,l,10),m,[u*.26,-.02-l*.42,.3+.05*(1-u*u)],H);q.rotation.set(Math.PI-.08,0,u*-.12)}}
  if(o.kozoynak){const m=M(o.kozoynak,{metalness:.85,roughness:.2});for(const s of[-1,1])mesh(new T.TorusGeometry(.105,.012,10,34),m,[s*.108,.392,.395],H);const q=mesh(cyl(.01,.01,.06),m,[0,.4,.4],H);q.rotation.z=Math.PI/2;for(const s of[-1,1]){const e=mesh(cyl(.009,.009,.36),m,[s*.375,.41,.2],H);e.rotation.x=Math.PI/2;const e2=mesh(cyl(.01,.01,.17),m,[s*.295,.41,.385],H);e2.rotation.z=Math.PI/2}}
  if(o.chopon){const m=M(o.chopon,{roughness:.7}),j=M(o.jiyak||'#d9a63c',{metalness:.35,roughness:.45});mesh(RB(.86,.8,.47,.07),m,[0,.4,0],tor);const et=c.etak=mesh(RB(.9,.62,.5,.07),m,[0,-.26,0],hip);for(const s of[-1,1]){mesh(RB(.05,.8,.03,.01),j,[s*.07,.4,.235],tor);mesh(RB(.05,.6,.03,.01),j,[s*.07,-.26,.25],hip)}mesh(RB(.92,.05,.52,.02),j,[0,-.55,0],hip);if(o.belbog){const b=M(o.belbog,{roughness:.6});mesh(RB(.89,.14,.5,.05),b,[0,.08,0],tor);const q=mesh(RB(.13,.34,.05,.03),b,[.16,-.08,.27],tor);q.rotation.z=.12;mesh(RB(.13,.3,.05,.03),b,[.03,-.06,.275],tor)}for(const q of c.qol){q.lo.material=m;mesh(RB(.33,.06,.36,.02),j,[0,-.31,0],q.el)}}
  if(o.fartuk){const m=M(o.fartuk);mesh(RB(.6,.62,.03,.02),m,[0,.3,.22],tor);mesh(RB(.78,.44,.04,.02),m,[0,-.2,.225],hip)}
  if(o.yozuv)decal(tex(512,256,g=>{g.font='900 120px Matn';g.textAlign='center';g.textBaseline='middle';g.fillStyle=o.yozuvRang||'#fff';g.fillText(o.yozuv,256,128)}),.62,.31,[0,.44,.222],tor);
  if(o.kurtka){const m=M(o.kurtka,{roughness:.32}),z=M('#c9ced6',{metalness:.8,roughness:.3});puff(.9,.82,.54,5,m,tor,-.03);mesh(RB(.03,.76,.02,.01),z,[0,.38,.285],tor);for(const q of c.qol){q.up.visible=q.lo.visible=false;puff(.37,.42,.4,3,m,q.a,-.32);puff(.36,.36,.39,3,m,q.el,-.36)}const f=M(o.moyna||'#d8c7ae',{roughness:1});for(let i=0;i<26;i++){const a=i/26*6.283;const q=mesh(sph(.085,10),f,[Math.cos(a)*.34,.84+.05*Math.sin(a*3),Math.sin(a)*.25+.02],tor);q.scale.set(1,.8+.4*r(),1)}}
  if(o.sumka){const m=M(o.sumka,{roughness:.7}),m2=M(o.sumka2||'#2b2d34',{roughness:.7}),zt=o.kurtka?-.42:-.36,g=grp([0,.4,zt],tor);c.sumka=g;mesh(RB(.66,.8,.3,.13),m,[0,.02,0],g);mesh(RB(.5,.34,.12,.07),m2,[0,-.16,-.17],g);mesh(RB(.36,.04,.02,.01),M('#a9aeb8',{metalness:.7}),[0,.03,-.225],g);const l=mesh(new T.TorusGeometry(.08,.02,8,20),m2,[0,.43,.02],g);if(!o.kurtka)for(const s of[-1,1]){mesh(RB(.11,.74,.04,.02),m2,[s*.26,.4,.222],tor);mesh(RB(.11,.05,.46,.02),m2,[s*.26,.79,0],tor)}}
  root.traverse(q=>{q.userData.aktyor=true});return c}
// Harakatlar: t - kadr ichidagi vaqt
export const HARAKAT=['turish','yurish','yugurish','salom','berish','olish','qaltirash','otirish','sakrash','quvonish','qorqish','oylash','korsatish','quchoqlash','bosh_chayqash','telefon','yiqilish','raqs','yigi'];
export function harakat(c,a,t,dur){const L=c.qol[0],R=c.qol[1],l=c.oyoq[0],r=c.oyoq[1],q=t+c.seed*.7,br=Math.sin(q*2.1);const set=(x,sx,sz,e)=>{x.a.rotation.set(sx,0,x.s*sz);x.el.rotation.x=e};
  c.hip.position.set(0,c.LEG,0);c.hip.rotation.set(0,0,0);c.tor.rotation.set(.012*br,0,0);c.bosh.rotation.set(.02*Math.sin(q*1.3),.05*Math.sin(q*.8),.015*br);c.all.position.set(0,0,0);c.all.rotation.set(0,0,0);if(c.etak)c.etak.scale.set(1,1,1);set(L,.04*br,.06,-.12);set(R,-.04*br,.06,-.12);for(const x of[l,r]){x.a.rotation.set(0,0,0);x.kn.rotation.set(0,0,0)}
  const walk=(f,am,lean)=>{const p=q*f,s=Math.sin(p);l.a.rotation.x=-s*am;r.a.rotation.x=s*am;l.kn.rotation.x=Math.max(0,Math.sin(p-1.2))*am*1.2;r.kn.rotation.x=Math.max(0,-Math.sin(p-1.2))*am*1.2;set(L,s*am*.9,.06,-.3-lean*2);set(R,-s*am*.9,.06,-.3-lean*2);c.hip.position.y=c.LEG+.035*am*Math.cos(2*p);c.tor.rotation.x=lean;c.tor.rotation.y=.08*s*am;c.bosh.rotation.x=-lean*.7;if(c.etak)c.etak.scale.z=1+.25*Math.abs(s)*am};
  switch(a){
   case'yurish':walk(7.5,.55,.05);break;case'yugurish':walk(13,.95,.24);break;
   case'salom':set(R,-.15,2.55+.32*Math.sin(q*11),-.35);R.a.rotation.x=-.2;c.bosh.rotation.z=-.07;break;
   case'berish':{const k=sm(t/.5);set(L,-1.25*k,.02,-.35*k);set(R,-1.25*k,.02,-.35*k);c.tor.rotation.x=.1*k;break}
   case'olish':{const k=sm(t/.45);set(R,-1.35*k,-.05,-.2);c.tor.rotation.x=.07*k;break}
   case'qaltirash':{const s=.02*Math.sin(t*46);set(L,-.75,-.42,-1.25);set(R,-.75,-.42,-1.25);c.all.position.x=s;c.tor.rotation.x=.16;c.bosh.rotation.x=.14;c.bosh.rotation.z=s*1.6;break}
   case'otirish':c.hip.position.y=.4;for(const x of[l,r]){x.a.rotation.set(-1.5,0,x.s*.06);x.kn.rotation.x=1.45}set(L,-.55,.05,-.55);set(R,-.55,.05,-.55);if(c.etak)c.etak.scale.set(1,.5,1.5);break;
   case'sakrash':{const p=(t*1.5)%1,h=Math.max(0,Math.sin(p*Math.PI))*.55;c.all.position.y=h;set(L,-.2,2.6,-.2);set(R,-.2,2.6,-.2);const k=h*1.1;l.a.rotation.x=-k;r.a.rotation.x=k*.4;l.kn.rotation.x=r.kn.rotation.x=k*1.4;break}
   case'quvonish':{const b=Math.abs(Math.sin(q*7));c.all.position.y=.12*b;set(L,-.3,2.2+.3*b,-.6);set(R,-.3,2.2+.3*b,-.6);c.bosh.rotation.z=.1*Math.sin(q*7);break}
   case'qorqish':{const s=.015*Math.sin(t*50);set(L,-1.5,-.12,-1.7);set(R,-1.5,-.12,-1.7);c.all.position.x=s;c.tor.rotation.x=-.14;c.bosh.rotation.x=-.08;break}
   case'oylash':set(R,-1.05,-.35,-1.75);set(L,-.5,-.35,-1.35);c.bosh.rotation.set(.06,.12*Math.sin(q*1.2),.1);break;
   case'korsatish':{const k=sm(t/.3);set(R,-1.5*k,.12,-.05);c.bosh.rotation.y=-.1;break}
   case'quchoqlash':set(L,-1.3,-.35,-.75);set(R,-1.3,-.35,-.75);c.tor.rotation.x=.1;break;
   case'bosh_chayqash':c.bosh.rotation.y=.42*Math.sin(q*8);set(L,-.2,.35,-.6);set(R,-.2,.35,-.6);break;
   case'telefon':set(R,-.62,-.34,-1.25);set(L,-.62,-.34,-1.25);c.bosh.rotation.x=.3;c.tor.rotation.x=.06;break;
   case'yiqilish':{const k=sm(t/.45);c.all.rotation.x=-1.45*k;c.all.position.y=.25*k+.3*Math.sin(k*3.14);set(L,-.4,1.4*k,-.2);set(R,-.4,1.4*k,-.2);break}
   case'raqs':{const s=Math.sin(q*7);c.hip.rotation.z=.12*s;c.all.position.y=.06*Math.abs(Math.cos(q*7));set(L,-.6,1.5+.7*s,-.9);set(R,-.6,1.5-.7*s,-.9);c.bosh.rotation.z=-.16*s;break}
   case'yigi':{const s=.02*Math.sin(t*17);set(L,-1.75,-.33,-1.55);set(R,-1.75,-.33,-1.55);c.tor.rotation.x=.18+s;c.bosh.rotation.x=.22+s*2;break}}}
export function chiz(c,mood,t,o={}){yuz(c.g,mood,t,{...c.o,seed:c.seed,...o});c.ft.needsUpdate=true}
