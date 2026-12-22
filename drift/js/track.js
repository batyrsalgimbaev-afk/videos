// Трассы: сглаженная замкнутая кривая, кривизна, гоночная траектория и безопасная скорость.
// Координаты: X вправо, Z вниз карты. Правый вектор = (-tz, tx). Кривизна k > 0 — поворот направо.
export const MAPS=[
 // углы скругляются дугой, третье число — радиус поворота
 {id:'street',name:'Уличка',sub:'Узкие улицы, повороты под 90°',half:6.8,poly:[[0,60,0],[0,-220,27],[130,-220,24],[130,-110,24],[250,-110,28],[250,-260,30],[390,-260,34],[390,-20,30],[270,-20,24],[270,75,24],[140,75,26],[140,190,24],[0,190,30]]},
 {id:'neon',name:'Неоновый Токио',sub:'Ночь, мокрый асфальт',half:8.5,pts:[[0,0],[0,-170],[20,-300],[110,-380],[230,-370],[300,-280],[290,-170],[340,-60],[430,10],[440,130],[350,210],[230,190],[130,230],[30,200]]},
 {id:'port',name:'Порт на закате',sub:'Контейнеры и длинные прямые',half:9,pts:[[0,0],[0,-220],[0,-440],[50,-560],[170,-580],[250,-500],[225,-380],[160,-280],[190,-160],[290,-70],[310,60],[220,150],[80,150],[10,90]]},
 {id:'canyon',name:'Красный каньон',sub:'Скалы и быстрые дуги',half:8,pts:[[0,0],[-10,-190],[60,-330],[30,-480],[110,-600],[260,-590],[330,-470],[290,-340],[360,-220],[500,-190],[560,-70],[490,50],[340,60],[230,140],[110,190],[20,120]]},
 {id:'city',name:'Манхэттен',sub:'Скоростной овал у парка',half:9.5,pts:[[0,0],[0,-240],[0,-480],[0,-700],[60,-810],[180,-830],[270,-750],[270,-560],[230,-400],[275,-240],[270,-40],[210,90],[80,110],[10,70]]}];
