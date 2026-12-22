import * as THREE from 'three';
import {makeSky,makeEnv,SUN,HAZE} from './sky.js';
import {makeMaterials} from './materials.js';
import {buildLevel} from './level.js';
import {makeWheel,makeSlice,makeMouse,SKINS,R,HW} from './actors.js';
import {clamp,lerp,damp,smooth,wrap,rng} from './util.js';
import {initAudio,sfx,setSound,pauseAudio} from './audio.js';
const $=i=>document.getElementById(i),touch=matchMedia('(pointer:coarse)').matches;document.body.classList.toggle('touch',touch);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('rolly.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('rolly.'+k,JSON.stringify(v))}catch{}}};
const tick=s=>new Promise(r=>{$('bar').style.width=s*100+'%';setTimeout(r,16)});

async function boot(){
await tick(.1);await Promise.all(['900 40px Rubik','40px Lilita'].map(f=>document.fonts.load(f,'РОЛЛИ ROLLY').catch(()=>0)));await tick(.2);
const canvasEl=$('view');let renderer;
renderer=new THREE.WebGLRenderer({canvas:canvasEl,antialias:true,powerPreference:'high-performance'});
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.98;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(58,1,.1,900);scene.fog=new THREE.FogExp2(HAZE,.0062);
const sky=makeSky();scene.environment=makeEnv(renderer,sky);scene.environmentIntensity=.78;scene.add(new THREE.HemisphereLight(0xffeedd,0xb07a4c,.55));scene.add(sky);await tick(.35);
const sun=new THREE.DirectionalLight(0xffd3a0,4.1);sun.castShadow=true;const SH=17;Object.assign(sun.shadow.camera,{left:-SH,right:SH,top:SH,bottom:-SH,near:1,far:90});sun.shadow.mapSize.set(touch?1536:2048,touch?1536:2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=2.2;scene.add(sun,sun.target);
const oak=await new THREE.TextureLoader().loadAsync('./assets/oak.jpg');await tick(.5);
const M=makeMaterials(oak),L=buildLevel(scene,M);await tick(.7);
const mouse=makeMouse(scene);await tick(.9);
const yawG=new THREE.Group(),leanG=new THREE.Group(),spin=new THREE.Group();yawG.add(leanG);leanG.add(spin);scene.add(yawG,mouse.root);
let skin=store.get('skin','cheddar'),wheels={};
function setSkin(id){skin=id;store.set('skin',id);spin.clear();spin.add(wheels[id]??=makeWheel(SKINS.find(s=>s.id===id)))}setSkin(skin);
const [sliceG,sliceM]=makeSlice(),slices=new THREE.InstancedMesh(sliceG,sliceM,L.cheeses.length);slices.castShadow=true;slices.frustumCulled=false;scene.add(slices);
{const t=makeWheel(SKINS[0]);t.scale.setScalar(2.4);t.position.set(L.trophy.x,L.trophy.y+1.45,L.trophy.z);t.rotation.y=Math.PI/2;scene.add(t);L.trophyMesh=t}
// крошки и конфетти
const NP=150,parts=[],pm=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:.7}),NP);pm.frustumCulled=false;pm.castShadow=true;scene.add(pm);let pi=0;
for(let i=0;i<NP;i++){parts.push({p:new THREE.Vector3(0,-99,0),v:new THREE.Vector3(),l:0,s:0,g:14,r:0,y:-99});pm.setColorAt(i,new THREE.Color(1,1,1))}
const CR=[0xc98a28,0x7a4312,0xdba23a,0x5a2c10],CO=[0xe03a3a,0xf2b529,0x2f7fc0,0xf4eee4,0x3aa58a];
function emit(n,x,y,z,sp,up,o={}){for(let i=0;i<n;i++){const q=parts[pi];q.p.set(x+(Math.random()-.5)*.35,y,z+(Math.random()-.5)*.35);q.v.set((Math.random()-.5)*sp,Math.random()*up,(Math.random()-.5)*sp);q.l=q.L=(o.life||1.1)*(.6+Math.random()*.7);q.s=(o.size||.022)*(.5+Math.random());q.g=o.g||14;q.y=o.y??y;pm.setColorAt(pi,new THREE.Color((o.c||CR)[Math.random()*(o.c||CR).length|0]));pi=(pi+1)%NP}pm.instanceColor.needsUpdate=true}

