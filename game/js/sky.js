import * as THREE from 'three';
import {noiseTexture} from './util.js';
export const SUN=new THREE.Vector3(-.66,.56,-.62).normalize();
export const HAZE=new THREE.Color(0xc9c5cf);
export function makeSky(){
  const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:true,toneMapped:false,fog:false,
    uniforms:{uN:{value:noiseTexture()},uT:{value:0},uSun:{value:SUN},uEnv:{value:0},uCam:{value:new THREE.Vector3()}},
    vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`varying vec3 vD;uniform sampler2D uN;uniform float uT,uEnv;uniform vec3 uSun,uCam;
    const float TOP=-9.,TH=11.;
    float H(vec2 p,float l){p+=uT*vec2(.5,.22);
      float a=textureLod(uN,p/210.,max(.5,l)).r,b=textureLod(uN,p/61.+.37,max(1.,l+1.8)).r;
      return smoothstep(.22,.86,a*.68+b*.36);}
    void main(){vec3 d=normalize(vD);float h=d.y;
      vec3 haze=vec3(.79,.775,.815);
      vec3 c=mix(haze,vec3(.60,.69,.775),smoothstep(0.,.2,h));c=mix(c,vec3(.36,.49,.64),smoothstep(.12,.62,h));
      float s=max(dot(d,uSun),0.);c+=vec3(1.,.82,.58)*(pow(s,6.)*.16+pow(s,60.)*.25);
      if(h<-.0015){
        float ih=-1./h,t0=max(0.,uCam.y-TOP)*ih,st=TH*ih/24.;float t=t0,hh=0.,y=0.,lod=log2(max(1.,t0*.012/(.82*max(-h,.04))*.25));
        st=min(st,60.);vec2 p;
        for(int i=0;i<24;i++){p=uCam.xz+d.xz*t;y=(uCam.y+h*t-TOP)/TH+1.;hh=H(p,lod);if(hh>=y)break;t+=st;}
        float lo=t-st,hi=t;for(int i=0;i<5;i++){t=(lo+hi)*.5;p=uCam.xz+d.xz*t;y=(uCam.y+h*t-TOP)/TH+1.;hh=H(p,lod);if(hh>=y)hi=t;else lo=t;}p=uCam.xz+d.xz*t;hh=H(p,lod);
        vec2 e=normalize(uSun.xz)*5.;float sl=H(p,lod)-H(p+e,lod);float sl2=H(p,lod)-H(p+e*3.2,lod);
        float li=clamp(.52+sl*1.5+sl2*.55,0.,1.);
        vec3 cl=mix(vec3(.55,.565,.68),vec3(.93,.895,.90),li);
        cl=mix(vec3(.40,.50,.66),cl,smoothstep(.02,.42,hh));
        float f=1.-exp(-t*.0042);c=mix(cl,c,f);
      }
      if(uEnv>.5){c=pow(c,vec3(2.2))*vec3(1.16,1.,.86)*mix(1.,1.3,smoothstep(-.1,.4,h));c=mix(c,vec3(.50,.33,.21),smoothstep(-.05,-.35,h)*.75);}
      else{float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)/200.;}
      gl_FragColor=vec4(c,1.);}`});
  const m=new THREE.Mesh(new THREE.SphereGeometry(10,48,32),mat);m.frustumCulled=false;m.renderOrder=10;return m}
export function makeEnv(renderer,sky){const p=new THREE.PMREMGenerator(renderer),s=new THREE.Scene();s.add(sky);sky.material.uniforms.uEnv.value=1;
  sky.material.uniforms.uCam.value.set(0,3,0);const t=p.fromScene(s,.02,.1,100).texture;sky.material.uniforms.uEnv.value=0;s.remove(sky);p.dispose();return t}
