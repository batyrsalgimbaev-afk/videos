import * as THREE from 'three';
import {RoundedBoxGeometry} from '../lib/RoundedBoxGeometry.js';
import {canvas} from './util.js';
const C={brown:0x6e3520,red:0xa81c1a,white:0xe4ddd2,blue:0x1f5f9f,yellow:0xe0a521,teal:0x2f8f8c};
const V=(x,y,z)=>new THREE.Vector3(x,y,z),UP=V(0,1,0);

// Копит геометрию по материалам и склеивает её: мало draw call'ов — быстро на телефоне
class Batch{
  constructor(){this.b={}}
  add(mat,geo,m,color=0xffffff){const g=geo.index?geo.toNonIndexed():geo.clone();if(m)g.applyMatrix4(m);(this.b[mat]??=[]).push([g,new THREE.Color(color)])}
  build(M,parent){for(const k in this.b){const L=this.b[k];let n=0;for(const[g]of L)n+=g.attributes.position.count;
    const p=new Float32Array(n*3),o=new Float32Array(n*3),u=new Float32Array(n*2),c=new Float32Array(n*3),a=k==='deck'?new Float32Array(n*3):0;let i=0;
    for(const[g,col]of L){const q=g.attributes,m=q.position.count;p.set(q.position.array,i*3);o.set(q.normal.array,i*3);u.set(q.uv.array,i*2);if(a)a.set(q.aP.array,i*3);
      for(let j=0;j<m;j++)c.set([col.r,col.g,col.b],(i+j)*3);i+=m;g.dispose()}
    const G=new THREE.BufferGeometry();const S=(n,v,s)=>G.setAttribute(n,new THREE.BufferAttribute(v,s));S('position',p,3);S('normal',o,3);S('uv',u,2);S('color',c,3);if(a)S('aP',a,3);
    const mesh=new THREE.Mesh(G,M[k]);mesh.receiveShadow=k!=='ao'&&k!=='glow';mesh.castShadow=k!=='ao'&&k!=='glow';if(k==='ao')mesh.renderOrder=1;parent.add(mesh)}}
}
const rbox=(w,h,d,r=.04)=>new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3));
let seed=1;
function deckGeo(w,t,l,along='z'){const g=new THREE.BoxGeometry(w,t,l),p=g.attributes.position,a=new Float32Array(p.count*3),s=seed++;
  for(let i=0;i<p.count;i++){const x=p.getX(i)+w/2,z=p.getZ(i)+l/2;a[i*3]=(along==='z'?x:z)+.0001;a[i*3+1]=along==='z'?z:x;a[i*3+2]=s}
  g.setAttribute('aP',new THREE.BufferAttribute(a,3));return g}

