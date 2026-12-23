import * as THREE from 'three';
import {Vec3} from '../lib/cannon-es.js';
import {makeSky,makeEnv,SUN} from './sky.js';
import {makePost,QUALITY} from './post.js';
import {makePhysics} from './physics.js';
import {makeFx} from './fx.js';
import {makeMaterials,puddle} from './materials.js';
import {buildLevel} from './level.js';
import {buildCellar,cellarMaterials,cellarEnv,BAY,NB,LY,HALF} from './cellar.js';
import {makeWheel,makeSlice,makeMouse,setFur,SKINS,R,HW} from './actors.js';
import {makeCombat,MOVES,RANK} from './combat.js';
import {clamp,lerp,damp,smooth,wrap,rng} from './util.js';
import {initAudio,sfx,setSound,pauseAudio} from './audio.js';
const $=i=>document.getElementById(i),touch=matchMedia('(pointer:coarse)').matches;document.body.classList.toggle('touch',touch);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('rolly.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('rolly.'+k,JSON.stringify(v))}catch{}}};
const tick=s=>new Promise(r=>{$('bar').style.width=s*100+'%';setTimeout(r,16)});

async function boot(){
await tick(.1);await Promise.all(['900 40px Rubik'].map(f=>document.fonts.load(f,'СЫРОКАТ 0123').catch(()=>0)));await tick(.2);
const canvasEl=$('view');let renderer;
renderer=new THREE.WebGLRenderer({canvas:canvasEl,antialias:false,powerPreference:'high-performance',stencil:false});
renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.info.autoReset=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(58,1,.1,900);
const sky=makeSky();const fill=new THREE.DirectionalLight(0xffc9b8,1.5);fill.position.set(.45,.6,1);scene.add(fill);scene.add(sky);await tick(.35);
const sun=new THREE.DirectionalLight(0xffa35c,8.2);sun.castShadow=true;let SH=24;Object.assign(sun.shadow.camera,{near:1,far:130});sun.shadow.bias=-.0005;sun.shadow.normalBias=.035;sun.shadow.radius=1.6;scene.add(sun,sun.target);
const post=makePost(renderer,sun,SUN);
const tex=(n,srgb)=>new THREE.TextureLoader().loadAsync('./assets/'+n+'.jpg').then(t=>{if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t});
const [oak,brick,brickN,stone,rust]=await Promise.all([tex('oak'),tex('brick',1),tex('brick-n'),tex('stone'),tex('rust',1)]);await tick(.5);
const M=makeMaterials(oak),PIER=SUN.clone(),worlds={};let L,phys,fx,slices,room;
const mouse=makeMouse(scene);await tick(.9);
const yawG=new THREE.Group(),leanG=new THREE.Group(),spin=new THREE.Group();yawG.add(leanG);leanG.add(spin);scene.add(yawG,mouse.root);
let skin=store.get('ride','donut'),wheels={};
let ride;function setSkin(id){skin=id;ride=SKINS.find(s=>s.id===id);store.set('ride',id);spin.clear();spin.add(wheels[id]??=makeWheel(SKINS.find(s=>s.id===id)))}setSkin(SKINS.some(s=>s.id===skin&&store.get('total',0)>=s.need)?skin:'donut');
const [sliceG,sliceM]=makeSlice();
function trophy(L,scene){const t=makeWheel(SKINS.find(s=>s.id==='cheddar'));t.scale.setScalar(2.4);t.position.set(L.trophy.x,L.trophy.y+1.45,L.trophy.z);t.rotation.y=Math.PI/2;scene.add(t);L.trophyMesh=t}
// крошки и конфетти
const NP=420,parts=[],pm=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:.7}),NP);pm.frustumCulled=false;pm.castShadow=true;scene.add(pm);let pi=0;
for(let i=0;i<NP;i++){parts.push({p:new THREE.Vector3(0,-99,0),v:new THREE.Vector3(),l:0,s:0,g:14,r:0,y:-99});pm.setColorAt(i,new THREE.Color(1,1,1))}
const CR=[0xc98a28,0x7a4312,0xdba23a,0x5a2c10],CO=[0xe08a2c,0xf2c04a,0x16807c,0xf4eee4,0x9a3f74];
function emit(n,x,y,z,sp,up,o={}){for(let i=0;i<n;i++){const q=parts[pi];q.p.set(x+(Math.random()-.5)*.35,y,z+(Math.random()-.5)*.35);q.v.set((Math.random()-.5)*sp,Math.random()*up,(Math.random()-.5)*sp);q.l=q.L=(o.life||1.1)*(.6+Math.random()*.7);q.s=(o.size||.022)*(.5+Math.random());q.g=o.g||14;q.y=o.y??y;pm.setColorAt(pi,new THREE.Color((o.c||CR)[Math.random()*(o.c||CR).length|0]));pi=(pi+1)%NP}pm.instanceColor.needsUpdate=true}

