import * as THREE from 'three';
import {canvas,rng,sampleNoise,smooth} from './util.js';
import {NOISE,SUN} from './sky.js';
export const puddle=(x,z)=>smooth(.60,.70,sampleNoise(NOISE,x/31+.13,z/31+.41)*.8+sampleNoise(NOISE,x/9+.7,z/9+.2)*.25);
// просвечивание на контровом солнце: уши, мех, сыр
export function translucent(mat,color,k){const c=new THREE.Color(color).multiplyScalar(k),old=mat.onBeforeCompile;mat.onBeforeCompile=(s,r)=>{old?.call(mat,s,r);s.uniforms.uTr={value:c};s.uniforms.uSunW={value:SUN};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uTr,uSunW;').replace('#include <opaque_fragment>',`{vec3 sv=normalize((viewMatrix*vec4(uSunW,0.)).xyz),vv=normalize(vViewPosition);float b=pow(max(0.,dot(-vv,sv)),2.)*(.35+.65*max(0.,dot(-normal,sv)))+.18*max(0.,dot(-normal,sv));float rim=pow(1.-abs(dot(normal,vv)),2.5)*max(0.,dot(-vv,sv));outgoingLight+=uTr*(b+rim*1.6);}\n#include <opaque_fragment>`)};mat.customProgramCacheKey=()=>'tr'+color+k;return mat}
export function makeMaterials(oak){
  oak.wrapS=oak.wrapT=THREE.RepeatWrapping;oak.anisotropy=8;
  const M={};
  // Палуба: мокрое лакированное дерево. Доски, щели, гвозди, волокна и лужи считаются в шейдере
  const deck=M.deck=new THREE.MeshStandardMaterial({roughness:.44,metalness:0,envMapIntensity:1});
  deck.onBeforeCompile=s=>{s.uniforms.uOak={value:oak};s.uniforms.uNs={value:NOISE};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aP;varying vec3 vP;varying vec3 vW;varying float vUpp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=aP;vW=(modelMatrix*vec4(position,1.)).xyz;vUpp=(modelMatrix*vec4(normal,0.)).y;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vP,vW;varying float vUpp;uniform sampler2D uOak,uNs;float gR=0.,gWet=0.,gH=0.;vec3 gB=vec3(0.);
      vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`)
    .replace('#include <map_fragment>',`
      const float W=.92,LP=5.2;vec2 q=vP.xy;float sd=floor(vP.z+.5);
      vec2 fw=fwidth(q)+1e-5;float c0=floor(q.x/W);float al=q.y+h3(vec3(c0+50.,sd,3.)).x*LP;float r0=floor(al/LP);
      vec2 f=vec2(q.x-c0*W,al-r0*LP);vec3 r=h3(vec3(c0+50.,r0+50.,sd+7.));vec3 r2=h3(vec3(r0+90.,c0+20.,sd+17.));
      vec2 sc=vec2(.19,.105)*(r2.z>.5?1.:-1.);vec2 uv=vec2(q.x,al)*sc+r.xy*9.;vec2 dx=dFdx(q)*sc,dy=dFdy(q)*sc;
      float g=textureGrad(uOak,uv,dx,dy).r;float gx1=textureGrad(uOak,uv+vec2(.0012,0.),dx,dy).r,gy1=textureGrad(uOak,uv+vec2(0.,.0012),dx,dy).r;
      float far=smoothstep(.004,.03,max(fw.x,fw.y));g=mix(g,.52,far*.5);
      vec3 w=mix(vec3(.105,.036,.017),vec3(.43,.185,.078),smoothstep(.16,.86,g));
      w*=mix(.68,1.22,r.z);w=mix(w,w*vec3(1.1,.86,.72),r2.x*.8);w=mix(w,vec3(dot(w,vec3(.33)))*vec3(1.1,1.,.94),r2.y*.25);
      vec2 e=min(f,vec2(W,LP)-f);vec2 aa=max(fw,vec2(.004));
      float gx=(1.-smoothstep(.008,.008+aa.x*1.5,e.x))*min(1.,.018/aa.x),gy=(1.-smoothstep(.007,.007+aa.y*1.5,e.y))*min(1.,.016/aa.y);float gap=max(gx,gy);
      vec2 nl=vec2(min(abs(f.x-.14),abs(f.x-W+.14)),min(abs(f.y-.14),abs(f.y-LP+.14)));float nd=length(nl),na=max(aa.x,aa.y);
      float nail=(1.-smoothstep(.021,.021+na*1.5,nd))*min(1.,.03/na);w*=1.-.4*(1.-smoothstep(.02,.06,nd))*min(1.,.03/na);
      float up=step(.995,vUpp);
      float n1=texture2D(uNs,vW.xz/31.+vec2(.13,.41)).r*.8+texture2D(uNs,vW.xz/9.+vec2(.7,.2)).r*.25;
      gWet=smoothstep(.60,.70,n1)*up;float damp=smoothstep(.40,.66,n1)*step(.9,vUpp);
      w*=mix(1.,.55,damp);w=mix(w,vec3(.012,.006,.005),gap*.95);w=mix(w,vec3(.33,.20,.09),nail*(1.-gWet));gR=g;
      float bw=.045,bx=(1.-smoothstep(0.,bw,f.x))-(1.-smoothstep(0.,bw,W-f.x)),by=(1.-smoothstep(0.,bw,f.y))-(1.-smoothstep(0.,bw,LP-f.y));
      gB=vec3(-bx*.42-(gx1-g)*1.5*sign(sc.x)+(r.x-.5)*.05,-by*.42-(gy1-g)*.8*sign(sc.x)+(r.y-.5)*.05,0.)*(1.-far)*(1.-gWet);gH=damp;
      diffuseColor.rgb=w*mix(1.,.6,gWet);`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(clamp(roughness+(.5-gR)*.34+gap*.4-gH*.2,.2,1.),.05,gWet);')
    .replace('#include <normal_fragment_maps>',`{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 a=dFdx(vP.xy),b=dFdy(vP.xy);float dt=a.x*b.y-a.y*b.x;if(abs(dt)>1e-12){vec3 T=normalize((px*b.y-py*a.y)/dt),B=normalize((py*a.x-px*b.x)/dt);normal=normalize(normal+T*gB.x+B*gB.y);}}`)
    .replace('#include <dithering_fragment>',`{float fr=pow(1.-clamp(dot(normalize(vViewPosition),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)),0.,1.),3.);float m=(gWet*mix(.34,1.,fr)+(1.-gWet)*step(.995,vUpp)*fr*mix(.10,.34,gH)*(1.-gap));gl_FragColor.a=1.-clamp(m,0.,.94);}`)};
  const chips=canvas(1024,128,(g,w,h)=>{const r=rng(5);g.fillStyle='#fff';g.fillRect(0,0,w,h);
    for(let i=0;i<260;i++){g.fillStyle=`rgba(90,60,40,${r()*.05})`;g.fillRect(r()*w,r()*h,60+r()*200,1+r()*2)}
    for(let i=0;i<60;i++){const top=r()<.5,x=r()*w,l=8+r()*46;g.fillStyle=r()<.6?'#8f6a4a':'#6d4a33';g.beginPath();const y=top?0:h,s=top?1:-1;g.moveTo(x,y);
      for(let k=0;k<=6;k++)g.lineTo(x+l*k/6,y+s*(2+r()*7));g.lineTo(x+l,y);g.fill()}
    for(let i=0;i<9;i++){g.fillStyle='#8f6a4a';g.beginPath();g.ellipse(r()*w,r()*h,4+r()*12,1+r()*2,0,0,7);g.fill()}});
  M.paint=new THREE.MeshStandardMaterial({map:chips,vertexColors:true,roughness:.36});
  M.solid=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.3});
  M.beam=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7});
  M.gold=new THREE.MeshStandardMaterial({color:0xe0a04a,roughness:.22,metalness:1});
  M.rope=new THREE.MeshStandardMaterial({color:0x7a5636,roughness:.95});
  M.glow=new THREE.MeshStandardMaterial({color:0xffe2a0,emissive:0xff9a35,emissiveIntensity:9});
  const crate=draw=>new THREE.MeshStandardMaterial({roughness:.6,map:canvas(256,256,(g,w)=>{const r=rng(3);g.fillStyle='#1f6f6a';g.fillRect(0,0,w,w);
    for(let i=0;i<80;i++){g.fillStyle=`rgba(${r()<.5?'10,30,60':'190,220,240'},${r()*.12})`;g.fillRect(r()*w,r()*w,40+r()*60,1.5)}
    g.strokeStyle='rgba(8,38,38,.6)';g.lineWidth=2;for(const[a,b]of[[0,0],[w,0],[0,w],[w,w]]){g.beginPath();g.moveTo(a,b);g.lineTo(a?w-34:34,b?w-34:34);g.stroke()}
    g.fillStyle='#e6dcc4';g.fillRect(34,34,w-68,w-68);g.fillStyle='rgba(90,60,30,.35)';g.fillRect(34,34,w-68,5);g.fillRect(34,34,5,w-68);
    for(let i=0;i<26;i++){g.fillStyle=`rgba(120,90,50,${r()*.14})`;g.fillRect(34,34+r()*(w-68),w-68,1.5)}
    g.fillStyle='#c79a4a';for(const a of[17,w-17])for(const b of[17,w-17]){g.beginPath();g.arc(a,b,6,0,7);g.fill()}g.translate(w/2,w/2);draw(g)})});
  // свои эмблемы: солнце-сыр и парус
  M.crateM=crate(g=>{g.fillStyle='#d8842a';for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(-9,-40);g.lineTo(0,-62);g.lineTo(9,-40);g.fill()}g.beginPath();g.arc(0,0,36,0,7);g.fill();g.fillStyle='#a85a14';for(const[x,y,q]of[[-12,-10,8],[13,-6,6],[2,14,9],[-18,12,5]]){g.beginPath();g.arc(x,y,q,0,7);g.fill()}});
  M.crateC=crate(g=>{g.fillStyle='#6a2f5a';g.beginPath();g.moveTo(-4,-58);g.quadraticCurveTo(52,-20,44,22);g.lineTo(-4,22);g.fill();g.fillStyle='#d8842a';g.beginPath();g.moveTo(-12,-40);g.quadraticCurveTo(-42,-10,-44,22);g.lineTo(-12,22);g.fill();g.fillStyle='#4a2418';g.beginPath();g.moveTo(-54,32);g.lineTo(54,32);g.quadraticCurveTo(38,58,0,58);g.quadraticCurveTo(-38,58,-54,32);g.fill()});
  M.ao=new THREE.MeshBasicMaterial({color:0x140805,transparent:true,opacity:.4,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,polygonOffset:true,polygonOffsetFactor:-2,fog:false,
    alphaMap:canvas(64,64,(g,w)=>{const d=g.createImageData(w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const u=Math.min(1,Math.min(x,w-1-x)/16),v=Math.min(1,Math.min(y,w-1-y)/16),a=u*u*(3-2*u)*v*v*(3-2*v)*255,i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=a;d.data[i+3]=255}g.putImageData(d,0,0)})});
  return M}