const DS=2;
export const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
export class Track{
 constructor(def){this.def=def;this.half=def.half;const raw=[];if(def.poly){const Q=def.poly,m=Q.length;let last=null;const go=(x,z)=>{if(last){const d=Math.hypot(x-last[0],z-last[1]),k=Math.max(1,Math.ceil(d/2));for(let i=1;i<=k;i++)raw.push([lerp(last[0],x,i/k),lerp(last[1],z,i/k)])}else raw.push([x,z]);last=[x,z]};
   for(let i=0;i<m;i++){const[a,b,r]=Q[i],p=Q[(i+m-1)%m],q=Q[(i+1)%m];if(!r){go(a,b);continue}const u=Math.hypot(a-p[0],b-p[1]),w=Math.hypot(q[0]-a,q[1]-b),ix=(a-p[0])/u,iz=(b-p[1])/u,ox=(q[0]-a)/w,oz=(q[1]-b)/w;for(let k=0;k<=12;k++){const t=k/12*Math.PI/2;go(a-ix*r+ix*r*Math.sin(t)+ox*r*(1-Math.cos(t)),b-iz*r+iz*r*Math.sin(t)+oz*r*(1-Math.cos(t)))}}go(Q[0][0],Q[0][1]);raw.pop()}
  else{const P=def.pts.map(p=>[p[0]*1.2,p[1]*1.2]),n=P.length;
  for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];const D=(p,q)=>Math.pow(Math.hypot(p[0]-q[0],p[1]-q[1]),.5),t1=D(a,b),t2=t1+D(b,c),t3=t2+D(c,d);
   for(let j=0;j<60;j++){const t=t1+(t2-t1)*j/60,L=(p,q,u,v)=>[0,1].map(k=>(p[k]*(v-t)+q[k]*(t-u))/(v-u));const A1=L(a,b,0,t1),A2=L(b,c,t1,t2),A3=L(c,d,t2,t3);raw.push(L(L(A1,A2,0,t2),L(A2,A3,t1,t3),t1,t2))}}}
  let len=0;const cum=[0];for(let i=0;i<raw.length;i++){const q=raw[(i+1)%raw.length];len+=Math.hypot(q[0]-raw[i][0],q[1]-raw[i][1]);cum.push(len)}
  const N=this.n=Math.round(len/DS);let x=new Float64Array(N),z=new Float64Array(N),j=0;
  for(let i=0;i<N;i++){const s=i*len/N;while(cum[j+1]<s)j++;const t=(s-cum[j])/(cum[j+1]-cum[j]),a=raw[j],b=raw[(j+1)%raw.length];x[i]=lerp(a[0],b[0],t);z[i]=lerp(a[1],b[1],t)}
  for(let q=0;q<(def.poly?14:120);q++){const X=x.slice(),Z=z.slice();for(let i=0;i<N;i++){const a=(i+N-1)%N,b=(i+1)%N;x[i]=X[i]*.5+(X[a]+X[b])*.25;z[i]=Z[i]*.5+(Z[a]+Z[b])*.25}}
  this.x=x;this.z=z;this.tx=new Float64Array(N);this.tz=new Float64Array(N);this.k=new Float64Array(N);this.len=0;
  for(let i=0;i<N;i++){const a=(i+N-1)%N,b=(i+1)%N,dx=x[b]-x[a],dz=z[b]-z[a],l=Math.hypot(dx,dz);this.tx[i]=dx/l;this.tz[i]=dz/l;this.len+=l/2}
  this.ds=this.len/N;const curv=(X,Z,m)=>{const K=new Float64Array(N);for(let i=0;i<N;i++){const a=(i+N-m)%N,b=(i+m)%N,ax=X[i]-X[a],az=Z[i]-Z[a],bx=X[b]-X[i],bz=Z[b]-Z[i];K[i]=2*(ax*bz-az*bx)/(Math.hypot(ax,az)*Math.hypot(bx,bz)*Math.hypot(ax+bx,az+bz))}return K};
  this.k=curv(x,z,4);
  // траектория — натянутая нить внутри дороги
  const st=4,M=Math.floor(N/st),l=new Float64Array(M),lim=this.half-2.6;for(let q=0;q<900;q++)for(let i=0;i<M;i++){const c=i*st,p=(i+M-1)%M,r=(i+1)%M,pt=(a)=>{const e=a*st;return[x[e]-this.tz[e]*l[a],z[e]+this.tx[e]*l[a]]},A=pt(p),B=pt(r);const o=((A[0]+B[0])/2-x[c])*-this.tz[c]+((A[1]+B[1])/2-z[c])*this.tx[c];l[i]=clamp(o,-lim,lim)*.98}
  this.line=new Float64Array(N);for(let i=0;i<N;i++){const a=Math.floor(i/st)%M,b=(a+1)%M;this.line[i]=lerp(l[a],l[b],(i%st)/st)}
  for(let q=0;q<30;q++){const L=this.line.slice();for(let i=0;i<N;i++)this.line[i]=(L[(i+N-1)%N]+L[i]*2+L[(i+1)%N])/4}
  const X=x.map((v,i)=>v-this.tz[i]*this.line[i]),Z=z.map((v,i)=>v+this.tx[i]*this.line[i]);const K=curv(X,Z,5);this.kl=K;
  this.safe=K.map(k=>Math.min(95,Math.sqrt(31*Math.max(4,1/Math.max(Math.abs(k),1e-5)-9))));for(let q=0;q<2;q++)for(let i=N-1;i>=0;i--){const b=(i+1)%N;this.safe[i]=Math.min(this.safe[i],Math.sqrt(this.safe[b]**2+2*24*this.ds))}
  this.minR=1/Math.max(...this.k.map(Math.abs))}
 at(s,l=0,o={}){const f=((s/this.ds)%this.n+this.n)%this.n,i=Math.floor(f)%this.n,j=(i+1)%this.n,t=f-Math.floor(f);o.i=i;o.tx=lerp(this.tx[i],this.tx[j],t);o.tz=lerp(this.tz[i],this.tz[j],t);o.x=lerp(this.x[i],this.x[j],t)-o.tz*l;o.z=lerp(this.z[i],this.z[j],t)+o.tx*l;o.k=lerp(this.k[i],this.k[j],t);o.line=lerp(this.line[i],this.line[j],t);o.safe=lerp(this.safe[i],this.safe[j],t);return o}
 // ближайшая точка: поиск рядом с прошлой
 locate(x,z,hint,o={}){let b=hint,bd=1e9;for(let d=-14;d<=14;d++){const i=(hint+d+this.n)%this.n,q=(x-this.x[i])**2+(z-this.z[i])**2;if(q<bd){bd=q;b=i}}const dx=x-this.x[b],dz=z-this.z[b];o.i=b;o.s=b*this.ds+dx*this.tx[b]+dz*this.tz[b];o.l=-dx*this.tz[b]+dz*this.tx[b];return o}
 dist(x,z){let b=1e12;for(let i=0;i<this.n;i+=3){const q=(x-this.x[i])**2+(z-this.z[i])**2;if(q<b)b=q}return Math.sqrt(b)}
}
