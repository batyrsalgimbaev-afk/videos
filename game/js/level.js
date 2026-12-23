import * as THREE from 'three';
import {RoundedBoxGeometry} from '../lib/RoundedBoxGeometry.js';
import {canvas} from './util.js';
const C={brown:0x3d1c14,red:0x7a2f5c,white:0xeadcc4,blue:0x16706c,yellow:0xe08a2c,teal:0x16807c};
const V=(x,y,z)=>new THREE.Vector3(x,y,z),UP=V(0,1,0);

// Копит геометрию по материалам и склеивает её: мало draw call'ов — быстро на телефоне
export class Batch{
  constructor(){this.b={}}
  add(mat,geo,m,color=0xffffff){const g=geo.index?geo.toNonIndexed():geo.clone();if(m)g.applyMatrix4(m);(this.b[mat]??=[]).push([g,new THREE.Color(color)])}
  build(M,parent){for(const k in this.b){const L=this.b[k];let n=0;for(const[g]of L)n+=g.attributes.position.count;
    const p=new Float32Array(n*3),o=new Float32Array(n*3),u=new Float32Array(n*2),c=new Float32Array(n*3),a=k==='deck'?new Float32Array(n*3):0;let i=0;
    for(const[g,col]of L){const q=g.attributes,m=q.position.count;p.set(q.position.array,i*3);o.set(q.normal.array,i*3);u.set(q.uv.array,i*2);if(a)a.set(q.aP.array,i*3);
      for(let j=0;j<m;j++)c.set([col.r,col.g,col.b],(i+j)*3);i+=m;g.dispose()}
    const G=new THREE.BufferGeometry();const S=(n,v,s)=>G.setAttribute(n,new THREE.BufferAttribute(v,s));S('position',p,3);S('normal',o,3);S('uv',u,2);S('color',c,3);if(a)S('aP',a,3);
    const mesh=new THREE.Mesh(G,M[k]);mesh.receiveShadow=k!=='ao'&&k!=='glow';mesh.castShadow=k!=='ao'&&k!=='glow';if(k==='ao')mesh.renderOrder=1;parent.add(mesh)}}
}
export const rbox=(w,h,d,r=.04)=>new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3));
let seed=1;
function deckGeo(w,t,l,along='z'){const g=new THREE.BoxGeometry(w,t,l),p=g.attributes.position,a=new Float32Array(p.count*3),s=seed++;
  for(let i=0;i<p.count;i++){const x=p.getX(i)+w/2,z=p.getZ(i)+l/2;a[i*3]=(along==='z'?x:z)+.0001;a[i*3+1]=along==='z'?z:x;a[i*3+2]=s}
  g.setAttribute('aP',new THREE.BufferAttribute(a,3));return g}

