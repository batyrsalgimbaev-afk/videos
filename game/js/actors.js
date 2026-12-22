import * as THREE from 'three';
import {translucent} from './materials.js';
import {sculpt,ell,cap,smin,canvas,rng,clamp,lerp,smooth} from './util.js';
export const R=.6,HW=.2;
// Шерсть: слои-оболочки поверх тела, каждый волосок — ячейка 3D-шума
const furs=[];export function setFur(n){for(const f of furs){f.count=Math.max(1,n);f.visible=n>0;f.material.userData.u.uN.value=n||1}}
function fur(geo,len=.03){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,envMapIntensity:1.1});const u=m.userData.u={uN:{value:12},uL:{value:len}};translucent(m,0xff9450,.42);const old=m.onBeforeCompile;
  m.onBeforeCompile=(s,r)=>{old(s,r);Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uN,uL;varying float vH;varying vec3 vO;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvH=(float(gl_InstanceID)+1.)/uN;vO=position;float ln=uL*(1.-smoothstep(.10,.24,color.r-color.g));transformed+=normalize(normal+vec3(0.,-.55,-.25)*vH)*ln*vH;if(ln<.004)vH=2.;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH;varying vec3 vO;float gF;').replace('#include <map_fragment>',`if(vH>1.01)discard;{vec3 q=vO*98.,c=floor(q);vec3 r=fract(sin(vec3(dot(c,vec3(127.1,311.7,74.7)),dot(c,vec3(269.5,183.3,246.1)),dot(c,vec3(113.5,271.9,124.6))))*43758.5453);
      float hh=.45+.55*r.z;float d=length(fract(q)-.5-(r-.5)*.4);if(d>.98*(1.-vH/hh))discard;diffuseColor.rgb*=mix(.5,1.15,vH)*(.88+.24*r.x);}`)};
  m.customProgramCacheKey=()=>'fur';const i=new THREE.InstancedMesh(geo,m,24);const I=new THREE.Matrix4();for(let k=0;k<24;k++)i.setMatrixAt(k,I);i.frustumCulled=false;i.receiveShadow=true;furs.push(i);return i}
export const SKINS=[
  {id:'cheddar',name:'Чеддер',need:0,rind:'#d9951f',face:'#dc9d2b',hole:'#8a4a12',band:'#4a1f10',text:'#dba040'},
  {id:'blue',name:'Дорблю',need:15,rind:'#cfc8b0',face:'#ddd6bf',hole:'#46658c',band:'#1f3f66',text:'#e8dfc4'},
  {id:'melon',name:'Арбуз',need:40,rind:'#2f7a38',face:'#d63b43',hole:'#2a1512',band:'#174a24',text:'#c9e08a'},
  {id:'gold',name:'Золотой',need:80,rind:'#f0b93a',face:'#f6c94c',hole:'#a86d0e',band:'#7c1420',text:'#ffe08a',metal:.75}];
const emblem=(g,x,y,s,a,b)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=a;for(const e of[-1,1]){g.beginPath();g.arc(e*.62,-.45,.42,0,7);g.fill()}g.beginPath();g.ellipse(0,.18,.66,.6,0,0,7);g.fill();g.fillStyle=b;
  for(const e of[-1,1]){g.beginPath();g.arc(e*.62,-.45,.22,0,7);g.fill();g.beginPath();g.arc(e*.24,.08,.1,0,7);g.fill()}g.beginPath();g.ellipse(0,.42,.13,.09,0,0,7);g.fill();g.restore()};
const holes=(()=>{const r=rng(21),h=[];let n=0;while(h.length<17&&n++<900){const a=r()*6.283,d=.2+r()*.29,q=.028+r()*r()*.062,x=Math.cos(a)*d,y=Math.sin(a)*d;if(h.every(o=>Math.hypot(o.x-x,o.y-y)>o.r+q+.025))h.push({x,y,r:q})}return h})();

export function makeWheel(skin){
  const g=new THREE.Group();const o={roughness:.42,metalness:skin.metal||0};
  const face=canvas(512,512,(c,w)=>{const r=rng(9),k=w/(2*R);c.fillStyle=skin.face;c.fillRect(0,0,w,w);
    for(let i=0;i<500;i++){c.fillStyle=r()<.5?'rgba(255,235,170,.05)':'rgba(110,50,0,.05)';c.beginPath();c.arc(r()*w,r()*w,3+r()*22,0,7);c.fill()}
    c.translate(w/2,w/2);for(const h of holes){const q=c.createRadialGradient(h.x*k,h.y*k-h.r*k*.15,h.r*k*.2,h.x*k,h.y*k,h.r*k*1.08);q.addColorStop(0,skin.hole);q.addColorStop(.75,skin.hole+'dd');q.addColorStop(1,skin.hole+'00');c.fillStyle=q;c.beginPath();c.arc(h.x*k,h.y*k,h.r*k*1.1,0,7);c.fill()}
    c.fillStyle=skin.band;c.beginPath();c.arc(0,0,.135*k,0,7);c.fill();c.strokeStyle=skin.text;c.lineWidth=2.5;c.beginPath();c.arc(0,0,.122*k,0,7);c.stroke();emblem(c,0,-1,.075*k,skin.text,skin.band)});
  const NA=72,rad=[0,.06,.12,.16,.2,.24,.28,.32,.36,.4,.44,.48,.52],prof=rad.map(q=>[q,HW]);for(let i=1;i<=7;i++){const a=i/7*Math.PI/2;prof.push([.52+Math.sin(a)*(R-.52),HW-.08+Math.cos(a)*.08])}prof.push([R,.0]);
  const bump=rng(4),lump=Array.from({length:6},()=>[1+Math.floor(bump()*7),bump()*6.28]);
  for(const s of[-1,1]){const P=[],U=[],I=[];for(const[q,x]of prof)for(let i=0;i<=NA;i++){const a=i/NA*Math.PI*2,y=Math.sin(a)*q,z=Math.cos(a)*q;let d=0;for(const h of holes){const t=Math.hypot(z-h.x,y+h.y)/h.r;if(t<1)d=Math.max(d,(1-t*t)*Math.min(.045,h.r*.75))}
      let l=0;if(q>.3&&q<R)for(const[n,f]of lump)l+=Math.sin(a*n*2+f)*.0016;P.push(s*(x-d+l),y,z);U.push(z/(2*R)+.5,y/(2*R)+.5)}
    for(let j=0;j<prof.length-1;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+NA+1;s>0?I.push(a,a+1,b,b,a+1,b+1):I.push(a,b,a+1,b,b+1,a+1)}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeVertexNormals();
    const m=new THREE.Mesh(G,translucent(new THREE.MeshPhysicalMaterial({map:face,...o,roughness:.34,clearcoat:.35,clearcoatRoughness:.25,side:2}),skin.face,.55));m.castShadow=m.receiveShadow=true;g.add(m)}
  const band=canvas(2048,128,(c,w,h)=>{c.fillStyle=skin.band;c.fillRect(0,0,w,h);const r=rng(2);for(let i=0;i<300;i++){c.fillStyle=`rgba(${r()<.5?'0,0,0':'255,190,120'},${r()*.06})`;c.fillRect(r()*w,r()*h,90,2)}
    c.fillStyle=skin.text;c.fillRect(0,5,w,3);c.fillRect(0,h-8,w,3);c.font='900 80px Rubik,sans-serif';c.textAlign='center';c.textBaseline='middle';
    for(let i=0;i<3;i++){const x=w*(i+.32)/3;c.save();c.translate(x,h/2+4);c.scale(.98,1);c.fillText('СЫРОКАТ',0,0);c.restore();emblem(c,w*(i+.82)/3,h/2+2,34,skin.text,skin.band)}});band.wrapS=THREE.RepeatWrapping;
  const bg=new THREE.CylinderGeometry(R+.008,R+.008,.235,72,1,true).rotateZ(Math.PI/2);const b=new THREE.Mesh(bg,new THREE.MeshStandardMaterial({map:band,roughness:.5,metalness:(skin.metal||0)*.5}));b.castShadow=true;b.receiveShadow=true;g.add(b);
  return g}

export function makeSlice(){const s=new THREE.Shape();s.moveTo(0,0);s.absarc(0,0,.42,-.42,.42,false);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:14});g.translate(-.24,0,-.1);g.rotateX(-Math.PI/2);
  const t=canvas(256,256,(c,w)=>{c.fillStyle='#f2b429';c.fillRect(0,0,w,w);const r=rng(12);for(let i=0;i<13;i++){const x=r()*w,y=r()*w,q=9+r()*18;c.fillStyle='#b8720f';c.beginPath();c.arc(x,y,q,0,7);c.fill();c.fillStyle='#d08c1c';c.beginPath();c.arc(x+2,y+3,q*.75,0,7);c.fill()}});t.wrapS=t.wrapT=1000;t.repeat.set(1.6,1.6);
  return[g,new THREE.MeshStandardMaterial({map:t,roughness:.4,emissive:0xd07a00,emissiveIntensity:.22})]}

// Мягкая цепочка (хвост и шарф): verlet + возврат к форме покоя
class Chain{
  constructor(n,len,radius,mat,o){Object.assign(this,{n,len,radius,o});this.p=[];this.q=[];for(let i=0;i<n;i++){this.p.push(new THREE.Vector3());this.q.push(new THREE.Vector3())}
    const S=o.sides||8;this.S=S;const g=this.g=new THREE.BufferGeometry(),I=[],U=[];g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*(S+1)*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*(S+1)*3),3));
    for(let i=0;i<n;i++)for(let j=0;j<=S;j++){U.push(j/S,i/(n-1));if(i<n-1&&j<S){const a=i*(S+1)+j,b=a+S+1;I.push(a,b,a+1,b,b+1,a+1)}}g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
    this.mesh=new THREE.Mesh(g,mat);this.mesh.frustumCulled=false;this.mesh.castShadow=true;this.fresh=true}
  step(dt,mw,rest,right,vel){const{p,q,n}=this,t=new THREE.Vector3(),k=1-Math.exp(-this.o.stiff*dt),dr=Math.exp(-this.o.drag*dt);
    for(let i=0;i<n;i++){t.copy(rest(i/(n-1))).applyMatrix4(mw);if(this.fresh||i<1||p[i].distanceTo(t)>1.6){p[i].copy(t);q[i].copy(t);continue}
      const x=p[i].x,y=p[i].y,z=p[i].z;p[i].x+=(x-q[i].x)*dr;p[i].y+=(y-q[i].y)*dr-this.o.grav*dt*dt;p[i].z+=(z-q[i].z)*dr;q[i].set(x,y,z);p[i].lerp(t,k)}
    this.fresh=false;const L=this.len/(n-1);for(let it=0;it<3;it++)for(let i=1;i<n;i++){t.subVectors(p[i],p[i-1]);const d=t.length()||1;p[i].addScaledVector(t,(L-d)/d)}
    const P=this.g.attributes.position.array,N=this.g.attributes.normal.array,T=new THREE.Vector3(),A=new THREE.Vector3(),B=new THREE.Vector3();let o=0;
    for(let i=0;i<n;i++){T.subVectors(p[Math.min(n-1,i+1)],p[Math.max(0,i-1)]).normalize();A.copy(right).addScaledVector(T,-right.dot(T)).normalize();B.crossVectors(T,A);const u=i/(n-1),r=this.radius(u),fl=this.o.flat||1;
      for(let j=0;j<=this.S;j++){const a=-j/this.S*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P[o]=p[i].x+A.x*c*r+B.x*s*r*fl;P[o+1]=p[i].y+A.y*c*r+B.y*s*r*fl;P[o+2]=p[i].z+A.z*c*r+B.z*s*r*fl;
        N[o]=A.x*c*fl+B.x*s;N[o+1]=A.y*c*fl+B.y*s;N[o+2]=A.z*c*fl+B.z*s;const l=Math.hypot(N[o],N[o+1],N[o+2])||1;N[o]/=l;N[o+1]/=l;N[o+2]/=l;o+=3}}
    this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=true}
}

export function makeMouse(scene){
  const W='#d9ccbf',PK='#e08d80',PD='#d2766b';
  const furM=translucent(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82}),0xff8a5a,.3),earM=translucent(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7}),0xff4a26,1.5);
  const skin=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5});
  const mesh=(g,m=furM)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o};
  const root=new THREE.Group(),body=new THREE.Group(),head=new THREE.Group();root.add(body);
  const hairy=(p,f,a,b,n,c,l)=>{const m=mesh(sculpt(f,a,b,n,c));p.add(m,fur(sculpt(f,a,b,Math.round(n*.62),c),l));return m};
  // тело-груша с бёдрами и мягким животиком
  hairy(body,(x,y,z)=>{const a=Math.abs(x);let d=smin(ell(x,y,z,0,.245,-.005,.185,.165,.17),ell(x,y,z,0,.40,0,.128,.17,.115),.12);d=smin(d,ell(a,y,z,.105,.19,.02,.095,.1,.11),.05);return smin(d,ell(a,y,z,.115,.465,0,.05,.055,.05),.06)},[-.26,.03,-.24],[.26,.62,.24],42,(x,y,z)=>z>.05&&Math.hypot(x/.13,(y-.28)/.2)<1?'#ece4d8':W,.034);
  head.position.set(0,.575,0);body.add(head);
  hairy(head,(x,y,z)=>{const a=Math.abs(x);let d=ell(x,y,z,0,.17,0,.232,.198,.2);d=smin(d,ell(a,y,z,.1,.1,.09,.105,.085,.1),.07);d=smin(d,ell(x,y,z,0,.115,.17,.075,.058,.075),.07);
    const m=Math.hypot(Math.max(0,Math.abs(a-.026)-.022),y-(.083+Math.pow((a-.026)*9,2)*.012),z-.238)-.006;return Math.max(d,-m+.0)},[-.27,-.06,-.24],[.27,.42,.3],52,(x,y,z)=>new THREE.Color('#ece4d8').lerp(new THREE.Color(W),smooth(.02,.12,y-.05+Math.abs(x)*.25)),.026);
  const nose=mesh(new THREE.SphereGeometry(.032,18,14).scale(1.15,.85,.9),new THREE.MeshStandardMaterial({color:0xd9675f,roughness:.3}));nose.position.set(0,.142,.243);head.add(nose);
  const eyeT=canvas(256,256,(c,w)=>{c.translate(w/2,w/2);c.fillStyle='#1c0f0a';c.fillRect(-w,-w,2*w,2*w);c.fillStyle='#f4efe6';c.beginPath();c.arc(0,0,113,0,7);c.fill();
    const q=c.createRadialGradient(0,20,20,0,0,92);q.addColorStop(0,'#f0b03c');q.addColorStop(.7,'#b26a14');q.addColorStop(1,'#5a2c08');c.fillStyle=q;c.beginPath();c.arc(0,0,92,0,7);c.fill();c.fillStyle='#120805';c.beginPath();c.arc(0,0,58,0,7);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(-30,-38,21,0,7);c.fill();c.beginPath();c.arc(30,32,10,0,7);c.fill()});
  const eg=new THREE.SphereGeometry(.07,28,16,0,Math.PI*2,0,Math.PI*.5).rotateX(Math.PI/2);{const p=eg.attributes.position,u=eg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/.142+.5,p.getY(i)/.142+.5)}
  const eyes=[-1,1].map(s=>{const e=new THREE.Group(),m=new THREE.Mesh(eg,new THREE.MeshStandardMaterial({map:eyeT,roughness:.08}));m.scale.set(1,1.12,.6);e.add(m);
    const l=new THREE.Mesh(new THREE.TorusGeometry(.071,.0085,8,22,Math.PI*.86),new THREE.MeshStandardMaterial({color:0x1c0f0a,roughness:.5}));l.rotation.z=.22+s*.3;l.scale.y=1.1;l.position.z=.004;e.add(l);
    e.position.set(s*.098,.186,.163);e.rotation.set(-.06,s*.42,0);head.add(e);return e});
  // уши-блюдца
  const earG=sculpt((x,y,z)=>Math.max(ell(x,y,z,0,.13,0,.155,.15,.042),-ell(x,y,z,0,.132,.04,.122,.118,.036)),[-.18,-.05,-.07],[.18,.31,.07],44,(x,y,z)=>new THREE.Color(PK).lerp(new THREE.Color(W),z>-.004?smooth(.9,1.02,Math.hypot(x/.126,(y-.132)/.122)):1));
  const ears=[-1,1].map(s=>{const e=new THREE.Group();e.add(mesh(earG,earM));e.position.set(s*.145,.275,-.03);e.rotation.set(-.08,s*.12,-s*.62);head.add(e);return e});
  const whM=new THREE.MeshBasicMaterial({color:0xf5efe9});for(const s of[-1,1])for(let i=0;i<3;i++){const c=new THREE.CatmullRomCurve3([new THREE.Vector3(s*.06,.11-i*.014,.2),new THREE.Vector3(s*.14,.12-i*.03,.21),new THREE.Vector3(s*.22,.11-i*.045,.17)]);head.add(new THREE.Mesh(new THREE.TubeGeometry(c,6,.0016,4),whM))}
  const armG=sculpt((x,y,z)=>{let d=cap(x,y,z,[0,0,0],[0,-.15,0],.047,.034),h=smin(ell(x,y,z,0,-.185,0,.031,.036,.028),Math.min(cap(x,y,z,[.014,-.2,0],[.02,-.235,.006],.012,.009),cap(x,y,z,[-.014,-.2,0],[-.02,-.235,.006],.012,.009),cap(x,y,z,[0,-.205,0],[0,-.243,.004],.012,.009),cap(x,y,z,[0,-.185,.022],[0,-.2,.045],.011,.008)),.012);return smin(d,h,.012)},[-.07,-.26,-.07],[.07,.07,.07],34,(x,y)=>new THREE.Color(PK).lerp(new THREE.Color(W),smooth(-.168,-.142,y)));
  const arms=[-1,1].map(s=>{const a=new THREE.Group();a.add(mesh(armG));a.position.set(s*.135,.475,0);body.add(a);return a});
  const legG=sculpt((x,y,z)=>{const d=cap(x,y,z,[0,0,0],[0,-.085,0],.062,.036);const f=smin(ell(x,y,z,0,-.128,.03,.042,.026,.072),Math.min(...[-1,0,1].map(k=>ell(x,y,z,k*.026,-.132,.094,.017,.017,.027))),.018);return smin(d,f,.02)},[-.09,-.17,-.09],[.09,.08,.14],36,(x,y)=>new THREE.Color(PK).lerp(new THREE.Color(W),smooth(-.105,-.08,y)));
  const legs=[-1,1].map(s=>{const l=new THREE.Group();l.add(mesh(legG));l.position.set(s*.085,.15,0);root.add(l);return l});
  // лётные очки на лбу
  const gog=new THREE.Group(),lea=new THREE.MeshStandardMaterial({color:0x4a2516,roughness:.6}),brs=new THREE.MeshStandardMaterial({color:0xe0a04a,metalness:1,roughness:.2}),gls=new THREE.MeshPhysicalMaterial({color:0x2a1a30,roughness:.03,metalness:.6,clearcoat:1});
  const strap=mesh(new THREE.TorusGeometry(.221,.017,8,48).scale(1.04,.92,1.6),lea);strap.rotation.x=Math.PI/2-.52;strap.position.set(0,.235,-.012);gog.add(strap);
  for(const s of[-1,1]){const g=new THREE.Group();const c=mesh(new THREE.CylinderGeometry(.062,.068,.045,24).rotateX(Math.PI/2),lea),r=mesh(new THREE.TorusGeometry(.06,.012,10,28),brs),l=mesh(new THREE.SphereGeometry(.057,20,12,0,6.3,0,1.57).rotateX(Math.PI/2).scale(1,1,.35),gls);r.position.z=l.position.z=.024;g.add(c,r,l);g.position.set(s*.072,.338,.142);g.rotation.set(-.72,s*.3,0);gog.add(g)}head.add(gog);
  // шарф
  const knit=(a,rep)=>{const t=canvas(256,256,(c,w)=>{c.fillStyle='#16807c';c.fillRect(0,0,w,w);if(a){c.fillStyle='#f0b64a';for(const[y,h]of[[.60,.07],[.74,.07],[.88,.07]])c.fillRect(0,(1-y-h)*w,w,h*w)}
    for(let y=0;y<w;y+=8)for(let x=0;x<w;x+=16){c.strokeStyle='rgba(0,28,30,.28)';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+8,y+6);c.lineTo(x+16,y);c.stroke()}});t.wrapS=t.wrapT=1000;if(rep)t.repeat.set(...rep);return new THREE.MeshStandardMaterial({map:t,roughness:.9,side:2})};
  const sg=new THREE.TorusGeometry(.122,.05,14,40).rotateX(Math.PI/2);{const p=sg.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i));p.setY(i,p.getY(i)*1.05+Math.sin(a*3)*.007+(p.getY(i)>0?Math.sin(a*5+1)*.006:0))}sg.computeVertexNormals()}
  const scarf=mesh(sg,knit(0,[7,1.5]));scarf.position.set(0,.55,0);scarf.rotation.x=.08;body.add(scarf);
  const knot=mesh(new THREE.SphereGeometry(.05,16,12).scale(1.1,.9,.8),knit(0));knot.position.set(-.05,.535,-.145);body.add(knot);
  const scarfC=new Chain(9,.33,u=>lerp(.045,.062,u)*(u>.97?.9:1),knit(1),{flat:.28,grav:9,drag:5,stiff:3.2,sides:10});
  const tailC=new Chain(14,.5,u=>lerp(.021,.007,u),new THREE.MeshStandardMaterial({color:PD,roughness:.5}),{grav:1.2,drag:7,stiff:13});scene.add(scarfC.mesh,tailC.mesh);
  const v=new THREE.Vector3(),right=new THREE.Vector3(),mA=new THREE.Matrix4();root.scale.setScalar(1.1);
  let blink=2,look=0,lookT=0,run=0,cr=0,wave=0,earV=[0,0],earP=[0,0],pv=0;
  return{root,head,
    /* s: {speed,run,lean,crouch,air,vy,push,panic,idle,dance} */
    update(dt,t,s){cr=lerp(cr,s.crouch,1-Math.exp(-16*dt));const c=cr;run+=s.run*dt*10.5;const mv=clamp(Math.abs(s.run)/2.2);
      body.scale.set(1+c*.24,1-c*.48,1+c*.42);const bob=Math.abs(Math.sin(run))*.022*mv*(1-c);body.position.y=bob-c*.075+Math.sin(t*2.4)*.004;body.rotation.x=lerp(clamp(s.speed*.026,-.2,.24)*mv,.5,c)+(s.push||0)*.55;body.rotation.z=Math.sin(run)*.045*mv;
      head.scale.set(1/(1+c*.2),1/(1-c*.42),1/(1+c*.28));head.position.set(0,.575-c*.02,c*.07);
      if((lookT-=dt)<0){lookT=1.4+Math.random()*2.8;look=s.idle&&Math.random()<.6?(Math.random()-.5)*1.7:0}
      head.rotation.y=lerp(head.rotation.y,s.idle?look:s.lean*-.5,1-Math.exp(-7*dt));head.rotation.x=lerp(head.rotation.x,-body.rotation.x*.75-c*.1+(s.air?clamp(-s.vy*.03,-.25,.25):0),1-Math.exp(-10*dt));head.rotation.z=lerp(head.rotation.z,-s.lean*.4+(s.idle?Math.sin(t*.9)*.05:0),1-Math.exp(-7*dt));
      legs.forEach((l,i)=>{const ph=run+i*Math.PI;l.rotation.x=Math.sin(ph)*.75*mv*(1-c)-c*.6;l.position.y=.15+Math.max(0,Math.cos(ph))*.05*mv*(1-c);l.position.x=(i?1:-1)*(.085+c*.06);l.rotation.z=(i?1:-1)*c*.5});
      wave=lerp(wave,s.panic,1-Math.exp(-9*dt));
      arms.forEach((a,i)=>{const e=i?1:-1,bal=e*s.lean*.9;a.rotation.z=e*(.32+mv*.25+wave*1.5+c*.12+(s.dance||0)*(2.2+Math.sin(t*12)*.3))+bal*.6+Math.sin(t*2.1+i)*.03+Math.sin(t*26+i)*.35*wave;a.rotation.x=Math.sin(run+(i?0:Math.PI))*.55*mv*(1-c)+c*.2-(s.push||0)*1.75;a.position.y=.475-c*.05});
      const acc=clamp((s.vy-pv)*.5,-3,3);pv=s.vy;ears.forEach((e,i)=>{const tg=clamp((s.air?s.vy*.05:0)-s.speed*.012-c*.35,-.6,.5);earV[i]+=((tg-earP[i])*190-earV[i]*11-acc*2)*dt;earP[i]=clamp(earP[i]+earV[i]*dt,-.9,.8);e.rotation.x=-.08+earP[i];e.rotation.z=(i?-1:1)*(.62+c*.2+Math.sin(t*1.3+i*2)*.02)});
      if((blink-=dt)<0)blink=2+Math.random()*3;const b=blink<.11?.12:1;eyes.forEach(e=>{e.scale.y=b*(1+wave*.12);e.scale.x=1+wave*.1});
      root.updateMatrixWorld(true);right.setFromMatrixColumn(root.matrixWorld,0).normalize();
      if(dt>0){const st=Math.min(dt,.033);scarfC.step(st,body.matrixWorld,u=>v.set(-.05-u*.03+Math.sin(t*5+u*4)*.02*(mv+.2),.535-u*(.33-c*.2),-.165-u*(.05+clamp(Math.abs(s.speed)*.028,0,.22))),right);
        const a=s.air||c>.4?1:0;tailC.step(st,body.matrixWorld,u=>v.set(Math.sin(u*3.4+t*2.2)*.15*u*(1-a*.8),.17+(a?u*.52:Math.sin(u*2.6)*.1*(u-.25)+u*u*.16),-.15-(a?Math.sin(u*2)*.14:u*.34)),right)}
    },reset(){scarfC.fresh=tailC.fresh=true},chains:[scarfC.mesh,tailC.mesh]}}
