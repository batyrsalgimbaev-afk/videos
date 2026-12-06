/* mini WebGL2 engine: flat-shaded meshes, textures, sun + shadow map, hemi ambient, point light, fog, waves, sprites, glow */
const GLW=1080,GLH=1920;
const glc=document.createElement('canvas');glc.width=GLW;glc.height=GLH;
const gl=glc.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:false});
/* ---- math (column-major) ---- */
const M4={
 I(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])},
 mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o},
 persp(fov,asp,n,f){const t=1/Math.tan(fov/2),o=new Float32Array(16);o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o},
 ortho(l,r,b,t,n,f){const o=M4.I();o[0]=2/(r-l);o[5]=2/(t-b);o[10]=-2/(f-n);o[12]=-(r+l)/(r-l);o[13]=-(t+b)/(t-b);o[14]=-(f+n)/(f-n);return o},
 look(e,c,u=[0,1,0]){let z=norm(sub(e,c)),x=norm(cross(u,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])},
 T(x,y,z){const o=M4.I();o[12]=x;o[13]=y;o[14]=z;return o},
 S(x,y,z){const o=M4.I();o[0]=x;o[5]=y;o[10]=z;return o},
 RY(a){const o=M4.I(),c=Math.cos(a),s=Math.sin(a);o[0]=c;o[2]=-s;o[8]=s;o[10]=c;return o},
 RX(a){const o=M4.I(),c=Math.cos(a),s=Math.sin(a);o[5]=c;o[6]=s;o[9]=-s;o[10]=c;return o},
 RZ(a){const o=M4.I(),c=Math.cos(a),s=Math.sin(a);o[0]=c;o[1]=s;o[4]=-s;o[5]=c;return o},
 chain(...m){return m.reduce((a,b)=>M4.mul(a,b))},
 xp(m,p){return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]},
 xn(m,p){return norm([m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]])},
};
function sub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}function add(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
function scl(a,s){return[a[0]*s,a[1]*s,a[2]*s]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function norm(a){const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]}
function V3lerp(a,b,u){return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}
function hex(h,e=0){const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255,e]}
function rnd(s){const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}

/* ---- shaders ---- */
function prog(vs,fs){const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(sh);gl.attachShader(p,sh)}
  gl.bindAttribLocation(p,0,'aP');gl.bindAttribLocation(p,1,'aN');gl.bindAttribLocation(p,2,'aUV');gl.bindAttribLocation(p,3,'aC');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);
  const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
const WAVE=`uniform float uWater,uTime;
vec3 wave(vec3 w,out vec3 n){float h=0.;vec2 g=vec2(0.);for(int i=0;i<5;i++){float fi=float(i);vec2 d=normalize(vec2(cos(fi*1.7+.3),sin(fi*2.3+.7)));float k=.22+fi*.21;float a=uWater*.22/(1.+fi*.8);float ph=dot(d,w.xz)*k+uTime*(1.1+fi*.35);h+=a*sin(ph);g+=a*k*cos(ph)*d;}
 n=normalize(vec3(-g.x,1.,-g.y));return vec3(w.x,w.y+h,w.z);}`;
const MAIN=prog(`#version 300 es
in vec3 aP;in vec3 aN;in vec2 aUV;in vec4 aC;uniform mat4 uM,uVP,uLVP;${WAVE}
out vec3 vW;out vec3 vN;out vec2 vUV;out vec4 vC;out vec4 vL;
void main(){vec4 w=uM*vec4(aP,1.);vec3 n=normalize(mat3(uM)*aN);if(uWater>0.){vec3 nn;w.xyz=wave(w.xyz,nn);n=nn;}
vW=w.xyz;vN=n;vUV=aUV;vC=aC;vL=uLVP*w;gl_Position=uVP*w;}`,
`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vW;in vec3 vN;in vec2 vUV;in vec4 vC;in vec4 vL;
uniform sampler2D uTex;uniform float uUseTex;uniform sampler2DShadow uShadow;uniform float uWater;
uniform vec3 uLd,uSun,uSky,uGnd,uFog,uCam,uPtPos,uPtCol,uTint;uniform float uFogD,uPtR,uEmis,uFogH;
out vec4 o;
float shadow(){vec3 p=vL.xyz/vL.w*.5+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;float s=0.;vec2 ts=vec2(1./2048.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uShadow,vec3(p.xy+vec2(x,y)*ts*1.3,p.z-.0012));return s/9.;}
void main(){vec3 c=vC.rgb;if(uUseTex>.5){vec4 t=texture(uTex,vUV);c*=t.rgb;if(uUseTex>1.5&&t.a<.5)discard;}
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 float d=max(dot(n,uLd),0.);float sh=shadow();
 vec3 amb=mix(uGnd,uSky,n.y*.5+.5);vec3 lit=amb+uSun*d*sh;
 vec3 pl=uPtPos-vW;float pd=length(pl);lit+=uPtCol*(.35+.65*max(dot(n,pl/pd),0.))*pow(clamp(1.-pd/uPtR,0.,1.),1.6);
 vec3 col=c*lit*uTint;
 if(uWater>0.){vec3 v=normalize(uCam-vW);float fr=pow(1.-max(dot(n,v),0.),4.);col=mix(col,uFog*1.05,fr*.7);vec3 h=normalize(uLd+v);col+=uSun*pow(max(dot(n,h),0.),90.)*sh*.9;
   col+=vec3(.9)*smoothstep(.55,.95,vW.y/(uWater*.6+.01))*.35;}
 col+=c*vC.a*uEmis;
 float dist=length(uCam-vW);float f=1.-exp(-uFogD*dist);f*=clamp(1.-(vW.y-uFogH)*.02,0.,1.);col=mix(col,uFog,clamp(f,0.,1.));
 o=vec4(col,1.);}`);
