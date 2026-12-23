// Подвал: кирпичные своды, мокрые плиты, ржавые трубы и огромные вещи. Открытый мир без падений
import * as THREE from 'three';
import {Batch,rbox} from './level.js';
import {RoundedBoxGeometry} from '../lib/RoundedBoxGeometry.js';
import {NOISE} from './sky.js';
import {canvas,rng,clamp} from './util.js';
export const BAY=12,NB=10,HALF=BAY*NB/2,SPR=7,RISE=5,LY=9.9;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const LAMP=`varying vec3 vLW;
  float lh(vec2 c){return fract(sin(dot(c,vec2(12.98,78.23)))*43758.5453);}
  vec3 lampLight(vec3 w,vec3 n){vec2 c=floor(w.xz/${BAY}.),f=w.xz/${BAY}.-c,o=vec2(f.x<.5?-1.:1.,f.y<.5?-1.:1.);vec3 s=vec3(0.);
    for(int i=0;i<4;i++){vec2 k=c+vec2(i%2,i/2)*o;if(max(abs(k.x+.5),abs(k.y+.5))>${NB/2}.)continue;float h=lh(k);if(h<.1)continue;
      vec3 l=vec3((k.x+.5)*${BAY}.,${LY.toFixed(1)},(k.y+.5)*${BAY}.)-w;float d2=dot(l,l);l/=sqrt(d2);s+=(.75+.5*h)*((max(dot(n,l),0.)*.86+.14)/(1.2+d2*.055)+LK/(1.+d2*.16));}
    return s*vec3(2.15,1.40,.80);}`;