// ───────── состояние и физика ─────────
const S={mode:'menu',t:0,run:0,pos:new THREE.Vector3(),yaw:0,v:0,vy:0,lean:0,lv:0,over:0,ground:null,air:false,airT:0,charge:-1,kick:new THREE.Vector3(),spin:0,topple:null,inv:0,ck:-1,got:0,falls:0,camYaw:0,camY:0,safeY:0,rev:0,dead:0,land:0,combo:0,comboT:0,pan:0};
const inp={x:0,y:0,hop:false};
const G=22,VMAX=8.4;
function place(c){S.pos.set(c.x,c.y,c.z);S.yaw=S.camYaw=c.yaw;S.camY=c.y;S.v=S.vy=S.lean=S.lv=S.over=S.rev=0;S.air=false;S.ground=null;S.charge=-1;S.topple=null;S.kick.set(0,0,0);S.safeY=c.y;S.inv=1;S.dead=0;S.pan=0;mouse.reset()}
function groundAt(x,z,y,step,mar){let best=null,by=-1e9;for(const b of L.solids){const dx=x-b.x,dz=z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx)>b.hx+mar||Math.abs(lz)>b.hz+mar)continue;
  const top=b.y+b.hy-clamp(lz,-b.hz,b.hz)*b.slope;if(top<=y+step&&top>by){by=top;best=b}}return best&&{b:best,y:by}}