const DEPTH=prog(`#version 300 es
in vec3 aP;in vec2 aUV;uniform mat4 uM,uLVP;out vec2 vUV;void main(){vUV=aUV;gl_Position=uLVP*uM*vec4(aP,1.);}`,
`#version 300 es
precision mediump float;in vec2 vUV;uniform sampler2D uTex;uniform float uUseTex;out vec4 o;void main(){if(uUseTex>1.5&&texture(uTex,vUV).a<.5)discard;o=vec4(1.);}`);
const SPR=prog(`#version 300 es
in vec3 aP;in vec2 aUV;uniform mat4 uVP;out vec2 vUV;out vec3 vW;void main(){vUV=aUV;vW=aP;gl_Position=uVP*vec4(aP,1.);}`,
`#version 300 es
precision highp float;in vec2 vUV;in vec3 vW;uniform sampler2D uTex;uniform vec3 uTint,uFog,uCam;uniform float uFogD;out vec4 o;
void main(){vec4 t=texture(uTex,vUV);if(t.a<.5)discard;vec3 c=t.rgb*uTint;float f=1.-exp(-uFogD*length(uCam-vW));o=vec4(mix(c,uFog,clamp(f*.8,0.,1.)),1.);}`);
const GLOW=prog(`#version 300 es
in vec3 aP;in vec2 aUV;in vec4 aC;uniform mat4 uM,uVP;out vec2 vUV;out vec4 vC;void main(){vUV=aUV;vC=aC;gl_Position=uVP*uM*vec4(aP,1.);}`,
`#version 300 es
precision mediump float;in vec2 vUV;in vec4 vC;uniform float uA;out vec4 o;void main(){float a=uA*vC.a*(1.-vUV.y)*smoothstep(0.,.5,1.-abs(vUV.x*2.-1.));o=vec4(vC.rgb*a,a);}`);