export function buildLevel(scene,M){
  const solids=[],cyls=[],hazards=[],dyn=[],cheeses=[],checks=[],path=[],flags=[];
  let B,F={x:0,z:0,yaw:0};const groups=[];
  const zone=()=>{if(B)done();B=new Batch()};
  const done=()=>{const g=new THREE.Group();B.build(M,g);scene.add(g);groups.push(g)};
  const P=(s,f)=>({x:F.x+Math.cos(F.yaw)*s-Math.sin(F.yaw)*f,z:F.z-Math.sin(F.yaw)*s-Math.cos(F.yaw)*f});
  const mat=(s,y,f,ry=0,rx=0,rz=0,sc)=>{const p=P(s,f);return new THREE.Matrix4().compose(V(p.x,y,p.z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,F.yaw+ry,rz,'YXZ')),sc||V(1,1,1))};
  const local=(x,y,z,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1));
  const solid=(s,y,f,hx,hy,hz,o={})=>{const p=P(s,f),b={x:p.x,y,z:p.z,hx,hy,hz,yaw:F.yaw+(o.yaw||0),slope:o.slope||0,vx:0,vy:0,vz:0,...o.tag};solids.push(b);return b};
  const ao=(s,y,f,w,l,ry=0,m)=>{const g=new THREE.PlaneGeometry(w+.7,l+.7);g.rotateX(-Math.PI/2);B.add('ao',g,(m||mat(s,y+.006,f,ry)))};

  // платформа: доски сверху, тёмная балка снизу, цветная полоса по кромке
  const body=(bt,m,w,l,col,along)=>{const A=(k,g,x,y,z,c)=>bt.add(k,g,m.clone().multiply(local(x,y,z)),c);
    bt.add('deck',deckGeo(w,.14,l,along),m.clone().multiply(local(0,-.07,0)));
    A('beam',new THREE.BoxGeometry(w-.1,.62,l-.1),0,-.45,0,C.brown);
    if(col){A('paint',new THREE.BoxGeometry(w-.7,.24,l-.04),0,-.27,0,col);A('paint',new THREE.BoxGeometry(w-.04,.24,l-.7),0,-.27,0,col)}};
  const plat=(s,f0,f1,w,y,o={})=>{const f=(f0+f1)/2,l=f1-f0;body(B,mat(s,y,f,o.yaw),w,l,o.col,o.along);return solid(s,y-.38,f,w/2,.38,l/2,o)};
  const ramp=(s,f0,f1,w,y0,y1)=>{const f=(f0+f1)/2,l=f1-f0,a=Math.atan2(y1-y0,l),L=Math.hypot(l,y1-y0),m=mat(s,(y0+y1)/2,f,0,a);
    B.add('deck',deckGeo(w,.14,L),m.clone().multiply(local(0,-.07,0)));B.add('beam',new THREE.BoxGeometry(w-.1,.3,L-.02),m.clone().multiply(local(0,-.28,0)),C.brown);
    for(const e of[-1,1])B.add('paint',new THREE.BoxGeometry(.34,.03,L),m.clone().multiply(local(e*(w/2-.17),.012,0)),C.yellow);
    solid(s,(y0+y1)/2-.2,f,w/2,.2,l/2,{slope:Math.tan(a)})};
  const post=new THREE.CylinderGeometry(.065,.08,.82,10),ball=new THREE.SphereGeometry(.095,14,10),ring=new THREE.TorusGeometry(.08,.022,6,14).rotateX(Math.PI/2),base=new THREE.CylinderGeometry(.12,.14,.07,12);
  const fence=(s0,f0,s1,f1,y,ends=3)=>{const L=Math.hypot(s1-s0,f1-f0),n=Math.max(1,Math.round(L/2.3)),at=i=>[s0+(s1-s0)*i/n,f0+(f1-f0)*i/n];
    for(let i=0;i<=n;i++){const[s,f]=at(i);if((i===0&&!(ends&1))||(i===n&&!(ends&2)))continue;
      B.add('beam',post,mat(s,y+.41,f),C.brown);B.add('gold',ball,mat(s,y+.9,f));B.add('gold',ring,mat(s,y+.8,f));B.add('beam',base,mat(s,y+.035,f),C.brown);ao(s,y,f,.05,.05)}
    for(let i=0;i<n;i++){const a=at(i),b=at(i+1),pa=P(...a),pb=P(...b),pts=[];for(let k=0;k<=8;k++){const t=k/8;pts.push(V(pa.x+(pb.x-pa.x)*t,y+.74-Math.sin(t*Math.PI)*.2,pa.z+(pb.z-pa.z)*t))}
      B.add('rope',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),8,.026,5))}
    solid((s0+s1)/2,y+.4,(f0+f1)/2,.07,.4,L/2,{yaw:Math.atan2(-(s1-s0),f1-f0)})};
  const lantern=(s,f,y)=>{B.add('beam',new THREE.CylinderGeometry(.075,.11,2.3,10),mat(s,y+1.15,f),C.brown);B.add('gold',new THREE.CylinderGeometry(.15,.1,.12,12),mat(s,y+2.34,f));
    B.add('glow',new THREE.SphereGeometry(.12,14,10).scale(1,1.4,1),mat(s,y+2.55,f));B.add('gold',new THREE.ConeGeometry(.17,.16,12),mat(s,y+2.78,f));ao(s,y,f,.1,.1);const p=P(s,f);cyls.push({...p,r:.12,y0:y,y1:y+2.7})};
  const barrier=(s,f,w,n,col,y)=>{const ph=n===1?.36:.31,h=ph*n;
    for(let i=0;i<n;i++)B.add('paint',rbox(w-.5,ph-.012,.42,.035),mat(s,y+ph*(i+.5),f),i%2?C.white:col);
    for(const e of[-1,1]){B.add('beam',rbox(.44,h+.1,.56,.05),mat(s+e*(w/2-.12),y+h/2+.03,f),C.brown);
      for(const z of[-.29,.29])for(const k of(n>1?[.22,.78]:[.5]))B.add('gold',new THREE.SphereGeometry(.05,10,8),mat(s+e*(w/2-.12),y+h*k,f+z))}
    ao(s,y,f,w,.6);solid(s,y+h/2,f,w/2+.05,h/2,.24)};
  const boll=[['brown',[[0,0],[.36,0],[.37,.05],[.36,.13],[.3,.17],[.29,.2]]],['red',[[.29,.19],[.262,.55]]],['white',[[.262,.55],[.235,.84]]],['red',[[.235,.84],[.205,1.2],[0,1.2]]]].map(([c,p])=>[c,new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),28)]);
  const bs=new THREE.SphereGeometry(.31,28,20),br=new THREE.TorusGeometry(.215,.045,10,28).rotateX(Math.PI/2);
  const bollard=(s,f,y)=>{for(const[c,g]of boll)B.add('solid',g,mat(s,y,f),C[c]);B.add('solid',bs,mat(s,y+1.5,f),C.red);B.add('gold',br,mat(s,y+1.21,f));ao(s,y,f,.6,.6);cyls.push({...P(s,f),r:.34,y0:y,y1:y+1.75})};
  const crate=(s,f,y,k='M',sz=1.1,ry=0,col=true)=>{B.add('crate'+k,rbox(sz,sz,sz,.05),mat(s,y+sz/2,f,ry));if(col){ao(s,y,f,sz,sz,ry);solid(s,y+sz/2,f,sz/2,sz/2,sz/2,{yaw:ry})}};
  const arch=(s,f,y,w,text,bg)=>{for(const e of[-1,1]){for(let i=0;i<7;i++)B.add('solid',new THREE.CylinderGeometry(.2,.2,.5,20),mat(s+e*w/2,y+.25+i*.5,f),i%2?C.white:C.red);
      B.add('beam',new THREE.CylinderGeometry(.3,.36,.18,20),mat(s+e*w/2,y+.09,f),C.brown);B.add('gold',new THREE.SphereGeometry(.26,20,14),mat(s+e*w/2,y+3.72,f));ao(s+e*w/2,y,f,.6,.6);cyls.push({...P(s+e*w/2,f),r:.24,y0:y,y1:y+4})}
    const t=canvas(1024,150,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle='#f3e6c8';g.fillRect(0,8,W,5);g.fillRect(0,H-13,W,5);g.font='900 92px Rubik,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,H/2+5)});
    const m=new THREE.Mesh(rbox(w+.1,w*.146,.12,.03),[0,1,2,3,4,5].map(i=>new THREE.MeshStandardMaterial(i>3?{map:t,roughness:.6}:{color:bg,roughness:.6})));m.applyMatrix4(mat(s,y+3.05,f));m.castShadow=true;scene.add(m)};
  const cz=(s,f,y)=>cheeses.push({...P(s,f),y,got:false});
  const line=(s,f0,f1,n,y)=>{for(let i=0;i<n;i++)cz(s,f0+(f1-f0)*i/Math.max(1,n-1),y)};
  const arc=(s,f0,f1,n,y,h)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;cz(s,f0+(f1-f0)*t,y+Math.sin(t*Math.PI)*h)}};
  const wp=(s,f,hop=0,o={})=>path.push({...P(s,f),hop,...o});
  const check=(s,f,y,w,yaw=F.yaw)=>{const p=P(s,f),c={...p,y,yaw,fyaw:F.yaw,w:w/2+.5,i:checks.length,on:false,flags:[]};checks.push(c);
    for(const e of[-1,1]){B.add('beam',new THREE.CylinderGeometry(.06,.08,2.6,10),mat(s+e*w/2,y+1.3,f),C.brown);B.add('gold',ball,mat(s+e*w/2,y+2.66,f));B.add('beam',base,mat(s+e*w/2,y+.035,f),C.brown);ao(s+e*w/2,y,f,.1,.1);cyls.push({...P(s+e*w/2,f),r:.1,y0:y,y1:y+2.6});
      const g=new THREE.PlaneGeometry(.95,.6,8,1).translate(.5,0,0),m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:C.white,side:2,roughness:.8}));m.castShadow=true;m.applyMatrix4(mat(s+e*w/2,y+2.25,f,e>0?0:Math.PI));scene.add(m);c.flags.push(m);flags.push(m)}};
  const mover=(s,f,w,l,y,col,fn)=>{const b=new Batch();body(b,new THREE.Matrix4(),w,l,col);const g=new THREE.Group();b.build(M,g);scene.add(g);const o=solid(s,y-.38,f,w/2,.38,l/2),b0={x:o.x,y:o.y,z:o.z},yaw=F.yaw;g.rotation.y=yaw;
    const R=[Math.cos(yaw),-Math.sin(yaw)],W=[-Math.sin(yaw),-Math.cos(yaw)];
    dyn.push((t,dt)=>{const[a,c,h]=fn(t),nx=b0.x+R[0]*a+W[0]*c,ny=b0.y+(h||0),nz=b0.z+R[1]*a+W[1]*c;if(dt>0){o.vx=(nx-o.x)/dt;o.vy=(ny-o.y)/dt;o.vz=(nz-o.z)/dt}o.x=nx;o.y=ny;o.z=nz;g.position.set(nx,ny+.38,nz)});return o};
  const sweeper=(s,f,y,L,sp,ph=0)=>{const b=new Batch(),I=new THREE.Matrix4();for(let i=0;i<8;i++){const x=-L+(i+.5)*L/4;b.add('paint',rbox(L/4-.01,.3,.3,.05),local(x,.42,0),i%2?C.white:C.red)}
    for(const e of[-1,1])b.add('solid',new THREE.SphereGeometry(.27,20,14),local(e*L,.42,0),C.red);b.add('solid',new THREE.CylinderGeometry(.34,.42,.75,24),local(0,.375,0),C.brown);b.add('gold',new THREE.SphereGeometry(.3,20,12),local(0,.8,0));
    const g=new THREE.Group();b.build(M,g);const p=P(s,f);g.position.set(p.x,y,p.z);scene.add(g);cyls.push({...p,r:.45,y0:y,y1:y+1});
    const h={type:'arm',...p,y0:y+.25,y1:y+.62,L:L+.15,yaw:0,sp};hazards.push(h);dyn.push(t=>{h.yaw=ph+t*sp;g.rotation.y=h.yaw})};
  const pendulum=(s,f,y,ph,w)=>{for(const e of[-1,1]){B.add('beam',new THREE.CylinderGeometry(.13,.17,6.4,14),mat(s+e*w/2,y+2.6,f),C.brown);B.add('gold',new THREE.SphereGeometry(.2,14,10),mat(s+e*w/2,y+5.9,f));B.add('beam',rbox(.8,.4,.8),mat(s+e*(w/2-.1),y-.5,f),C.brown);cyls.push({...P(s+e*w/2,f),r:.2,y0:y-1,y1:y+6})}
    B.add('beam',rbox(w+.5,.28,.28),mat(s,y+5.55,f),C.brown);
    const b=new Batch();b.add('rope',new THREE.CylinderGeometry(.05,.05,3.8,8),local(0,-1.9,0));b.add('solid',new THREE.SphereGeometry(.78,32,24),local(0,-4.5,0),C.red);b.add('solid',new THREE.TorusGeometry(.76,.09,10,36).rotateX(Math.PI/2),local(0,-4.5,0),C.white);b.add('gold',new THREE.CylinderGeometry(.2,.3,.2,16),local(0,-3.75,0));
    const g=new THREE.Group(),i=new THREE.Group();g.add(i);b.build(M,i);const p=P(s,f),yaw=F.yaw;g.position.set(p.x,y+5.5,p.z);g.rotation.y=yaw;scene.add(g);
    const h={type:'ball',x:p.x,y:0,z:p.z,r:.8,vx:0,vz:0};hazards.push(h);dyn.push((t,dt)=>{const a=Math.sin(t*1.75+ph)*.82;i.rotation.z=a;const sd=Math.sin(a)*4.5,nx=p.x+Math.cos(yaw)*sd,nz=p.z-Math.sin(yaw)*sd;if(dt>0){h.vx=(nx-h.x)/dt;h.vz=(nz-h.z)/dt}h.x=nx;h.z=nz;h.y=y+5.5-Math.cos(a)*4.5})};
  const pad=(s,f,y,power)=>{B.add('solid',new THREE.CylinderGeometry(.95,1.05,.16,32),mat(s,y+.08,f),C.red);B.add('solid',new THREE.CylinderGeometry(.74,.74,.06,32),mat(s,y+.18,f),C.white);B.add('gold',new THREE.CylinderGeometry(.42,.42,.08,28),mat(s,y+.19,f));ao(s,y,f,2,2);hazards.push({type:'pad',...P(s,f),r:1.05,y,power})};

  // ───── Зона 1: большая палуба, как в видео ─────
  zone();
  plat(0,-9,25,20,0,{col:C.blue});plat(0,25,50,20,0,{col:C.blue,along:'x'});
  arch(0,4.5,0,7,'СТАРТ','#2f7f7c');
  fence(-9.75,-8.7,9.75,-8.7,0);fence(-9.75,-8.7,-9.75,49.7,0,2);fence(9.75,-8.7,9.75,49.7,0,2);fence(-9.75,49.7,-3.3,49.7,0,2);fence(3.3,49.7,9.75,49.7,0,1);
  for(const[s,f]of[[-2,11],[2,14.5],[-2,18],[2,21.5],[-6.5,14],[6.5,18]])bollard(s,f,0);
  crate(-7.8,24,0);crate(-6.6,24.1,0,'C');crate(-7.2,24.05,1.1,'M',1.1,.2);crate(7.8,9,0,'C',1.3,.3);crate(7.9,31,0,'M');crate(7.9,32.2,0,'C');crate(7.9,31.6,1.1,'C',1.1,-.15);crate(-8,36,0,'C',1.3,.2);crate(8,-5,0,'M',1.3,-.3);crate(-8,-4,0,'C',1.1,.4);
  barrier(0,27.5,8,1,C.yellow,0);barrier(0,34.5,7,3,C.blue,0);barrier(0,42.5,6.4,5,C.red,0);
  for(const[f,w]of[[27.5,8],[34.5,7],[42.5,6.4]]){fence(-9.75,f,-w/2-.35,f,0,2);fence(w/2+.35,f,9.75,f,0,1)}
  cz(0,11,.9);cz(0,14.5,.9);cz(0,18,.9);cz(0,21.5,.9);arc(0,26,29,1,.9,.7);arc(0,32.5,36.5,3,1,1.1);arc(0,40,45,3,1.5,1.4);
  ramp(0,49.95,58,6,0,1.2);plat(0,57.95,69,14,1.2,{col:C.red});line(0,52,56,3,1.4);
  fence(-6.75,58.3,-6.75,68.7,1.2);fence(6.75,58.3,6.75,68.7,1.2);fence(-6.75,58.3,-3.3,58.3,1.2,2);fence(3.3,58.3,6.75,58.3,1.2,1);
  plat(0,72.2,79,9,1.2,{col:C.yellow});plat(0,82.4,88.6,8,1.5,{col:C.blue});plat(0,92.4,98.2,7,1.8,{col:C.red});
  arc(0,68.5,72.8,3,2,1);arc(0,78.5,83,3,2.2,1);arc(0,88,93,3,2.5,1.1);arc(0,97.8,103,3,2.7,1.1);
  wp(-0,8);wp(0,24.6,.25);wp(0,31.2,.55);wp(0,38.6,1);wp(0,60);wp(0,68.3,.45);wp(0,78.3,.5);wp(0,87.9,.55);wp(0,97.5,.55);
  zone();
  plat(0,102.2,122,18,1.8,{col:C.blue});check(0,105,1.8,8);
  fence(-8.75,102.5,-8.75,121.7,1.8);fence(-8.75,121.7,8.75,121.7,1.8,2);fence(8.75,121.7,8.75,117.4,1.8,2);fence(8.75,110.6,8.75,102.5,1.8);
  lantern(-8.2,121.2,1.8);lantern(8.2,121.2,1.8);lantern(-8.2,103,1.8);lantern(8.2,103,1.8);crate(-6.5,118.5,1.8,'M',1.3,.2);crate(-6.7,117,1.8,'C',1.1);crate(6,104.5,1.8,'M',1.1,.1);
  line(2,112,112,1,2.6);wp(0,111);wp(4,114);
  // ───── Зона 2: лестница на кубиках, движущиеся платформы ─────
  Object.assign(F,{...P(9,114),yaw:-Math.PI/2});
  [[2.6,8.4,2.5],[10.8,16.4,3.2],[18.8,24.4,3.9]].forEach(([a,b,y],i)=>{plat(0,a,b,6,y,{col:[C.red,C.yellow,C.blue][i]});for(const s of[-2,-.75,.5,1.75])crate(s+.1,(a+b)/2-2,y-1.96,i%2?'C':'M',1.2,0,false),crate(s+.1,(a+b)/2+2,y-1.96,i%2?'M':'C',1.2,0,false);arc(0,a-3,a+.8,2,y+.4,.9)});
  plat(0,26.8,40,12,4.6,{col:C.red,along:'x'});check(0,29,4.6,7);fence(-5.75,27.1,-5.75,39.7,4.6);fence(5.75,27.1,5.75,39.7,4.6);
  crate(-4.6,38.5,4.6,'M');crate(4.6,38.5,4.6,'C');lantern(-5.2,27.6,4.6);lantern(5.2,27.6,4.6);bollard(-2.1,34,4.6);bollard(2.1,34,4.6);
  mover(0,46,5.5,5,4.6,C.yellow,t=>[Math.sin(t*.9)*1.7,0]);mover(0,54.3,5.5,5,4.6,C.blue,t=>[-Math.sin(t*1.05+.6)*1.8,0]);cz(0,46,5.5);cz(0,54.3,5.5);
  plat(0,59.8,71,11,4.6,{col:C.red});fence(-5.25,60.1,-5.25,62.2,4.6);fence(-5.25,68.6,-5.25,70.7,4.6);fence(-5.25,70.7,5.25,70.7,4.6,2);fence(5.25,70.7,5.25,60.1,4.6,2);lantern(4.8,70.2,4.6);
  wp(-0,-.8,.5);wp(0,7.6,.5);wp(0,15.6,.5);wp(0,23.6,.5);wp(0,39.2,.6,{mov:1});wp(0,47.6,.6,{mov:2});wp(0,56,.55,{});wp(0,64);
  // ───── Зона 3: узкие балки и вертушки ─────
  zone();
  Object.assign(F,{...P(-5.5,65.4),yaw:0});
  plat(0,.05,14,1.8,4.6,{col:C.yellow});plat(0,14,19,5,4.6,{col:C.blue});
  {const dx=5,df=12,a=Math.atan2(dx,df),L=Math.hypot(dx,df);plat(dx/2,25-L/2,25+L/2,1.8,4.55,{yaw:-a,col:C.red})}
  line(0,3,12,3,5.4);line(1.2,22,22,1,5.35);line(3.7,28,28,1,5.35);
  plat(5,30.6,50,15,4.6,{col:C.blue,along:'x'});check(5,32.5,4.6,7);sweeper(5,38,4.6,4.6,1.15);sweeper(5,45.2,4.6,4.6,-1.4,1);
  fence(-2.25,31,-2.25,49.7,4.6);fence(12.25,31,12.25,49.7,4.6);fence(-2.25,49.7,2.2,49.7,4.6,2);fence(7.8,49.7,12.25,49.7,4.6,1);fence(-2.25,31,2,31,4.6,2);lantern(11.6,49,4.6);lantern(-1.6,49,4.6);
  for(const[s,f]of[[2,38],[8,38],[2,45.2],[8,45.2]])cz(s,f,5.6);
  wp(0,1);wp(0,16);wp(.4,19);wp(4.7,30.4);wp(5,33.5);wp(9.4,36);wp(9.8,41);wp(9.8,47);wp(5,49);
  // ───── Зона 4: маятники, батут, большой спуск ─────
  zone();
  plat(5,50,79,4.4,4.6,{col:C.yellow});pendulum(5,56,4.6,0,7.4);pendulum(5,63.5,4.6,1.6,7.4);pendulum(5,71,4.6,3.1,7.4);cz(5,59.8,5.4);cz(5,67.2,5.4);
  plat(5,79,89,11,4.6,{col:C.red,along:'x'});check(5,81,4.6,7);fence(-.25,79.3,-.25,88.7,4.6);fence(10.25,79.3,10.25,88.7,4.6);pad(5,87,4.6,15.5);arc(5,88,93,3,8,1.5);
  plat(5,91.6,102,9,8.6,{col:C.blue});fence(.75,91.9,.75,101.7,8.6);fence(9.25,91.9,9.25,101.7,8.6);lantern(1.2,101.3,8.6);lantern(8.8,101.3,8.6);
  ramp(5,101.95,128,6,8.6,1.6);ramp(5,127.95,132,6,1.6,2.7);line(5,106,126,6,0);for(let i=0;i<6;i++){const c=cheeses[cheeses.length-6+i];c.y=8.6-7*((106+i*4-101.95)/26.05)+.95}arc(5,132.5,139,3,3.8,.8);
  wp(5,53,0,{pend:0});wp(5,60);wp(5,67.4);wp(5,76);wp(5,87);wp(5,97);wp(5,131.4,.3);
  zone();
  plat(5,138.6,172,20,1,{col:C.red});fence(-4.75,139,-4.75,171.7,1);fence(14.75,139,14.75,171.7,1);fence(-4.75,171.7,14.75,171.7,1,0);
  arch(5,149,1,8,'ФИНИШ','#a5251f');for(const s of[-4.2,14.2])for(const f of[139.6,171.1])lantern(s,f,1);for(const s of[-1,11])for(const f of[145,153,159])bollard(s,f,1);
  crate(-3,163,1,'M',1.3,.2);crate(-3.1,161.5,1,'C');crate(13,163,1,'C',1.3,-.2);
  B.add('solid',new THREE.CylinderGeometry(2.4,2.6,.5,40),mat(5,1.25,166.5),C.red);B.add('solid',new THREE.CylinderGeometry(1.9,2.1,.5,40),mat(5,1.75,166.5),C.white);ao(5,1,166.5,5,5);cyls.push({...P(5,166.5),r:2.6,y0:1,y1:6});
  const trophy={...P(5,166.5),y:2};const finish={...P(5,152.5),y:1,w:4.2,yaw:F.yaw};wp(5,142);wp(5,157);
  done();
  const start={x:0,y:0,z:0,yaw:0};
  return{solids,cyls,hazards,dyn,cheeses,checks,path,flags,finish,trophy,start,groups}}