// свет ламп считается в шейдере: сто ламп почти бесплатно
function lamped(m,k=1){const old=m.onBeforeCompile,key=m.customProgramCacheKey?.()||'';m.onBeforeCompile=(s,r)=>{old?.call(m,s,r);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLW;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvLW=(modelMatrix*q).xyz;}');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n#define LK '+(m.userData.k==='vault'?'3.4':m.userData.k==='stone'?'.3':'0.')+'\n'+LAMP).replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*lampLight(vLW,normalize((vec4(normal,0.)*viewMatrix).xyz))*${k.toFixed(2)};\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'lamp'+k+key+(m.userData.k||'');return m}
const PERT=`{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 a=dFdx(gUV),b=dFdy(gUV);float dt=a.x*b.y-a.y*b.x;if(abs(dt)>1e-12&&gFar<.98){vec3 T=normalize((px*b.y-py*a.y)/dt),B=normalize((py*a.x-px*b.x)/dt);normal=normalize(normal+(T*gB.x+B*gB.y)*(1.-gFar));}}`;
export function cellarMaterials(T){
  for(const k in T){T[k].wrapS=T[k].wrapT=THREE.RepeatWrapping;T[k].anisotropy=8}
  const mk=(id,o,uni,head,map,rough,tail='')=>{const m=new THREE.MeshStandardMaterial(o);m.userData.k=id;m.onBeforeCompile=s=>{for(const k in uni)s.uniforms[k]={value:uni[k]};s.uniforms.uNs={value:NOISE};
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uNs,'+Object.keys(uni).join(',')+';vec2 gUV=vec2(0.),gB=vec2(0.);float gFar=0.,gR=.8,gWet=0.;'+head).replace('#include <map_fragment>',map)
        .replace('#include <roughnessmap_fragment>',`float roughnessFactor=${rough};`).replace('#include <normal_fragment_maps>',PERT).replace('#include <dithering_fragment>',tail)};return lamped(m)};
  const M={};
  // пол: крупные неровные плиты, сколы и лужи (лужи там же, где их считает физика)
  M.floor=mk('floor',{envMapIntensity:.55},{uSt:T.stone},'vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yxx)*q.zyx);}',`
    vec2 w=vLW.xz;vec2 wb=w+(texture2D(uNs,w/23.).rg-.5)*.9;float W=2.3,c0=floor(wb.y/W);vec3 rr=h3(vec2(c0+40.,3.));float LP=2.6+rr.y*1.6,al=wb.x+rr.x*9.,r0=floor(al/LP);vec2 f=vec2(al-r0*LP,wb.y-c0*W),D=vec2(LP,W);
    vec3 r=h3(vec2(r0+60.,c0+70.));if(r.z>.72){float hf=step(D.x*.5,f.x);f.x-=hf*D.x*.5;D.x*=.5;r=h3(vec2(r0+90.+hf*31.,c0+17.));}
    vec2 fw=fwidth(w)+1e-5;gFar=smoothstep(.02,.16,max(fw.x,fw.y));vec2 uv=w*.22+r.xy*7.,dx=dFdx(w)*.22,dy=dFdy(w)*.22;float g=textureGrad(uSt,uv,dx,dy).r,gx=textureGrad(uSt,uv+vec2(.003,0.),dx,dy).r-g,gy=textureGrad(uSt,uv+vec2(0.,.003),dx,dy).r-g;
    float n1=texture2D(uNs,w/31.+vec2(.13,.41)).r*.8+texture2D(uNs,w/9.+vec2(.7,.2)).r*.25;float n2=texture2D(uNs,w/3.1).r,n3=texture2D(uNs,w/.9+.3).r;
    vec2 e=min(f,D-f);float ed=min(e.x,e.y)+(n3-.5)*.11,aa=max(fw.x,fw.y);float gap=(1.-smoothstep(.008,.04+aa*1.5,ed))*min(1.,.05/aa);
    gWet=smoothstep(.58,.67,n1);float damp=smoothstep(.36,.62,n1+(n2-.5)*.2);
    vec3 c=mix(vec3(.070,.055,.037),vec3(.205,.163,.112),smoothstep(.12,.62,g))*mix(.62,1.28,r.x);c=mix(c,c*vec3(1.14,.88,.72),r.y);c*=.68+.6*n2;c*=mix(1.,.62,damp);c=mix(c,vec3(.016,.010,.006),gap*.8);
    vec2 bev=(vec2(1.)-smoothstep(vec2(0.),vec2(.12),f))-(vec2(1.)-smoothstep(vec2(0.),vec2(.12),D-f));gUV=w;gB=(-vec2(bev.x,bev.y)*.5-vec2(gx,gy)*2.6+(r.xy-.5)*.09+(vec2(n3,texture2D(uNs,w/.9+.8).r)-.5)*.25)*(1.-gWet);
    gR=mix(clamp(.74-damp*.42+(.4-g)*.4+gap*.3,.2,1.),.06,gWet);diffuseColor.rgb=c*mix(1.,.55,gWet);`,'gR',
    `{float fr=pow(1.-clamp(dot(normalize(vViewPosition),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)),0.,1.),3.);gl_FragColor.a=1.-clamp(gWet*mix(.42,1.,fr)+(1.-gWet)*smoothstep(.62,.3,gR)*mix(.06,.4,fr),0.,.94);}`);
  // кирпич: на стенах по прямой, на сводах — по дуге
  const brick=(id,uv)=>mk(id,{envMapIntensity:.35,side:0},{uBr:T.brick,uBn:T.brickN},'',`${uv}
    vec2 fw=fwidth(vLW.xz)+fwidth(vLW.yy);vec2 q=gUV/6.5,dx=dFdx(vLW.xz).xy/6.5,dy=dFdy(vLW.xz).xy/6.5;float ll=max(length(dFdx(vLW)),length(dFdy(vLW)))/6.5;vec3 c=textureGrad(uBr,q,vec2(ll,0.),vec2(0.,ll)).rgb;vec3 nn=textureGrad(uBn,q,vec2(ll,0.),vec2(0.,ll)).xyz*2.-1.;
    float big=texture2D(uNs,gUV/37.).r,st=texture2D(uNs,vec2(gUV.x/3.,gUV.y/26.)).r;c=mix(vec3(dot(c,vec3(.35,.5,.15))),c,.36)*vec3(1.12,.94,.72);c*=mix(.5,1.35,big);c=mix(c,vec3(dot(c,vec3(.4)))*vec3(1.05,.95,.8),smoothstep(.5,.75,st)*.6);
    gB=nn.xy*1.1;gFar=smoothstep(.02,.1,ll*6.5);diffuseColor.rgb=c;`,`mix(.8,.45,smoothstep(.55,.75,texture2D(uNs,gUV/19.+.4).r))`);
  M.wall=brick('wall','gUV=vec2(abs(vNormal.x)<2.?(abs(abs(vLW.x)-'+HALF+'.)<.6?vLW.z:vLW.x):0.,vLW.y);');
  M.vault=brick('vault',`vec2 u=fract(vLW.xz/${BAY}.)*2.-1.;gUV=abs(u.x)<abs(u.y)?vec2(vLW.z,asin(clamp(u.x,-1.,1.))*6.6):vec2(vLW.x,asin(clamp(u.y,-1.,1.))*6.6);`);
  M.stone=mk('stone',{envMapIntensity:.4,vertexColors:true},{uSt:T.stone},'',`vec3 an=abs(normalize((vec4(vNormal,0.)*viewMatrix).xyz));gUV=an.y>.7?vLW.xz:(an.x>an.z?vLW.zy:vLW.xy);float ll=max(length(dFdx(vLW)),length(dFdy(vLW)))*.3;float g=textureGrad(uSt,gUV*.3,vec2(ll,0.),vec2(0.,ll)).r;
    float n=texture2D(uNs,gUV/7.).r,jn=fract(vLW.y/1.75);float j=(1.-smoothstep(.0,.03,min(jn,1.-jn)))*step(1.2,vLW.y)*step(an.y,.5);gFar=1.;diffuseColor.rgb=mix(vec3(.17,.125,.08),vec3(.40,.31,.21),g*.9+n*.3)*(1.-j*.65)*mix(.55,1.1,n);
    `,'.72');
  const rust=(id,hole)=>{const m=lamped(Object.assign(new THREE.MeshStandardMaterial({map:T.rust,color:0xd2dce0,roughness:.4,metalness:.3,side:2,envMapIntensity:1.5,alphaTest:0}),{userData:{k:id}}));if(hole){const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o(s,r);s.uniforms.uNs={value:NOISE};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uNs;').replace('#include <map_fragment>','#include <map_fragment>\n{float n=texture2D(uNs,vec2(vLW.x+vLW.z,vLW.y+vLW.z*.4)/13.).r+texture2D(uNs,vLW.xy/3.7+vLW.z*.09).r*.22;float t=smoothstep(1.4,2.6,vLW.y);if(n>.74&&t>.5)discard;diffuseColor.rgb*=mix(.35,1.,smoothstep(.76,.66,n)*1.);}')}}return m};
  M.rust=rust('rust');M.rustH=rust('rusth',1);
  M.toy=lamped(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.34,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.8,side:2}));
  M.wood=lamped(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,envMapIntensity:.6}));
  M.lamp=new THREE.MeshBasicMaterial({color:new THREE.Color(15,9.5,5)});
  return M}