function topple(dir,hard){if(S.topple||S.air&&!hard)return;S.topple={t:0,dir:dir||1,from:S.lean};S.charge=-1;S.v*=.25;sfx.squeak();setTimeout(sfx.crash,260)}
function knock(nx,nz,p,up=3){S.kick.set(nx*p,0,nz*p);if(S.topple)return;S.vy=up;S.air=true;S.ground=null;S.v*=.2;S.pend=Math.sign(nx*Math.cos(S.yaw)-nz*Math.sin(S.yaw))||1;S.inv=.5;sfx.crash();emit(12,S.pos.x,S.pos.y+.6,S.pos.z,5,4)}
function hop(c){if(S.topple||S.dead||(S.air&&S.airT>.1))return;S.vy=lerp(4.7,10.4,c)+Math.max(0,S.slopeV||0);S.air=true;S.ground=null;S.airT=1;sfx.hop(c);emit(5+c*6|0,S.pos.x,S.pos.y+.05,S.pos.z,2.5,2)}
function step(dt){
  const T=S.topple;let ix=T||S.dead?0:inp.x,iy=T||S.dead?0:inp.y;S.inv-=dt;
  const fx=-Math.sin(S.yaw),fz=-Math.cos(S.yaw);
  // разгон
  if(!S.air){const tgt=iy*VMAX*(iy<0?.8:1),brake=tgt*S.v<0||Math.abs(tgt)<Math.abs(S.v);let a=Math.abs(iy)>.08?(brake?(Math.abs(S.v)>VMAX?1.4:11):7.5):4.2;
    S.v+=clamp(tgt-S.v,-a*dt,a*dt);if(S.ground?.slope){const r=S.ground.yaw,al=-(Math.sin(r)*fx+Math.cos(r)*fz);S.v-=G*.42*S.ground.slope*al*dt}}
  else S.v+=clamp(iy*VMAX*.9-S.v,-2.2*dt,2.2*dt)*(Math.abs(iy)>.1);
  // руление и баланс: долгий крен до упора — падение
  const sp=Math.abs(S.v),b=smooth(.8,4,sp);
  if(!S.air&&Math.abs(ix)>.86&&sp>4.5)S.over+=dt;else S.over=Math.max(0,S.over-dt*2.5);
  const ov=smooth(1.35,2.5,S.over),lt=ix*(.13+.42*b+ov*.75);S.pan=damp(S.pan,ov>.05||T?1:0,8,dt);
  if(!T){S.lv+=((lt-S.lean)*(S.air?26:46)-S.lv*8.5)*dt;S.lean+=S.lv*dt;if(Math.abs(S.lean)>1&&!S.air)topple(Math.sign(S.lean))}
  const dir=S.v<-.3?-1:1;S.yaw-=ix*(lerp(1.9,1.72,b)*lerp(1,dir,b))*(S.air?.55:1)*dt;
  // движение
  let mx=fx*S.v+S.kick.x,mz=fz*S.v+S.kick.z;const kd=Math.exp(-(S.air?.8:5)*dt);S.kick.multiplyScalar(kd);
  if(S.ground){S.pos.x+=S.ground.vx*dt;S.pos.z+=S.ground.vz*dt;S.pos.y+=S.ground.vy*dt}
  S.pos.x+=mx*dt;S.pos.z+=mz*dt;S.spin+=S.v/R*dt;
  if(S.air){S.vy-=G*dt;S.pos.y+=S.vy*dt;S.airT+=dt}
  // земля
  if(!S.dead){const g=groundAt(S.pos.x,S.pos.z,S.pos.y,S.air?.3:.27,S.air&&S.vy<0?.24:.06);
    if(g&&(S.air?(S.vy<=0&&S.pos.y<=g.y):S.pos.y-g.y<.26)){const was=S.air,vy=S.vy;S.slopeV=g.b.slope?-S.v*g.b.slope*(Math.sin(g.b.yaw)*fx+Math.cos(g.b.yaw)*fz):0;S.pos.y=was?g.y:damp(S.pos.y,g.y,40,dt);S.ground=g.b;S.air=false;S.airT=0;S.vy=0;S.safeY=g.y;
      if(was){S.land=clamp(-vy/11,.25,1);if(vy<-3){sfx.land(-vy);emit(Math.min(12,-vy|0),S.pos.x,g.y+.03,S.pos.z,3.2,2.2)}if(S.pend){topple(S.pend,1);S.pend=0}else if(Math.abs(S.lean)>.72)topple(Math.sign(S.lean))}}
    else if(!S.air){S.air=true;S.vy=Math.max(0,S.slopeV||0);if(S.slopeV<0)S.vy=S.slopeV;S.airT=0;S.ground=null}}
  // стенки
  const y0=S.pos.y+.24,y1=S.pos.y+1.5,r=.33,ry=.42;
  const push=(nx,nz,d)=>{S.pos.x+=nx*d;S.pos.z+=nz*d;const vn=mx*nx+mz*nz;if(vn<0){const f=(fx*nx+fz*nz);const im=-vn;if(im>5.2&&Math.abs(f)>.72&&!T&&!S.air){S.v*=-.28;topple(Math.random()<.5?-1:1)}else if(Math.abs(f)>.3){S.v*=im>2&&Math.abs(f)>.72?-.3:Math.pow(1-Math.abs(f),dt*20);if(im>2.5)sfx.land(im*.6)}const k=S.kick.x*nx+S.kick.z*nz;if(k<0){S.kick.x-=nx*k*1.4;S.kick.z-=nz*k*1.4}}};
  for(const o of L.solids){if(o.slope||y0>o.y+o.hy||y1<o.y-o.hy)continue;const dx=S.pos.x-o.x,dz=S.pos.z-o.z;if(dx*dx+dz*dz>(o.hx+o.hz+1)**2)continue;const c=Math.cos(o.yaw),s=Math.sin(o.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c,qx=clamp(lx,-o.hx,o.hx),qz=clamp(lz,-o.hz,o.hz);let ex=lx-qx,ez=lz-qz,d=Math.hypot(ex,ez);
    if(d>=r)continue;if(d<1e-5){const px=o.hx-Math.abs(lx),pz=o.hz-Math.abs(lz);if(px<pz){ex=Math.sign(lx)||1;ez=0;d=-px}else{ex=0;ez=Math.sign(lz)||1;d=-pz}}else{ex/=d;ez/=d}
    push(ex*c+ez*s,-ex*s+ez*c,r-d)}
  for(const o of L.cyls){if(y0>o.y1||y1<o.y0)continue;const dx=S.pos.x-o.x,dz=S.pos.z-o.z,d=Math.hypot(dx,dz);if(d<o.r+ry&&d>1e-4)push(dx/d,dz/d,o.r+ry-d)}
  for(const h of L.hazards){const dx=S.pos.x-h.x,dz=S.pos.z-h.z;
    if(h.type==='pad'){if(!S.air&&!S.topple&&Math.hypot(dx,dz)<h.r&&Math.abs(S.pos.y-h.y)<.3){S.vy=h.power;S.air=true;S.ground=null;S.airT=1;S.charge=-1;sfx.pad();emit(14,S.pos.x,S.pos.y+.2,S.pos.z,5,5,{c:CO,size:.04})}continue}
    if(S.inv>0||S.topple||S.dead)continue;
    if(h.type==='arm'){if(S.pos.y>h.y1||S.pos.y+1.2<h.y0)continue;const c=Math.cos(h.yaw),s=Math.sin(h.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx)<h.L&&Math.abs(lz)<.5){const sg=Math.sign(lz)||1;knock(s*sg,c*sg,5.5)}}
    else{const dy=S.pos.y+.8-h.y,d=Math.hypot(dx,dz);if(Math.hypot(d,Math.max(0,Math.abs(dy)-.6))<h.r+.36){const vl=Math.hypot(h.vx,h.vz)||1;knock(h.vx/vl,h.vz/vl,9,4)}}}
  // анимация падения с колеса
  if(T){T.t+=dt;if(!S.air||T.t<.4)S.lean=lerp(T.from,T.dir*Math.PI/2,Math.min(1,smooth(0,.38,T.t)*1.0));if(T.t>.95)S.lean=T.dir*Math.PI/2*(1-smooth(.95,1.6,T.t));if(T.t>.34&&!T.c){T.c=1;emit(14,S.pos.x+Math.cos(S.yaw)*T.dir*.6,S.pos.y+.1,S.pos.z-Math.sin(S.yaw)*T.dir*.6,3.5,2.5)}if(T.t>1.6&&!T.u){T.u=1;sfx.up()}if(T.t>1.95){S.topple=null;S.lean=S.lv=S.over=0;S.inv=.9}}
  if(!S.dead&&S.pos.y<S.safeY-7){S.dead=.001;S.falls++;sfx.fall();$('fade').classList.add('on')}
  if(S.dead){S.dead+=dt;if(S.dead>.75&&S.dead<9){place(S.ck<0?L.start:L.checks[S.ck]);$('fade').classList.remove('on')}}
}
function logic(dt){
  if(inp.hop&&!S.topple&&!S.dead){if(S.charge<0)S.charge=0;S.charge=Math.min(1,S.charge+dt/.62)}else if(S.charge>=0){if(!inp.hop&&!S.topple)hop(S.charge);S.charge=-1}
  L.cheeses.forEach((c,i)=>{if(!c.got&&Math.hypot(c.x-S.pos.x,c.z-S.pos.z)<.95&&c.y>S.pos.y-.45&&c.y<S.pos.y+2.4){c.got=true;S.got++;S.combo=S.comboT>0?S.combo+1:0;S.comboT=2;sfx.cheese(S.combo);emit(10,c.x,c.y,c.z,4,4,{c:[0xf2b429,0xffdf80],size:.03,y:-99});hud()}});S.comboT-=dt;
  for(const c of L.checks){if(c.on)continue;const dx=S.pos.x-c.x,dz=S.pos.z-c.z,f=-Math.sin(c.fyaw)*dx-Math.cos(c.fyaw)*dz,s=Math.cos(c.fyaw)*dx-Math.sin(c.fyaw)*dz;if(f>0&&f<8&&Math.abs(s)<7&&Math.abs(S.pos.y-c.y)<1){c.on=true;S.ck=c.i;c.flags.forEach(m=>m.material.color.set(0xb3121d));sfx.check();toast('Чекпоинт!');emit(24,c.x,c.y+2,c.z,7,5,{c:CO,size:.05,life:1.6,g:6,y:c.y})}}
  const F=L.finish,dx=S.pos.x-F.x,dz=S.pos.z-F.z;if(-Math.sin(F.yaw)*dx-Math.cos(F.yaw)*dz>0&&S.pos.y>F.y-1&&Math.hypot(dx,dz)<12&&S.ck>=L.checks.length-1&&S.mode==='play')win();
}
// ───────── кадр ─────────
const v3=new THREE.Vector3(),m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),e3=new THREE.Euler(),s3=new THREE.Vector3(),mp=new THREE.Vector3();let revS=0,mBack=0;
function visuals(dt,t){
  yawG.position.copy(S.pos);yawG.rotation.y=S.yaw;leanG.rotation.z=-S.lean;leanG.position.set(0,HW*Math.sin(Math.abs(S.lean)),0);spin.position.y=R;spin.rotation.x=-S.spin;
  S.land=Math.max(0,S.land-dt*3.2);const T=S.topple,A=Math.sin(S.lean),C=Math.cos(S.lean);
  // мышь стоит на колесе, а при падении спрыгивает и поднимает его
  let x=A*2*R,y=C*2*R+HW*Math.abs(A)-.005,z=0,push=0;S.rev=S.v<-.35||(inp.y<-.3&&S.v<.5)?1:S.v>.2||inp.y>.2?0:S.rev;revS=damp(revS,S.rev,9,dt);let ry=Math.PI*(1-revS),lean=S.lean*.35;
  if(T){const g=-T.dir*.36,k=smooth(.05,.42,T.t),h=Math.sin(clamp(T.t/.42)*Math.PI)*.35,j=smooth(1.55,1.9,T.t);const sx=lerp(Math.sin(T.from)*2*R,g,k),sy=lerp(2*R,0,k)+h;x=lerp(sx,0,j);y=lerp(sy,2*R,j)+Math.sin(j*Math.PI)*.35;push=smooth(.6,.95,T.t)*(1-smooth(1.4,1.6,T.t));ry=lerp(Math.PI,Math.PI+(T.dir>0?-1.3:1.3),k*(1-j));lean=0}
  mp.set(x,y,z).applyAxisAngle(v3.set(0,1,0),S.yaw).add(S.pos);mouse.root.position.copy(mp);mouse.root.rotation.set(0,S.yaw+ry,0,'YXZ');mouse.root.rotateZ(lean*(revS>.5?-1:1));
  const crouch=T?0:Math.max(S.charge>=0?.35+S.charge*.65:0,S.air&&S.airT>.05?.8:0,S.land);
  mouse.update(dt,t,{speed:S.rev?-S.v:S.v,run:T?0:(S.air?0:S.v*(S.rev?-1:1)*.55),lean:S.lean*(revS>.5?-1:1),crouch,air:S.air,vy:S.vy,push,panic:Math.max(S.pan*(T&&T.t>.5?0:1),S.dead?1:0),idle:Math.abs(S.v)<.4&&!S.air&&!T,dance:S.mode==='win'?1:0});
  for(let i=0;i<L.cheeses.length;i++){const c=L.cheeses[i];s3.setScalar(c.got?0:1);e3.set(.35,t*1.9+i*.5,.12);m4.compose(v3.set(c.x,c.y+Math.sin(t*2.2+i)*.07,c.z),q4.setFromEuler(e3),s3);slices.setMatrixAt(i,m4)}slices.instanceMatrix.needsUpdate=true;
  parts.forEach((p,i)=>{if(p.l>0){p.l-=dt;p.v.y-=p.g*dt;p.p.addScaledVector(p.v,dt);p.r+=dt*8;if(p.p.y<p.y&&p.p.y>p.y-.4&&p.v.y<0){p.p.y=p.y+.005;p.v.y*=-.25;p.v.x*=.6;p.v.z*=.6}}const k=p.l>0?p.s*Math.min(1,p.l*4):0;e3.set(p.r,i,p.r*.7);m4.compose(p.p,q4.setFromEuler(e3),s3.set(k,k*.6,k));pm.setMatrixAt(i,m4)});pm.instanceMatrix.needsUpdate=true;
  L.flags.forEach((f,i)=>{const a=f.geometry.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j)-.025;a.setZ(j,Math.sin(x*6-t*6+i)*.09*x)}a.needsUpdate=true;f.geometry.computeVertexNormals()});
  L.trophyMesh.rotation.y=t*.5;
  // солнце идёт за игроком (с привязкой к текселям, чтобы тень не дрожала)
  const ts=SH*2/sun.shadow.mapSize.x*4;v3.copy(S.pos);v3.x+=-Math.sin(S.camYaw)*7;v3.z+=-Math.cos(S.camYaw)*7;v3.x=Math.round(v3.x/ts)*ts;v3.y=Math.round(v3.y/ts)*ts;v3.z=Math.round(v3.z/ts)*ts;sun.target.position.copy(v3);sun.position.copy(v3).addScaledVector(SUN,42);
  camera(dt,t);sky.position.copy(cam.position);sky.material.uniforms.uCam.value.copy(cam.position);sky.material.uniforms.uT.value=t;
  // сырный индикатор заряда у головы
  const pie=$('pie');if(S.charge>.02&&S.mode==='play'){v3.copy(mouse.root.position);v3.y+=.75;v3.x+=Math.cos(S.camYaw)*.62;v3.z-=Math.sin(S.camYaw)*.62;v3.project(cam);pie.style.opacity=1;pie.style.transform=`translate(${(v3.x*.5+.5)*innerWidth}px,${(-v3.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${S.charge>=1?1.15+Math.sin(t*22)*.05:1})`;pie.style.setProperty('--p',S.charge)}else pie.style.opacity=0;
}
const look=new THREE.Vector3(),camP=new THREE.Vector3();let orbit=0,camInit=false;
function camera(dt,t){
  const asp=innerWidth/innerHeight,port=smooth(1.2,.6,asp);
  if(S.mode==='menu'){const a=S.yaw+2.5+Math.sin(t*.22)*.35,d=lerp(3.9,5.3,port);cam.fov=lerp(42,50,port);camP.set(S.pos.x-Math.sin(a)*-d,S.pos.y+1.55,S.pos.z+Math.cos(a)*d);look.set(S.pos.x,S.pos.y+lerp(1.2,1.3,port),S.pos.z);if(asp>1.2){const k=1.25;look.x-=Math.cos(a)*k;look.z-=Math.sin(a)*k}cam.position.copy(camP);cam.lookAt(look);cam.updateProjectionMatrix();camInit=false;return}
  if(S.mode==='win')orbit=damp(orbit,2.6+Math.sin(t*.4)*.25,1.6,dt);else orbit=damp(orbit,0,6,dt);
  S.camYaw+=wrap(S.yaw-S.camYaw)*(1-Math.exp(-(S.topple?1.5:5)*dt));if(!S.dead)S.camY=damp(S.camY,S.pos.y,S.air?4:8,dt);
  const a=S.camYaw+orbit,d=lerp(4.15,4.9,port)+Math.abs(S.v)*.07,h=lerp(2.05,2.55,port);cam.fov=damp(cam.fov,lerp(54,66,port)+Math.max(0,Math.abs(S.v)-6)*1.3,4,dt);
  const px=S.pos.x+Math.sin(a)*d,pz=S.pos.z+Math.cos(a)*d;cam.position.set(px,S.camY+h,pz);
  look.set(S.pos.x-Math.sin(a)*1.6,S.camY+lerp(1.12,1.2,port),S.pos.z-Math.cos(a)*1.6);if(S.dead)look.y=S.pos.y;if(S.mode==='win'){const k=smooth(0,2.2,orbit);look.x+=(S.pos.x-look.x)*k;look.z+=(S.pos.z-look.z)*k;look.y-=k*port*1.35;if(asp>1.2){look.x+=Math.cos(a)*1.5*k;look.z-=Math.sin(a)*1.5*k}}
  cam.lookAt(look);cam.rotateZ(-S.lean*(S.topple?.0:.05));cam.updateProjectionMatrix()}