// ───────── состояние и физика ─────────
const bk=()=>room?'bestC1':'best4',sk=()=>room?'scoreC':'score';
const S={mode:'menu',t:0,run:0,pos:new THREE.Vector3(),yaw:0,v:0,vy:0,lean:0,lv:0,over:0,ground:null,air:false,airT:0,charge:-1,kick:new THREE.Vector3(),spin:0,topple:null,inv:0,ck:-1,got:0,falls:0,camYaw:0,camY:0,safeY:0,rev:0,dead:0,land:0,combo:0,comboT:0,pan:0,vl:0,flip:0,flips:0,boost:0,slow:0,shake:0,flash:0,buf:0,downs:0,wet:0,rough:0};
const inp={x:0,y:0,hop:false};
const G=22,VMAX=8.4;let combat;
function place(c){S.pos.set(c.x,c.y,c.z);S.yaw=S.camYaw=c.yaw;S.camY=c.y;S.v=S.vl=S.vy=S.lean=S.lv=S.over=S.rev=S.flip=S.flips=S.boost=S.buf=0;S.air=false;S.ground=null;S.charge=-1;S.topple=null;S.pend=0;S.kick.set(0,0,0);S.safeY=c.y;S.inv=1;combat?.calm();S.dead=0;S.pan=0;mouse.reset()}
function topOf(b,x,z){const dx=x-b.x,dz=z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw);return b.y+b.hy-clamp(dx*s+dz*c,-b.hz,b.hz)*b.slope+clamp(dx*c-dz*s,-b.hx,b.hx)*(b.roll||0)}
// Опора под круглым ободом: за кромкой колесо ещё держится и опускается по дуге
function groundAt(x,z,y,step){let best=null,by=-1e9;const fx=-Math.sin(S.yaw),fz=-Math.cos(S.yaw);for(const b of L.solids){if(b.off)continue;const dx=x-b.x,dz=z-b.z;if(dx*dx+dz*dz>(b.hx+b.hz+1)**2)continue;const c=Math.cos(b.yaw),s=Math.sin(b.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c,ox=lx-clamp(lx,-b.hx,b.hx),oz=lz-clamp(lz,-b.hz,b.hz);
  let al=0,la=0,top=topOf(b,x,z);if(ox||oz){const wx=ox*c+oz*s,wz=-ox*s+oz*c;al=wx*fx+wz*fz;la=-wx*fz+wz*fx;if(Math.abs(al)>.47||Math.abs(la)>.27)continue;top-=R-Math.sqrt(R*R-al*al)}
  if(top<=y+step&&top>by){by=top;best={b,al,la,y:top}}}
  if(L.surfs)for(const s of L.surfs){const h=s.at(x,z,y,y+step);if(h&&h.y>by){by=h.y;s.b.yaw=Math.atan2(h.gx,h.gz);s.b.slope=-Math.hypot(h.gx,h.gz);best={b:s.b,al:0,la:0,y:h.y}}}return best}
function topple(dir,hard){if(S.topple||S.air&&!hard)return;S.topple={t:0,dir:dir||1,from:S.lean};S.charge=-1;S.flip=0;S.v*=.3;S.vl*=.3;S.boost=0;sfx.squeak();setTimeout(sfx.crash,260)}
function knock(nx,nz,p,up=3){S.kick.set(nx*p,0,nz*p);if(S.topple)return;S.vy=up;S.air=true;S.ground=null;S.v*=.2;S.vl=0;S.flip=0;S.pend=Math.sign(nx*Math.cos(S.yaw)-nz*Math.sin(S.yaw))||1;S.inv=.5;S.shake=.5;S.slow=.12;sfx.crash();fx.spark(S.pos.x,S.pos.y+.8,S.pos.z,16)}
function hop(c){if(S.topple||S.dead||(S.air&&S.airT>.12))return;const tilt=clamp(Math.sin(S.lean),-.95,.95),side=Math.abs(tilt)<.12?0:tilt;S.vl+=side*lerp(4.8,9.8,c);S.lv*=.35;if(Math.abs(side)>.5&&c>.25)toastOnce('Боковой прыжок!');S.vy=lerp(4.8,10.6,c)*(1-.22*side*side)+Math.max(0,S.slopeV||0)+(S.ground?.vy>0?S.ground.vy*.6:0);if(S.ground?.float)S.ground.ovy-=2+c*3;if(S.ground?.bridge)S.ground.bridge.vel[S.ground.bi]-=2+c*3;S.air=true;S.ground=null;S.airT=1;S.flips=0;sfx.hop(c);fx.dust(S.pos.x,S.pos.y,S.pos.z,4+c*6|0)}
function flip(){if(S.flip>0||S.topple||S.dead)return;S.flip=.0001;sfx.up()}
// удар о твёрдое тело: обмен импульсом с учётом массы
function onHit(p,v,m){sfx.knock(Math.min(1,v/8)*(p.kind==='ball'?.6:1),p.kind);if(S.topple||S.dead||S.mode!=='play')return;const k=m/(m+9)*(p.kind==='ball'?.4:1);S.v*=1-k;S.shake=Math.max(S.shake,Math.min(.35,v*.03));if(v>4){const b=p.body.position;fx.dust(b.x,b.y-.3,b.z,2)}}
// всплывающие очки
const pops=Array.from({length:8},()=>{const e=document.createElement('b');$('pops').append(e);return e});let ppi=0;
function pop(s,x,y,z,big){v3.set(x,y,z).project(cam);if(v3.z>1||!isFinite(v3.x))return;const e=pops[ppi];ppi=(ppi+1)%8;e.textContent=s;e.className='';e.style.left=clamp((v3.x*.5+.5)*100,8,92)+'%';e.style.top=clamp((-v3.y*.5+.5)*100,14,80)+'%';void e.offsetWidth;e.className=big?'go big':'go'}
function world(dt){
  // мост: волна бежит по доскам под весом колеса
  for(const b of L.bridges){const n=b.n,o=b.off,v=b.vel;for(let i=0;i<n;i++){const a=i?o[i-1]:0,c=i<n-1?o[i+1]:0;v[i]+=((a+c-2*o[i])*190-o[i]*7-v[i]*1.7)*dt}
    if(S.ground?.bridge===b&&!S.air)v[S.ground.bi]-=(26+Math.abs(S.v)*1.2)*dt;for(let i=0;i<n;i++)o[i]=clamp(o[i]+v[i]*dt,-1.3,.7);
    b.solids.forEach((s,i)=>{s.y=s.by+o[i];s.vy=v[i];const p=b.solids[Math.max(0,i-1)],q=b.solids[Math.min(n-1,i+1)];s.slope=(q.by+o[Math.min(n-1,i+1)]-p.by-o[Math.max(0,i-1)])/(Math.min(n-1,i+1)-Math.max(0,i-1))})}
  // парящие платформы проседают и кренятся
  for(const f of L.floats){const on=S.ground===f&&!S.air;let lx=0,lz=0;if(on){const dx=S.pos.x-f.x,dz=S.pos.z-f.z,c=Math.cos(f.yaw),s=Math.sin(f.yaw);lx=dx*c-dz*s;lz=dx*s+dz*c}
    f.ovy+=(-f.oy*46-f.ovy*3.4-(on?11:0))*dt;f.oy+=f.ovy*dt;f.vtz+=((lz*.03)-f.tz)*40*dt-f.vtz*4*dt;f.tz+=f.vtz*dt;f.vtx+=((-lx*.035)-f.tx)*40*dt-f.vtx*4*dt;f.tx+=f.vtx*dt;const y=f.by+f.oy+Math.sin(S.t*.9+f.ph)*.09;f.vy=(y-f.y)/dt;f.y=y;f.slope=f.tz;f.roll=f.tx;f.mesh.position.y=y+.38;f.mesh.rotation.set(Math.atan(f.tz),f.yaw,Math.atan(f.tx))}
  for(const s of L.seesaws){const on=S.ground===s&&!S.air;let d=0;if(on)d=-((S.pos.x-s.x)*Math.sin(s.yaw)+(S.pos.z-s.z)*Math.cos(s.yaw));const o=s.a;s.va+=((on?-d*2.6:1.1)-s.va*1.6)*dt;s.a+=s.va*dt;if(Math.abs(s.a)>s.max){s.a=Math.sign(s.a)*s.max;if(Math.abs(s.va)>.5)sfx.land(3);s.va*=-.25}s.slope=Math.tan(s.a);s.mesh.rotation.x=s.a}
}
function step(dt){
  const T=S.topple,easy=L.indoor;let ix=T||S.dead?0:inp.x,iy=T||S.dead?0:inp.y;S.inv-=dt;S.boost=Math.max(0,S.boost-dt);
  let fx_=-Math.sin(S.yaw),fz=-Math.cos(S.yaw),fx0=fx_;const vm=VMAX+(S.boost>0?4:0);
  // разгон, тормоз, уклон
  if(!S.air){const tgt=iy*vm*(iy<0?.8:1),brake=tgt*S.v<0||Math.abs(tgt)<Math.abs(S.v);const a=Math.abs(iy)>.08?(brake?(Math.abs(S.v)>vm&&tgt*S.v>0?1.4:12):S.boost>0?16:8*(ride.acc||1)):T?9:3.6;S.v+=clamp(tgt-S.v,-a*dt,a*dt);
    if(S.ground?.slope){const r=S.ground.yaw;S.v-=G*.42*S.ground.slope*-(Math.sin(r)*fx_+Math.cos(r)*fz)*dt;
      // боковой уклон: в трубе колесо скатывается ко дну и само доворачивает
      if(S.ground.surf){const g=clamp(-S.ground.slope*(Math.sin(r)*Math.cos(S.yaw)-Math.cos(r)*Math.sin(S.yaw)),-2,2);S.vl-=G*.3*g*dt;S.yaw+=g*.55*smooth(.5,4,Math.abs(S.v))*Math.sign(S.v)*dt}}}
  else if(Math.abs(iy)>.1)S.v+=clamp(iy*vm*.9-S.v,-2.4*dt,2.4*dt);
  if(S.dash>0){S.dash-=dt;S.v=17;S.vl*=Math.exp(-8*dt);S.lean*=Math.exp(-8*dt);S.inv=Math.max(S.inv,.12);if(S.air)S.vy=Math.max(S.vy,.4);if(S.dash<=0)S.v=9}
  if(S.slam){S.lean*=Math.exp(-14*dt);S.lv=0;S.pend=0;S.inv=Math.max(S.inv,.15);if(S.slam===1&&(S.slamT-=dt)<=0){S.slam=2;S.vy=-24}}
  // руление. Гироскоп: на скорости колесо устойчиво, на месте вихляет
  const sp=Math.abs(S.v),b=smooth(.8,4,sp);
  // Наклон — перевёрнутый маятник: стик заваливает, мышонок выравнивает, тяжесть тянет вниз.
  // До ~70% стика держится дуга, до упора колесо валится, контрруль его спасает.
  const cr=S.charge>=0?1:0;S.pan=damp(S.pan,T||Math.abs(S.lean)>(easy?.66:.74)?1:0,9,dt);
  if(!T){if(S.air)S.lv+=(ix*7-S.lean*3-S.lv*3)*dt;
    else{const hold=ix*S.lean>.02,cap=(hold?1:1.7)*lerp(6,8.2,b)*(1-.25*S.wet*(easy?0:1))+(easy?Math.max(0,Math.abs(S.lean)-.62)*22:0),tq=lerp(3.4,9.4,Math.max(b,cr))+cr*2.5,grav=lerp(4.6,2,b);S.lv+=(ix*tq+grav*Math.sin(S.lean)-cap*Math.tanh(S.lean/.42)-S.lv*4.4)*dt}
    S.lean+=S.lv*dt;if(S.air)S.lean=clamp(S.lean,-1.25,1.25);else if(Math.abs(S.lean)>1.15)topple(Math.sign(S.lean))}
  // колесо само заворачивает туда, куда наклонено
  const dir=S.v<-.3?-1:1,sl=Math.sin(S.lean),d=-(S.air?sl*.7+ix*.35:(sl*3.1*(easy?1.15*(ride.turn||1):1)*b*dir*(ix*sl>.02?1:.5)+ix*2.1*(1-b))*(1-.72*cr))*dt;S.yaw+=d;
  if(S.air)S.vl=clamp(S.vl+ix*2.6*dt,-9,9);
  // занос: скорость сохраняет направление, сцепление её доворачивает
  {const c=Math.cos(d),s=Math.sin(d),v=S.v*c-S.vl*s,l=S.v*s+S.vl*c;S.v=v;S.vl=l;{const slip=Math.abs(S.lean)>.62&&sp>6?1:0,gr=S.air?.15:lerp(lerp(11,3.1,slip),1.5,S.wet*.75),e=S.vl*(1-Math.exp(-gr*dt));S.vl-=e;S.v+=Math.sign(S.v)*Math.abs(e)*(S.air?0:.5)*(Math.abs(S.v)<vm+1?1:0)}}
  fx_=-Math.sin(S.yaw);fz=-Math.cos(S.yaw);const rx=Math.cos(S.yaw),rz=-Math.sin(S.yaw);
  let mx=fx_*S.v+rx*S.vl+S.kick.x,mz=fz*S.v+rz*S.vl+S.kick.z;S.kick.multiplyScalar(Math.exp(-(S.air?.8:5)*dt));
  if(S.ground){S.pos.x+=S.ground.vx*dt;S.pos.z+=S.ground.vz*dt;S.pos.y+=S.ground.vy*dt}
  S.pos.x+=mx*dt;S.pos.z+=mz*dt;S.spin+=S.v/R*dt;
  if(S.air){S.vy-=G*dt*(S.vy>0?1:1.08);S.pos.y+=S.vy*dt;S.airT+=dt}
  if(S.flip>0){S.flip+=dt/.52;if(S.flip>=1){S.flip=0;S.flips++;fx.spark(S.pos.x,S.pos.y+1,S.pos.z,14,[3,7,6],5)}}
  // земля
  if(!S.dead){const g=groundAt(S.pos.x,S.pos.z,S.pos.y,S.air&&S.vy<0?.45:.3),hold=g&&(g.b.bridge||g.b.float?.5:.27);
    if(g&&(S.air?(S.vy<=0&&S.pos.y<=g.y):S.pos.y-g.y<hold)){const was=S.air,vy=Math.max(-13,S.vy);S.slopeV=g.b.slope?-S.v*g.b.slope*(Math.sin(g.b.yaw)*fx_+Math.cos(g.b.yaw)*fz):0;S.pos.y=was?g.y:damp(S.pos.y,g.y,g.b.dynamic?70:40,dt);S.ground=g.b;S.air=false;S.airT=0;S.vy=0;S.safeY=g.y;S.wet=g.b.slope||g.b.dynamic?0:puddle(S.pos.x,S.pos.z);S.edge=Math.abs(g.al)>.02||Math.abs(g.la)>.02;
      // на кромке тяжесть скатывает колесо по дуге обода, а бок свешивается и тянет в наклон
      if(!T&&S.edge){if(Math.abs(g.al)>.1)S.v+=g.al/R*G*.5*dt;S.lv+=g.la*34*dt}
      if(was){S.land=clamp(-vy/11,.25,1);if(g.b.float)g.b.ovy+=vy*.34;if(g.b.bridge){const q=g.b.bridge;for(let k=-1;k<2;k++)if(q.vel[g.b.bi+k]!==undefined)q.vel[g.b.bi+k]+=vy*(k?.3:.6)}if(g.b.half){const l=-((S.pos.x-g.b.x)*Math.sin(g.b.yaw)+(S.pos.z-g.b.z)*Math.cos(g.b.yaw));g.b.va+=vy*l*.05}
        if(vy<-3){sfx.land(-vy);S.wet>.4?(fx.splash(S.pos.x,g.y,S.pos.z,0,0,22),sfx.splash()):fx.dust(S.pos.x,g.y,S.pos.z,Math.min(16,-vy*1.3|0),clamp(-vy/8,.6,1.6))}if(vy<-9)S.shake=.3;
        if(S.slam){S.slam=S.flip=S.lean=S.lv=0;S.v*=.4;combat.slamLand()}
        if(S.pend){topple(S.pend,1);S.pend=0}else if(S.flip>.1&&S.flip<.86){topple(Math.random()<.5?1:-1,1)}else if(Math.abs(S.lean)>1.18)topple(Math.sign(S.lean));
        else{S.lv-=S.lean*2.4*S.land;if(S.flip>=.86){S.flips++;S.flip=0}S.flip=0;if(S.flips){S.boost=1.1+S.flips*.5;S.v=Math.max(S.v,0)+3;S.tricks=(S.tricks||0)+S.flips;S.score+=150*S.flips;S.meter=Math.min(1,S.meter+.15*S.flips);toast(S.flips>1?`Сальто ×${S.flips}!`:'Сальто!');sfx.pad();phys.blast(S.pos.x,S.pos.y,S.pos.z,3.4,5);S.shake=.45;S.flash=.12}if(S.buf>0){hop(S.bufC);S.buf=0}}}}
    else if(!S.air){S.air=true;S.vy=S.slopeV||0;S.airT=0;S.ground=null;S.wet=0;S.edge=false}}
  if(!S.air&&!T){if(S.wet>.45&&sp>1.5&&Math.random()<sp*dt*5){fx.splash(S.pos.x,S.pos.y,S.pos.z,mx,mz,2);if(Math.random()<.12)sfx.splash(.35)}
    if(Math.abs(S.vl)>1.25){S.sk=(S.sk||0)+Math.hypot(mx,mz)*dt;if(S.sk>.22){fx.skid(S.pos.x,S.pos.y,S.pos.z,Math.atan2(-mx,-mz),.34);S.sk=0;fx.dust(S.pos.x,S.pos.y,S.pos.z,1,.7)}}if(S.boost>0&&Math.random()<dt*50)fx.spark(S.pos.x,S.pos.y+.06,S.pos.z,1,[9,4,1],3)}
  S.buf-=dt;
  // стенки
  const y0=S.pos.y+.24,y1=S.pos.y+1.5,r=.33,ry=.42;
  const push=(nx,nz,d)=>{S.pos.x+=nx*d;S.pos.z+=nz*d;const vn=mx*nx+mz*nz;if(vn<0){const f=fx_*nx+fz*nz,im=-vn;S.vl-=vn*(rx*nx+rz*nz)*1.15;
    if(im>5.8&&Math.abs(f)>.74&&!T&&!S.air&&!(S.dash>0)&&!(S.storm>0)){S.v*=-.32;S.shake=.5;topple(Math.random()<.5?-1:1)}else if(Math.abs(f)>.25){S.v-=vn*f*(im>2?1.35:1);if(im>2.5){sfx.land(im*.6);S.shake=Math.max(S.shake,.2)}}const k=S.kick.x*nx+S.kick.z*nz;if(k<0){S.kick.x-=nx*k*1.4;S.kick.z-=nz*k*1.4}}};
  for(const o of L.solids){if(o.off||(o.slope&&!o.float)||o.bridge||y0>o.y+o.hy||y1<o.y-o.hy)continue;const dx=S.pos.x-o.x,dz=S.pos.z-o.z;if(dx*dx+dz*dz>(o.hx+o.hz+1)**2)continue;const c=Math.cos(o.yaw),s=Math.sin(o.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c,qx=clamp(lx,-o.hx,o.hx),qz=clamp(lz,-o.hz,o.hz);let ex=lx-qx,ez=lz-qz,d=Math.hypot(ex,ez);if(d>=r)continue;
    if(o.smash&&Math.hypot(mx,mz)>5.2){phys.smash(o,mx,mz);S.v*=.72;S.shake=.6;S.slow=.16;S.flash=.1;sfx.crash();fx.dust(o.x,o.y,o.z,14,1.6);fx.spark(S.pos.x,S.pos.y+.7,S.pos.z,14);toast('В щепки!');continue}
    if(d<1e-5){const px=o.hx-Math.abs(lx),pz=o.hz-Math.abs(lz);if(px<pz){ex=Math.sign(lx)||1;ez=0;d=-px}else{ex=0;ez=Math.sign(lz)||1;d=-pz}}else{ex/=d;ez/=d}push(ex*c+ez*s,-ex*s+ez*c,r-d)}
  for(const o of L.cyls){if(y0>o.y1||y1<o.y0)continue;const dx=S.pos.x-o.x,dz=S.pos.z-o.z,d=Math.hypot(dx,dz);if(d<o.r+ry&&d>1e-4)push(dx/d,dz/d,o.r+ry-d)}
  if(L.surfs)for(const s of L.surfs)s.wall?.(S.pos,push);
  for(const h of L.hazards){const dx=S.pos.x-h.x,dz=S.pos.z-h.z;
    if(h.type==='pad'){if(!S.air&&!S.topple&&Math.hypot(dx,dz)<h.r&&Math.abs(S.pos.y-h.y)<.3){S.vy=h.power;S.air=true;S.ground=null;S.airT=1;S.flips=0;S.charge=-1;S.shake=.3;sfx.pad();fx.spark(S.pos.x,S.pos.y+.2,S.pos.z,26,[3,7,6],7)}continue}
    if(S.inv>0||S.topple||S.dead)continue;
    if(h.type==='arm'){if(S.pos.y>h.y1||S.pos.y+1.2<h.y0)continue;const c=Math.cos(h.yaw),s=Math.sin(h.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx)<h.L&&Math.abs(lz)<.5){const sg=Math.sign(lz)||1;knock(s*sg,c*sg,5.5)}}
    else{const dy=S.pos.y+.8-h.y,d=Math.hypot(dx,dz);if(Math.hypot(d,Math.max(0,Math.abs(dy)-.6))<h.r+.36){const vl=Math.hypot(h.vx,h.vz)||1;knock(h.vx/vl,h.vz/vl,9,4);sfx.bell()}}}
  // падение: колесо ложится и дребезжит, как монета
  if(T){T.t+=dt;const fall=smooth(0,.36,T.t);let l=lerp(T.from,T.dir*Math.PI/2,fall);if(T.t>.36&&T.t<.95){const q=(T.t-.36)/.59;l-=T.dir*Math.abs(Math.sin(q*q*26+q*9))*.2*(1-q)**1.6}if(!S.air||T.t<.4)S.lean=l;if(T.t>.95)S.lean=T.dir*Math.PI/2*(1-smooth(.95,1.55,T.t));
    if(T.t>.34&&!T.c){T.c=1;const cx=S.pos.x+rx*T.dir*.6,cz=S.pos.z+rz*T.dir*.6;if(!S.air&&!S.ground?.surf&&!L.solids.some(b=>{const dx=cx-b.x,dz=cz-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw);return !b.off&&Math.abs(dx*c-dz*s)<b.hx+.06&&Math.abs(dx*s+dz*c)<b.hz+.06&&Math.abs(topOf(b,cx,cz)-S.pos.y)<.6})){S.kick.set(rx*T.dir*3.4,0,rz*T.dir*3.4);S.pos.x+=rx*T.dir*.5;S.pos.z+=rz*T.dir*.5;S.air=true;S.ground=null;S.vy=1}S.shake=.4;fx.dust(S.pos.x+rx*T.dir*.6,S.pos.y,S.pos.z+rz*T.dir*.6,14,1.3);emit(12,S.pos.x+rx*T.dir*.6,S.pos.y+.1,S.pos.z+rz*T.dir*.6,3.5,2.5)}if(T.t>1.55&&!T.u){T.u=1;sfx.up()}if(T.t>1.85){S.topple=null;S.lean=S.lv=S.over=0;S.inv=.9}}
  if(!S.dead&&S.pos.y<S.safeY-8){S.dead=.001;S.falls++;sfx.fall();$('fade').classList.add('on')}
  if(S.dead){S.dead+=dt;if(S.dead>.75&&S.dead<9){place(S.ck<0?L.start:L.checks[S.ck]);$('fade').classList.remove('on')}}
  S.mx=mx;S.mz=mz;
}
function logic(dt){
  const edge=inp.hop&&!S.wasHop;S.wasHop=inp.hop;if(edge&&S.air&&S.airT>.12&&S.flip<=0){const g=groundAt(S.pos.x,S.pos.z,S.pos.y,S.air&&S.vy<0?.45:.3),h=g?S.pos.y-g.y:9,tl=(S.vy+Math.sqrt(Math.max(0,S.vy*S.vy+2*G*h)))/G;if(tl>.42){flip();S.noCh=true}}if(!inp.hop)S.noCh=false;
  if(inp.hop&&!S.noCh&&!S.topple&&!S.dead){if(S.charge<0)S.charge=0;S.charge=Math.min(1,S.charge+dt/.58)}else if(S.charge>=0){if(!inp.hop&&!S.topple){if(S.air&&S.airT>.12){S.buf=.16;S.bufC=S.charge}else hop(S.charge)}S.charge=-1}
  // страйк!
  S.pinT=(S.pinT||0)-dt;if(S.pinT<0){S.pinT=.25;let n=0;for(const p of L.props)if(p.kind==='pin'&&!p.hit){p.body.vectorToWorldFrame(UPC,UPV);if(UPV.y<.7||p.body.position.y<p.y-.4){p.hit=true;n++}}if(n){S.downs+=n;S.score+=n*20;if(n>=5){S.score+=300;S.meter=Math.min(1,S.meter+.2);toast('Страйк!');sfx.check()}}}
  L.cheeses.forEach((c,i)=>{if(!c.got&&Math.hypot(c.x-S.pos.x,c.z-S.pos.z)<.95&&c.y>S.pos.y-.45&&c.y<S.pos.y+2.4){c.got=true;S.got++;S.combo=S.comboT>0?S.combo+1:0;S.comboT=2;S.score+=10;S.meter=Math.min(1,S.meter+.03);sfx.cheese(S.combo);emit(10,c.x,c.y,c.z,4,4,{c:[0xf2b429,0xffdf80],size:.03,y:-99});hud()}});S.comboT-=dt;
  for(const c of L.checks){if(c.on)continue;const dx=S.pos.x-c.x,dz=S.pos.z-c.z,f=-Math.sin(c.fyaw)*dx-Math.cos(c.fyaw)*dz,s=Math.cos(c.fyaw)*dx-Math.sin(c.fyaw)*dz;if(f>0&&f<(c.far||8)&&Math.abs(s)<(c.far?10:7)&&Math.abs(S.pos.y-c.y)<1){c.on=true;S.ck=c.i;c.flags.forEach(m=>m.material.color.set(0xe07a1c));sfx.check();toast(c.tip||'Чекпоинт!');emit(24,c.x,c.y+2,c.z,7,5,{c:CO,size:.05,life:1.6,g:6,y:c.y})}}
  if(L.indoor){if(S.got===L.cheeses.length)win();return}
  const F=L.finish,dx=S.pos.x-F.x,dz=S.pos.z-F.z;if(-Math.sin(F.yaw)*dx-Math.cos(F.yaw)*dz>0&&S.pos.y>F.y-1&&Math.hypot(dx,dz)<12&&S.ck>=L.checks.length-1&&combat.boss.gone&&S.mode==='play')win();
}
// ───────── кадр ─────────
const UPC=new Vec3(0,1,0),UPV=UPC.clone();
const v3=new THREE.Vector3(),v5=new THREE.Vector3(),q5=new THREE.Quaternion(),m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),e3=new THREE.Euler(),s3=new THREE.Vector3(),mp=new THREE.Vector3();let revS=0,mBack=0;
function visuals(dt,t){
  const fa=S.flip>0?-smooth(0,1,S.flip)*Math.PI*2:0,ax=v5.set(Math.cos(S.yaw),0,-Math.sin(S.yaw)).clone(),piv=S.pos.clone();piv.y+=1.15;const turn=p=>{if(fa)p.sub(piv).applyAxisAngle(ax,fa).add(piv);return p};q5.setFromAxisAngle(ax,fa);
  yawG.position.copy(turn(v5.copy(S.pos)));const sa=S.spinT>0?-(1-S.spinT/.5)*Math.PI*4:0;yawG.rotation.set(0,S.yaw+sa,0);if(fa)yawG.quaternion.premultiply(q5);const gs=S.ground?.surf&&!S.air?S.ground:0;S.bank=damp(S.bank||0,gs&&!S.topple?Math.atan(clamp(-gs.slope*(Math.sin(gs.yaw)*Math.cos(S.yaw)-Math.cos(gs.yaw)*Math.sin(S.yaw)),-1.6,1.6)):0,14,dt);const LN=S.lean-S.bank;
  // пончик катится по скруглению, крышка — по ребру
  const LU=ride.r?ride.r*(1-Math.cos(S.lean)):HW*Math.sin(Math.abs(S.lean));leanG.rotation.z=-LN;leanG.position.set(0,LU,0);spin.position.y=R;spin.rotation.x=-S.spin;
  S.land=Math.max(0,S.land-dt*3.2);const T=S.topple,A=Math.sin(LN),C=Math.cos(LN);
  // мышь стоит на колесе, а при падении спрыгивает и поднимает его
  let x=A*2*R,y=C*2*R+LU-.005,z=0,push=0;S.rev=S.v<-.35||(inp.y<-.3&&S.v<.5)?1:S.v>.2||inp.y>.2?0:S.rev;revS=damp(revS,S.rev,9,dt);let ry=Math.PI*(1-revS),lean=S.lean*.42-S.bank*.5;
  if(T){const g=-T.dir*.36,k=smooth(.05,.42,T.t),h=Math.sin(clamp(T.t/.42)*Math.PI)*.35,j=smooth(1.55,1.9,T.t);const sx=lerp(Math.sin(T.from)*2*R,g,k),sy=lerp(2*R,0,k)+h;x=lerp(sx,0,j);y=lerp(sy,2*R,j)+Math.sin(j*Math.PI)*.35;push=smooth(.6,.95,T.t)*(1-smooth(1.4,1.6,T.t));ry=lerp(Math.PI,Math.PI+(T.dir>0?-1.3:1.3),k*(1-j));lean=0}
  mp.set(x,y,z).applyAxisAngle(v3.set(0,1,0),S.yaw).add(S.pos);mouse.root.position.copy(turn(mp));mouse.root.rotation.set(0,S.yaw+ry+sa,0,'YXZ');mouse.root.rotateZ(lean*(revS>.5?-1:1));if(fa)mouse.root.quaternion.premultiply(q5);
  const crouch=T?0:Math.max(S.charge>=0?.35+S.charge*.65:0,S.air&&S.airT>.05?(S.flip>0||S.slam?1:.7):0,S.dash>0?.8:0,S.land);
  mouse.update(dt,t,{hot:!T&&S.charge>.55?smooth(.55,1,S.charge):0,throw:S.throwT>0?1:0,speed:S.rev?-S.v:S.v,run:T?0:(S.air?0:S.v*(S.rev?-1:1)*.55),lean:S.lean*(revS>.5?-1:1),crouch,air:S.air,vy:S.vy,push:Math.max(push,S.throwT>0||S.dash>0?1:0),panic:Math.max(S.pan*(T&&T.t>.5?0:1),S.dead?1:0),idle:Math.abs(S.v)<.4&&!S.air&&!T,dance:S.mode==='win'?1:0});
  for(let i=0;i<L.cheeses.length;i++){const c=L.cheeses[i];s3.setScalar(c.got?0:1);e3.set(.35,t*1.9+i*.5,.12);m4.compose(v3.set(c.x,c.y+Math.sin(t*2.2+i)*.07,c.z),q4.setFromEuler(e3),s3);slices.setMatrixAt(i,m4)}slices.instanceMatrix.needsUpdate=true;
  parts.forEach((p,i)=>{if(p.l>0){p.l-=dt;p.v.y-=p.g*dt;p.p.addScaledVector(p.v,dt);p.r+=dt*8;if(p.p.y<p.y&&p.p.y>p.y-.4&&p.v.y<0){p.p.y=p.y+.005;p.v.y*=-.25;p.v.x*=.6;p.v.z*=.6}}const k=p.l>0?p.s*Math.min(1,p.l*4):0;e3.set(p.r,i,p.r*.7);m4.compose(p.p,q4.setFromEuler(e3),s3.set(k,k*.6,k));pm.setMatrixAt(i,m4)});pm.instanceMatrix.needsUpdate=true;
  L.flags.forEach((f,i)=>{const a=f.geometry.attributes.position;for(let j=0;j<a.count;j++){const x=a.getX(j)-.025;a.setZ(j,Math.sin(x*6-t*6+i)*.09*x)}a.needsUpdate=true;f.geometry.computeVertexNormals()});
  if(L.trophyMesh)L.trophyMesh.rotation.y=t*.5;
  if(room)lampSun(dt);
  if(S.mode==='play'){if(S.charge>.4&&!T){S.dr=(S.dr||0)+dt*(8+S.charge*34);while(S.dr>1){S.dr--;const p=mouse.root.position;emit(1,p.x,p.y+.55,p.z,3.4,2.6,{c:[0xfff1da,0xd8c8b0],size:.012,life:.6,g:7,y:S.pos.y})}}
    if(ride.crumb&&!S.air&&!T&&Math.abs(S.v)>1){S.cb=(S.cb||0)+Math.abs(S.v)*dt;if(S.cb>.3){S.cb=0;emit(2,S.pos.x,S.pos.y+.03,S.pos.z,.9,1.1,{c:ride.crumb,size:.02,life:9,y:S.pos.y})}}}
  // солнце идёт за игроком (с привязкой к текселям, чтобы тень не дрожала)
  const ts=SH*2/sun.shadow.mapSize.x*8;v3.copy(S.pos);v3.x+=-Math.sin(S.camYaw)*SH*.55;v3.z+=-Math.cos(S.camYaw)*SH*.55;v3.x=Math.round(v3.x/ts)*ts;v3.y=Math.round(v3.y/ts)*ts;v3.z=Math.round(v3.z/ts)*ts;sun.target.position.copy(v3);sun.position.copy(v3).addScaledVector(SUN,70);
  combat.visuals(dt,t);camera(dt,t);phys.sync();ui();fx.update(dt,t,cam);sky.position.copy(cam.position);sky.material.uniforms.uCam.value.copy(cam.position);sky.material.uniforms.uT.value=t;
  // сырный индикатор заряда у головы
  const pie=$('pie');if(S.charge>.02&&S.mode==='play'){v3.copy(mouse.root.position);v3.y+=.75;v3.x+=Math.cos(S.camYaw)*.62;v3.z-=Math.sin(S.camYaw)*.62;v3.project(cam);pie.style.opacity=1;pie.style.transform=`translate(${(v3.x*.5+.5)*innerWidth}px,${(-v3.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${S.charge>=1?1.15+Math.sin(t*22)*.05:1})`;pie.style.setProperty('--p',S.charge)}else pie.style.opacity=0;
}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1;const look=new THREE.Vector3(),camP=new THREE.Vector3();let orbit=0,camK=1;
// в подвале камера не проходит сквозь колонны, коробки и стенки труб
function camClear(x0,y0,z0,x1,y1,z1){const n=16;for(let i=3;i<=n;i++){const t=i/n,x=lerp(x0,x1,t),y=lerp(y0,y1,t),z=lerp(z0,z1,t);let hit=false;for(const c of L.cyls)if(y>c.y0-.2&&y<c.y1+.2&&Math.hypot(x-c.x,z-c.z)<c.r+.25){hit=true;break}
    if(!hit)for(const b of L.solids){if(b.slope||b.hx>HALF&&b.hz>HALF)continue;const dx=x-b.x,dz=z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw);if(Math.abs(dx*c-dz*s)<b.hx+.2&&Math.abs(dx*s+dz*c)<b.hz+.2&&y>b.y-b.hy-.2&&y<b.y+b.hy+.2){hit=true;break}}
    if(!hit)for(const s of L.surfs)if(s.cam?.(x,y,z)===2){hit=true;break}if(hit)return Math.max(.3,(i-1)/n)}return 1}
