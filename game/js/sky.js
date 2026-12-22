import * as THREE from 'three';
import {noiseTexture} from './util.js';
export const SUN=new THREE.Vector3(-.36,.27,-.86).normalize();
export const NOISE=noiseTexture();
// Закат в HDR: солнце, перистые облака и объёмное облачное море
export function makeSky(){
  const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,toneMapped:false,
    uniforms:{uN:{value:NOISE},uT:{value:0},uSun:{value:SUN},uEnv:{value:0},uCam:{value:new THREE.Vector3()}},
    vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`varying vec3 vD;uniform sampler2D uN;uniform float uT,uEnv;uniform vec3 uSun,uCam;const float TOP=-8.,TH=13.;
    float H(vec2 p,float l){p+=uT*vec2(.6,.3);float a=textureLod(uN,p/230.,max(.5,l)).r,b=textureLod(uN,p/67.+.37,max(1.,l+1.8)).r,c=textureLod(uN,p/19.+.71,max(2.,l+3.6)).r;return smoothstep(.24,.88,a*.66+b*.31+c*.09);}
    vec3 air(vec3 d){float h=max(d.y,0.),mu=max(dot(d,uSun),0.);float m2=dot(normalize(d.xz+1e-4),normalize(uSun.xz))*.5+.5;
      vec3 hz=mix(vec3(.58,.36,.50),vec3(1.25,.50,.19),pow(m2,3.));vec3 mid=mix(vec3(.30,.27,.50),vec3(.55,.30,.40),pow(m2,2.));vec3 top=vec3(.045,.085,.30);
      vec3 c=mix(hz,mid,smoothstep(0.,.24,h));c=mix(c,top,smoothstep(.12,.72,h));return c+vec3(1.,.50,.18)*(pow(mu,14.)*.32+pow(mu,120.)*1.3);}
    void main(){vec3 d=normalize(vD);float h=d.y;vec3 c=air(d);float mu=max(dot(d,uSun),0.);
      if(h>.02){vec2 q=d.xz/(h+.16);float a=textureLod(uN,q*vec2(.045,.13)+uT*.0008,1.).r,b=textureLod(uN,q*vec2(.15,.36)+a*.3-uT*.001,1.5).r;float ci=smoothstep(.50,.95,a*.72+b*.42)*smoothstep(.02,.16,h);
        c=mix(c,mix(vec3(.72,.34,.42),vec3(2.5,1.15,.50),pow(mu,3.)),ci*.72);}
      if(uEnv<.5){c+=vec3(1.,.72,.42)*(smoothstep(.99925,.99955,mu)*38.+pow(mu,900.)*7.);
        vec3 st=floor(d*260.);float s=fract(sin(dot(st,vec3(12.99,78.23,37.7)))*43758.5);c+=step(.9984,s)*smoothstep(.45,.8,h)*.9*(.6+.4*sin(uT*3.+s*9e3));}
      if(h<-.0015){float ih=-1./h,t0=max(0.,uCam.y-TOP)*ih,st=min(TH*ih/36.,60.),t=t0,hh=0.,y=0.,lod=.5+log2(max(1.,t0*.0036/max(-h,.04)));vec2 p;
        for(int i=0;i<36;i++){p=uCam.xz+d.xz*t;y=(uCam.y+h*t-TOP)/TH+1.;hh=H(p,lod);if(hh>=y)break;t+=st;}
        float lo=t-st,hi=t;for(int i=0;i<5;i++){t=(lo+hi)*.5;p=uCam.xz+d.xz*t;y=(uCam.y+h*t-TOP)/TH+1.;if(H(p,lod)>=y)hi=t;else lo=t;}
        p=uCam.xz+d.xz*t;hh=H(p,lod);vec2 e=normalize(uSun.xz);
        float a=hh-H(p+e*4.,lod),b=hh-H(p+e*13.,lod),s2=hh-H(p+e*30.,lod);float li=clamp(.36+a*2.1+b*1.1+s2*.5,0.,1.);
        float m2=pow(max(0.,dot(normalize(d.xz),e)),4.);
        vec3 cl=mix(vec3(.20,.17,.36),mix(vec3(1.02,.52,.42),vec3(2.3,1.02,.42),m2),li*li*(.45+.55*hh));cl=mix(vec3(.10,.10,.27),cl,smoothstep(0.,.45,hh));
        cl+=vec3(1.8,.75,.28)*m2*pow(clamp(1.-abs(li-.55)*2.,0.,1.),3.)*.35*smoothstep(.4,.8,hh);
        c=mix(cl,air(normalize(vec3(d.x,.004,d.z))),1.-exp(-t*.0042));}
      if(uEnv>.5&&h<-.05)c=mix(c,vec3(.34,.17,.10),smoothstep(-.05,-.5,h)*.7);
      gl_FragColor=vec4(c,1.);}`});
  const m=new THREE.Mesh(new THREE.SphereGeometry(10,48,32),mat);m.frustumCulled=false;m.renderOrder=10;return m}
export function makeEnv(renderer,sky){const p=new THREE.PMREMGenerator(renderer),s=new THREE.Scene(),u=sky.material.uniforms;s.add(sky);u.uEnv.value=1;u.uCam.value.set(0,3,0);const t=p.fromScene(s,.01,.1,100).texture;u.uEnv.value=0;s.remove(sky);p.dispose();return t}
