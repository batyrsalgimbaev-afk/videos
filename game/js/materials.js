import * as THREE from 'three';
import {canvas,rng} from './util.js';
export function makeMaterials(oak){
  oak.wrapS=oak.wrapT=THREE.RepeatWrapping;oak.anisotropy=8;
  const M={};
  // Палуба: доски, щели, гвозди и рисунок волокон считаются в шейдере
  const deck=M.deck=new THREE.MeshStandardMaterial({roughness:.56,metalness:0,envMapIntensity:.8});
  deck.onBeforeCompile=s=>{s.uniforms.uOak={value:oak};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aP;varying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=aP;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vP;uniform sampler2D uOak;float gR=0.;
      vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`)
    .replace('#include <map_fragment>',`
      const float W=.84,LP=4.7;vec2 q=vP.xy;float sd=floor(vP.z+.5);
      vec2 fw=fwidth(q)+1e-5;float c0=floor(q.x/W);float al=q.y+h3(vec3(c0+50.,sd,3.)).x*LP;float r0=floor(al/LP);
      vec2 f=vec2(q.x-c0*W,al-r0*LP);vec3 r=h3(vec3(c0+50.,r0+50.,sd+7.));vec3 r2=h3(vec3(r0+90.,c0+20.,sd+17.));
      vec2 sc=vec2(.19,.105)*(r2.z>.5?1.:-1.);vec2 uv=vec2(q.x,al)*sc+r.xy*9.;
      float g=textureGrad(uOak,uv,dFdx(q)*sc,dFdy(q)*sc).r;
      float far=smoothstep(.004,.03,max(fw.x,fw.y));g=mix(g,.52,far*.5);
      vec3 w=mix(vec3(.185,.083,.033),vec3(.50,.272,.122),smoothstep(.18,.85,g));
      w*=mix(.76,1.16,r.z);w=mix(w,w*vec3(1.05,.93,.84),r2.x*.8);w=mix(w,vec3(dot(w,vec3(.33)))*vec3(1.12,1.,.88),r2.y*.28);
      vec2 e=min(f,vec2(W,LP)-f);vec2 aa=max(fw,vec2(.004));
      float gx=(1.-smoothstep(.007,.007+aa.x*1.5,e.x))*min(1.,.016/aa.x),gy=(1.-smoothstep(.006,.006+aa.y*1.5,e.y))*min(1.,.014/aa.y);
      float gap=max(gx,gy);
      w*=1.-.22*(1.-smoothstep(0.,.07,e.x))*(1.-far);
      vec2 nl=vec2(min(abs(f.x-.13),abs(f.x-W+.13)),min(abs(f.y-.13),abs(f.y-LP+.13)));float nd=length(nl),na=max(aa.x,aa.y);
      float nail=(1.-smoothstep(.02,.02+na*1.5,nd))*min(1.,.03/na);
      w*=1.-.35*(1.-smoothstep(.02,.055,nd))*min(1.,.03/na);
      w=mix(w,vec3(.045,.022,.014),gap*.93);w=mix(w,vec3(.05,.03,.022),nail);gR=g;
      diffuseColor.rgb=w;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(roughness+(.5-gR)*.3+gap*.4,.3,1.);')};
  const chips=canvas(1024,128,(g,w,h)=>{const r=rng(5);g.fillStyle='#fff';g.fillRect(0,0,w,h);
    for(let i=0;i<260;i++){g.fillStyle=`rgba(90,60,40,${r()*.05})`;g.fillRect(r()*w,r()*h,60+r()*200,1+r()*2)}
    for(let i=0;i<60;i++){const top=r()<.5,x=r()*w,l=8+r()*46;g.fillStyle=r()<.6?'#8f6a4a':'#6d4a33';g.beginPath();const y=top?0:h,s=top?1:-1;g.moveTo(x,y);
      for(let k=0;k<=6;k++)g.lineTo(x+l*k/6,y+s*(2+r()*7));g.lineTo(x+l,y);g.fill()}
    for(let i=0;i<9;i++){g.fillStyle='#8f6a4a';g.beginPath();g.ellipse(r()*w,r()*h,4+r()*12,1+r()*2,0,0,7);g.fill()}});
  M.paint=new THREE.MeshStandardMaterial({map:chips,vertexColors:true,roughness:.5});
  M.solid=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42});
  M.beam=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7});
  M.gold=new THREE.MeshStandardMaterial({color:0xd59a3a,roughness:.32,metalness:.85});
  M.rope=new THREE.MeshStandardMaterial({color:0x7a5636,roughness:.95});
  M.glow=new THREE.MeshStandardMaterial({color:0xffe2a0,emissive:0xffb648,emissiveIntensity:2.6});
  const crate=draw=>new THREE.MeshStandardMaterial({roughness:.6,map:canvas(256,256,(g,w)=>{const r=rng(3);g.fillStyle='#2f6f9e';g.fillRect(0,0,w,w);
    for(let i=0;i<80;i++){g.fillStyle=`rgba(${r()<.5?'10,30,60':'190,220,240'},${r()*.12})`;g.fillRect(r()*w,r()*w,40+r()*60,1.5)}
    g.strokeStyle='rgba(15,35,60,.55)';g.lineWidth=2;for(const[a,b]of[[0,0],[w,0],[0,w],[w,w]]){g.beginPath();g.moveTo(a,b);g.lineTo(a?w-34:34,b?w-34:34);g.stroke()}
    g.fillStyle='#e6dcc4';g.fillRect(34,34,w-68,w-68);g.fillStyle='rgba(90,60,30,.35)';g.fillRect(34,34,w-68,5);g.fillRect(34,34,5,w-68);
    for(let i=0;i<26;i++){g.fillStyle=`rgba(120,90,50,${r()*.14})`;g.fillRect(34,34+r()*(w-68),w-68,1.5)}
    g.fillStyle='#c79a4a';for(const a of[17,w-17])for(const b of[17,w-17]){g.beginPath();g.arc(a,b,6,0,7);g.fill()}g.translate(w/2,w/2);draw(g)})});
  M.crateM=crate(g=>{g.fillStyle='#b93a2c';for(const s of[-1,1]){g.beginPath();g.arc(s*32,-28,22,0,7);g.fill()}g.beginPath();g.ellipse(0,14,38,42,0,0,7);g.fill();
    g.fillStyle='#e6dcc4';for(const s of[-1,1]){g.beginPath();g.arc(s*32,-28,11,0,7);g.fill();g.beginPath();g.arc(s*14,6,6,0,7);g.fill()}g.beginPath();g.ellipse(0,32,8,6,0,0,7);g.fill()});
  M.crateC=crate(g=>{g.fillStyle='#e0a52c';g.beginPath();g.moveTo(-56,30);g.lineTo(-56,2);g.lineTo(30,-40);g.quadraticCurveTo(58,-24,56,2);g.lineTo(56,30);g.fill();
    g.fillStyle='#b9781c';g.fillRect(-56,2,112,4);for(const[x,y,q]of[[-30,18,7],[6,20,9],[36,16,6],[14,-14,7]]){g.beginPath();g.arc(x,y,q,0,7);g.fill()}});
  M.ao=new THREE.MeshBasicMaterial({color:0x140805,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,fog:false,
    alphaMap:canvas(64,64,(g,w)=>{const d=g.createImageData(w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const u=Math.min(1,Math.min(x,w-1-x)/16),v=Math.min(1,Math.min(y,w-1-y)/16),a=u*u*(3-2*u)*v*v*(3-2*v)*255,i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=a;d.data[i+3]=255}g.putImageData(d,0,0)})});
  return M}