let pr=Math.min(devicePixelRatio||1,touch?1.75:2),slow=0,acc=0,fr=0;
function size(){renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
let last=0,paused=false,time=0;
function advance(dt){time+=dt;const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;for(let i=0;i<n;i++){S.t+=h;for(const d of L.dyn)d(S.t,h);if(S.mode==='play'||S.mode==='win'){if(S.mode==='win'){inp.x=0;inp.y=0;inp.hop=false;S.v*=Math.exp(-2.2*h)}step(h);if(S.mode==='play'&&!S.dead)logic(h)}}
  if(S.mode==='play'){S.run+=dt;sfx.roll(S.v,!S.air&&!S.topple)}else sfx.roll(0,false)}
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(paused||window.__manual)return;const dt=Math.min(.05,raw);if(!(dt>0))return;advance(dt);visuals(dt,time);renderer.render(scene,cam);
  if(S.mode==='play')$('time').textContent=fmt(S.run);
  // авто-качество: держим плавность
  if(raw<.3){acc+=raw;if(++fr>=50){const ms=acc/fr*1000;fr=acc=0;if(ms>22&&++slow>=2&&pr>.8){pr=Math.max(.8,pr*.84);slow=0;size()}else if(ms<=22)slow=0}}}
const fmt=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}.${(s*10|0)%10}`;
function hud(){$('cheese').textContent=`${S.got}/${L.cheeses.length}`}
let tt;function toast(s){const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1500)}
// ───────── экраны ─────────
function show(m){document.body.dataset.mode=m}
function reset(){S.run=0;S.got=0;S.falls=0;S.ck=-1;S.combo=0;L.cheeses.forEach(c=>c.got=false);L.checks.forEach(c=>{c.on=false;c.flags.forEach(f=>f.material.color.set(0xe4ddd2))});place(L.start);hud()}
function start(){initAudio();setSound(sound);reset();S.mode='play';show('play');canvasEl.focus();$('hint').classList.remove('off');setTimeout(()=>$('hint').classList.add('off'),14000)}
function win(){S.mode='win';show('win');$('toast').classList.remove('on');sfx.win();for(let i=0;i<5;i++)setTimeout(()=>emit(26,S.pos.x,S.pos.y+2.5,S.pos.z,9,8,{c:CO,size:.06,life:2.4,g:6,y:S.pos.y}),i*260);
  const n=L.cheeses.length,best=store.get('best',0),rec=!best||S.run<best;if(rec)store.set('best',S.run);const total=store.get('total',0)+S.got,old=store.get('total',0);store.set('total',total);
  const stars=1+(S.got>=n*.6)+(S.falls<=3);$('stars').innerHTML=[0,1,2].map(i=>`<svg viewBox="-12 -12 24 24" class="${i<stars?'on':''}" style="--i:${i}"><path d="M0-10 2.9-3.6 9.9-2.9 4.6 1.8 6.2 8.7 0 5.1-6.2 8.7-4.6 1.8-9.9-2.9-2.9-3.6Z"/></svg>`).join('');
  $('rTime').textContent=fmt(S.run)+(rec?' — рекорд!':'');$('rCheese').textContent=`${S.got} из ${n}`;$('rFalls').textContent=S.falls;const nw=SKINS.find(s=>s.need>old&&s.need<=total);$('rNew').textContent=nw?`Открыт сыр «${nw.name}»!`:'';skins()}
function menu(){reset();S.mode='menu';show('menu');skins();paused=false;pauseAudio(false)}
function skins(){const tot=store.get('total',0),b=store.get('best',0);$('best').textContent=b?`Лучшее время ${fmt(b)}`:'';
  $('skins').replaceChildren(...SKINS.map(s=>{const e=document.createElement('button'),ok=tot>=s.need;e.className='skin'+(s.id===skin?' sel':'')+(ok?'':' lock');e.style.setProperty('--f',s.face);e.style.setProperty('--h',s.hole);e.style.setProperty('--b',s.band);e.innerHTML='<i></i><span></span>';e.lastChild.textContent=ok?s.name:`${tot}/${s.need}`;e.setAttribute('aria-label',ok?s.name:`${s.name}: собери ${s.need} сыра`);e.onclick=()=>{if(ok){setSkin(s.id);skins()}else toast(`Собери ещё ${s.need-tot} сыра`)};return e}))}
function pause(p){if(S.mode!=='play'||p===paused)return;paused=p;show(p?'pause':'play');pauseAudio(p);clearInput()}
let sound=store.get('sound',true);const snd=()=>{document.body.classList.toggle('mute',!sound);$('snd').setAttribute('aria-label',sound?'Выключить звук':'Включить звук')};snd();
$('snd').onclick=()=>{sound=!sound;store.set('sound',sound);setSound(sound);snd()};
$('play').onclick=start;$('again').onclick=start;$('toMenu').onclick=menu;$('pMenu').onclick=menu;$('resume').onclick=()=>pause(false);$('pauseB').onclick=()=>pause(true);$('retry').onclick=()=>{pause(false);if(!S.dead)place(S.ck<0?L.start:L.checks[S.ck])};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
// ───────── управление ─────────
const keys={};function clearInput(){for(const k in keys)keys[k]=0;inp.x=inp.y=0;inp.hop=false;joy=hopId=null;$('stick').classList.remove('on');$('hopB').classList.remove('on');S.charge=-1}
const km=()=>{inp.x=(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0);inp.y=(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0);inp.hop=!!keys.Space};
addEventListener('keydown',e=>{if(e.code==='Escape'){pause(!paused);return}if(S.mode!=='play'||paused)return;if(e.code==='KeyR'&&!e.repeat&&!S.dead)place(S.ck<0?L.start:L.checks[S.ck]);if(/^(Key[WASD]|Arrow|Space)/.test(e.code)){e.preventDefault();if(!e.repeat){keys[e.code]=1;km()}}});
addEventListener('keyup',e=>{if(keys[e.code]){keys[e.code]=0;km()}});addEventListener('blur',clearInput);
let joy=null,hopId=null,jx=0,jy=0;const pad=$('pad'),RAD=58;
pad.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!document.body.classList.contains('touch'))return;e.preventDefault();document.body.classList.add('touch');initAudio();
  if(e.clientX<innerWidth*.55&&joy===null){joy=e.pointerId;jx=e.clientX;jy=e.clientY;const s=$('stick');s.style.left=jx+'px';s.style.top=jy+'px';s.classList.add('on');$('knob').style.transform=''}
  else if(hopId===null){hopId=e.pointerId;inp.hop=true;$('hopB').classList.add('on')}try{pad.setPointerCapture(e.pointerId)}catch{}});
pad.addEventListener('pointermove',e=>{if(e.pointerId!==joy)return;let x=e.clientX-jx,y=e.clientY-jy;const l=Math.hypot(x,y);if(l>RAD){x*=RAD/l;y*=RAD/l;if(l>RAD*1.5){jx=e.clientX-x*1.5;jy=e.clientY-y*1.5;$('stick').style.left=jx+'px';$('stick').style.top=jy+'px'}}
  $('knob').style.transform=`translate(${x}px,${y}px)`;x/=RAD;y/=RAD;const dz=v=>Math.sign(v)*clamp((Math.abs(v)-.14)/.72);inp.x=dz(x);inp.y=-dz(y);if(inp.y>.1)inp.y=Math.min(1,inp.y*1.25+.12)});
const up=e=>{if(e.pointerId===joy){joy=null;inp.x=inp.y=0;$('stick').classList.remove('on')}if(e.pointerId===hopId){hopId=null;inp.hop=false;$('hopB').classList.remove('on')}};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);
for(const n of['contextmenu','gesturestart','dblclick'])addEventListener(n,e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(e.cancelable&&!e.target.closest?.('.card'))e.preventDefault()},{passive:false});
reset();for(const d of L.dyn)d(0,0);visuals(.016,0);renderer.compile(scene,cam);await tick(1);
window.__g={S,L,inp,hop,step,advance,visuals,render:()=>renderer.render(scene,cam),place,start,win,cam,renderer,scene};
menu();document.body.classList.add('ready');requestAnimationFrame(n=>{last=n;frame(n)});
}
boot().catch(e=>{console.error(e);$('loadT').textContent='Не удалось запустить 3D. Обнови страницу или открой её в Chrome или Safari.'});
