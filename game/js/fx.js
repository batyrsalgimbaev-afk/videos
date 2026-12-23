// Частицы, пылинки в лучах, следы, гирлянды, мост и воздушные шары
import * as THREE from 'three';
import {translucent} from './materials.js';
import {rng} from './util.js';
export const KEEP={blending:THREE.CustomBlending,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,depthWrite:false,transparent:true};
export function makeFx(scene,L){
  const N=320,pos=new Float32Array(N*3),col=new Float32Array(N*4),siz=new Float32Array(N),P=Array.from({length:N},()=>({l:0,L:1,v:new THREE.Vector3(),s:0,gr:0,g:0,dr:0,a:1,y:-99}));let pi=0;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aC',new THREE.BufferAttribute(col,4));g.setAttribute('aS',new THREE.BufferAttribute(siz,1));
  const uH={value:800};const soft=new THREE.Points(g,new THREE.ShaderMaterial({...KEEP,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{uH},vertexShader:'attribute vec4 aC;attribute float aS;varying vec4 vC;uniform float uH;void main(){vC=aC;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=aS*uH*projectionMatrix[1][1]/max(.3,-p.z);}',
    fragmentShader:'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d);gl_FragColor=vec4(vC.rgb,vC.a*a*a);}'}));soft.frustumCulled=false;soft.renderOrder=12;scene.add(soft);
  const add=(x,y,z,vx,vy,vz,o)=>{const p=P[pi];pos[pi*3]=x;pos[pi*3+1]=y;pos[pi*3+2]=z;p.v.set(vx,vy,vz);p.l=p.L=o.l;p.s=o.s;p.gr=o.gr||0;p.g=o.g||0;p.dr=o.dr||0;p.a=o.a??1;p.y=o.y??-99;col.set(o.c,pi*4);pi=(pi+1)%N};
  const R=()=>Math.random()-.5;
  // пылинки в закатном свете
  const M=260,mp=new Float32Array(M*3),r=rng(3);for(let i=0;i<M*3;i++)mp[i]=r();const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(mp,3));
  const mm=new THREE.ShaderMaterial({...KEEP,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,uniforms:{uH,uT:{value:0},uC:{value:new THREE.Vector3()}},vertexShader:'uniform float uH,uT;uniform vec3 uC;varying float vA;void main(){vec3 B=vec3(18.,9.,18.);vec3 q=position*B+vec3(uT*.35,sin(uT*.4+position.x*40.)*.4,uT*.2+cos(uT*.3+position.y*50.)*.4);q=mod(q-uC,B)-B*.5+uC;vec4 p=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*p;vA=(.35+.65*sin(uT*1.7+position.z*90.))*smoothstep(9.,5.,-p.z)*smoothstep(.6,1.6,-p.z);gl_PointSize=.028*uH*projectionMatrix[1][1]/max(.3,-p.z);}',
    fragmentShader:'varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(2.2,1.1,.42)*max(0.,vA)*smoothstep(1.,0.,d),1.);}'});const motes=new THREE.Points(mg,mm);motes.frustumCulled=false;motes.renderOrder=13;scene.add(motes);
  // следы заноса
  const SN=160,skid=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({...KEEP,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,color:0x080302,opacity:L.indoor?.14:.42,polygonOffset:true,polygonOffsetFactor:-3}),SN);skid.frustumCulled=false;skid.renderOrder=1;const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),s=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);for(let i=0;i<SN;i++)skid.setMatrixAt(i,m4.makeScale(0,0,0));scene.add(skid);let si=0;
  // лампочки
  const bulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshStandardMaterial({color:0,emissive:0xffffff,emissiveIntensity:1}),Math.max(1,L.bulbs.length));bulbs.visible=L.bulbs.length>0;{const C=[[9,4.2,1.1],[9,2.4,.8],[3,6,4.6],[8,5.5,3]];bulbs.material=new THREE.MeshBasicMaterial({toneMapped:false});L.bulbs.forEach((b,i)=>{bulbs.setMatrixAt(i,m4.makeTranslation(b.x,b.y,b.z));bulbs.setColorAt(i,new THREE.Color(...C[i%4]))})}scene.add(bulbs);
  // мост: доски и канаты
  const plank=new THREE.MeshStandardMaterial({color:0x5a2c17,roughness:.5}),rope=new THREE.MeshStandardMaterial({color:0x6b4527,roughness:.95});
  for(const b of L.bridges){b.im=new THREE.InstancedMesh(new THREE.BoxGeometry(b.w,.12,.9),plank,b.n);const T=b.n+1;b.ro=new THREE.InstancedMesh(new THREE.CylinderGeometry(.035,.035,1,6),rope,T*4);for(const m of[b.im,b.ro]){m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}for(let i=0;i<b.n;i++)b.im.setColorAt(i,new THREE.Color().setScalar(.7+r()*.6))}
  const a3=new THREE.Vector3(),b3=new THREE.Vector3(),E=new THREE.Euler(0,0,0,'YXZ');
  const seg=(im,i,a,b)=>{v.subVectors(b,a);const l=v.length();q.setFromUnitVectors(UP,v.divideScalar(l||1));im.setMatrixAt(i,m4.compose(s.addVectors(a,b).multiplyScalar(.5).clone(),q,v.set(1,l,1)))};
  // воздушные шары на горизонте
  const bal=[];if(!L.indoor){const pts=[[0,-1.25],[.2,-1.22],[.32,-.98],[.62,-.5],[.9,.02],[.98,.42],[.86,.8],[.52,1.1],[0,1.22]],cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],0)));const geo=new THREE.LatheGeometry(cv.getPoints(28).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y)),48);
    const pal=[[0xe08a2c,0xf3e2c0],[0x16807c,0xf0b64a],[0x7a2f5c,0xe9a07a],[0xd6573a,0xf3e2c0]];const a=geo.attributes.position;pal.forEach((c,k)=>{const cc=new Float32Array(a.count*3),A=new THREE.Color(c[0]),B=new THREE.Color(c[1]);for(let i=0;i<a.count;i++){const n=Math.floor((Math.atan2(a.getZ(i),a.getX(i))/Math.PI/2+1)*12+.01)%2,o=(n^(a.getY(i)>.62&&a.getY(i)<.8?1:0))?A:B;cc.set([o.r,o.g,o.b],i*3)}const G=geo.clone();G.setAttribute('color',new THREE.BufferAttribute(cc,3));
      const mt=translucent(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:2}),c[0],1.5),bm=new THREE.MeshStandardMaterial({color:0x4a2516,roughness:.8});
      for(let j=0;j<3;j++){const b=new THREE.Group();b.add(new THREE.Mesh(G,mt));const bk=new THREE.Mesh(new THREE.BoxGeometry(.24,.18,.24),bm);bk.position.y=-1.62;b.add(bk);const fl=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:new THREE.Color(9,4,1)}));fl.position.y=-1.36;b.add(fl);for(const e of[-1,1])for(const f of[-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.42),bm);l.position.set(e*.14,-1.4,f*.14);b.add(l)}
        const i=k*3+j,an=-1.15+i/11*2.3+(r()-.5)*.15,D=70+r()*230;b.userData={x:Math.sin(an)*D-j*25,z:-Math.cos(an)*D-j*70+20,y:6+r()*42,p:r()*9};b.scale.setScalar(5.5+r()*4.5);scene.add(b);bal.push(b)}})}
  return{soft:uH,
    dust(x,y,z,n,k=1){for(let i=0;i<n;i++)add(x+R()*.4,y+.06,z+R()*.4,R()*2.4*k,Math.random()*1.1*k,R()*2.4*k,{l:.5+Math.random()*.6,s:.18+Math.random()*.2,gr:.9,dr:2.5,a:.2,c:[1.1,.68,.42,1]})},
    splash(x,y,z,vx,vz,n){for(let i=0;i<n;i++)add(x+R()*.3,y+.05,z+R()*.3,vx*.25+R()*3.4,1.2+Math.random()*2.8,vz*.25+R()*3.4,{l:.35+Math.random()*.35,s:.05+Math.random()*.05,g:13,a:.8,y,c:[1.9,1.25,.95,1]})},
    spark(x,y,z,n,c=[8,4,1.2],sp=6){for(let i=0;i<n;i++)add(x,y,z,R()*sp,Math.random()*sp*.7,R()*sp,{l:.3+Math.random()*.5,s:.07,g:8,dr:1,a:1,c:[...c,1]})},
    skid(x,y,z,yaw,len){skid.setMatrixAt(si,m4.compose(v.set(x,y+.008,z),q.setFromAxisAngle(UP,yaw),s.set(.2,1,len)));si=(si+1)%SN;skid.instanceMatrix.needsUpdate=true},
    clear(){for(let i=0;i<SN;i++)skid.setMatrixAt(i,m4.makeScale(0,0,0));skid.instanceMatrix.needsUpdate=true},
    update(dt,t,cam){mm.uniforms.uT.value=t;mm.uniforms.uC.value.copy(cam.position);
      for(let i=0;i<N;i++){const p=P[i];if(p.l<=0){siz[i]=0;continue}p.l-=dt;p.v.y-=p.g*dt;const d=Math.exp(-p.dr*dt);p.v.multiplyScalar(d);pos[i*3]+=p.v.x*dt;pos[i*3+1]+=p.v.y*dt;pos[i*3+2]+=p.v.z*dt;if(pos[i*3+1]<p.y)p.l=0;p.s+=p.gr*dt;siz[i]=p.s;col[i*4+3]=Math.max(0,p.l/p.L)*p.a}
      for(const k in g.attributes)g.attributes[k].needsUpdate=true;
      for(const b of L.bridges){const fx=-Math.sin(b.yaw),fz=-Math.cos(b.yaw),rx=Math.cos(b.yaw),rz=-Math.sin(b.yaw);b.solids.forEach((o,i)=>b.im.setMatrixAt(i,m4.compose(v.set(o.x,o.y,o.z),q.setFromEuler(E.set(Math.atan(o.slope),b.yaw,0)),s.set(1,1,1))));b.im.instanceMatrix.needsUpdate=true;
        let k=0;const at=(i,e,h,out)=>{const o=b.solids[Math.min(b.n-1,Math.max(0,i))],end=i<0?-.65:i>=b.n?.65:0;return out.set(o.x+fx*end+rx*e*(b.w/2+.1),(end?b.y:o.y)+h,o.z+fz*end+rz*e*(b.w/2+.1))};
        for(const e of[-1,1])for(const h of[.02,1.02])for(let i=-1;i<b.n;i++)seg(b.ro,k++,at(i,e,h,a3),at(i+1,e,h,b3));b.ro.instanceMatrix.needsUpdate=true}
      for(const b of bal){const u=b.userData;b.position.set(u.x+Math.sin(t*.05+u.p)*4,u.y+Math.sin(t*.22+u.p)*1.6,u.z);b.rotation.y=t*.04+u.p}}}}
