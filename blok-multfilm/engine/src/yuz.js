// Yuz: kayfiyat bo'yicha chiziladi (512x512 kanvas)
const D={// ko'z ochiqligi, qorachiq kattaligi, qosh balandligi, qosh burchagi(+ xafa, - jahl), og'iz, yosh, qizarish
oddiy:[1,1,0,0,'jilmay',0,.25],quvnoq:[1,1.1,8,0,'katta',0,.5],xursand:[1.12,1.2,14,0,'katta',0,.6],xafa:[.86,1.1,2,16,'egri',0,.2],yiglash:[1.05,1.3,2,20,'tolqin',1,.7],qorqqan:[1.28,.5,18,14,'baqir',.4,0],hayron:[1.22,.75,20,2,'dumaloq',0,.15],jahl:[.8,.9,-10,-18,'tish',0,.3],shubha:[.5,.9,-4,-6,'qiya',0,0],tinch:[0,1,6,3,'jilmay',0,.6],kulgi:[-1,1,14,0,'katta',0,.6],jiddiy:[.72,.95,-6,-8,'chiziq',0,0],charchagan:[.48,.95,-2,8,'chiziq',0,0]};
export const KAYFIYAT=Object.keys(D);
export function yuz(g,mood,t,o){const[op,pu,bh,ba,mo,tear,bl]=D[mood]||D.oddiy,ink='#1a1414',brow=o.qosh||'#2a1a12';g.clearRect(0,0,512,512);g.lineCap='round';g.lineJoin='round';
  const bk=((t+ (o.seed||0)*1.3)%3.1),blink=op>0&&!['qorqqan','hayron'].includes(mood)&&bk<.13?Math.max(.06,Math.abs(bk-.065)/.065):1;
  if(bl){for(const s of[-1,1]){const x=256+s*142,q=g.createRadialGradient(x,300,4,x,300,58);q.addColorStop(0,`rgba(255,80,80,${bl*.62})`);q.addColorStop(1,'rgba(255,80,80,0)');g.fillStyle=q;g.fillRect(x-60,240,120,120)}}
  const lx=(o.lx||0)*12,ly=(o.ly||0)*10;
  for(const s of[-1,1]){const x=256+s*88,y=210;
    if(op<=0){g.strokeStyle=ink;g.lineWidth=13;g.beginPath();if(op<0){g.moveTo(x-40,y+16);g.quadraticCurveTo(x,y-34,x+40,y+16)}else{g.moveTo(x-40,y);g.quadraticCurveTo(x,y+30,x+40,y)}g.stroke()}
    else{const w=46,h=62*op*blink;g.save();g.beginPath();g.ellipse(x,y,w,Math.max(4,h),0,0,7);g.fillStyle='#fff';g.fill();g.clip();
      const r=33*pu,px=x+lx-s*4,py=y+ly+(op<.7?0:4);g.fillStyle=o.koz||'#2b1a12';g.beginPath();g.ellipse(px,py,r*.92,r*1.2,0,0,7);g.fill();g.fillStyle='#0c0808';g.beginPath();g.ellipse(px,py,r*.6,r*.8,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(px-r*.28,py-r*.48,r*.34,r*.42,0,0,7);g.fill();g.beginPath();g.arc(px+r*.32,py+r*.46,r*.17,0,7);g.fill();
      if(tear>.5){g.fillStyle='rgba(110,200,255,.75)';g.beginPath();g.ellipse(x,y+h*1.02,w,h*.42,0,0,7);g.fill()}g.restore();
      g.strokeStyle=ink;g.lineWidth=5;g.beginPath();g.ellipse(x,y,w,Math.max(4,h),0,0,7);g.stroke();g.lineWidth=12;g.beginPath();g.ellipse(x,y,w,Math.max(4,h),0,Math.PI*1.1,Math.PI*1.9);g.stroke();if(o.kiprik){g.lineWidth=8;for(const k of[0,1]){g.beginPath();g.moveTo(x+s*(38-k*10),y-h*(.6+k*.2));g.lineTo(x+s*(58-k*10),y-h*(.85+k*.25));g.stroke()}}}
    g.strokeStyle=brow;g.lineWidth=o.qalin||17;const by=y-92-bh+(op>1?-4:0),a=ba;g.beginPath();g.moveTo(x+s*44,by+a);g.quadraticCurveTo(x+s*4,by-12,x-s*36,by-a);g.stroke();
    if(tear){const n=tear>.5?3:1;for(let k=0;k<n;k++){const q=((t*.55+k/n+(s>0?.2:0))%1),X=x+s*22,Y=y+58+q*170,z=13+8*Math.sin(q*3.1);g.fillStyle=`rgba(90,190,255,${.95*Math.min(1,(1-q)*3)})`;g.beginPath();g.moveTo(X,Y-z*1.9);g.quadraticCurveTo(X+z*1.2,Y-z*.2,X+z,Y+z*.3);g.arc(X,Y+z*.3,z,0,Math.PI);g.quadraticCurveTo(X-z*1.2,Y-z*.2,X,Y-z*1.9);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(X-z*.35,Y+z*.2,z*.26,0,7);g.fill()}}}
  // og'iz; gapirsa ochilib-yopiladi
  const c=256,y=352,tk=o.gap?Math.max(0,.5+.5*Math.sin(t*23)*Math.sin(t*9.1+1)):0;g.strokeStyle=ink;g.lineWidth=11;
  const open=(w,h,flat)=>{g.save();g.beginPath();if(flat){g.ellipse(c,y,w,h,0,0,7)}else{g.moveTo(c-w,y-14);g.quadraticCurveTo(c,y-4,c+w,y-14);g.quadraticCurveTo(c+w*.8,y+h,c,y+h);g.quadraticCurveTo(c-w*.8,y+h,c-w,y-14)}g.closePath();g.fillStyle='#5a1218';g.fill();g.clip();g.fillStyle='#fff';g.fillRect(c-w,y-(flat?h:20),2*w,flat?h*.36:24);g.fillStyle='#e8606a';g.beginPath();g.ellipse(c,y+h*1.02,w*.62,h*.46,0,0,7);g.fill();g.restore();g.lineWidth=8;g.stroke()};
  if(o.gap&&tk>.18&&!['baqir','katta'].includes(mo)){open(24+20*tk,12+36*tk,true);return}
  if(mo==='jilmay'){g.beginPath();g.moveTo(c-46,y-10);g.quadraticCurveTo(c,y+36,c+46,y-10);g.stroke()}
  if(mo==='katta')open(60,o.gap?26+44*tk:58);
  if(mo==='egri'){g.beginPath();g.moveTo(c-42,y+20);g.quadraticCurveTo(c,y-24,c+42,y+20);g.stroke()}
  if(mo==='tolqin'){const w=3*Math.sin(t*22);g.beginPath();g.moveTo(c-56,y+14+w);g.quadraticCurveTo(c-36,y-22,c-14,y+2-w);g.quadraticCurveTo(c,y-16,c+16,y+2+w);g.quadraticCurveTo(c+38,y-22,c+56,y+14-w);g.stroke()}
  if(mo==='baqir'){const q=1+.06*Math.sin(t*40);open(66*q,64*q,true)}
  if(mo==='dumaloq')open(22,28,true);
  if(mo==='tish'){g.fillStyle='#fff';g.beginPath();g.rect(c-50,y-16,100,34);g.fill();g.lineWidth=7;g.stroke();g.lineWidth=5;g.beginPath();for(let i=-2;i<3;i++){g.moveTo(c+i*20,y-16);g.lineTo(c+i*20,y+18)}g.moveTo(c-50,y+1);g.lineTo(c+50,y+1);g.stroke()}
  if(mo==='qiya'){g.beginPath();g.moveTo(c-36,y+8);g.quadraticCurveTo(c+12,y+16,c+42,y-14);g.stroke()}
  if(mo==='chiziq'){g.beginPath();g.moveTo(c-34,y+4);g.lineTo(c+34,y+4);g.stroke()}}
