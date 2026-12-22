import * as THREE from 'three';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}

// Бесшовный шум: из него сделаны облака
export function noiseTexture(n=256){
  const r=rng(7),per=[];
  const oct=[4,8,16,32,64],amp=[1,.55,.3,.16,.08];
  for(const o of oct){const g=[];for(let i=0;i<o*o;i++){const a=r()*Math.PI*2;g.push([Math.cos(a),Math.sin(a)])}per.push(g)}
  const f=t=>t*t*t*(t*(t*6-15)+10),v=new Float32Array(n*n);let lo=9,hi=-9;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;
    oct.forEach((o,k)=>{const u=x/n*o,w=y/n*o,i=Math.floor(u),j=Math.floor(w),a=u-i,b=w-j,g=per[k];
      const d=(p,q)=>{const e=g[((j+q)%o)*o+(i+p)%o];return e[0]*(a-p)+e[1]*(b-q)};
      const m=lerp(lerp(d(0,0),d(1,0),f(a)),lerp(d(0,1),d(1,1),f(a)),f(b));s+=(k?-Math.abs(m)*1.3+.3:m*1.2)*amp[k]});
    v[y*n+x]=s;lo=Math.min(lo,s);hi=Math.max(hi,s)}
  const px=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){const c=(v[i]-lo)/(hi-lo)*255;px[i*4]=px[i*4+1]=px[i*4+2]=c;px[i*4+3]=255}
  const t=new THREE.DataTexture(px,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;t.anisotropy=4;return t}
// та же выборка шума на CPU: физика знает, где лужи
export function sampleNoise(tex,u,v){const n=tex.image.width,d=tex.image.data;u=(u-Math.floor(u))*n-.5;v=(v-Math.floor(v))*n-.5;const x=Math.floor(u),y=Math.floor(v),a=u-x,b=v-y,g=(i,j)=>d[(((y+j)%n+n)%n*n+((x+i)%n+n)%n)*4]/255;return lerp(lerp(g(0,0),g(1,0),a),lerp(g(0,1),g(1,1),a),b)}

// Лепка из SDF (surface nets): даёт гладкие «скульптурные» формы без швов
export function sculpt(sdf,min,max,n,color){
  const [x0,y0,z0]=min,sx=(max[0]-x0)/n,sy=(max[1]-y0)/n,sz=(max[2]-z0)/n,N=n+1;
  const d=new Float32Array(N*N*N),id=(i,j,k)=>(k*N+j)*N+i;
  for(let k=0;k<N;k++)for(let j=0;j<N;j++)for(let i=0;i<N;i++)d[id(i,j,k)]=sdf(x0+i*sx,y0+j*sy,z0+k*sz);
  const vi=new Int32Array(N*N*N).fill(-1),pos=[],nor=[],col=[],idx=[],e=.002,c=new THREE.Color();
  for(let k=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    let cnt=0,ax=0,ay=0,az=0;const v=(a,b,c)=>d[id(i+a,j+b,k+c)];
    const edge=(a,b,c,p,q,r)=>{const A=v(a,b,c),B=v(p,q,r);if((A<0)!==(B<0)){const t=A/(A-B);ax+=a+(p-a)*t;ay+=b+(q-b)*t;az+=c+(r-c)*t;cnt++}};
    for(let a=0;a<2;a++)for(let b=0;b<2;b++){edge(0,a,b,1,a,b);edge(a,0,b,a,1,b);edge(a,b,0,a,b,1)}
    if(!cnt)continue;
    const x=x0+(i+ax/cnt)*sx,y=y0+(j+ay/cnt)*sy,z=z0+(k+az/cnt)*sz;
    let nx=sdf(x+e,y,z)-sdf(x-e,y,z),ny=sdf(x,y+e,z)-sdf(x,y-e,z),nz=sdf(x,y,z+e)-sdf(x,y,z-e);const l=Math.hypot(nx,ny,nz)||1;
    vi[id(i,j,k)]=pos.length/3;pos.push(x,y,z);nor.push(nx/l,ny/l,nz/l);c.set(color(x,y,z));col.push(c.r,c.g,c.b)}
  const quad=(a,b,c,e,f)=>{if(a<0||b<0||c<0||e<0)return;f?idx.push(a,b,c,a,c,e):idx.push(a,c,b,a,e,c)};
  for(let k=1;k<n;k++)for(let j=1;j<n;j++)for(let i=1;i<n;i++){const s=d[id(i,j,k)]<0;
    if(s!==d[id(i+1,j,k)]<0)quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],s);
    if(s!==d[id(i,j+1,k)]<0)quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],s);
    if(s!==d[id(i,j,k+1)]<0)quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],s)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);return g}
export const ell=(x,y,z,cx,cy,cz,rx,ry,rz)=>{const a=(x-cx)/rx,b=(y-cy)/ry,c=(z-cz)/rz,k0=Math.hypot(a,b,c),k1=Math.hypot(a/rx,b/ry,c/rz);return k1<1e-6?-Math.min(rx,ry,rz):k0*(k0-1)/k1};
export const cap=(x,y,z,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return Math.hypot(px-bx*t,py-by*t,pz-bz*t)-lerp(r1,r2,t)};
export const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