/* ---- geometry builder ---- */
class G{constructor(){this.p=[];this.n=[];this.uv=[];this.c=[];this.xf=null}
 tri(a,b,c,col,ua=[0,0],ub=[1,0],uc=[1,1]){if(this.xf){a=M4.xp(this.xf,a);b=M4.xp(this.xf,b);c=M4.xp(this.xf,c)}
  const n=norm(cross(sub(b,a),sub(c,a)));for(const [v,u] of[[a,ua],[b,ub],[c,uc]]){this.p.push(...v);this.n.push(...n);this.uv.push(...u);this.c.push(...col)}}
 quad(a,b,c,d,col,uvs){const u=uvs||[[0,0],[1,0],[1,1],[0,1]];this.tri(a,b,c,col,u[0],u[1],u[2]);this.tri(a,c,d,col,u[0],u[2],u[3])}
 box(x,y,z,w,h,d,col,o={}){const s=o.uv||0,X=w/2,Z=d/2;const P=(i,j,k)=>[x+i*X,y+j*h,z+k*Z];const cols=o.cols||{};
  const F=[[P(-1,0,1),P(1,0,1),P(1,1,1),P(-1,1,1),w,h,'f'],[P(1,0,-1),P(-1,0,-1),P(-1,1,-1),P(1,1,-1),w,h,'b'],[P(1,0,1),P(1,0,-1),P(1,1,-1),P(1,1,1),d,h,'r'],[P(-1,0,-1),P(-1,0,1),P(-1,1,1),P(-1,1,-1),d,h,'l'],[P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),w,d,'t'],[P(-1,0,-1),P(1,0,-1),P(1,0,1),P(-1,0,1),w,d,'d']];
  for(const [a,b,c,e,uw,vh,k] of F){if(o.skip&&o.skip.includes(k))continue;const uv=s?[[0,0],[uw*s,0],[uw*s,vh*s],[0,vh*s]]:undefined;this.quad(a,b,c,e,cols[k]||col,uv)}}
 cyl(x,y,z,r1,r2,h,seg,col,o={}){const y0=o.y0||0;for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;
   const p=(r,a,yy)=>[x+Math.cos(a)*r,y+yy,z+Math.sin(a)*r];const cc=typeof col==='function'?col(i):col;const s=o.uv||0;
   const uv=s?[[i/seg*r1*6.28*s,0],[(i+1)/seg*r1*6.28*s,0],[(i+1)/seg*r1*6.28*s,h*s],[i/seg*r1*6.28*s,h*s]]:undefined;
   if(o.inside)this.quad(p(r1,a0,0),p(r2,a0,h),p(r2,a1,h),p(r1,a1,0),cc,uv&&[uv[0],uv[3],uv[2],uv[1]]);else this.quad(p(r1,a1,0),p(r1,a0,0),p(r2,a0,h),p(r2,a1,h),cc,uv);
   if(o.cap&&r2>0)this.tri([x,y+h,z],p(r2,a1,h),p(r2,a0,h),o.capCol||cc);if(o.bot)this.tri([x,y,z],p(r1,a0,0),p(r1,a1,0),cc)}}
 rock(x,y,z,r,col,seed,sq=1){const N=7,M=10;const pt=(i,j)=>{const th=i/N*Math.PI,ph=j/M*Math.PI*2;const k=1+(rnd(seed+i*13+(j%M)*7)-.5)*.45;
   return[x+Math.sin(th)*Math.cos(ph)*r*k,y+Math.cos(th)*r*k*sq,z+Math.sin(th)*Math.sin(ph)*r*k]};
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=pt(i,j),b=pt(i,j+1),c=pt(i+1,j+1),d=pt(i+1,j);const cc=col.map((v,q)=>q<3?v*(.85+.3*rnd(seed+i*3+j)):v);
   const s=.6;const u=[[a[0]*s,a[1]*s],[b[0]*s,b[1]*s],[c[0]*s,c[1]*s],[d[0]*s,d[1]*s]];if(i>0)this.tri(a,c,b,cc,u[0],u[2],u[1]);if(i<N-1)this.tri(a,d,c,cc,u[0],u[3],u[2])}}
 grid(x,z,w,d,nx,nz,y,col){for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x0=x-w/2+i*w/nx,x1=x0+w/nx,z0=z-d/2+j*d/nz,z1=z0+d/nz;this.quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],col)}}
 mesh(o={}){const m=new Mesh(this,o);return m}}
const MESHES=[];
class Mesh{constructor(g,o){this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);
  for(const [i,a,k] of[[0,g.p,3],[1,g.n,3],[2,g.uv,2],[3,g.c,4]]){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,gl.FLOAT,false,0,0)}
  this.count=g.p.length/3;this.M=M4.I();this.tex=o.tex||null;this.useTex=o.tex?(o.alpha?2:1):0;this.water=o.water||0;this.cast=o.cast!==false;this.group=o.group||'';this.visible=true;this.glow=o.glow||false;
  MESHES.push(this)}}
