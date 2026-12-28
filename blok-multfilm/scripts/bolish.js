// Bitta uzun ovoz faylini kadrlarga bo'lish: jimliklar topiladi, keyin har gapning uzunligiga eng mos chegaralar tanlanadi (dinamik dasturlash)
const ogirlik=s=>{const a=(s.match(/[\p{L}\d]/gu)||[]).length;return a+2};
function jimlik(a,sr,min){const H=Math.round(sr*.01),q0=H/sr,n=Math.floor(a.length/H),e=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=0;j<H;j++)s+=a[i*H+j]**2;e[i]=Math.sqrt(s/H)}
  const o=[...e].sort((x,y)=>x-y),baland=o[Math.floor(n*.9)]||0,past=o[Math.floor(n*.04)]||0,q=Math.max(baland*.045,Math.min(past*2.5,baland*.12),1e-4);const L=[];let b=-1;for(let i=0;i<=n;i++){const j=i<n&&e[i]<q;if(j&&b<0)b=i;if(!j&&b>=0){if((i-b)*q0>=min||b===0||i===n)L.push([b*q0,i*q0]);b=-1}}return L}
function bol(a,sr,matn){const N=matn.length,T=a.length/sr;let best=null;for(const min of[.16,.09,.05]){const J=jimlik(a,sr,min);let bosh=0,ox=T;if(J.length&&J[0][0]<=.02)bosh=J.shift()[1];if(J.length&&J[J.length-1][1]>=T-.05)ox=J.pop()[0];if(J.length>=N-1){best={J,bosh,ox};if(J.length>=N*1.15||min<.06)break}}
  if(!best)return null;const{J,bosh,ox}=best,W=matn.map(ogirlik),S=W.reduce((x,y)=>x+y,0),C=J.length,ps=[0];for(const[x,y]of J)ps.push(ps[ps.length-1]+y-x);const nutq=ox-bosh-ps[C],r=nutq/S;
  // B(j): j-chi jimlikdan keyingi boshlanish; E(j): j-chi jimlik boshi
  const B=j=>j<0?bosh:J[j][1],E=j=>j>=C?ox:J[j][0],ich=(i,j)=>ps[Math.min(j,C)]-ps[i+1],len=J.map(([x,y])=>y-x),m=[...len].sort((x,y)=>y-x)[Math.min(C-1,N-2)]||.3;
  const narx=(k,i,j)=>{const d=E(j)-B(i)-ich(i,j),x=W[k]*r;return((d-x)/(.16*x+.16))**2};const INF=1e9;let P=new Float64Array(C+1).fill(INF);const iz=[];for(let j=0;j<=C;j++)P[j]=narx(0,-1,j)-(j<C?3*Math.min(1,len[j]/m):0);if(N===1)return{K:[[bosh,ox]],r,shubha:[]};
  for(let k=1;k<N;k++){const Q=new Float64Array(C+1).fill(INF),z=new Int32Array(C+1).fill(-1);for(let j=k;j<=C;j++){if(k===N-1&&j<C)continue;for(let i=k-1;i<j;i++){const v=P[i]+narx(k,i,j)-(j<C?3*Math.min(1,len[j]/m):0);if(v<Q[j]){Q[j]=v;z[j]=i}}}iz.push(z);P=Q}
  const c=[C];for(let k=N-2;k>=0;k--)c.unshift(iz[k][c[0]]);const K=c.map((j,k)=>[Math.max(0,B(k?c[k-1]:-1)-.04),Math.min(T,E(j)+.09)]);const shubha=[];K.forEach(([x,y],k)=>{const d=y-x-.13-ich(k?c[k-1]:-1,c[k]),q=d/(W[k]*r);if(q<.55||q>1.75)shubha.push(k+1)});return{K,r,shubha}}
module.exports={bol,ogirlik};
