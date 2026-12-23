// Приёмы, заводные крабы, мишени, босс, комбо и боевые эффекты
import * as THREE from 'three';
import {KEEP} from './fx.js';
import {makeSlice} from './actors.js';
import {clamp,lerp,damp,smooth,wrap} from './util.js';
export const MOVES=[
  {id:'spin',side:'L',name:'Вертушка',key:'Q',code:'KeyQ',cd:1.3,icon:'M20 12a8 8 0 1 1-2.600-5.900M20 2.500V7.500h-5'},
  {id:'dash',side:'L',name:'Таран',key:'E',code:'KeyE',cd:1.9,icon:'M3 7h7M2 12h6M3 17h7M13 4.500 20.500 12 13 19.500'},
  {id:'shot',side:'L',name:'Сыромёт',key:'F',code:'KeyF',cd:.5,icon:'M2.500 15 15 5c4 1.200 6.500 5 6.500 10zM2.500 15v4.500h19V15M13 11.500h.01'},
  {id:'slam',side:'R',name:'Удар вниз',key:'V',code:'KeyV',cd:1.6,icon:'M12 2v12M6.500 9l5.500 5.500L17.500 9M3 21h18'},
  {id:'flip',side:'R',name:'Сальто',key:'X',code:'KeyX',cd:.8,icon:'M4.500 13a7.500 7.500 0 1 1 3.500 5.500M4 20.500V14h6.500'},
  {id:'storm',side:'R',name:'Шторм',key:'C',code:'KeyC',cd:0,icon:'M13.500 2 5 13.500h6L9.500 22 19 9.500h-6.500z'}];
const RANK=[[16,'ИМБА!'],[10,'Разнос!'],[6,'Мощно!'],[3,'Неплохо!']];

// склейка деталей в одну геометрию с цветом вершин
function merge(list){let n=0;const g=list.map(([geo,m,c])=>{const q=(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(m);n+=q.attributes.position.count;return[q,new THREE.Color(c)]});
  const p=new Float32Array(n*3),o=new Float32Array(n*3),k=new Float32Array(n*3);let i=0;for(const[q,c]of g){const a=q.attributes.position;p.set(a.array,i*3);o.set(q.attributes.normal.array,i*3);for(let j=0;j<a.count;j++)k.set([c.r,c.g,c.b],(i+j)*3);i+=a.count}
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(p,3));r.setAttribute('normal',new THREE.BufferAttribute(o,3));r.setAttribute('color',new THREE.BufferAttribute(k,3));return r}
const at=(x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));
const sph=new THREE.SphereGeometry(1,28,20),cyl=new THREE.CylinderGeometry(1,1,1,14),tor=new THREE.TorusGeometry(1,.26,10,24),cone=new THREE.ConeGeometry(1,1,14);
const clay=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.32,metalness:.15,clearcoat:.7,clearcoatRoughness:.25});
function crabParts(shell,belly,boss){
  const dk=0x2a1420,gold=0xd79a35,wh=0xfff4e2;
  const body=[[sph,at(0,.44,0,.56,.34,.44),shell],[sph,at(0,.36,0,.5,.27,.4),belly],[tor,at(0,.42,0,.54,.43,.14,Math.PI/2),gold]];
  for(const[x,z]of[[-.27,.12],[.27,.12],[-.14,.3],[.14,.3],[0,.02]])body.push([sph,at(x,.44+.33*Math.sqrt(Math.max(0,1-(x/.56)**2-(z/.44)**2)),z,.05,.03,.05),gold]);
  for(const e of[-1,1]){body.push([cyl,at(e*.17,.8,-.2,boss?.06:.04,.24,boss?.06:.04),belly],[sph,at(e*.17,.95,-.22,.125),wh],[sph,at(e*.155,.945,-.325,.055,.07,.03),dk],[cyl,at(e*.17,1.055,-.27,.035,.22,.035,0,0,Math.PI/2-e*.5),dk]);
    body.push([sph,at(e*.1,.3,-.385,.05,.03,.02),dk])}
  body.push([sph,at(0,.31,-.39,.12,.022,.03),dk]);
  if(boss){body.push([cyl,at(0,.84,.08,.29,.16,.29),gold]);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;body.push([cone,at(Math.cos(a)*.25,1.02,.08+Math.sin(a)*.25,.08,.24,.08),gold],[sph,at(Math.cos(a)*.25,1.15,.08+Math.sin(a)*.25,.042),0xd6452a])}
    for(const e of[-1,1])body.push([sph,at(e*.13,.38,-.42,.14,.04,.04,0,0,e*.35),dk],[sph,at(e*.27,.425,-.4,.06,.03,.03,0,0,-e*.7),dk])}
  const claw=e=>merge([[cyl,at(e*.12,-.02,-.08,.06,.3,.06,.9,0,-e*.9),belly],[sph,at(e*.27,.08,-.26,.17,.13,.2),shell],[sph,at(e*.2,.1,-.46,.075,.07,.19,0,-e*.25),shell],[sph,at(e*.36,.1,-.44,.055,.055,.16,0,e*.3),gold]]);
  const legs=k=>{const l=[];for(const e of[-1,1])for(let i=0;i<3;i++)if((i+(e>0))%2===k){const z=-.2+i*.2;l.push([cyl,at(e*.56,.3,z,.04,.28,.04,0,0,e*1),belly],[cone,at(e*.71,.13,z,.045,.3,.045,Math.PI,0,e*.18),dk])}return merge(l)};
  const key=merge([[cyl,at(0,.14,0,.035,.3,.035),gold],[tor,at(-.12,.34,0,.11,.11,.14),gold],[tor,at(.12,.34,0,.11,.11,.14),gold]]);
  return{body:merge(body),cl:claw(-1),cr:claw(1),l0:legs(0),l1:legs(1),key}}