// ближайшие лампы светят на мышонка и дают тень
const LS=new THREE.Vector3(0,1,0);function lampSun(dt){let ax=0,ay=0,az=0;const bx=S.pos.x/BAY-.5,bz=S.pos.z/BAY-.5;for(let i=0;i<4;i++){const kx=Math.floor(bx)+(i&1),kz=Math.floor(bz)+(i>>1);if(Math.max(Math.abs(kx+.5),Math.abs(kz+.5))>NB/2)continue;const h=Math.sin(kx*12.98+kz*78.23)*43758.5453;if(h-Math.floor(h)<.1)continue;const x=(kx+.5)*BAY-S.pos.x,y=LY-S.pos.y,z=(kz+.5)*BAY-S.pos.z,w=1/(x*x+y*y+z*z)**2;ax+=x*w;ay+=y*w;az+=z*w}
  const l=Math.hypot(ax,ay,az);if(l>0){v3.set(ax/l,Math.max(.4,ay/l),az/l).normalize();LS.lerp(v3,1-Math.exp(-3*dt)).normalize();SUN.copy(LS)}}
function camera(dt,t){
  const asp=innerWidth/innerHeight,port=smooth(1.2,.6,asp);
  if(S.mode==='menu'){const a=S.yaw+2.75+Math.sin(t*.22)*.35,d=lerp(3.9,5.3,port);cam.fov=lerp(42,50,port);camP.set(S.pos.x-Math.sin(a)*-d,S.pos.y+1.55,S.pos.z+Math.cos(a)*d);look.set(S.pos.x,S.pos.y+lerp(1.2,1.3,port),S.pos.z);if(asp>1.2){const k=1.25;look.x-=Math.cos(a)*k;look.z-=Math.sin(a)*k}cam.position.copy(camP);cam.lookAt(look);cam.updateProjectionMatrix();post.fx.uDof.value=1;post.fx.uFocus.value=d;post.fx.uSpeed.value=0;return}
  if(S.mode==='win')orbit=damp(orbit,2.6+Math.sin(t*.4)*.25,1.6,dt);else orbit=damp(orbit,0,6,dt);
  S.camYaw+=wrap(S.yaw-S.camYaw)*(1-Math.exp(-(S.topple?1:S.air?1.6:3.4)*dt));if(!S.dead)S.camY=damp(S.camY,S.pos.y,S.air?4:8,dt);
  const a=S.camYaw+orbit,d=lerp(4.15,4.9,port)+Math.abs(S.v)*.07,h=room?lerp(1.72,2.0,port):lerp(2.05,2.55,port);cam.fov=damp(cam.fov,lerp(55,67,port)+clamp(Math.abs(S.v)-6,0,8)*1.7,5,dt);
  let px=S.pos.x+Math.sin(a)*d,pz=S.pos.z+Math.cos(a)*d;if(room){const k=camClear(S.pos.x,S.pos.y+1.5,S.pos.z,px,S.camY+h,pz);camK=k<camK?damp(camK,k,22,dt):damp(camK,k,3,dt);px=lerp(S.pos.x,px,camK);pz=lerp(S.pos.z,pz,camK)}cam.position.set(px,S.camY+h+(1-(room?camK:1))*.5,pz);
  look.set(S.pos.x-Math.sin(a)*1.6,S.camY+lerp(1.12,1.2,port),S.pos.z-Math.cos(a)*1.6);if(S.dead)look.y=S.pos.y;if(S.mode==='win'){const k=smooth(0,2.2,orbit);look.x+=(S.pos.x-look.x)*k;look.z+=(S.pos.z-look.z)*k;look.y-=k*port*1.35;if(asp>1.2){look.x+=Math.cos(a)*1.5*k;look.z-=Math.sin(a)*1.5*k}}
  S.shake=Math.max(0,S.shake-dt*1.6);const k=S.shake*S.shake*.35*calm;cam.position.x+=Math.sin(t*71)*k;cam.position.y+=Math.sin(t*83+1)*k;cam.lookAt(look);cam.rotateZ(-S.lean*(S.topple?0:.05)+Math.sin(t*67)*k*.12);cam.updateProjectionMatrix();
  post.fx.uDof.value=S.mode==='win'?.8:0;post.fx.uFocus.value=d;S.flash=Math.max(0,S.flash-dt*.7);post.fx.uFlash.value=S.flash*calm;post.fx.uSpeed.value=damp(post.fx.uSpeed.value,calm*(S.dash>0?.3:S.boost>0?.16:smooth(8.6,13,Math.abs(S.v))*.12),6,dt)}
