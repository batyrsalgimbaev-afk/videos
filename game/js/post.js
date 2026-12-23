// HDR-конвейер: AO → отражения в лужах (SSR) → объёмный свет → bloom → финальная цветокоррекция
import * as THREE from 'three';
export const QUALITY={
  low:{name:'Низкая',pr:1,msaa:0,ssr:0,ao:0,vol:0,bloom:3,shadow:1024,fur:0,span:20},
  high:{name:'Высокая',pr:1.5,msaa:2,ssr:20,ao:6,vol:10,bloom:4,shadow:2048,fur:9,span:24},
  ultra:{name:'Ультра',pr:2,msaa:4,ssr:34,ao:12,vol:20,bloom:5,shadow:4096,fur:16,span:28}};
const VS=`varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const COMMON=`varying vec2 vU;uniform sampler2D tC,tD;uniform mat4 uIP,uCW,uP,uV;uniform vec2 uR;uniform float uT;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float dep(vec2 u){return texture2D(tD,u).r;}
vec3 vpos(vec2 u,float d){vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`;
const FS={
ao:`uniform int uN;
#define vU (vU+uR*.5)
void main(){float d=dep(vU);if(d>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vU,d);
  vec3 a=vpos(vU+vec2(uR.x,0.),dep(vU+vec2(uR.x,0.)))-p,b=p-vpos(vU-vec2(uR.x,0.),dep(vU-vec2(uR.x,0.)));vec3 dx=abs(a.z)<abs(b.z)?a:b;
  a=vpos(vU+vec2(0.,uR.y),dep(vU+vec2(0.,uR.y)))-p;b=p-vpos(vU-vec2(0.,uR.y),dep(vU-vec2(0.,uR.y)));vec3 dy=abs(a.z)<abs(b.z)?a:b;
  vec3 n=normalize(cross(dx,dy));float rad=.55,o=0.,ph=ign(gl_FragCoord.xy)*6.2832,asp=uR.y/uR.x;float sr=min(.22,rad*uP[1][1]*.5/-p.z);
  for(int i=0;i<uN;i++){float k=(float(i)+.5)/float(uN),an=ph+float(i)*2.4;vec2 u=vU+vec2(cos(an)/asp,sin(an))*sr*k;vec3 v=vpos(u,dep(u))-p;float l=length(v);
    o+=max(0.,dot(v/(l+1e-4),n)-.12-.004*-p.z)*(1.-smoothstep(rad*.5,rad*1.6,l));}
  gl_FragColor=vec4(vec3(clamp(1.-o/float(uN)*2.5,0.,1.)),1.);}`,
ssr:`uniform int uN;uniform vec3 uFb;
  void main(){float m=1.-texture2D(tC,vU).a;float d=dep(vU);if(m<.02||d>=1.){gl_FragColor=vec4(0.);return;}
  vec3 p=vpos(vU,d);vec2 w=(uCW*vec4(p,1.)).xz;
  vec3 wn=normalize(vec3(sin(w.x*9.+uT*1.3)*cos(w.y*7.-uT)*.006+sin(w.x*31.+w.y*23.+uT*2.)*.003,1.,cos(w.y*10.+uT*1.1)*sin(w.x*6.)*.006));
  vec3 n=normalize((uV*vec4(wn,0.)).xyz),r=reflect(normalize(p),n);
  float t=.03,st=.06*(1.+ign(gl_FragCoord.xy)*.5),pt=0.;vec2 u=vU;bool hit=false;float g=uN>25?1.19:1.36;
  for(int i=0;i<uN;i++){pt=t;t+=st;st*=g;vec3 q=p+r*t;if(q.z>-.1)break;vec4 c=uP*vec4(q,1.);u=c.xy/c.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;
    float sd=dep(u);if(sd<1.){float z=vpos(u,sd).z,df=z-q.z;if(df>0.&&df<.35+st*1.6){hit=true;break;}}}
  if(hit){float a=pt,b=t;for(int i=0;i<6;i++){float h=(a+b)*.5;vec4 c=uP*vec4(p+r*h,1.);u=c.xy/c.w*.5+.5;if(vpos(u,dep(u)).z>(p+r*h).z)b=h;else a=h;}}
  else{vec4 c=uP*vec4(p+r*400.,1.);u=c.xy/c.w*.5+.5;if(c.w<=0.||dep(clamp(u,0.,1.))<1.)u=vec2(-1.);}
  vec2 e=smoothstep(vec2(0.),vec2(.08),u)*smoothstep(vec2(0.),vec2(.08),1.-u);float k=e.x*e.y;
  vec3 col=k>0.?min(texture2D(tC,clamp(u,0.,1.)).rgb,vec3(14.)):vec3(0.);gl_FragColor=vec4(col*k*m,k*m);}`,
vol:`uniform int uN;uniform highp sampler2DShadow tS;uniform mat4 uSM;uniform vec3 uSun;uniform vec2 uSS;uniform float uSV;
  void main(){float d=dep(vU);vec3 p=vpos(vU,min(d,.99999)),cw=uCW[3].xyz;vec3 wp=(uCW*vec4(p,1.)).xyz,rd=wp-cw;float L=length(rd);rd/=L;float D=min(L,34.),j=ign(gl_FragCoord.xy),a=0.;
  for(int i=0;i<uN;i++){float t=D*(float(i)+j)/float(uN);vec4 s=uSM*vec4(cw+rd*t,1.);s.xyz/=s.w;float l=1.;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.)l=texture(tS,vec3(s.xy,s.z-.001));a+=l;}
  a*=D/34./float(uN);float mu=max(0.,dot(rd,uSun));float ph=.10+.9*pow(mu,7.);
  float s=0.;if(uSV>0.){vec2 dl=(uSS-vU)/26.;vec2 u=vU+dl*j;float w=1.;for(int i=0;i<26;i++){vec2 c=clamp(u,0.,1.);if(dep(c)>=1.){vec2 q=(c-uSS)*vec2(uR.y/uR.x,1.);s+=w*exp(-dot(q,q)*26.);}w*=.965;u+=dl;}s*=uSV/26.;}
  gl_FragColor=vec4(vec3(a*ph,s,0.),1.);}`,
pre:`void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;vec3 s=min(texture2D(tC,vU+o*uR*.5).rgb,vec3(24.));c+=s/(1.+max(s.r,max(s.g,s.b))*.12);}c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.85,2.2,l);gl_FragColor=vec4(c,1.);}`,
down:`void main(){vec3 c=texture2D(tC,vU).rgb*4.;for(int i=0;i<4;i++)c+=texture2D(tC,vU+(vec2(i%2,i/2)*2.-1.)*uR).rgb;gl_FragColor=vec4(c/8.,1.);}`,
up:`uniform sampler2D tB;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){c+=texture2D(tC,vU+(vec2(i%2,i/2)*2.-1.)*uR*.5).rgb*2.;}c+=texture2D(tC,vU+vec2(uR.x,0.)).rgb+texture2D(tC,vU-vec2(uR.x,0.)).rgb+texture2D(tC,vU+vec2(0.,uR.y)).rgb+texture2D(tC,vU-vec2(0.,uR.y)).rgb;gl_FragColor=vec4(texture2D(tB,vU).rgb+c/12.*.85,1.);}`,
fin:`uniform sampler2D tA,tR,tV,tB;uniform vec2 uHR,uSS;uniform float uSV,uSpeed,uDof,uFocus,uFlash,uFull,uIn;uniform vec3 uSun;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  vec4 blur4(sampler2D t,vec2 u){vec4 c=vec4(0.);for(int i=0;i<4;i++)c+=texture2D(t,u+(vec2(i%2,i/2)*2.-1.)*uHR*.9);return c*.25;}
  vec3 scene(vec2 u){vec3 c=texture2D(tC,u).rgb;return min(c,vec3(40.));}
  void main(){vec2 c0=vU-.5;float d=dep(vU);vec3 p=vpos(vU,min(d,.99999));vec3 col;
    float r2=dot(c0,c0);
    if(uDof>0.&&uFull>.5){float z=-p.z,co=clamp((z-uFocus)/(uFocus*1.4),0.,1.)*uDof;if(d>=1.)co=uDof;vec3 s=scene(vU);float w=1.;if(co>.03)for(int i=1;i<44;i++){float a=float(i)*2.39996+ign(gl_FragCoord.xy)*2.,q=sqrt(float(i)/44.);vec2 u=vU+vec2(cos(a)*uR.x/uR.y,sin(a))*q*co*.013;float dz=-vpos(u,min(dep(u),.9999)).z;if(dz>uFocus*1.12){vec3 k=scene(u);float b=1.+min(4.,max(k.r,k.g));s+=k*b;w+=b;}}col=s/w;}
    else if(uSpeed>.01){col=vec3(0.);float j=ign(gl_FragCoord.xy);for(int i=0;i<7;i++)col+=scene(vU-c0*(float(i)+j)/7.*uSpeed*smoothstep(.03,.4,r2));col/=7.;}
    else if(uFull>.5){vec2 o=c0*r2*.006;vec3 m=scene(vU);col=vec3(scene(vU+o).r,m.g,scene(vU-o).b);}else col=scene(vU);
    vec4 R=blur4(tR,vU);if(uIn>.5){vec4 q=vec4(0.);for(int i=0;i<8;i++){float a=float(i)*.785+.4;q+=texture2D(tR,vU+vec2(cos(a),sin(a))*uHR*2.4);}R=mix(R,q*.125,.6);}else R=mix(texture2D(tR,vU),R,.6);col=col*(1.-R.a)+R.rgb;
    float ao=blur4(tA,vU).r;col*=mix(vec3(ao),vec3(1.),vec3(.30,.18,.16)*(1.-ao)+.02);
    vec3 cw=uCW[3].xyz,rd=(uCW*vec4(p,1.)).xyz-cw;float L=length(rd);rd/=L;float mu=max(0.,dot(rd,uSun));
    if(uIn>.5){float f=1.-exp(-max(0.,L-6.)*.0125);col=mix(col,vec3(.105,.062,.032),f*.85);}else if(d<1.){float hf=exp(-max(0.,(cw.y+rd.y*L*.5)+3.)*.05);float f=1.-exp(-L*.0052*hf);vec3 fc=mix(vec3(.62,.40,.47),vec3(1.35,.62,.30),pow(mu,6.));col=mix(col,fc,f*.9);}
    vec4 V=blur4(tV,vU);col+=vec3(1.,.56,.27)*V.r*mix(.3,.05,uIn)+vec3(1.,.63,.32)*V.g*.42*(1.-uIn);
    col+=texture2D(tB,vU).rgb*.11;
    if(uIn<.5&&uSV>0.&&uFull>.5){vec2 as=vec2(uR.y/uR.x,1.),ax=.5-uSS;for(int i=0;i<5;i++){float k=.45+float(i)*.42;vec2 q=(vU-uSS-ax*k*1.15)*as;float s=.012+.012*mod(float(i)*1.7,2.3);float g=smoothstep(s,s*.75,length(q))*.6+smoothstep(s*.2,0.,abs(length(q)-s))*.5;col+=g*uSV*.018*(.5+.5*cos(vec3(0.,2.,4.)+float(i)*1.9));}
      vec2 q=(vU-uSS)*as;col+=vec3(1.,.5,.22)*uSV*exp(-abs(q.y)*150.)*exp(-abs(q.x)*3.2)*.38;}
    col*=1.02;col=aces(col*1.12);
    col=mix(vec3(dot(col,vec3(.25,.62,.13))),col,mix(1.22,.94,uIn));col=mix(col,col*col*(3.-2.*col),.5);col+=vec3(.012,.004,.022)*(1.-col)*(1.-uIn);
    col*=1.-smoothstep(.16,.62,r2)*.5;col=mix(col,vec3(1.,.94,.84),uFlash);
    col=pow(max(col,0.),vec3(1./2.2));col+=(ign(gl_FragCoord.xy+fract(uT)*60.)-.5)*.022;gl_FragColor=vec4(col,1.);}`};
export function makePost(renderer,sun,SUN){
  const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,2,0,0,2],2));
  const quad=new THREE.Mesh(geo);quad.frustumCulled=false;scene.add(quad);
  const U={tD:{value:null},uIP:{value:null},uCW:{value:null},uP:{value:null},uV:{value:null},uT:{value:0},uSun:{value:SUN},uSS:{value:new THREE.Vector2()},uSV:{value:0},uSM:{value:null},tS:{value:null}};
  const mk=(f,extra={})=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:COMMON+f,depthTest:false,depthWrite:false,toneMapped:false,uniforms:{...U,tC:{value:null},uR:{value:new THREE.Vector2()},...extra}});
  const N=()=>({value:8}),M={ao:mk(FS.ao,{uN:N()}),ssr:mk(FS.ssr,{uN:N()}),vol:mk(FS.vol,{uN:N()}),pre:mk(FS.pre),down:mk(FS.down),up:mk(FS.up,{tB:{value:null}}),
    fin:mk(FS.fin,{tA:{value:null},tR:{value:null},tV:{value:null},tB:{value:null},uHR:{value:new THREE.Vector2()},uSpeed:{value:0},uDof:{value:0},uFocus:{value:4},uFlash:{value:0},uFull:{value:1},uIn:{value:0}})};
  const solid=(r,g,b,a)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,a]),1,1);t.needsUpdate=true;return t},white=solid(255,255,255,255),black=solid(0,0,0,0);
  let main,half,bl=[],ups=[],q=QUALITY.high,W=1,H=1;
  const rt=(w,h,o={})=>new THREE.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),{type:THREE.HalfFloatType,depthBuffer:false,...o});
  const pass=(m,to,src)=>{quad.material=m;if(src){m.uniforms.tC.value=src.texture;m.uniforms.uR.value.set(1/src.width,1/src.height)}renderer.setRenderTarget(to);renderer.render(scene,cam)};
  const v=new THREE.Vector4();
  return{fx:M.fin.uniforms,
    resize(w,h,quality){q=quality;W=w;H=h;main?.depthTexture?.dispose();main?.dispose();Object.values(half||{}).forEach(t=>t.dispose());[...bl,...ups].forEach(t=>t.dispose());
      main=rt(w,h,{depthBuffer:true,samples:q.msaa});main.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
      half={a:rt(w/2,h/2),r:rt(w/2,h/2),v:rt(w/2.5,h/2.5)};bl=[];ups=[];for(let i=1;i<=q.bloom;i++){bl.push(rt(w/2**i,h/2**i));if(i<q.bloom)ups.push(rt(w/2**i,h/2**i))}},
    render(sc,cm,t){
      renderer.setRenderTarget(main);renderer.render(sc,cm);
      U.tD.value=main.depthTexture;U.uIP.value=cm.projectionMatrixInverse;U.uCW.value=cm.matrixWorld;U.uP.value=cm.projectionMatrix;U.uV.value=cm.matrixWorldInverse;U.uT.value=t%1000;
      v.set(SUN.x,SUN.y,SUN.z,0).applyMatrix4(cm.matrixWorldInverse).applyMatrix4(cm.projectionMatrix);const on=v.w>0;U.uSS.value.set(v.x/v.w*.5+.5,v.y/v.w*.5+.5);const e=Math.max(Math.abs(v.x/v.w),Math.abs(v.y/v.w));U.uSV.value=on?Math.max(0,Math.min(1,(1.7-e)/.7)):0;
      const f=M.fin.uniforms;f.tA.value=white;f.tR.value=black;f.tV.value=black;
      if(q.ao){M.ao.uniforms.uN.value=q.ao;pass(M.ao,half.a,main);f.tA.value=half.a.texture}
      if(q.ssr){M.ssr.uniforms.uN.value=q.ssr;pass(M.ssr,half.r,main);f.tR.value=half.r.texture}
      if(q.vol&&sun.shadow.map){U.tS.value=sun.shadow.map.depthTexture||sun.shadow.map.texture;U.uSM.value=sun.shadow.matrix;M.vol.uniforms.uN.value=q.vol;pass(M.vol,half.v,main);f.tV.value=half.v.texture}
      pass(M.pre,bl[0],main);for(let i=1;i<bl.length;i++)pass(M.down,bl[i],bl[i-1]);let src=bl[bl.length-1];for(let i=bl.length-2;i>=0;i--){M.up.uniforms.tB.value=bl[i].texture;pass(M.up,ups[i],src);src=ups[i]}
      f.tB.value=src.texture;f.uHR.value.set(2/W,2/H);f.uFull.value=q.ssr?1:0;pass(M.fin,null,main)}}}