function makeCrab(G,boss){const g=new THREE.Group(),in_=new THREE.Group();g.add(in_);const m=k=>{const q=new THREE.Mesh(G[k],clay);q.castShadow=true;q.receiveShadow=true;in_.add(q);return q};
  const b=m('body'),cl=m('cl'),cr=m('cr'),l0=m('l0'),l1=m('l1'),key=m('key');cl.position.set(-.5,.42,-.18);cr.position.set(.5,.42,-.18);key.position.set(0,boss?.6:.74,boss?.42:.16);key.rotation.x=boss?1:.35;
  return{g,in_,b,cl,cr,l0,l1,key}}

export function makeCombat({scene,L,S,phys,fx,emit,sfx,toast,toastOnce,knock,hop,flip,pop,touch}){
  const cd={},GA=crabParts(0x16807c,0xe08a2c),GB=crabParts(0x7a2f5c,0xe08a2c,true),foes=[];
  const btn=n=>touch()?`Жми «${n}»`:`Жми ${MOVES.find(m=>m.name===n).key}`;
  for(const d of L.foes){const m=makeCrab(d.boss?GB:GA,d.boss);scene.add(m.g);foes.push({...d,kind:'crab',m,sc:d.boss?2.7:1.15,r:d.boss?1.5:.62,h:d.boss?2.4:1.1,max:d.boss?16:d.hp||1})}
  // мишени на шариках
  {const geo=merge([[sph,at(0,0,0,.62,.7,.62),0xd6452a],[tor,at(0,0,0,.6,.6,.35,Math.PI/2),0xfff0d8],[cone,at(0,-.76,0,.12,.16,.12),0xd6452a],[cyl,at(0,-1.2,0,.012,.8,.012),0x4a2516],[cyl,at(0,-1.95,0,.44,.09,.44,Math.PI/2),0xfff0d8],[cyl,at(0,-1.95,0,.3,.11,.3,Math.PI/2),0xe08a2c],[cyl,at(0,-1.95,0,.15,.13,.15,Math.PI/2),0xd6452a]]);
    for(const d of L.targets){const g=new THREE.Mesh(geo,clay);g.castShadow=true;scene.add(g);foes.push({...d,kind:'tgt',m:{g},r:.95,h:1.4,sc:1,max:1,ph:foes.length})}}
  const boss=foes.find(f=>f.boss)||{st:'idle',gone:true},gate=L.gate;
  // снаряды и сыр шторма
  const [sg,sm]=makeSlice(),NS=10,NO=8,sl=new THREE.InstancedMesh(sg,sm,NS+NO);sl.castShadow=true;sl.frustumCulled=false;scene.add(sl);const shots=Array.from({length:NS},()=>({l:0,p:new THREE.Vector3(),v:new THREE.Vector3(),t:null}));let shi=0;
  // светящиеся эффекты
  const add={...KEEP,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,side:2};
  const wMat=()=>new THREE.ShaderMaterial({...add,uniforms:{uA:{value:0},uC:{value:new THREE.Color()}},vertexShader:'varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 vP;uniform float uA;uniform vec3 uC;void main(){float r=length(vP),a=atan(vP.y,vP.x);float b=smoothstep(.55,.95,r)*smoothstep(1.,.965,r);b*=.75+.25*sin(a*24.+r*30.);b+=smoothstep(.9,.95,r)*smoothstep(1.,.965,r)*1.6;gl_FragColor=vec4(uC*b*uA,1.);}'});
  const disc=new THREE.RingGeometry(.3,1,64,4).rotateX(-Math.PI/2),waves=Array.from({length:6},()=>{const m=new THREE.Mesh(disc,wMat());m.visible=false;m.renderOrder=11;m.frustumCulled=false;scene.add(m);return{m,l:0,T:1,R:1}});let wi=0;
  const wave=(x,y,z,R,T,c=[6,2.6,.7])=>{const w=waves[wi];wi=(wi+1)%waves.length;w.m.position.set(x,y+.07,z);w.l=w.T=T;w.R=R;w.m.material.uniforms.uC.value.setRGB(...c)};
  const arc=new THREE.Mesh(new THREE.RingGeometry(.55,1,64,3).rotateX(-Math.PI/2),new THREE.ShaderMaterial({...add,uniforms:{uA:{value:0},uR:{value:0},uC:{value:new THREE.Color(5,3.2,1)}},vertexShader:'varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 vP;uniform float uA,uR;uniform vec3 uC;void main(){float r=length(vP),a=fract((atan(vP.y,vP.x)+uR)/6.28318);float t=pow(a,3.5);float e=smoothstep(.72,.93,r)*smoothstep(1.,.95,r)*(.7+.3*sin(r*90.));gl_FragColor=vec4(uC*(e*t*.5+pow(e*t,3.)*1.1)*uA,1.);}'}));arc.frustumCulled=false;arc.renderOrder=11;scene.add(arc);
  // лента за колесом
  const TN=18,tp=new Float32Array(TN*6),ta=new Float32Array(TN*2),tg=new THREE.BufferGeometry(),ix=[];for(let i=0;i<TN-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);tg.setIndex(ix);tg.setAttribute('position',new THREE.BufferAttribute(tp,3));tg.setAttribute('aA',new THREE.BufferAttribute(ta,1));
  const trail=new THREE.Mesh(tg,new THREE.ShaderMaterial({...add,vertexShader:'attribute float aA;varying float vA;void main(){vA=aA;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float vA;void main(){gl_FragColor=vec4(vec3(4.,1.7,.45)*vA*vA,1.);}'}));trail.frustumCulled=false;trail.renderOrder=11;scene.add(trail);const hist=[];
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e3=new THREE.Euler(),v=new THREE.Vector3(),s3=new THREE.Vector3();

  const fwd=()=>[-Math.sin(S.yaw),-Math.cos(S.yaw)];
  function score(pts,x,y,z,big){S.hits=S.hitT>0?S.hits+1:1;S.hitT=3;S.bestHits=Math.max(S.bestHits,S.hits);const g=pts*Math.min(S.hits,10);S.score+=g;S.meter=Math.min(1,S.meter+(S.storm>0?0:big?.12:.05));pop(`+${g}`,x,y,z,big)}
  const local=(e,x,z)=>{const dx=x-e.x,dz=z-e.z,c=Math.cos(e.yaw),s=Math.sin(e.yaw);return[dx*c-dz*s,dx*s+dz*c]};
  const world=(e,l,k)=>{const c=Math.cos(e.yaw),s=Math.sin(e.yaw);return[e.x+l*c+k*s,e.z-l*s+k*c]};
  function hit(e,dmg,dx,dz){if(e.dead||e.inv>0)return false;if(e.boss&&e.st==='idle')wakeBoss(e);
    if(e.boss&&e.st==='stun')dmg*=2;e.hp-=dmg;e.inv=e.boss?.45:.2;e.fl=1;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const y=e.py+e.h*.6;
    fx.spark(e.px,y,e.pz,18,[8,4,1.2],8);S.shake=Math.max(S.shake,e.boss?.4:.3);S.slow=Math.max(S.slow,.06);sfx.bam();score(e.boss?50:e.kind==='tgt'?80:100,e.px,y+.6,e.pz,true);
    if(e.hp<=0)kill(e,dx,dz);else{e.kx=dx*(e.boss?3:8);e.kz=dz*(e.boss?3:8)}return true}
  function kill(e,dx,dz){e.dead=.001;
    if(e.kind==='tgt'){e.m.g.visible=false;emit(16,e.px,e.py,e.pz,6,5,{size:.05,g:7,y:-99,c:[0xd6452a,0xfff0d8,0xe08a2c]});sfx.popp();return}
    S.kills++;e.vx=dx*(e.boss?4:11);e.vz=dz*(e.boss?4:11);e.vy=e.boss?9:7.5;
    if(e.boss){S.slow=.55;S.flash=.22;S.shake=.8;toast('Краб-барон повержен!');sfx.check();wave(e.px,e.py,e.pz,9,.9);S.score+=2000}}
  function boom(e){e.gone=true;e.m.g.visible=false;emit(e.boss?60:16,e.px,e.py+.4,e.pz,e.boss?11:6,e.boss?9:5,{size:e.boss?.09:.05,g:9,y:-99,life:1.5,c:[0x16807c,0xe08a2c,0xd79a35,0xfff0d8]});fx.spark(e.px,e.py+.4,e.pz,30,[8,4,1.2],9);fx.dust(e.px,e.py+.2,e.pz,10,1.4);sfx.popp();if(e.boss){sfx.boom();S.shake=.8}}
  const breakNear=(r,vx,vz)=>{let n=0;for(const o of L.solids)if(o.smash&&!o.off){const c=Math.cos(o.yaw),s=Math.sin(o.yaw),dx=S.pos.x-o.x,dz=S.pos.z-o.z,lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.hypot(lx-clamp(lx,-o.hx,o.hx),lz)<r&&Math.abs(o.y-S.pos.y)<2){phys.smash(o,vx,vz);fx.dust(o.x,o.y,o.z,14,1.6);sfx.crash();n++}}return n};
  // удар по кругу: крабы, мишени, предметы
  function area(r,dmg,f,first){let n=0;for(const e of foes){if(e.dead||Math.hypot(e.px-S.pos.x,e.pz-S.pos.z)>r+e.r*.7||S.pos.y+1.9<e.py-(e.kind==='tgt'?2:0)||S.pos.y>e.py+e.h+.7)continue;if(hit(e,dmg,e.px-S.pos.x,e.pz-S.pos.z))n++}
    const k=phys.blast(S.pos.x,S.pos.y+.3,S.pos.z,r+.4,f);const [a,b]=fwd();const w=breakNear(r*.8,a*8,b*8);if(first&&(k||w))score(10*Math.min(8,k+w*4),S.pos.x,S.pos.y+2.3,S.pos.z);return n}
  const can=id=>S.mode==='play'&&!S.dead&&!S.topple&&!(cd[id]>0);
  const api={foes,boss,cd,wave,
    ready(id){if(id==='storm')return S.meter>=1&&!(S.storm>0);return!(cd[id]>0)},
    use(id){if(!can(id))return false;const M=MOVES.find(m=>m.id===id),[a,b]=fwd(),P=S.pos;
      if(id==='spin'){S.spinT=.5;S.charge=-1;sfx.whoosh();S.vy=S.air?Math.max(S.vy,2.6):S.vy;area(2.3,1,7,true)}
      else if(id==='dash'){S.dash=.32;S.charge=-1;S.lean*=.2;S.lv=0;S.vl=0;S.v=17;if(S.air)S.vy=Math.max(S.vy,2);sfx.dash();fx.dust(P.x,P.y,P.z,12,1.3);S.dashHit=0}
      else if(id==='shot'){const o=shots[shi];shi=(shi+1)%NS;o.p.set(P.x+a*.6,P.y+1.5,P.z+b*.6);let best=null,bs=1e9;for(const e of foes){if(e.dead||e.boss&&e.st==='idle')continue;const dx=e.px-P.x,dz=e.pz-P.z,d=Math.hypot(dx,dz),an=Math.abs(wrap(Math.atan2(-dx,-dz)-S.yaw));if(d<26&&an<(d<4?1.3:.7)&&d*(1+an*2)<bs){bs=d*(1+an*2);best=e}}
        o.t=best;if(best){v.set(best.px,best.py+best.h*.5-(best.kind==='tgt'?.7:0),best.pz).sub(o.p).normalize().multiplyScalar(26);o.v.copy(v)}else o.v.set(a*24,1.5,b*24);o.l=1.3;S.throwT=.25;sfx.shot()}
      else if(id==='slam'){S.charge=-1;if(S.air&&S.airT>.05){S.slam=2;S.vy=-24;S.flip=0}else{S.slam=1;S.slamT=.27;S.vy=8.6;S.air=true;S.ground=null;S.airT=1;S.flips=0;sfx.hop(.8)}S.pend=0}
      else if(id==='flip'){if(S.air){if(S.flip>0||S.slam)return false;flip()}else{hop(.8);flip()}}
      else if(id==='storm'){if(S.meter<1||S.storm>0)return false;S.storm=4.5;S.meter=0;S.stT=0;S.slow=.25;S.flash=.2;S.shake=.6;wave(P.x,P.y,P.z,7,.7,[7,4,.8]);area(5,2,9,true);sfx.boom();toast('Сырный шторм!')}
      cd[id]=M.cd;S.used[id]=1;if(Object.keys(S.used).length===6)toastOnce('Все приёмы освоены!');return true},
    slamLand(){const P=S.pos,n=area(3.6,2,10,true);wave(P.x,P.y,P.z,4.6,.5);fx.dust(P.x,P.y,P.z,22,2);fx.spark(P.x,P.y+.2,P.z,20,[8,4,1.2],8);S.shake=.6;S.slow=.07;sfx.boom();if(n>1)toast(`Удар по ${n}!`)},
    reset(){for(const k in cd)cd[k]=0;Object.assign(S,{score:0,hits:0,hitT:0,bestHits:0,kills:0,meter:0,used:{}});api.calm();for(const o of shots)o.l=0;for(const w of waves)w.l=0;
      for(const e of foes){Object.assign(e,{px:e.x,py:e.y,pz:e.z,hp:e.max,dead:0,gone:false,inv:0,fl:0,kx:0,kz:0,ry:e.yaw+Math.PI,st:'idle',t:Math.random()*2,tx:e.x,tz:e.z,cool:0,walk:0,arm:0,rot:0,n:0,vy:0});e.m.g.visible=true}
      if(gate){gate.solid.off=false;gate.open=0}},
    calm(){S.dash=S.slam=S.spinT=S.storm=S.throwT=0;if(boss&&boss.st!=='idle'&&!boss.dead){boss.st='rest';boss.t=1.6;boss.ring=0;boss.py=boss.y}},
    step,visuals};
  function wakeBoss(e){e.st='intro';e.t=1.3;toast('Краб-барон!');sfx.roar();S.shake=.6}
  // касание краба: таран и прыжок сверху бьют его, иначе он бьёт тебя
  function touchFoe(e){const dx=S.pos.x-e.px,dz=S.pos.z-e.pz,d=Math.hypot(dx,dz),dy=S.pos.y-e.py;if(d>e.r+.45||dy>e.h||dy<-1.6||S.dead||S.topple)return;
    if(S.dash>0||S.storm>0){const[a,b]=fwd();if(hit(e,2,-dx+a,-dz+b)&&e.boss&&S.dash>0){S.dash=0;S.v=-6;S.vy=4.5;S.air=true;S.ground=null;S.airT=1;S.inv=.6}return}
    if(S.air&&S.vy<-1.5&&dy>e.h*.35){if(S.slam)return;hit(e,1,-dx,-dz);S.vy=e.boss?11:9;S.flips=0;S.inv=.4;sfx.pad();return}
    if(S.inv>0||S.spinT>0||e.boss&&(e.st==='stun'||e.st==='idle')){const l=d||1,p=e.r+.45-d;S.pos.x+=dx/l*p;S.pos.z+=dz/l*p;return}
    const l=d||1;knock(dx/l,dz/l,e.boss?(e.st==='charge'?8:5.5):4.5,3);S.hitT=0;e.cool=1.3;e.arm=1}
  function step(dt){
    for(const k in cd)cd[k]-=dt;S.hitT-=dt;if(S.hitT<=0)S.hits=0;S.throwT-=dt;const P=S.pos;
    if(S.spinT>0){S.spinT-=dt;area(2.3,1,2.5)}
    if(S.dash>0){const[a,b]=fwd();if(!S.dashHit){const k=phys.blast(P.x+a*1.1,P.y+.4,P.z+b*1.1,1.5,9);if(k){S.dashHit=1;score(10*Math.min(8,k),P.x+a,P.y+2,P.z+b)}}breakNear(1.2,a*14,b*14);for(const e of foes)if(e.kind==='tgt'&&!e.dead&&Math.hypot(e.px-P.x,e.pz-P.z)<1.5&&Math.abs(e.py-1-P.y)<2.2)hit(e,1,a,b)}
    if(S.storm>0){S.storm-=dt;S.inv=Math.max(S.inv,.3);S.boost=Math.max(S.boost,.1);S.stT-=dt;if(S.stT<=0){S.stT=.28;area(3.3,1,5)}if(S.storm<=0)S.inv=1}
    for(const o of shots){if(o.l<=0)continue;o.l-=dt;if(o.t&&!o.t.dead){v.set(o.t.px,o.t.py+o.t.h*.5-(o.t.kind==='tgt'?.7:0),o.t.pz).sub(o.p).normalize().multiplyScalar(26);o.v.lerp(v,1-Math.exp(-9*dt))}else o.v.y-=9*dt;o.p.addScaledVector(o.v,dt);if(Math.random()<dt*60)fx.spark(o.p.x,o.p.y,o.p.z,1,[5,3,.7],1.5);
      let bang=0;for(const e of foes)if(!e.dead&&Math.hypot(e.px-o.p.x,e.pz-o.p.z)<e.r+.4&&o.p.y>e.py-(e.kind==='tgt'?2.6:.3)&&o.p.y<e.py+e.h+.4){hit(e,1,o.v.x,o.v.z);bang=1;break}
      if(!bang)for(const p of L.props){const b=p.body.position;if((b.x-o.p.x)**2+(b.y-o.p.y)**2+(b.z-o.p.z)**2<.75){const k=phys.blast(o.p.x-o.v.x*.03,o.p.y-.3,o.p.z-o.v.z*.03,1.9,9);score(10*Math.max(1,k),o.p.x,o.p.y+.5,o.p.z);for(const e of foes)if(!e.dead&&e.kind==='crab'&&Math.hypot(e.px-o.p.x,e.pz-o.p.z)<e.r+1.7&&Math.abs(e.py+.5-o.p.y)<2)hit(e,1,o.v.x,o.v.z);bang=1;break}}
      if(!bang&&o.p.y<P.y-6)o.l=0;if(bang){o.l=0;emit(12,o.p.x,o.p.y,o.p.z,5,4,{c:[0xf2b429,0xffdf80],size:.035,y:-99});sfx.knock(.8,'pin')}}
    for(const e of foes){if(e.gone)continue;e.inv-=dt;e.fl=Math.max(0,e.fl-dt*5);
      if(e.dead){if(e.kind==='tgt')continue;e.dead+=dt;e.vy-=18*dt;e.px+=e.vx*dt;e.py+=e.vy*dt;e.pz+=e.vz*dt;e.rot+=dt*(e.boss?7:15);if(e.dead>(e.boss?1.1:.75))boom(e);continue}
      if(e.kind==='tgt'){if((P.x-e.px)**2+(P.z-e.pz)**2<220)toastOnce(`Мишень! ${btn('Сыромёт')}`);continue}
      const dx=P.x-e.px,dz=P.z-e.pz,d=Math.hypot(dx,dz),[pl,pk]=local(e,P.x,P.z),near=Math.abs(P.y-e.y)<3&&!S.dead;e.cool-=dt;e.t-=dt;let sx=0,sz=0;const face=Math.atan2(-dx,-dz);
      if(!e.boss){if(d<9&&near)toastOnce(`Заводной краб! ${btn('Вертушка')}`);
        const hunt=near&&d<6.5&&e.cool<=0&&Math.abs(pl)<e.hw+1&&Math.abs(pk)<e.hl+1&&S.inv<=0;let gx=e.tx,gz=e.tz,sp=1.1;
        if(hunt){gx=P.x;gz=P.z;sp=d<2.6?3.6:2.1;e.arm=damp(e.arm,d<3?1:.4,8,dt)}else{e.arm=damp(e.arm,0,4,dt);if(e.t<0){e.t=1.5+Math.random()*2;[e.tx,e.tz]=world(e,(Math.random()*2-1)*e.hw,(Math.random()*2-1)*e.hl)}}
        const ax=gx-e.px,az=gz-e.pz,l=Math.hypot(ax,az);if(l>.15){sx=ax/l*sp;sz=az/l*sp}e.ry+=wrap((hunt||d<9&&near?face:Math.atan2(-ax,-az)+1.2)-e.ry)*(1-Math.exp(-7*dt))}
      else{const rage=e.hp<e.max*.5?1.3:1;
        if(e.st==='idle'){if(near&&!S.air&&pk<e.hl+2.5&&Math.abs(pl)<e.hw+2)wakeBoss(e)}
        else if(S.dead){e.arm=0}
        else if(e.st==='intro'){e.arm=1;e.ry+=wrap(face-e.ry)*(1-Math.exp(-6*dt));if(e.t<0){e.st='chase';e.t=1.5}}
        else if(e.st==='chase'){sx=dx/(d||1)*2.8*rage;sz=dz/(d||1)*2.8*rage;e.arm=damp(e.arm,.3,5,dt);e.ry+=wrap(face-e.ry)*(1-Math.exp(-5*dt));if(e.t<0){e.n++;e.st=e.n%3===0?'crouch':'wind';e.t=(e.st==='wind'?.85:.6)/rage;sfx.wind();if(e.n<2)toastOnce('Барон разгоняется — уходи вбок!')}}
        else if(e.st==='wind'){e.arm=1;if(e.t>.22)e.ry+=wrap(face-e.ry)*(1-Math.exp(-9*dt));if(e.t<0){e.st='charge';e.t=1.25;e.cx=-Math.sin(e.ry);e.cz=-Math.cos(e.ry);sfx.dash()}}
        else if(e.st==='charge'){sx=e.cx*13*rage;sz=e.cz*13*rage;phys.blast(e.px,e.py+.5,e.pz,2.2,7);if(Math.random()<dt*40)fx.dust(e.px,e.py,e.pz,2,1.4);if(e.t<0){e.st='rest';e.t=.5}}
        else if(e.st==='crouch'){e.arm=1;if(e.t<0){e.st='leap';e.t=.8;e.sx=e.px;e.sz=e.pz;const l=clamp(pl,-e.hw,e.hw),k=clamp(pk,-e.hl,e.hl);[e.cx,e.cz]=world(e,l,k);sfx.hop(1)}}
        else if(e.st==='leap'){const k=clamp(1-e.t/.8);e.px=lerp(e.sx,e.cx,k);e.pz=lerp(e.sz,e.cz,k);e.py=e.y+Math.sin(k*Math.PI)*4;if(e.t<0){e.py=e.y;e.st='rest';e.t=1;e.ring=.6;e.rx=e.px;e.rz=e.pz;wave(e.px,e.py,e.pz,9,.95,[7,1.6,.6]);phys.blast(e.px,e.py,e.pz,4,8);fx.dust(e.px,e.py,e.pz,20,2);S.shake=.7;sfx.boom();toastOnce('Волну перепрыгивай!')}}
        else if(e.st==='stun'){e.arm=damp(e.arm,0,6,dt);if(e.t<0){e.st='chase';e.t=1.2}}
        else{e.arm=damp(e.arm,.2,5,dt);if(e.t<0){e.st='chase';e.t=(1.1+Math.random())/rage}}
        // ударная волна босса: перепрыгни
        if(e.ring>0){e.ring+=dt*9;if(e.ring>9)e.ring=0;else{const q=Math.hypot(P.x-e.rx,P.z-e.rz);if(S.inv<=0&&!S.topple&&!S.dead&&Math.abs(q-e.ring)<.45&&P.y-e.y<.4&&!S.air){knock((P.x-e.rx)/(q||1),(P.z-e.rz)/(q||1),4,3)}}}}
      e.kx*=Math.exp(-6*dt);e.kz*=Math.exp(-6*dt);if(e.st!=='leap'){e.px+=(sx+e.kx)*dt;e.pz+=(sz+e.kz)*dt;const[l,k]=local(e,e.px,e.pz),cl=clamp(l,-e.hw,e.hw),ck=clamp(k,-e.hl,e.hl);if(cl!==l||ck!==k){[e.px,e.pz]=world(e,cl,ck);if(e.st==='charge'){e.st='stun';e.t=2;S.shake=.6;sfx.crash();fx.spark(e.px,e.py+1.5,e.pz,24);toastOnce('Оглушён! Бей!')}}}
      e.walk+=Math.hypot(sx,sz)*dt;touchFoe(e)}
    if(gate&&boss.gone&&!gate.solid.off){gate.solid.off=true;sfx.check()}
    if(gate&&gate.solid.off)gate.open=Math.min(1,gate.open+dt*1.2)}
  function visuals(dt,t){const P=S.pos;
    for(const e of foes){if(e.gone||e.kind==='tgt'&&e.dead)continue;const g=e.m.g,far=(e.px-P.x)**2+(e.pz-P.z)**2>75*75;g.visible=!far;if(far)continue;
      if(e.kind==='tgt'){g.position.set(e.px,e.py+Math.sin(t*1.3+e.ph)*.25,e.pz);g.rotation.set(0,Math.atan2(P.x-e.px,P.z-e.pz),Math.sin(t*1.1+e.ph)*.08);continue}
      const m=e.m,w=e.walk*(e.boss?3.5:7),st=e.st==='stun',cr=e.st==='crouch'?.3:0;g.position.set(e.px,e.py,e.pz);g.rotation.set(0,e.ry,0);const k=e.sc*(1+e.fl*.16);g.scale.set(k*(1+cr*.3),k*(1-cr-e.fl*.12),k*(1+cr*.3));
      m.in_.position.y=Math.abs(Math.sin(w))*.05;m.in_.rotation.set(e.dead?e.rot:e.st==='charge'?.25:0,0,Math.sin(w)*.06+(st?Math.sin(t*9)*.12:0)+(e.st==='wind'?Math.sin(t*55)*.05:0));m.in_.position.y+=e.dead?.3:0;
      m.l0.rotation.z=Math.sin(w)*.14;m.l1.rotation.z=-Math.sin(w)*.14;m.l0.position.y=Math.max(0,Math.sin(w))*.07;m.l1.position.y=Math.max(0,-Math.sin(w))*.07;
      const op=e.arm*(1+Math.sin(t*14)*.12);m.cl.rotation.set(op*.9,op*.5+Math.sin(t*2+e.x)*.08,-op*.35);m.cr.rotation.set(op*.9,-op*.5-Math.sin(t*2+e.x)*.08,op*.35);m.cl.position.y=m.cr.position.y=.42+op*.22;m.key.rotation.y=t*(e.st==='charge'?22:4);
      if(st&&Math.random()<dt*14)fx.spark(e.px+Math.sin(t*6)*1,e.py+3,e.pz+Math.cos(t*6)*1,1,[8,6,1.5],1)}
    for(const w of waves){w.m.visible=w.l>0;if(w.l>0){w.l-=dt;const k=1-Math.max(0,w.l)/w.T;w.m.scale.set(w.R*k+.2,1,w.R*k+.2);w.m.material.uniforms.uA.value=(1-k)*(1-k)*1.3}}
    const sp=S.spinT>0,sr=S.storm>0;arc.visible=sp||sr;if(arc.visible){const r=sr?3.5:2.4;arc.position.set(P.x,P.y+(sr?.9:.75),P.z);arc.rotation.set(Math.sin(t*3)*.08,0,Math.cos(t*3)*.08);arc.scale.setScalar(r);arc.material.uniforms.uR.value=sr?t*13:(.5-S.spinT)*26;arc.material.uniforms.uA.value=sr?smooth(0,.4,S.storm)*.4:smooth(0,.2,S.spinT)*1.1}
    for(let i=0;i<NS;i++){const o=shots[i];if(o.l>0)m4.compose(o.p,q.setFromEuler(e3.set(t*18,t*9,0)),s3.setScalar(1.15));else m4.makeScale(0,0,0);sl.setMatrixAt(i,m4)}
    for(let i=0;i<NO;i++){if(sr){const a=t*7.5+i/NO*Math.PI*2,r=2.7*smooth(4.5,4,S.storm)*smooth(0,.3,S.storm);m4.compose(v.set(P.x+Math.cos(a)*r,P.y+.9+Math.sin(t*5+i*2)*.45,P.z+Math.sin(a)*r),q.setFromEuler(e3.set(.3,-a*2,t*4)),s3.setScalar(1.7))}else m4.makeScale(0,0,0);sl.setMatrixAt(NS+i,m4)}sl.instanceMatrix.needsUpdate=true;
    if(sr&&Math.random()<dt*50)fx.spark(P.x+(Math.random()-.5)*4,P.y+.3,P.z+(Math.random()-.5)*4,1,[8,5,1],4);
    // лента
    const on=S.dash>0||S.boost>0||sr||S.slam===2;hist.unshift({x:P.x,y:P.y,z:P.z,a:on?1:0});if(hist.length>TN)hist.pop();trail.visible=hist.some(h=>h.a>0);if(trail.visible){for(let i=0;i<TN;i++){const h=hist[Math.min(i,hist.length-1)],w=S.slam===2?.3:0;tp.set([h.x-w,h.y+.08,h.z,h.x+w,h.y+1.15,h.z],i*6);ta[i*2]=ta[i*2+1]=h.a*(1-i/(TN-1))*.55}tg.attributes.position.needsUpdate=tg.attributes.aA.needsUpdate=true}
    if(gate)gate.mesh.position.y=gate.y-gate.open*gate.open*2.6}
  return api}
export{RANK};