let qSet=store.get('quality','auto'),qn=qSet==='auto'?(touch?'high':'ultra'):qSet,pk=1,slow=0,acc=0,fr=0;
function size(){const q=QUALITY[qn],pr=Math.min(devicePixelRatio||1,q.pr)*pk,w=Math.max(2,Math.round(innerWidth*pr)),h=Math.max(2,Math.round(innerHeight*pr));renderer.setPixelRatio(1);renderer.setSize(w,h,false);post.resize(w,h,q);if(fx)fx.soft.value=h/2;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
function quality(n){qn=n;const q=QUALITY[n];SH=q.span;Object.assign(sun.shadow.camera,{left:-SH,right:SH,top:SH,bottom:-SH});sun.shadow.camera.updateProjectionMatrix();if(sun.shadow.mapSize.x!==q.shadow){sun.shadow.mapSize.set(q.shadow,q.shadow);sun.shadow.map?.dispose();sun.shadow.map=null}setFur(q.fur);size();for(const b of document.querySelectorAll('.gfx'))b.textContent='Графика: '+(qSet==='auto'?'Авто':q.name)}
for(const b of document.querySelectorAll('.gfx'))b.onclick=()=>{const o=['auto','low','high','ultra'];qSet=o[(o.indexOf(qSet)+1)%4];store.set('quality',qSet);pk=1;slow=fr=acc=0;quality(qSet==='auto'?(touch?'high':'ultra'):qSet)};
addEventListener('resize',size);
let last=0,paused=false,time=0;
function advance(dt){time+=dt;if(S.slow>0){S.slow-=dt;dt*=.25}const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;for(let i=0;i<n;i++){S.t+=h;for(const d of L.dyn)d(S.t,h);world(h);if(S.mode==='play'||S.mode==='win'){if(S.mode==='win'){inp.x=0;inp.y=0;inp.hop=false;S.v*=Math.exp(-2.2*h)}step(h);if(S.mode==='play'&&!S.dead)logic(h)}}
  {const f=-Math.sin(S.yaw),k=-Math.cos(S.yaw);phys.step(dt,S.pos,S.mx||0,S.air?S.vy:0,S.mz||0,!S.topple&&!S.dead&&S.mode!=='menu')}
  if(S.mode==='play')combat.step(dt);
  if(S.mode==='play'){S.run+=dt;sfx.roll(S.v,!S.air&&!S.topple)}else sfx.roll(0,false)}
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(paused||window.__manual)return;const dt=Math.min(.05,raw);if(!(dt>0))return;advance(dt);visuals(dt,time);post.render(scene,cam,time);
  if(S.mode==='play'){$('time').textContent=fmt(S.run);$('score').textContent=S.score}
  // авто-качество: держим плавность
  if(raw<.3){acc+=raw;if(++fr>=50){const ms=acc/fr*1000;fr=acc=0;if(qSet==='auto'&&ms>21&&++slow>=2){slow=0;if(pk>.72){pk*=.86;size()}else if(qn!=='low'){pk=1;quality(qn==='ultra'?'high':'low')}}else if(ms<=21)slow=0}}}