/* ---- textures ---- */
function texFromCanvas(cv,rep=true){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
function updTex(t,cv){gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.generateMipmap(gl.TEXTURE_2D)}
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
/* ---- shadow map ---- */
const SM=2048;const smTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,smTex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const smFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,smFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smTex,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
/* ---- sprites (billboards) ---- */
const sprBuf=gl.createBuffer(),sprVao=gl.createVertexArray();gl.bindVertexArray(sprVao);gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,20,12);
let SPRITES=[];
/* ---- render ---- */
const ENV={ld:norm([.5,.8,.3]),sun:[1.2,1.05,.9],sky:[.55,.65,.8],gnd:[.35,.3,.28],fog:[.7,.75,.85],fogD:.006,fogH:0,pt:[0,-100,0],ptCol:[0,0,0],ptR:1,emis:1,tint:[1,1,1],sc:[0,0,0],sr:40,time:0,water:1,glowA:0};
let CAM={eye:[0,5,20],at:[0,3,0],fov:50};
function drawScene(groups){
  const vis=MESHES.filter(m=>m.visible&&(!groups||groups.includes(m.group)));
  const view=M4.look(CAM.eye,CAM.at);const proj=M4.persp(CAM.fov*Math.PI/180,GLW/GLH,.1,600);const VP=M4.mul(proj,view);
  const lc=ENV.sc,ld=ENV.ld,r=ENV.sr;const LV=M4.look(add(lc,scl(ld,r*2)),lc);const LP=M4.ortho(-r,r,-r,r,.1,r*4);const LVP=M4.mul(LP,LV);
  // camera-facing billboards
  const fwd=norm(sub(CAM.at,CAM.eye));const right=norm(cross(fwd,[0,1,0]));const data=[];
  for(const s of SPRITES){const w=s.w/2,h=s.h;const rx=s.flat?s.right:right;const R=scl(rx,w*(s.flip?-1:1));const p=s.pos;const up=[0,h,0];
    const a=sub(p,R),b=add(p,R),c=add(b,up),d=add(a,up);data.push([...a,0,1,...b,1,1,...c,1,0,...a,0,1,...c,1,0,...d,0,0])}
  // shadow pass
  gl.bindFramebuffer(gl.FRAMEBUFFER,smFB);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
  gl.useProgram(DEPTH.p);gl.uniformMatrix4fv(DEPTH.u.uLVP,false,LVP);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(DEPTH.u.uTex,0);
  for(const m of vis){if(!m.cast||m.water||m.glow)continue;gl.uniformMatrix4fv(DEPTH.u.uM,false,m.M);gl.uniform1f(DEPTH.u.uUseTex,m.useTex);if(m.tex)gl.bindTexture(gl.TEXTURE_2D,m.tex);gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.count)}
  gl.uniformMatrix4fv(DEPTH.u.uM,false,M4.I());gl.uniform1f(DEPTH.u.uUseTex,2);
  SPRITES.forEach((s,i)=>{if(s.noShadow)return;gl.bindTexture(gl.TEXTURE_2D,s.tex);gl.bindVertexArray(sprVao);gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data[i]),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,6)});
  // main pass
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,GLW,GLH);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const U=MAIN.u;gl.useProgram(MAIN.p);gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniformMatrix4fv(U.uLVP,false,LVP);
  gl.uniform3fv(U.uLd,ld);gl.uniform3fv(U.uSun,ENV.sun);gl.uniform3fv(U.uSky,ENV.sky);gl.uniform3fv(U.uGnd,ENV.gnd);gl.uniform3fv(U.uFog,ENV.fog);gl.uniform3fv(U.uCam,CAM.eye);
  gl.uniform1f(U.uFogD,ENV.fogD);gl.uniform1f(U.uFogH,ENV.fogH);gl.uniform3fv(U.uPtPos,ENV.pt);gl.uniform3fv(U.uPtCol,ENV.ptCol);gl.uniform1f(U.uPtR,ENV.ptR);gl.uniform1f(U.uEmis,ENV.emis);gl.uniform3fv(U.uTint,ENV.tint);gl.uniform1f(U.uTime,ENV.time);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smTex);gl.uniform1i(U.uShadow,1);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(U.uTex,0);
  for(const m of vis){if(m.glow)continue;gl.uniformMatrix4fv(U.uM,false,m.M);gl.uniform1f(U.uUseTex,m.useTex);gl.uniform1f(U.uWater,m.water?ENV.water:0);if(m.tex)gl.bindTexture(gl.TEXTURE_2D,m.tex);gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.count)}
  gl.useProgram(SPR.p);gl.uniformMatrix4fv(SPR.u.uVP,false,VP);gl.uniform3fv(SPR.u.uFog,ENV.fog);gl.uniform3fv(SPR.u.uCam,CAM.eye);gl.uniform1f(SPR.u.uFogD,ENV.fogD);gl.uniform1i(SPR.u.uTex,0);
  SPRITES.forEach((s,i)=>{gl.uniform3fv(SPR.u.uTint,s.tint||ENV.sprTint||[1,1,1]);gl.bindTexture(gl.TEXTURE_2D,s.tex);gl.bindVertexArray(sprVao);gl.bindBuffer(gl.ARRAY_BUFFER,sprBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data[i]),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,6)});
  // glow (additive)
  const gm=vis.filter(m=>m.glow);if(gm.length&&ENV.glowA>0){gl.useProgram(GLOW.p);gl.uniformMatrix4fv(GLOW.u.uVP,false,VP);gl.uniform1f(GLOW.u.uA,ENV.glowA);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
    for(const m of gm){gl.uniformMatrix4fv(GLOW.u.uM,false,m.M);gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.count)}gl.depthMask(true);gl.disable(gl.BLEND)}
  return VP}
function project(VP,p){const x=VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12],y=VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13],w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];return[(x/w*.5+.5)*GLW,(1-(y/w*.5+.5))*GLH,w]}