export function buildLevel(scene,M){
  const props=[],bridges=[],seesaws=[],floats=[],bulbs=[],solids=[],cyls=[],hazards=[],dyn=[],cheeses=[],checks=[],path=[],flags=[];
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
    for(let i=0;i<n;i++){const a=at(i),b=at(i+1),pa=P(...a),pb=P(...b),pts=[];for(let k=0;k<=8;k++){const t=k/8;const q=V(pa.x+(pb.x-pa.x)*t,y+.74-Math.sin(t*Math.PI)*.2,pa.z+(pb.z-pa.z)*t);pts.push(q);if(k===3||k===5)bulbs.push(q.clone().setY(q.y-.07))}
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
  const arch=(s,f,y,w,text,bg)=>{for(const e of[-1,1]){for(let i=0;i<7;i++)B.add('solid',new THREE.CylinderGeometry(.2,.2,.5,20),mat(s+e*w/2,y+.25+i*.5,f),i%2?C.white:C.blue);
      B.add('beam',new THREE.CylinderGeometry(.3,.36,.18,20),mat(s+e*w/2,y+.09,f),C.brown);B.add('gold',new THREE.SphereGeometry(.26,20,14),mat(s+e*w/2,y+3.72,f));ao(s+e*w/2,y,f,.6,.6);cyls.push({...P(s+e*w/2,f),r:.24,y0:y,y1:y+4})}
    const t=canvas(1024,150,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle='#f3e6c8';g.fillRect(0,8,W,5);g.fillRect(0,H-13,W,5);g.font='900 92px Rubik,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,H/2+5)});
    const m=new THREE.Mesh(rbox(w+.1,w*.146,.12,.03),[0,1,2,3,4,5].map(i=>new THREE.MeshStandardMaterial(i>3?{map:t,roughness:.6,emissiveMap:t,emissive:0xffb070,emissiveIntensity:.35}:{color:bg,roughness:.6})));m.applyMatrix4(mat(s,y+3.05,f));m.castShadow=true;scene.add(m)};
  const cz=(s,f,y)=>cheeses.push({...P(s,f),y,got:false});
  const line=(s,f0,f1,n,y)=>{for(let i=0;i<n;i++)cz(s,f0+(f1-f0)*i/Math.max(1,n-1),y)};
  const arc=(s,f0,f1,n,y,h)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;cz(s,f0+(f1-f0)*t,y+Math.sin(t*Math.PI)*h)}};
  const wp=(s,f,hop=0,o={})=>path.push({...P(s,f),yaw:F.yaw,hop,...o});
  const check=(s,f,y,w,yaw=F.yaw)=>{const p=P(s,f),c={...p,y,yaw,fyaw:F.yaw,w:w/2+.5,i:checks.length,on:false,flags:[]};checks.push(c);
    for(const e of[-1,1]){B.add('beam',new THREE.CylinderGeometry(.06,.08,2.6,10),mat(s+e*w/2,y+1.3,f),C.brown);B.add('gold',ball,mat(s+e*w/2,y+2.66,f));B.add('beam',base,mat(s+e*w/2,y+.035,f),C.brown);ao(s+e*w/2,y,f,.1,.1);cyls.push({...P(s+e*w/2,f),r:.1,y0:y,y1:y+2.6});
      const g=new THREE.PlaneGeometry(.95,.6,8,1).translate(.5,0,0),m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:C.white,side:2,roughness:.8}));m.castShadow=true;m.applyMatrix4(mat(s+e*w/2,y+2.25,f,e>0?0:Math.PI));scene.add(m);c.flags.push(m);flags.push(m)}};
  const mover=(s,f,w,l,y,col,fn)=>{const b=new Batch();body(b,new THREE.Matrix4(),w,l,col);const g=new THREE.Group();b.build(M,g);scene.add(g);const o=solid(s,y-.38,f,w/2,.38,l/2),b0={x:o.x,y:o.y,z:o.z},yaw=F.yaw;g.rotation.y=yaw;
    const R=[Math.cos(yaw),-Math.sin(yaw)],W=[-Math.sin(yaw),-Math.cos(yaw)];
    dyn.push((t,dt)=>{const[a,c,h]=fn(t),nx=b0.x+R[0]*a+W[0]*c,ny=b0.y+(h||0),nz=b0.z+R[1]*a+W[1]*c;if(dt>0){o.vx=(nx-o.x)/dt;o.vy=(ny-o.y)/dt;o.vz=(nz-o.z)/dt}o.x=nx;o.y=ny;o.z=nz;g.position.set(nx,ny+.38,nz)});o.dynamic=true;o.mesh=g;g.rotation.order='YXZ';g.position.set(o.x,o.y+.38,o.z);return o};
  const sweeper=(s,f,y,L,sp,ph=0)=>{const b=new Batch(),I=new THREE.Matrix4();for(let i=0;i<8;i++){const x=-L+(i+.5)*L/4;b.add('paint',rbox(L/4-.01,.3,.3,.05),local(x,.42,0),i%2?C.white:C.red)}
    for(const e of[-1,1])b.add('solid',new THREE.SphereGeometry(.27,20,14),local(e*L,.42,0),C.red);b.add('solid',new THREE.CylinderGeometry(.34,.42,.75,24),local(0,.375,0),C.brown);b.add('gold',new THREE.SphereGeometry(.3,20,12),local(0,.8,0));
    const g=new THREE.Group();b.build(M,g);const p=P(s,f);g.position.set(p.x,y,p.z);scene.add(g);cyls.push({...p,r:.45,y0:y,y1:y+1});
    const h={type:'arm',...p,y0:y+.25,y1:y+.62,L:L+.15,yaw:0,sp};hazards.push(h);dyn.push(t=>{h.yaw=ph+t*sp;g.rotation.y=h.yaw})};
  const pendulum=(s,f,y,ph,w)=>{for(const e of[-1,1]){B.add('beam',new THREE.CylinderGeometry(.13,.17,6.4,14),mat(s+e*w/2,y+2.6,f),C.brown);B.add('gold',new THREE.SphereGeometry(.2,14,10),mat(s+e*w/2,y+5.9,f));B.add('beam',rbox(.8,.4,.8),mat(s+e*(w/2-.1),y-.5,f),C.brown);cyls.push({...P(s+e*w/2,f),r:.2,y0:y-1,y1:y+6})}
    B.add('beam',rbox(w+.5,.28,.28),mat(s,y+5.55,f),C.brown);
    const b=new Batch();b.add('rope',new THREE.CylinderGeometry(.05,.05,3.6,8),local(0,-1.8,0));b.add('gold',new THREE.LatheGeometry([[0,.95],[.16,.95],[.3,.86],[.42,.6],[.47,.2],[.56,-.2],[.78,-.52],[.84,-.66],[.78,-.7],[.66,-.6],[0,-.5]].map(p=>new THREE.Vector2(...p)).reverse(),40),local(0,-4.5,0));b.add('solid',new THREE.TorusGeometry(.6,.05,10,40).rotateX(Math.PI/2),local(0,-4.72,0),C.red);b.add('solid',new THREE.SphereGeometry(.2,20,14),local(0,-5.2,0),C.brown);
    const g=new THREE.Group(),i=new THREE.Group();g.add(i);b.build(M,i);const p=P(s,f),yaw=F.yaw;g.position.set(p.x,y+5.5,p.z);g.rotation.y=yaw;scene.add(g);
    const h={type:'ball',x:p.x,y:0,z:p.z,r:.8,vx:0,vz:0};hazards.push(h);dyn.push((t,dt)=>{const a=Math.sin(t*1.75+ph)*.82;i.rotation.z=a;const sd=Math.sin(a)*4.5,nx=p.x+Math.cos(yaw)*sd,nz=p.z-Math.sin(yaw)*sd;if(dt>0){h.vx=(nx-h.x)/dt;h.vz=(nz-h.z)/dt}h.x=nx;h.z=nz;h.y=y+5.5-Math.cos(a)*4.5})};
  // ── физические объекты
  const prop=(kind,s,y,f,ry=0,o={})=>{const p=P(s,f);const r={kind,x:p.x,y,z:p.z,yaw:F.yaw+ry,...o};props.push(r);return r};
  const pins=(s,f,y,rows=4)=>{for(let r=0;r<rows;r++)for(let i=0;i<=r;i++)prop('pin',s+(i-r/2)*.86,y+.62,f+r*.8)};
  const pyramid=(s,f,y,n=3)=>{for(let r=0;r<n;r++)for(let i=0;i<n-r;i++)prop((i+r)%2?'crateC':'crateM',s+(i-(n-r-1)/2)*1.04,y+.5+r*1.001,f,0)};
  const smash=(s,f,w,n,cols,y)=>{const o=solid(s,y+n*.17,f,w/2,n*.17,.12);o.smash=[];o.dynamic=true;for(let i=0;i<n;i++)for(let k=0;k<3;k++)o.smash.push(prop('plank',s+(k-1)*w/3,y+.17+i*.34,f,0,{fixed:true,sx:w/3-.02,color:cols[(i+k)%cols.length]}));
    for(const e of[-1,1]){B.add('beam',rbox(.3,n*.34+.3,.4,.05),mat(s+e*(w/2+.17),y+n*.17+.1,f),C.brown);B.add('gold',new THREE.SphereGeometry(.13,16,12),mat(s+e*(w/2+.17),y+n*.34+.36,f));cyls.push({...P(s+e*(w/2+.17),f),r:.2,y0:y,y1:y+n*.34+.3})}ao(s,y,f,w,.4)};
  const floater=(s,f0,f1,w,y,col)=>{const o=mover(s,(f0+f1)/2,w,f1-f0,y,col,()=>[0,0]);dyn.pop();const g=o.mesh;Object.assign(o,{float:1,by:o.y,oy:0,ovy:0,tx:0,tz:0,vtx:0,vtz:0,ph:floats.length*1.7});floats.push(o);return o};
  const bridge=(f0,n,w,y,sag)=>{const br={n,off:new Float32Array(n),vel:new Float32Array(n),solids:[],yaw:F.yaw,sag,y,w,len:1};for(let i=0;i<n;i++){const t=(i+.5)/n,o=solid(0,y-.06-sag*4*t*(1-t),f0+i+.5,w/2,.06,.505);o.dynamic=true;o.by=o.y;o.bridge=br;o.bi=i;br.solids.push(o)}
    for(const f of[f0-.15,f0+n+.15])for(const e of[-1,1]){B.add('beam',new THREE.CylinderGeometry(.11,.14,1.35,12),mat(e*(w/2+.12),y+.6,f),C.brown);B.add('gold',ball,mat(e*(w/2+.12),y+1.32,f));}bridges.push(br)};
  const seesaw=(s,f,y,half,w)=>{const o=solid(s,y-.09,f,w/2,.09,half);o.dynamic=true;o.float=0;const b=new Batch();b.add('deck',deckGeo(w,.18,half*2),local(0,0,0));for(const e of[-1,1])b.add('paint',rbox(.16,.24,half*2,.04),local(e*(w/2-.02),0,0),C.yellow);b.add('gold',new THREE.CylinderGeometry(.16,.16,w+.7,20).rotateZ(Math.PI/2),local(0,-.12,0));const g=new THREE.Group();b.build(M,g);const p=P(s,f);g.position.set(p.x,y-.09,p.z);g.rotation.order='YXZ';g.rotation.y=F.yaw;scene.add(g);
    for(const e of[-1,1])B.add('beam',rbox(.3,2.2,.7,.06),mat(s+e*(w/2+.28),y-1.1,f),C.brown);Object.assign(o,{mesh:g,a:.17,va:0,max:.17,half});seesaws.push(o)};
  const foes=[],targets=[];let gate=null;
  const foe=(s,f,y,hw,hl,o={})=>foes.push({...P(s,f),y,yaw:F.yaw,hw,hl,...o}),target=(s,f,y)=>targets.push({...P(s,f),y});
  const pad=(s,f,y,power)=>{B.add('solid',new THREE.CylinderGeometry(.95,1.05,.16,32),mat(s,y+.08,f),C.red);B.add('solid',new THREE.CylinderGeometry(.74,.74,.06,32),mat(s,y+.18,f),C.white);B.add('gold',new THREE.CylinderGeometry(.42,.42,.08,28),mat(s,y+.19,f));ao(s,y,f,2,2);hazards.push({type:'pad',...P(s,f),r:1.05,y,power})};

  // ───── 1. Закатная пристань: кегли, домино, ломаемый забор ─────
  zone();
  plat(0,-10,36,22,0,{col:C.blue,along:'x'});arch(0,5,0,7.6,'ПОЕХАЛИ','#15605e');
  fence(-10.75,-9.7,10.75,-9.7,0);fence(-10.75,-9.7,-10.75,35.7,0,2);fence(10.75,-9.7,10.75,35.7,0,2);fence(-10.75,35.7,-3.4,35.7,0,2);fence(3.4,35.7,10.75,35.7,0,1);
  for(const[s,f]of[[-10.2,1],[10.2,1],[-10.2,20],[10.2,20]])lantern(s,f,0);
  pins(0,14.5,0,4);pyramid(6.4,17,0,4);pyramid(-7.4,26,0,3);prop('ball',-5.5,.85,9);prop('ball',7.6,.85,8);prop('ball',4.6,.85,30);
  for(let i=0;i<13;i++){const a=i/12*2.6-.5;prop('domino',-6.2+Math.cos(a)*2.6,.65,15+i*.02+Math.sin(a)*3.1,Math.PI/2-a+Math.PI/2)}
  for(const[s,f]of[[-8.8,31],[-7.8,31.4],[-8.4,32.2],[8.8,25],[8.9,26.2],[8,25.6]])prop('barrel',s,.55,f);
  smash(0,24,6,3,[C.yellow,C.white,C.teal],0);fence(-10.75,24,-3.6,24,0,2);fence(3.6,24,10.75,24,0,1);
  cz(0,9,.9);line(0,11.5,20,3,.9);arc(0,22,26,3,1.3,1.1);line(0,29,34,3,.9);
  ramp(0,35.95,43,6,0,1.5);plat(0,42.95,52,13,1.5,{col:C.red});fence(-6.25,43.3,-6.25,51.7,1.5);fence(6.25,43.3,6.25,51.7,1.5);fence(-6.25,43.3,-3.3,43.3,1.5,2);fence(3.3,43.3,6.25,43.3,1.5,1);pyramid(-4.4,48,1.5,2);prop('barrel',4.6,2.05,47);
  foe(-3,30,0,2.5,2.5);foe(4,31,0,2,2.5);foe(3,48.5,1.5,1.6,1.6);target(-5,57,4.6);target(6,66,5.2);target(-5.5,74,5.8);
  floater(0,55,60.5,7,1.7,C.yellow);floater(1,63.6,69,6.5,2.3,C.teal);floater(-.4,72.2,77.6,6.5,2.9,C.red);
  arc(0,51.5,55.6,3,2.4,1);arc(.8,60,64.2,3,2.6,1.1);arc(.4,68.5,72.8,3,3.2,1.1);arc(-.4,77,81.2,3,3.6,1);
  wp(0,10);wp(0,21);wp(0,30);wp(0,47);wp(0,51.2,.5);wp(0,59.6,.5);wp(.8,68,.55);wp(-.3,76.8,.55);
  zone();
  plat(0,80.8,95,17,3,{col:C.blue});check(0,82.5,3,8);fence(-8.25,81.1,-8.25,94.7,3);fence(8.25,81.1,8.25,94.7,3);fence(2.6,94.7,8.25,94.7,3,1);for(const s of[-7.8,7.8])lantern(s,81.6,3);
  pyramid(5.4,90,3,3);prop('ball',-6,3.85,86);prop('barrel',-6.6,3.55,90);wp(0,86);wp(0,94.2);
  foe(-2,89,3,2,2);foe(1.5,91.5,3,2,1.5);
  // ───── 2. Живой верёвочный мост, качели, паромы ─────
  // «Углы»: соседние площадки сбоку — наклонись и прыгни вбок
  Object.assign(F,P(0,94));checks[checks.length-1].tip='Наклонись и прыгни вбок!';
  {const y=3,Z=[[0,2.4,10.8,0],[6.9,7.2,15.6,.06],[0,12.2,20.6,-.05],[-6.9,17.2,25.6,.05],[0,22.2,30.6,0]];Z.forEach(([s,a,b,yw],i)=>plat(s,a,b,6,y+[0,.12,.24,.12,0][i],{yaw:yw,col:[C.yellow,C.teal,C.red,C.yellow,C.teal][i]}));
    for(let i=0;i<4;i++){const a=Z[i],b=Z[i+1];for(const t of[.35,.65])cz(a[0]+(b[0]-a[0])*t,(a[2]-1+b[1]+2)/2,y+1.9+i*.12)}}
  wp(0,-.2,.35);wp(0,8,.55,{side:1});wp(6.9,13,.55,{side:-1});wp(0,18,.55,{side:-1});wp(-6.9,23,.55,{side:1});wp(0,30.1,.4,{keep:1});
  plat(0,32.8,40.2,11,3,{col:C.blue});check(0,34.2,3,7);fence(-5.25,33.1,-5.25,39.9,3);fence(5.25,33.1,5.25,39.9,3);wp(0,37.2);
  Object.assign(F,{...P(0,39.2),yaw:F.yaw+.6});
  target(-5,9,4.4);target(5,14,4.4);foe(2,30.5,3,1.6,2.4);foe(-4.6,31,3,1,2);foe(0,56.5,2.95,3,1.6);foe(0,86.5,2.95,2.2,2);foe(-2,90,2.95,2.2,1.4);target(-5.5,69.500,5);target(5.5,77,5);
  bridge(.2,21,3,3.03,1.5);line(0,4,18,5,2.6);
  plat(0,21,35,14,3,{col:C.yellow});check(0,23.2,3,7);fence(-6.75,21.3,-6.75,34.7,3);fence(6.75,21.3,6.75,34.7,3);fence(-6.75,34.7,-2.4,34.7,3,2);fence(2.4,34.7,6.75,34.7,3,1);lantern(-6.2,34.2,3);lantern(6.2,34.2,3);
  for(let i=0;i<8;i++)prop('domino',-3.8+i*.2,3.65,26+i*.75,Math.PI/2*0);pyramid(4.4,30,3,2);prop('ball',3.4,3.85,26);
  seesaw(0,40.4,3.9,5.3,3.6);cz(0,38,4.6);cz(0,40.4,5);cz(0,43,4.6);
  plat(0,45.8,60,14,2.95,{col:C.blue});fence(-6.75,46.1,-6.75,59.7,2.95);fence(6.75,46.1,6.75,59.7,2.95);pins(0,51,2.95,4);prop('barrel',-5,3.5,57);prop('barrel',5,3.5,57);prop('ball',-4.6,3.8,49);
  mover(0,65.6,5.5,5,2.95,C.yellow,t=>[Math.sin(t*.9)*1.7,0]);mover(0,73.7,5.5,5,2.95,C.red,t=>[-Math.sin(t*1.05+.6)*1.8,0]);cz(0,65.6,3.9);cz(0,73.7,3.9);
  plat(0,79.2,93,13,2.95,{col:C.teal});check(0,81.4,2.95,7);fence(-6.25,79.5,-6.25,92.7,2.95);fence(6.25,79.5,6.25,92.7,2.95);lantern(-5.8,92.2,2.95);lantern(5.8,92.2,2.95);prop('ball',-3.8,3.8,88);pyramid(3.9,88,2.95,2);
  wp(0,2);wp(0,20);wp(0,34);wp(0,46);wp(0,59.2,.6);wp(0,67.1,.6);wp(0,75.1,.55);wp(0,85);wp(0,92);
  // ───── 3. Изогнутая балка и вертушки ─────
  zone();
  Object.assign(F,P(0,92.7));
  for(let i=0;i<9;i++){plat(0,-.25,3.35,2,2.96+(i%2)*.012,{col:i%2?C.yellow:C.red});if(i%2)cz(0,1.6,3.8);wp(0,1.6);Object.assign(F,{...P(0,3.1),yaw:F.yaw-.125})}
  F.yaw+=.125;plat(0,.2,21,15,2.95,{col:C.blue,along:'x'});check(0,2.4,2.95,7);sweeper(0,8,2.95,4.8,1.15);sweeper(0,15.6,2.95,4.8,-1.4,1);
  fence(-7.25,.5,-7.25,20.7,2.95);fence(7.25,.5,7.25,20.7,2.95);fence(-7.25,20.7,-2.8,20.7,2.95,2);fence(2.8,20.7,7.25,20.7,2.95,1);for(const s of[-6.8,6.8])lantern(s,20.2,2.95);
  cz(-3,8,3.9);cz(3,8,3.9);cz(-3,15.6,3.9);cz(3,15.6,3.9);prop('ball',-5.6,3.8,12);prop('ball',5.6,3.8,12);
  wp(0,3);wp(4.6,5);wp(5.6,10);wp(5.6,18);wp(0,20);
  // ───── 4. Колокола, батут, спуск ─────
  zone();
  Object.assign(F,P(0,21));
  plat(0,0,29,4.6,2.95,{col:C.yellow});pendulum(0,6,2.95,0,7.4);pendulum(0,13.5,2.95,1.6,7.4);pendulum(0,21,2.95,3.1,7.4);cz(0,9.8,3.8);cz(0,17.2,3.8);
  plat(0,29,39,11,2.95,{col:C.red,along:'x'});check(0,31,2.95,7);fence(-5.25,29.3,-5.25,38.7,2.95);fence(5.25,29.3,5.25,38.7,2.95);pad(0,37,2.95,15.5);arc(0,38,43,3,6.4,1.5);
  foe(-3,33.5,2.95,1.2,1.6);foe(1.5,48,6.95,1.6,1.8);target(-6,46,10);target(5,62,8);target(-5,72,5);
  plat(0,41.6,52,9,6.95,{col:C.blue});fence(-4.25,41.9,-4.25,51.7,6.95);fence(4.25,41.9,4.25,51.7,6.95);lantern(-3.8,51.3,6.95);lantern(3.8,51.3,6.95);
  ramp(0,51.95,80,6.4,6.95,-1);ramp(0,79.95,84.4,6.4,-1,.3);for(let i=0;i<7;i++)cz(Math.sin(i*.9)*1.3,54+i*3.8,6.95-7.95*((2.05+i*3.8)/28.05)+.95);arc(0,85.5,93,4,2.2,1.6);
  wp(0,3);wp(0,10);wp(0,17.4);wp(0,26);wp(0,37);wp(0,47);wp(0,83.6,.3);
  zone();
  plat(0,92,128,22,-1.6,{col:C.red,along:'x'});fence(-10.75,92.3,-10.75,127.7,-1.6);fence(10.75,92.3,10.75,127.7,-1.6);fence(-10.75,127.7,10.75,127.7,-1.6,0);
  check(0,93.6,-1.6,8);checks[checks.length-1].far=16;foe(0,102,-1.6,8.6,5.4,{boss:true});
  fence(-10.75,109,-4.6,109,-1.6,0);fence(4.6,109,10.75,109,-1.6,0);
  {const b=new Batch();for(let i=0;i<4;i++)b.add('paint',rbox(7.9,.42,.3,.05),local(0,.22+i*.44,0),i%2?C.white:C.red);for(const x of[-3,-1,1,3])b.add('gold',new THREE.CylinderGeometry(.07,.07,1.95,12),local(x,.95,-.17));const g=new THREE.Group();b.build(M,g);const p=P(0,109);g.position.set(p.x,-1.6,p.z);g.rotation.y=F.yaw;scene.add(g);const o=solid(0,-.7,109,4,.9,.2);o.dynamic=true;gate={mesh:g,solid:o,y:-1.6,open:0}}
  pins(0,99,-1.6,5);pyramid(-7,100,-1.6,3);pyramid(7,100,-1.6,3);arch(0,109,-1.6,8.4,'ФИНИШ','#6a2650');for(const s of[-10.2,10.2])for(const f of[93,110,127])lantern(s,f,-1.6);
  B.add('solid',new THREE.CylinderGeometry(2.4,2.6,.5,48),mat(0,-1.35,122),C.blue);B.add('gold',new THREE.CylinderGeometry(1.9,2.1,.5,48),mat(0,-.85,122));ao(0,-1.6,122,5,5);cyls.push({...P(0,122),r:2.6,y0:-1.6,y1:4});
  const trophy={...P(0,122),y:-.6};const finish={...P(0,111.5),y:-1.6,yaw:F.yaw};wp(0,104);wp(0,117);
  done();
  const start={x:0,y:0,z:0,yaw:0};
  return{foes,targets,gate,props,bridges,seesaws,floats,bulbs,solids,cyls,hazards,dyn,cheeses,checks,path,flags,finish,trophy,start,groups}}