const fmt=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}.${(s*10|0)%10}`;
// панели приёмов слева и справа
const chips=MOVES.map(m=>{const e=document.createElement('button');e.className='mv';e.dataset.id=m.id;e.tabIndex=-1;e.innerHTML=`<i></i><svg viewBox="0 0 24 24"><path d="${m.icon}"/></svg><span>${m.name}</span><kbd>${m.key}</kbd>`;const go=ev=>{ev.preventDefault();ev.stopPropagation();if(ev.type==='pointerdown'&&!paused)act(m.id)};e.addEventListener('pointerdown',go);e.addEventListener('mousedown',go);$('mv'+m.side).append(e);return{m,e,c:-1,k:''}});
function act(id){const c=chips.find(c=>c.m.id===id);if(combat.use(id)){c.e.classList.remove('hit');void c.e.offsetWidth;c.e.classList.add('hit')}else if(id==='storm'&&S.meter<1&&S.mode==='play')toast('Бей крабов — шторм зарядится')}
let hk='';function ui(){if(S.mode!=='play')return;for(const c of chips){const st=c.m.id==='storm',v=Math.round((st?(S.storm>0?S.storm/4.5:S.meter):1-clamp(combat.cd[c.m.id]/c.m.cd||0))*50)/50;if(v!==c.c){c.c=v;c.e.style.setProperty('--c',v)}const k=(v<1&&!(st&&S.storm>0)?'mv wait':'mv')+(st&&(S.meter>=1||S.storm>0)?' full':'')+(c.e.classList.contains('hit')?' hit':'');if(k!==c.k){c.k=k;c.e.className=k}}
  const h=S.hits>1?S.hits:0,r=RANK.find(r=>h>=r[0])?.[1]||'Комбо',s=h+r;if(s!==hk){hk=s;$('combo').classList.toggle('on',!!h);if(h){$('cN').textContent='×'+h;$('cR').textContent=r;$('cN').style.animation='none';void $('cN').offsetWidth;$('cN').style.animation=''}}if(h)$('combo').style.setProperty('--c',clamp(S.hitT/3).toFixed(2));
  const b=combat.boss,on=b.st!=='idle'&&!b.dead;$('boss').classList.toggle('on',on);if(on)$('hint').classList.add('off');if(on)$('boss').style.setProperty('--c',Math.max(0,b.hp/b.max))}
function hud(){$('cheese').textContent=`${S.got}/${L.cheeses.length}`}
let tt;const seen={};function toastOnce(s){if(!seen[s]){seen[s]=1;toast(s)}}function toast(s){const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1500)}
// ───────── экраны ─────────
function show(m){document.body.dataset.mode=m}
function reset(){S.run=0;S.got=0;S.falls=0;S.ck=-1;S.combo=0;S.downs=S.tricks=0;combat.reset();phys.reset();fx.clear();L.cheeses.forEach(c=>c.got=false);L.checks.forEach(c=>{c.on=false;c.flags.forEach(f=>f.material.color.set(0xeadcc4))});place(L.start);hud()}
function start(){initAudio();setSound(sound);reset();S.mode='play';show('play');canvasEl.focus();$('hint').classList.remove('off');setTimeout(()=>$('hint').classList.add('off'),14000)}
function win(){S.mode='win';show('win');$('toast').classList.remove('on');sfx.win();for(let i=0;i<5;i++)setTimeout(()=>emit(26,S.pos.x,S.pos.y+2.5,S.pos.z,9,8,{c:CO,size:.06,life:2.4,g:6,y:S.pos.y}),i*260);
  const n=L.cheeses.length,best=store.get(bk(),0),rec=!best||S.run<best;if(rec)store.set(bk(),S.run);const total=store.get('total',0)+S.got,old=store.get('total',0);store.set('total',total);
  const recS=S.score>store.get(sk(),0);if(recS)store.set(sk(),S.score);const stars=1+(S.got>=n*.6)+(S.falls<=3);$('stars').innerHTML=[0,1,2].map(i=>`<svg viewBox="-12 -12 24 24" class="${i<stars?'on':''}" style="--i:${i}"><path d="M0-10 2.9-3.6 9.9-2.9 4.6 1.8 6.2 8.7 0 5.1-6.2 8.7-4.6 1.8-9.9-2.9-2.9-3.6Z"/></svg>`).join('');
  $('rTime').textContent=fmt(S.run)+(rec?' ★':'');$('rCheese').textContent=`${S.got} из ${n}`;$('rFalls').textContent=S.falls;$('rScore').textContent=S.score+(recS?' ★':'');for(const k of['rKills','rFalls'])for(const e of[$(k),$(k).previousElementSibling])e.style.display=room&&k==='rKills'?'none':'';$('wT').textContent=room?'Весь сыр собран!':'Сыр доставлен!';$('rKills').textContent=`${S.kills} из ${L.foes.length}`;$('rPins').textContent=`${S.downs} из ${L.props.filter(p=>p.kind==='pin').length}`;const nw=SKINS.find(s=>s.need>old&&s.need<=total);$('rNew').textContent=nw?`Открыт сыр «${nw.name}»!`:rec||recS?'★ Новый рекорд!':'';skins()}
function menu(){reset();S.mode='menu';show('menu');skins();paused=false;pauseAudio(false)}
function skins(){const tot=store.get('total',0),b=store.get(bk(),0);$('best').textContent=b?`Лучшее время ${fmt(b)} · Очки ${store.get(sk(),0)}`:'';
  $('skins').replaceChildren(...SKINS.map(s=>{const e=document.createElement('button'),ok=tot>=s.need;e.className='skin'+(s.id===skin?' sel':'')+(ok?'':' lock');e.style.setProperty('--f',s.face);e.style.setProperty('--h',s.hole);e.style.setProperty('--b',s.band);e.innerHTML='<i></i><span></span>';e.lastChild.textContent=ok?s.name:`${tot}/${s.need}`;e.setAttribute('aria-label',ok?s.name:`${s.name}: собери ${s.need} сыра`);e.onclick=()=>{if(ok){setSkin(s.id);skins()}else toast(`Собери ещё ${s.need-tot} сыра`)};return e}))}
function pause(p){if(S.mode!=='play'||p===paused)return;paused=p;show(p?'pause':'play');pauseAudio(p);clearInput()}
let sound=store.get('sound',true);const snd=()=>{document.body.classList.toggle('mute',!sound);$('snd').setAttribute('aria-label',sound?'Выключить звук':'Включить звук')};snd();
$('snd').onclick=()=>{sound=!sound;store.set('sound',sound);setSound(sound);snd()};
$('play').onclick=start;$('again').onclick=start;$('toMenu').onclick=menu;$('pMenu').onclick=menu;$('resume').onclick=()=>pause(false);$('pauseB').onclick=()=>pause(true);$('retry').onclick=()=>{pause(false);if(!S.dead)place(S.ck<0?L.start:L.checks[S.ck])};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
// ───────── управление ─────────
const keys={};function clearInput(){for(const k in keys)keys[k]=0;inp.x=inp.y=0;inp.hop=false;joy=hopId=null;$('stick').classList.remove('on');$('hopB').classList.remove('on');S.charge=-1}
const km=()=>{inp.x=(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0);inp.y=(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0);inp.hop=!!keys.Space};
addEventListener('keydown',e=>{if(e.code==='Escape'){pause(!paused);return}if(S.mode!=='play'||paused)return;if(e.code==='KeyT'&&!e.repeat&&!S.topple)swap();if(e.code==='KeyR'&&!e.repeat&&!S.dead)place(S.ck<0?L.start:L.checks[S.ck]);if(/^(Key[WASD]|Arrow|Space)/.test(e.code)){e.preventDefault();if(!e.repeat){keys[e.code]=1;km()}}const mv=MOVES.find(m=>e.code===m.code);if(mv&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();act(mv.id)}});
addEventListener('keyup',e=>{if(keys[e.code]){keys[e.code]=0;km()}});addEventListener('blur',clearInput);
let joy=null,hopId=null,jx=0,jy=0;const pad=$('pad'),RAD=58;
pad.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!document.body.classList.contains('touch'))return;e.preventDefault();document.body.classList.add('touch');initAudio();
  if(e.clientX<innerWidth*.55&&joy===null){joy=e.pointerId;jx=e.clientX;jy=e.clientY;const s=$('stick');s.style.left=jx+'px';s.style.top=jy+'px';s.classList.add('on');$('knob').style.transform=''}
  else if(hopId===null){hopId=e.pointerId;inp.hop=true;$('hopB').classList.add('on')}try{pad.setPointerCapture(e.pointerId)}catch{}});
pad.addEventListener('pointermove',e=>{if(e.pointerId!==joy)return;let x=e.clientX-jx,y=e.clientY-jy;const l=Math.hypot(x,y);if(l>RAD){x*=RAD/l;y*=RAD/l;if(l>RAD*1.5){jx=e.clientX-x*1.5;jy=e.clientY-y*1.5;$('stick').style.left=jx+'px';$('stick').style.top=jy+'px'}}
  $('knob').style.transform=`translate(${x}px,${y}px)`;x/=RAD;y/=RAD;const dz=v=>Math.sign(v)*clamp((Math.abs(v)-.14)/.72);inp.x=dz(x);inp.y=-dz(y);if(inp.y>.1)inp.y=Math.min(1,inp.y*1.25+.12)});
const up=e=>{if(e.pointerId===joy){joy=null;inp.x=inp.y=0;$('stick').classList.remove('on')}if(e.pointerId===hopId){hopId=null;inp.hop=false;$('hopB').classList.remove('on')}};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);
for(const n of['contextmenu','gesturestart','dblclick'])addEventListener(n,e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(e.cancelable&&!e.target.closest?.('.card'))e.preventDefault()},{passive:false});
// ───────── миры: подвал и пристань ─────────
function enter(id){let w=worlds[id];if(!w){const g=new THREE.Group();scene.add(g);const inn=id==='cellar';sky.visible=true;const l=inn?buildCellar(g,M,cellarMaterials({brick,brickN,stone,rust})):buildLevel(g,M);if(!inn)trophy(l,g);
    const p=makePhysics(g,l,M,onHit),f=makeFx(g,l),sl=new THREE.InstancedMesh(sliceG,sliceM,l.cheeses.length);sl.castShadow=true;sl.frustumCulled=false;g.add(sl);
    w=worlds[id]={g,L:l,phys:p,fx:f,slices:sl,env:inn?cellarEnv(renderer):makeEnv(renderer,sky)};w.combat=makeCombat({scene:g,L:l,S,phys:p,fx:f,emit,sfx,toast,toastOnce,knock,hop,flip,pop,touch:()=>document.body.classList.contains('touch')})}
  for(const k in worlds)worlds[k].g.visible=k===id;({L,phys,fx,slices,combat}=w);room=L.indoor;store.set('map',id);S.ground=null;
  sky.visible=!room;scene.environment=w.env;scene.environmentIntensity=room?1:1.1;SUN.copy(PIER);if(!sky.parent)scene.add(sky);post.fx.uIn.value=room?1:0;sun.intensity=room?2.9:8.2;sun.color.set(room?0xffd7ab:0xffa35c);fill.intensity=room?.8:1.5;scene.background=null;renderer.setClearColor(0x120904);
  document.body.dataset.map=id;for(const b of document.querySelectorAll('.map'))b.classList.toggle('sel',b.dataset.id===id);$('sub').textContent=room?'Катайся где хочешь и найди весь сыр':'Прокати сыр и раскидай всех крабов';$('retry').textContent=room?'К началу зала':'С чекпоинта';
  camK=1;pk=1;slow=fr=acc=0;reset();for(const d of L.dyn)d(0,0);world(.001);size()}
let busy=false;for(const b of document.querySelectorAll('.map'))b.onclick=()=>{if(busy||document.body.dataset.map===b.dataset.id)return;busy=true;b.classList.add('busy');setTimeout(()=>{enter(b.dataset.id);menu();b.classList.remove('busy');busy=false},60)};
// смена колеса на ходу
function swap(){const T=store.get('total',0),o=SKINS.filter(s=>s.need<=T),n=o[(o.indexOf(ride)+1)%o.length];setSkin(n.id);emit(24,S.pos.x,S.pos.y+.6,S.pos.z,5,4,{c:n.crumb||[new THREE.Color(n.face),new THREE.Color(n.band)],size:.035,y:S.pos.y});sfx.popp();toast(n.name)}
$('ride').onclick=()=>{if(S.mode==='play'&&!paused&&!S.topple)swap()};
enter(store.get('map','cellar')==='pier'?'pier':'cellar');visuals(.016,0);post.render(scene,cam,0);await tick(1);
window.__g={get combat(){return combat},get L(){return L},get phys(){return phys},enter,swap,setSkin,act,S,inp,hop,step,advance,visuals,render:()=>{renderer.info.reset();post.render(scene,cam,time)},quality,place,start,win,cam,renderer,scene};
quality(qn);menu();document.body.classList.add('ready');requestAnimationFrame(n=>{last=n;frame(n)});
}
boot().catch(e=>{console.error(e);$('loadT').textContent='Не удалось запустить 3D. Обнови страницу или открой её в Chrome или Safari.'});