export function cellarEnv(renderer){const p=new THREE.PMREMGenerator(renderer),s=new THREE.Scene();const m=new THREE.Mesh(new THREE.SphereGeometry(10,48,32),new THREE.ShaderMaterial({side:1,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=vec3(.13,.072,.036);if(d.y>.03){vec2 q=d.xz/d.y*9.;vec2 f=fract(q/12.)-.5;float l=length(f)*12.,k=smoothstep(.03,.22,d.y);c=mix(vec3(.30,.155,.07),vec3(.24,.12,.055)+vec3(.85,.42,.17)*exp(-l*.55),k)+vec3(13.,8.,4.)*smoothstep(.9,.5,l)*k;}else c*=mix(1.,.6,smoothstep(0.,-.5,d.y));gl_FragColor=vec4(c,1.);}'}));s.add(m);const t=p.fromScene(s,.005,.1,100).texture;p.dispose();return t}

export function buildCellar(scene,M,CM){
  const props=[],solids=[],cyls=[],hazards=[],cheeses=[],surfs=[],extra=[],B=new Batch(),r=rng(8);
  const m4=(x,y,z,ry=0,rx=0,rz=0,sx=1,sy=sx,sz=sx)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V(sx,sy,sz));
  const solid=(x,y,z,hx,hy,hz,yaw=0,slope=0)=>{const b={x,y,z,hx,hy,hz,yaw,slope,vx:0,vy:0,vz:0};solids.push(b);return b};
  const G0=()=>({x:0,y:0,z:0,hx:1,hy:0,hz:1,yaw:0,slope:0,vx:0,vy:0,vz:0,dynamic:true,surf:true});
  const cz=(x,y,z)=>cheeses.push({x,y,z,got:false});
  const ao=(x,y,z,w,l,ry=0)=>B.add('ao',new THREE.PlaneGeometry(w+1.4,l+1.4).rotateX(-Math.PI/2),m4(x,y+.012,z,ry));
  // ── зал
  {const g=new THREE.PlaneGeometry(HALF*2,HALF*2,1,1).rotateX(-Math.PI/2);const f=new THREE.Mesh(g,CM.floor);f.receiveShadow=true;scene.add(f);solid(0,-1,0,HALF+2,1,HALF+2);
    for(const[x,z,ry]of[[0,-HALF,0],[0,HALF,Math.PI],[-HALF,0,Math.PI/2],[HALF,0,-Math.PI/2]]){const w=new THREE.Mesh(new THREE.PlaneGeometry(HALF*2,SPR+RISE+1),CM.wall);w.position.set(x,(SPR+RISE+1)/2,z);w.rotation.y=ry;w.receiveShadow=true;scene.add(w);solid(x-Math.sin(ry)*1,8,z-Math.cos(ry)*1,HALF+2,8,1,ry);}
    // крестовый свод: выше из двух цилиндров
    const N=14,P=[],Nn=[],I=[],U=[];const hv=(u,v)=>Math.sqrt(Math.max(0,1-Math.min(Math.abs(u),Math.abs(v))**2))*RISE;
    for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const u=i/N*2-1,v=j/N*2-1;P.push(u*BAY/2,hv(u,v),v*BAY/2);const a=Math.abs(u)<Math.abs(v),q=a?u:v,k=Math.min(.999,Math.abs(q)),dh=-q/Math.sqrt(1-k*k)*RISE/(BAY/2);const n=V(a?dh:0,-1,a?0:dh).normalize();Nn.push(n.x,n.y,n.z);U.push(i/N,j/N)}
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;(i<N/2)===(j<N/2)?I.push(a,b,d,a,d,c):I.push(a,b,c,b,d,c)}
    const vg=new THREE.BufferGeometry();vg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));vg.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));vg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));vg.setIndex(I);
    const rb=new Batch(),arc=(ax,az,bx,bz,rad,n=12)=>{const pts=[];for(let i=0;i<=n;i++){const t=i/n*2-1;pts.push(V((ax+bx)/2+(bx-ax)/2*t,Math.sqrt(Math.max(0,1-t*t))*RISE-.06,(az+bz)/2+(bz-az)/2*t))}rb.add('stone',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,rad,5),null,0xe8c8a0)},H=BAY/2;
    arc(-H,-H,H,H,.17);arc(-H,H,H,-H,.17);arc(-H,-H,H,-H,.27);arc(-H,-H,-H,H,.27);rb.add('stone',new THREE.CylinderGeometry(.5,.36,.4,12),m4(0,RISE-.15,0),0xe8c8a0);const rg=new THREE.Group();rb.build({stone:CM.stone},rg);
    const lg=new THREE.SphereGeometry(.42,12,5).scale(1,.4,1),cg=new THREE.CylinderGeometry(.03,.03,1.4,5).translate(0,.75,0);
    const mk=(g,m)=>{const q=new THREE.InstancedMesh(g,m,NB*NB);q.frustumCulled=false;scene.add(q);return q},va=mk(vg,CM.vault),ri=mk(rg.children[0].geometry,CM.stone),la=mk(lg,CM.lamp),co=mk(cg,CM.wood);co.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(cg.attributes.position.count*3).fill(.05),3));
    const hh=(x,y)=>{const q=Math.sin(x*12.98+y*78.23)*43758.5453;return q-Math.floor(q)};let k=0;for(let j=0;j<NB;j++)for(let i=0;i<NB;i++,k++){const cx=i-NB/2,cy=j-NB/2,x=(cx+.5)*BAY,z=(cy+.5)*BAY,on=hh(cx,cy)>=.1;va.setMatrixAt(k,m4(x,SPR,z));ri.setMatrixAt(k,m4(x,SPR,z));la.setMatrixAt(k,on?m4(x,LY,z):m4(0,-9,0,0,0,0,0));co.setMatrixAt(k,m4(x,LY,z))}
    // колонны
    const st=0xffffff;for(let j=0;j<=NB;j++)for(let i=0;i<=NB;i++){const x=(i-NB/2)*BAY,z=(j-NB/2)*BAY,edge=i===0||j===0||i===NB||j===NB;
      B.add('stone',new RoundedBoxGeometry(2.5,.75,2.5,1,.09),m4(x,.375,z),st);B.add('stone',new THREE.CylinderGeometry(.98,1.12,.38,20),m4(x,.94,z),st);B.add('stone',new THREE.CylinderGeometry(.74,.8,SPR-1.9,20,1,true),m4(x,1.1+(SPR-1.9)/2,z),st);B.add('stone',new THREE.CylinderGeometry(1.18,.76,.6,8),m4(x,SPR-.55,z,Math.PI/8),st);B.add('stone',new THREE.BoxGeometry(2.1,.34,2.1),m4(x,SPR-.1,z),st);
      if(!edge){ao(x,0,z,2.5,2.5);solid(x,.375,z,1.25,.375,1.25);cyls.push({x,z,r:.86,y0:0,y1:SPR+4})}}}
  // ── поверхности для езды
  const disc=(x,y,z,R)=>{const b=G0();surfs.push({b,at:(px,pz,py,lim)=>{if(Math.hypot(px-x,pz-z)<R+.25&&y<=lim)return{y,gx:0,gz:0}}})};
  // труба: можно ехать внутри и по верху. co(x,z) → вдоль ли трубы, боковое смещение и направление вбок
  const tube=(co,R,half)=>{const b=G0(),t=.12,cy=R+t,Ro=R+t;surfs.push({b,at:(x,z,py,lim)=>{const q=co(x,z);if(!q||Math.abs(q.l)>=Ro*.97)return;const s=Math.sign(q.l),a=Math.abs(q.l);if(!half&&py>cy+Ro*.25){const h=Math.sqrt(Ro*Ro-a*a),g=-Math.min(2.2,a/h)*s;const y=cy+h;return y<=lim?{y,gx:q.nx*g,gz:q.nz*g}:null}
      if(a>R*.95||py>cy+.4&&!half)return;const h=Math.sqrt(R*R-a*a),g=Math.min(2.4,a/h)*s,y=cy-h;return y<=Math.max(lim,py<cy?1e9:0)?{y,gx:q.nx*g,gz:q.nz*g}:null},
    cam:(x,y,z)=>{const q=co(x,z);if(!q)return 0;const d=Math.hypot(q.l,y-cy);return half&&y>cy?0:d<R-.3?1:d<Ro+.3?2:0},
    wall:(p,push)=>{const q=co(p.x,p.z);if(!q)return;const a=Math.abs(q.l),s=Math.sign(q.l)||1;if(p.y>cy+(half?-.1:Ro*.25))return;if(a<R*.98){if(a>R*.88)push(-q.nx*s,-q.nz*s,a-R*.88)}else if(a<Ro+.34)push(q.nx*s,q.nz*s,Ro+.34-a)}})};
  const pipe=(x,z,yaw,L,R,o={})=>{const c=Math.cos(yaw),s=Math.sin(yaw);tube((px,pz)=>{const dx=px-x,dz=pz-z,l=dx*c-dz*s,k=dx*s+dz*c;return Math.abs(k)<L/2+.05?{l,nx:c,nz:-s}:null},R,o.half);
    const T=.12,pr=[[R,-L/2],[R+T,-L/2]];const pts=o.half?null:[[R,-L/2],[R+.42,-L/2],[R+.42,-L/2+.35],[R+T,-L/2+.36],[R+T,L/2-.36],[R+.42,L/2-.35],[R+.42,L/2],[R,L/2],[R,-L/2]];
    let g;if(o.half){const b=[];for(const q of[R,R+T])b.push(new THREE.CylinderGeometry(q,q,L,40,8,true,Math.PI*1.5-Math.PI/2*0,Math.PI));g=b}else g=[new THREE.LatheGeometry(pts.flatMap((p,i,a)=>{const n=a[i+1];if(!n)return[p];const k=Math.max(1,Math.round(Math.abs(n[1]-p[1])/1.2));return Array.from({length:k},(_,j)=>[p[0]+(n[0]-p[0])*j/k,p[1]+(n[1]-p[1])*j/k])}).map(p=>new THREE.Vector2(...p)),48)];
    for(const q of g){q.computeVertexNormals();const uv=q.attributes.uv,ps=q.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(1,Math.round(R*1.6)),ps.getY(i)/4.5);
      // ось цилиндра Y → вдоль трубы; у жёлоба открытый верх
      B.add(o.hole?'rustH':'rust',q,new THREE.Matrix4().multiplyMatrices(m4(x,R+T,z,yaw),o.half?new THREE.Matrix4().makeRotationX(Math.PI/2).multiply(new THREE.Matrix4().makeRotationY(o.flip??0)):new THREE.Matrix4().makeRotationX(Math.PI/2)),0xffffff)}
    ao(x,0,z,R*1.5,L,yaw);for(const e of[-1,1])extra.push({x:x+c*e*R,y:R*(o.half?.5:1),z:z-s*e*R,hx:.12,hy:R*(o.half?.5:.8),hz:L/2,yaw})};
  const bend=(cx,cz_,Rc,a0,a1,R,hole)=>{tube((px,pz)=>{const dx=px-cx,dz=pz-cz_,d=Math.hypot(dx,dz);let a=Math.atan2(dz,dx);while(a<a0)a+=Math.PI*2;return a<=a1?{l:d-Rc,nx:dx/d,nz:dz/d}:null},R);
    for(const q of[R,R+.12]){const g=new THREE.TorusGeometry(Rc,q,40,48,a1-a0);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i)*4,uv.getX(i)*Rc*(a1-a0)/4.5);B.add(hole?'rustH':'rust',g,new THREE.Matrix4().multiplyMatrices(m4(cx,R+.12,cz_),new THREE.Matrix4().makeRotationX(Math.PI/2).multiply(new THREE.Matrix4().makeRotationZ(a0))))}
    for(const a of[a0,a1])B.add('rust',new THREE.TorusGeometry(R+.2,.2,10,48),m4(cx+Math.cos(a)*Rc,R+.12,cz_+Math.sin(a)*Rc,-a))};
  // ── район труб
  pipe(-18,-14,0,18,2.4);pipe(-30,-18,.18,12,2.8,{hole:1});bend(-6,-30,12,Math.PI,Math.PI*1.5,2.4,1);pipe(-18,-27.2,0,5.4,2.4);pipe(-1,-42,Math.PI/2,10,2.4);pipe(-42,-42,Math.PI/2+.15,12,2.1);pipe(-42,-6,0,20,3.3,{half:1});
  for(let i=0;i<5;i++)cz(-18,1.1,-8-i*3);for(let i=0;i<4;i++){const a=Math.PI+(i+.5)/4*Math.PI/2;cz(-6+Math.cos(a)*12,1.1,-30+Math.sin(a)*12)}for(let i=0;i<3;i++)cz(-42,1.1,-12+i*6);cz(-30,1.2,-18);cz(-42,1.1,-42);
  // ── пирамидка из колец и спиральная горка вокруг
  {const X=30,Z=-30,col=[0xc22a22,0xe07a1c,0xe8b92c,0x2f9a4a,0x2a6fc0],H=.92;col.forEach((c,i)=>{const R=4.2-i*.65,y=i*H;const g=new THREE.LatheGeometry([[0,0],[R-.4,0],[R-.12,.06],[R,.3],[R,.62],[R-.12,.86],[R-.4,H],[0,H]].map(p=>new THREE.Vector2(...p)),56);B.add('toy',g,m4(X,y,Z),c);cyls.push({x:X,z:Z,r:R-.12,y0:y-.2,y1:y+H});disc(X,y+H,Z,R)});ao(X,0,Z,8,8);
    B.add('toy',new THREE.SphereGeometry(.55,24,16),m4(X,5*H+.3,Z),0xf0e2c6);cyls.push({x:X,z:Z,r:.4,y0:5*H,y1:5*H+.8});cz(X,5*H+1.6,Z);
    const Rc=5.95,W=2.1,Y0=4.62,A=Math.PI*3.1,s0=0,b=G0(),hAt=a=>Y0*(1-a/A)+.06;const ang=(x,z)=>{let a=Math.atan2(z-Z,x-X)-s0;while(a<0)a+=Math.PI*2;return a};
    surfs.push({b,at:(x,z,py,lim)=>{const dx=x-X,dz=z-Z,d=Math.hypot(dx,dz);if(Math.abs(d-Rc)>W/2)return;let best=null;for(let a=ang(x,z);a<=A;a+=Math.PI*2){const y=hAt(a);if(y<=lim&&(!best||y>best.y)){const g=-Y0/A/d;best={y,gx:-dz/d*g,gz:dx/d*g}}}return best},
      wall:(p,push)=>{const dx=p.x-X,dz=p.z-Z,d=Math.hypot(dx,dz),l=d-Rc;if(Math.abs(l)>W/2+.3)return;for(let a=ang(p.x,p.z);a<=A;a+=Math.PI*2){const y=hAt(a);if(Math.abs(p.y-y)<.45&&Math.abs(l)<W/2&&Math.abs(l)>W/2-.32&&!(a<.5&&l<0)){const s=Math.sign(l);push(-dx/d*s,-dz/d*s,Math.abs(l)-W/2+.32)}}}});
    const n=110,P=[],I=[],pf=[[-W/2-.12,.42],[-W/2,.46],[-W/2+.12,.4],[-W/2+.2,.0],[W/2-.2,.0],[W/2-.12,.4],[W/2,.46],[W/2+.12,.42],[W/2+.1,-.16],[-W/2-.1,-.16],[-W/2-.12,.42]];for(let i=0;i<=n;i++){const a=i/n*A;for(const[l,h]of pf)P.push(X+Math.cos(a+s0)*(Rc+l),hAt(a)+h,Z+Math.sin(a+s0)*(Rc+l))}const m=pf.length;for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const q=i*m+j;I.push(q,q+m,q+1,q+1,q+m,q+m+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);const g2=g.toNonIndexed();g2.computeVertexNormals();B.add('toy',g2,null,0xd9671c);
    for(let a=.3;a<A-1.2;a+=.78){const y=hAt(a);if(y>.6)B.add('toy',new THREE.CylinderGeometry(.1,.13,y,10),m4(X+Math.cos(a+s0)*(Rc+W/2+.05),y/2-.1,Z+Math.sin(a+s0)*(Rc+W/2+.05)),0xe8b92c)}
    for(let i=0;i<7;i++){const a=1+i*1.15;cz(X+Math.cos(a)*Rc,hAt(a)+1,Z+Math.sin(a)*Rc)}
    // площадка-пуговица на верху горки
    {const px=X+Rc,pz=Z-.5,py=Y0+.05;disc(px,py,pz,1.9);B.add('toy',new THREE.CylinderGeometry(1.9,1.8,.14,40),m4(px,py-.07,pz),0x2a6fc0);for(const a of[0,2.1,4.2])B.add('toy',new THREE.CylinderGeometry(.1,.13,py,10),m4(px+Math.cos(a)*1.6,py/2-.1,pz+Math.sin(a)*1.6),0xe8b92c)}
    // линейка-мостик с вершины на горку
    solid(X+3.6,5*H-.02,Z,2.9,.08,1);B.add('wood',rbox(5.8,.16,2,.03),m4(X+3.6,5*H-.02,Z),0xd9a24a);for(let i=0;i<27;i++)B.add('wood',new THREE.BoxGeometry(.03,.01,i%5?.3:.6),m4(X+.9+i*.2,5*H+.066,Z-.82+(i%5?0:.15)),0x2a160a)}
  // ── коробки, карты-трамплины, линейка
  const box=(x,z,w,h,l,ry,draw,bg)=>{const t=canvas(512,512,(g,q)=>{g.fillStyle=bg;g.fillRect(0,0,q,q);draw(g,q);const rr=rng(4);for(let i=0;i<90;i++){g.fillStyle=`rgba(${rr()<.5?'0,0,0':'255,235,200'},${rr()*.07})`;g.fillRect(rr()*q,rr()*q,20+rr()*160,1+rr()*4)}});
    const m=new THREE.Mesh(rbox(w,h,l,.07),lamped(new THREE.MeshStandardMaterial({map:t,roughness:.62,envMapIntensity:.6})));m.position.set(x,h/2,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;scene.add(m);solid(x,h/2,z,w/2,h/2,l/2,ry);ao(x,0,z,w,l,ry)};
  const txt=(g,s,x,y,sz,c)=>{g.fillStyle=c;g.font=`900 ${sz}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
  const cardT=canvas(512,740,(g,w,h)=>{g.fillStyle='#efe6d2';g.fillRect(0,0,w,h);g.strokeStyle='#b8322a';g.lineWidth=6;g.strokeRect(20,20,w-40,h-40);const ch=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#d9911f';g.beginPath();g.moveTo(-40,18);g.lineTo(30,-34);g.quadraticCurveTo(46,-10,42,18);g.fill();g.fillRect(-40,18,82,18);g.fillStyle='#8a4a12';for(const[a,b,c]of[[14,-4,7],[-12,14,5],[24,24,5]]){g.beginPath();g.arc(a,b,c,0,7);g.fill()}g.restore()};for(const y of[150,370,590])for(const x of[165,347])ch(x,y,1.3);txt(g,'6',62,72,64,'#b8322a');g.save();g.translate(w,h);g.rotate(Math.PI);txt(g,'6',62,72,64,'#b8322a');g.restore()});
  const cardM=lamped(new THREE.MeshStandardMaterial({map:cardT,roughness:.4,side:2}));
  // карта-горка: заезд в точке, где y=0, подъём по направлению yaw
  const card=(x,z,yaw,L,y1,w=3.6)=>{const a=Math.atan2(y1,L),H=Math.hypot(L,y1);const m=new THREE.Mesh(new THREE.BoxGeometry(w,.05,H),cardM);m.position.set(x,y1/2,z);m.rotation.set(a,yaw,0,'YXZ');m.castShadow=m.receiveShadow=true;scene.add(m);solid(x,y1/2-.1,z,w/2,.1,L/2,yaw,Math.tan(a));ao(x,0,z,w-1.5,L-2,yaw)};
  box(30,18,8,2.2,5,0,(g,q)=>{g.fillStyle='#e9d9b4';g.fillRect(30,120,q-60,270);txt(g,'СПИЧКИ',q/2,215,104,'#8a1f1a');txt(g,'40 штук · сухие',q/2,320,44,'#3a1a10')},'#b8322a');
  card(30,23.6,0,6.4,2.2);cz(30,3.1,18);cz(30,2.3,22.6);
  box(42,18,6,4.4,6,.0,(g,q)=>{g.fillStyle='#f0c860';g.beginPath();g.arc(q/2,190,120,0,7);g.fill();txt(g,'ЧАЙ',q/2,195,120,'#1d4a3a');txt(g,'подвальный',q/2,390,62,'#f0c860')},'#1d5a48');cz(42,5.3,18);
  {const x0=33.6,x1=39.2,L=x1-x0,h=2.2,a=Math.atan2(h,L);B.add('wood',rbox(2.8,.12,Math.hypot(L,h),.03),m4((x0+x1)/2,3.3-.05,18,-Math.PI/2,a),0xd9a24a);solid((x0+x1)/2,3.3-.1,18,1.4,.1,L/2,-Math.PI/2,h/L)}
  box(18,42,7,1.7,4,.5,(g,q)=>{txt(g,'ДОМИНО',q/2,250,100,'#f0e2c6');g.strokeStyle='#f0e2c6';g.lineWidth=8;g.strokeRect(40,150,q-80,200)},'#4a2a5a');
  card(42,-.5,0,5.6,2.5,3);card(-6,20,.4,7,2.4);card(6,42,-1.1,6,1.8);card(-6,7,2.6,7,2.6);cz(-6-Math.sin(.4)*5,4.2,20-Math.cos(.4)*5);cz(-6-Math.sin(2.6)*5,4.4,7-Math.cos(2.6)*5);
  // ── зелёный шлёпанец-мостик
  {const x=-30,z=30,yaw=.5,L=11,W=4.6,H=2.7,c=Math.cos(yaw),s=Math.sin(yaw),b=G0(),h=k=>.3+H*(1+Math.cos(k/(L/2)*Math.PI))/2;surfs.push({b,at:(px,pz,py,lim)=>{const dx=px-x,dz=pz-z,l=dx*c-dz*s,k=dx*s+dz*c;if(Math.abs(l)>W/2+.2||Math.abs(k)>L/2)return;const y=h(k);if(y>lim)return;const g=-H*Math.PI/L*Math.sin(k/(L/2)*Math.PI);return{y,gx:g*s,gz:g*c}}});
    const P=[],I=[],n=40;for(let i=0;i<=n;i++){const k=(i/n-.5)*L;for(const[l,q]of[[-W/2,0],[W/2,0],[W/2,-.26],[-W/2,-.26],[-W/2,0]])P.push(l,h(k)+q,k)}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const q=i*5+j;I.push(q,q+5,q+1,q+1,q+5,q+6)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);const g2=g.toNonIndexed();g2.computeVertexNormals();B.add('toy',g2,m4(x,0,z,yaw),0x1f8a48);
    const sh=new THREE.Shape();sh.absellipse(0,0,4.2,8.4,0,7);const sg=new THREE.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelSize:.06,bevelThickness:.04,bevelSegments:2,curveSegments:40}).rotateX(-Math.PI/2);B.add('toy',sg,m4(x,.02,z,yaw+Math.PI/2),0xe6dcc0);const sb=G0();surfs.push({b:sb,at:(px,pz,py,lim)=>{const dx=px-x,dz=pz-z,l=dx*c-dz*s,k=dx*s+dz*c;return(l/8.4)**2+(k/4.2)**2<1&&lim>=.28?{y:.28,gx:0,gz:0}:null}});ao(x,0,z,8,15,yaw+Math.PI/2);cz(x,H+1.2,z);cz(x,1.2,z)}
  // ── уточка: прыгни на спину
  {const x=42,z=-6,col=0xf0b21c,yaw=0,S=1.5;const A=(g,a,b,c,k,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1)=>B.add('toy',g,m4(x,0,z,yaw).multiply(m4(a*S,b*S,c*S,ry,rx,rz,sx*S,sy*S,sz*S)),k),sp=new THREE.SphereGeometry(1,40,28);
    A(sp,0,1.02,.1,col,0,0,0,1.45,1.05,1.85);A(sp,0,1.45,1.6,col,0,-.6,0,.7,.45,.7);A(sp,0,2.75,-1.0,col,0,0,0,.98,.95,.98);for(const e of[-1,1]){A(sp,e*1.35,1.2,.35,0xe6a214,0,.15,e*.15,.28,.6,1.05);A(sp,e*.52,3.0,-1.72,0x1a0f0a,0,0,0,.14,.18,.1)}A(sp,0,2.6,-1.98,0xe0651a,0,.1,0,.42,.13,.5);A(sp,0,2.48,-1.9,0xc9500f,0,.1,0,.36,.09,.4);
    ao(x,0,z,4,5,yaw);const c=Math.cos(yaw),s=Math.sin(yaw),wx=(a,b)=>[x+(a*c+b*s)*S,z+(-a*s+b*c)*S];const[bx,bz]=wx(0,.5),[hx,hz]=wx(0,-1);cyls.push({x:bx,z:bz,r:1.9,y0:0,y1:2.35},{x:hx,z:hz,r:1.4,y0:0,y1:5});disc(bx,2.45,bz,1.7);hazards.push({type:'pad',x:bx,z:bz,r:1.8,y:2.45,power:13,quack:1});cz(bx,7,bz)}
  // ── банки, катушка, пуговицы
  const can=(x,z,R,H,c1,c2)=>{B.add('toy',new THREE.CylinderGeometry(R,R,H*.7,40,1,true),m4(x,H/2,z),c1);B.add('toy',new THREE.CylinderGeometry(R+.01,R+.01,H*.2,40,1,true),m4(x,H*.52,z),c2);for(const e of[0,1]){B.add('metal',new THREE.CylinderGeometry(R*.98,R*.98,H*.15,40),m4(x,e?H*.925:H*.075,z));B.add('metal',new THREE.TorusGeometry(R*.98,.07,8,40).rotateX(Math.PI/2),m4(x,e?H:.06,z))}cyls.push({x,z,r:R-.05,y0:0,y1:H});disc(x,H,z,R);ao(x,0,z,R*1.8,R*1.8)};
  can(18,2.5,1.7,1.9,0x8a1f1a,0xe8c878);can(21.6,5.5,1.7,3.6,0x1d5a48,0xe8c878);can(-40,42,2,4.2,0x1f4f8a,0xf0e2c6);can(-36,44,2,2.1,0xb8322a,0xf0e2c6);cz(18,2.8,2.5);cz(21.6,4.5,5.5);cz(-40,5.1,42);
  for(const[x,z,R,c]of[[4,30,1.6,0x2a6fc0],[-16,8,1.9,0xc22a22],[36,40,1.7,0xe8b92c],[-52,18,1.6,0x2f9a4a]]){B.add('toy',new THREE.LatheGeometry([[0,.12],[R*.7,.12],[R*.78,.26],[R*.95,.26],[R,.14],[R*.96,0],[0,0]].map(p=>new THREE.Vector2(...p)),44),m4(x,.02,z),c);for(const a of[0,1.57,3.14,4.71])B.add('toy',new THREE.CylinderGeometry(.2,.2,.02,14),m4(x+Math.cos(a)*R*.3,.15,z+Math.sin(a)*R*.3),0x160c08);disc(x,.2,z,R*.95);cz(x,1.1,z)}
  // карандаши
  for(const[x,z,ry,c]of[[6,14,.9,0xd9a21c],[-18,42,2.1,0x2a6fc0],[42,30,.2,0xb8322a]]){const L=11,q=m4(x,.3,z,ry,Math.PI/2);B.add('toy',new THREE.CylinderGeometry(.32,.32,L,6),q,c);B.add('wood',new THREE.CylinderGeometry(.08,.32,.9,6),q.clone().multiply(m4(0,L/2+.45,0)),0xd8a878);B.add('toy',new THREE.CylinderGeometry(.33,.33,.6,18),q.clone().multiply(m4(0,-L/2-.3,0)),0xd97a80);solid(x,.28,z,.3,.28,L/2+.5,ry);ao(x,0,z,.1,L,ry)}
  // ── подвижные вещи
  const prop=(kind,x,y,z,yaw=0,o={})=>props.push({kind,x,y,z,yaw,...o});
  for(let q=0;q<4;q++)for(let i=0;i<=q;i++)prop('pin',6+(i-q/2)*.86,.62,-16-q*.8);
  for(let q=0;q<4;q++)for(let i=0;i<4-q;i++)prop((i+q)%2?'crateC':'crateM',-6+(i-(3-q)/2)*1.04,.5+q*1.001,-7);
  for(let i=0;i<22;i++){const a=i*.17;prop('domino',18+Math.cos(a)*5,.65,29+Math.sin(a)*5,-a)}
  for(const[x,z]of[[30,5],[-6,-16],[26,30],[-38,12],[10,-40],[50,-40]])prop('ball',x,.85,z);
  for(const[x,z]of[[-21,5],[-20,5.6],[-20.8,6.3],[42,-34],[43,-33.4],[-50,30],[5,31],[6,31.6]])prop('barrel',x,.55,z);
  for(let i=0;i<4;i++)cz(6,.9,-1-i*2.8);cz(6,.9,-20);cz(18,.9,29);cz(-54,.9,-54);cz(54,.9,54);cz(54,.9,-54);cz(-54,.9,54);
  // мелкий мусор и камешки
  for(let i=0;i<240;i++){const x=(r()-.5)*116,z=(r()-.5)*116,s=.03+r()*r()*.12;B.add('stone',new THREE.DodecahedronGeometry(1,0),m4(x,s*.4,z,r()*6,r()*6,0,s,s*.6,s),0xc0a080)}
  B.build({...CM,ao:M.ao,metal:CM.metal??=lamped(new THREE.MeshStandardMaterial({color:0xb8a890,metalness:.9,roughness:.32}))},scene);
  return{indoor:true,surfs,extra,props,bridges:[],seesaws:[],floats:[],bulbs:[],solids,cyls,hazards,dyn:[],cheeses,checks:[],path:[],flags:[],finish:null,trophy:null,start:{x:6,y:0,z:7,yaw:0},foes:[],targets:[],gate:null}}
