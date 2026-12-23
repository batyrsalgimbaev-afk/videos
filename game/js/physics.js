// Твёрдые тела: кегли, ящики, бочки, мячи, домино, доски. Игрок толкает их и теряет скорость по массе
import * as THREE from 'three';
import * as C from '../lib/cannon-es.js';
import {RoundedBoxGeometry} from '../lib/RoundedBoxGeometry.js';
import {canvas} from './util.js';
const lathe=(pts,cols)=>{const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),28),p=g.attributes.position,c=new Float32Array(p.count*3),k=new THREE.Color();for(let i=0;i<p.count;i++){k.set(cols(p.getY(i)));c.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g};
const beach=()=>canvas(512,256,(g,w,h)=>{const c=['#e08a2c','#f0e2c6','#16807c','#f0e2c6','#7a2f5c','#f0e2c6','#d6573a','#f0e2c6'];c.forEach((k,i)=>{g.fillStyle=k;g.fillRect(i*w/8,0,w/8+1,h)});g.fillStyle='#f0e2c6';g.fillRect(0,0,w,14);g.fillRect(0,h-14,w,14)});
export function makePhysics(scene,L,M,cb){
  const w=new C.World({gravity:new C.Vec3(0,-20,0)});w.allowSleep=true;w.broadphase=new C.SAPBroadphase(w);w.solver.iterations=8;w.defaultContactMaterial.friction=.38;w.defaultContactMaterial.restitution=.18;w.defaultContactMaterial.contactEquationStiffness=3e7;
  const st=(shape,x,y,z,q)=>{const b=new C.Body({mass:0,shape,collisionFilterGroup:1,collisionFilterMask:6});b.position.set(x,y,z);if(q)b.quaternion.set(q.x,q.y,q.z,q.w);w.addBody(b)};
  const Q=new THREE.Quaternion(),E=new THREE.Euler(0,0,0,'YXZ');
  for(const s of L.solids){if(s.dynamic)continue;const a=Math.atan(s.slope);Q.setFromEuler(E.set(a,s.yaw,0,'YXZ'));st(new C.Box(new C.Vec3(s.hx,s.hy,s.hz/Math.cos(a))),s.x,s.y,s.z,Q)}
  for(const c of L.cyls)st(new C.Cylinder(c.r,c.r,c.y1-c.y0,8),c.x,(c.y0+c.y1)/2,c.z);
  for(const e of L.extra||[]){Q.setFromEuler(E.set(0,e.yaw,0,'YXZ'));st(new C.Box(new C.Vec3(e.hx,e.hy,e.hz)),e.x,e.y,e.z,Q)}
  const cr=(m)=>[new RoundedBoxGeometry(1,1,1,2,.04),M[m]],vc=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.24}),pinC=y=>y>.3&&y<.36||y>.2&&y<.26?0x7a2f5c:0xf1e6d2;
  const K={
    pin:{geo:lathe([[0,-.62],[.15,-.62],[.17,-.58],[.235,-.3],[.24,-.16],[.19,.06],[.115,.2],[.095,.26],[.1,.33],[.145,.44],[.14,.54],[.09,.61],[0,.63]].flatMap((p,i,a)=>{const n=a[i+1];return n?[0,.25,.5,.75].map(t=>[p[0]+(n[0]-p[0])*t,p[1]+(n[1]-p[1])*t]):[p]}),pinC),mat:vc,shape:()=>new C.Cylinder(.15,.22,1.24,10),mass:1.1},
    crateM:{geo:cr('crateM')[0],mat:M.crateM,shape:()=>new C.Box(new C.Vec3(.5,.5,.5)),mass:1.8},crateC:{geo:cr('crateC')[0],mat:M.crateC,shape:()=>new C.Box(new C.Vec3(.5,.5,.5)),mass:1.8},
    ball:{geo:new THREE.SphereGeometry(.85,36,24),mat:new THREE.MeshPhysicalMaterial({map:beach(),roughness:.22,clearcoat:.6}),shape:()=>new C.Sphere(.85),mass:1},
    barrel:{geo:lathe([[0,-.55],[.33,-.55],[.36,-.5],[.42,-.25],[.44,0],[.42,.25],[.36,.5],[.33,.55],[.3,.5],[0,.5]].flatMap((p,i,a)=>{const n=a[i+1];return n?[0,.33,.66].map(t=>[p[0]+(n[0]-p[0])*t,p[1]+(n[1]-p[1])*t]):[p]}),y=>Math.abs(Math.abs(y)-.33)<.06?0xc98a3a:0x5a2a18),mat:vc,shape:()=>new C.Cylinder(.4,.4,1.1,12),mass:2},
    domino:{geo:new RoundedBoxGeometry(.8,1.3,.17,2,.05),mat:new THREE.MeshStandardMaterial({roughness:.3}),shape:()=>new C.Box(new C.Vec3(.4,.65,.085)),mass:.8,color:i=>[0xf0e2c6,0xe08a2c,0x16807c,0x7a2f5c][i%4]},
    plank:{geo:new RoundedBoxGeometry(1,.32,.2,2,.03),mat:M.plankM??=new THREE.MeshStandardMaterial({map:M.paint.map,roughness:.4}),shape:p=>new C.Box(new C.Vec3(p.sx/2,.16,.1)),mass:.6}};
  const cnt={};for(const p of L.props){p.k=K[p.kind];p.i=cnt[p.kind]=(cnt[p.kind]??-1)+1}
  const m4=new THREE.Matrix4(),s3=new THREE.Vector3(),p3=new THREE.Vector3(),q=new THREE.Quaternion(),zero=new THREE.Vector3(0,0,0);
  for(const k in cnt){const o=K[k],m=o.mesh=new THREE.InstancedMesh(o.geo,o.mat,cnt[k]+1);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}
  for(const p of L.props){const b=p.body=new C.Body({mass:p.k.mass,shape:p.k.shape(p),collisionFilterGroup:2,collisionFilterMask:7,linearDamping:.08,angularDamping:p.kind==='ball'?.25:.18,allowSleep:true,sleepSpeedLimit:.35,sleepTimeLimit:.6});b.prop=p;w.addBody(b);
    if(p.k.color||p.color)p.k.mesh.setColorAt(p.i,new THREE.Color(p.color||p.k.color(p.i)))}
  const me=new C.Body({mass:0,type:C.Body.KINEMATIC,collisionFilterGroup:4,collisionFilterMask:2});me.addShape(new C.Sphere(.5),new C.Vec3(0,.55,0));me.addShape(new C.Sphere(.34),new C.Vec3(0,1.45,0));me.allowSleep=false;w.addBody(me);
  me.addEventListener('collide',e=>{const p=e.body.prop;if(!p||e.body.type===C.Body.STATIC)return;const v=Math.abs(e.contact.getImpactVelocityAlongNormal());if(v>1)cb(p,v,e.body.mass)});
  const place=p=>{const b=p.body;Q.setFromEuler(E.set(0,p.yaw,0,'YXZ'));b.type=p.fixed?C.Body.STATIC:C.Body.DYNAMIC;b.mass=p.fixed?0:p.k.mass;b.updateMassProperties();b.position.set(p.x,p.y,p.z);b.previousPosition.copy(b.position);b.interpolatedPosition.copy(b.position);b.quaternion.set(Q.x,Q.y,Q.z,Q.w);b.velocity.setZero();b.angularVelocity.setZero();b.force.setZero();b.torque.setZero();b.wakeUp();if(!p.fixed)b.sleep();p.hit=false;p.dirty=true};
  let acc=0;
  const api={world:w,reset(){for(const p of L.props)place(p);for(const s of L.solids)if(s.smash)s.off=false;api.sync(true)},
    smash(s,vx,vz){s.off=true;for(const p of s.smash){const b=p.body;b.type=C.Body.DYNAMIC;b.mass=p.k.mass;b.updateMassProperties();b.wakeUp();b.velocity.set(vx*(.5+Math.random()*.7)+(Math.random()-.5)*4,2+Math.random()*4.5,vz*(.5+Math.random()*.7)+(Math.random()-.5)*4);b.angularVelocity.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14)}},
    blast(x,y,z,r,f){let n=0;for(const p of L.props){if(p.fixed&&p.body.type===C.Body.STATIC)continue;const b=p.body,dx=b.position.x-x,dy=b.position.y-y,dz=b.position.z-z,d=Math.hypot(dx,dy,dz);if(d<r){n++;b.wakeUp();const k=f*(1-d/r)/(d||1);b.velocity.x+=dx*k;b.velocity.y+=f*(1-d/r)*.7;b.velocity.z+=dz*k;b.angularVelocity.set(Math.random()*4-2,Math.random()*4-2,Math.random()*4-2)}}return n},
    step(dt,pos,vx,vy,vz,on){me.collisionResponse=on;me.collisionFilterMask=on?2:0;me.position.set(pos.x,pos.y,pos.z);me.velocity.set(vx,vy,vz);acc=Math.min(acc+dt,.05);while(acc>=1/60){w.step(1/60);acc-=1/60}},
    sync(all){for(const p of L.props){const b=p.body;if(!all&&!p.dirty&&b.sleepState===C.Body.SLEEPING)continue;p.dirty=b.sleepState!==C.Body.SLEEPING;const gone=b.position.y<-24;if(gone&&b.type===C.Body.DYNAMIC)b.sleep();m4.compose(p3.copy(b.position),q.copy(b.quaternion),gone?zero:s3.set(p.sx||1,1,1));p.k.mesh.setMatrixAt(p.i,m4);p.k.mesh.instanceMatrix.needsUpdate=true}},
    fallen:L.props};
  return api}
