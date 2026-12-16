import * as THREE from 'three';

// Time-of-day presets. Colours are sRGB hex, converted to linear by THREE.Color.
export const PRESETS = {
  sunset: {
    name: 'Закат',
    sunElev: 5, sunAzim: -8,
    zenith: 0x1c3a96, mid: 0x6a5ad8, horizon: 0xff7a9a, glow: 0xffb070, ground: 0x2a2050,
    sunCol: 0xffe0b0, sunInt: 3.6, sunLight: 0xffa58a, amb: 0.75,
    fogA: 0x7c74c8, fogB: 0xf090b0, fogDen: 0.0012, cloud: 1.0, night: 0.3, exposure: 1.05,
  },
  day: {
    name: 'День',
    sunElev: 38, sunAzim: 30,
    zenith: 0x3a72c8, mid: 0x86b4e8, horizon: 0xd8e6f2, glow: 0xfff2d8, ground: 0x6d6a66,
    sunCol: 0xfff6e8, sunInt: 3.0, sunLight: 0xfff1de, amb: 0.8,
    fogA: 0xbcd0e6, fogB: 0xe8e4dc, fogDen: 0.0009, cloud: 0.7, night: 0.0, exposure: 0.95,
  },
  night: {
    name: 'Ночь',
    sunElev: 32, sunAzim: 150,
    zenith: 0x060a1c, mid: 0x13204a, horizon: 0x34386a, glow: 0x7d8cc8, ground: 0x07080e,
    sunCol: 0xc8d6ff, sunInt: 1.1, sunLight: 0x9fb4ff, amb: 0.7,
    fogA: 0x1b2246, fogB: 0x2a3060, fogDen: 0.0012, cloud: 0.55, night: 1.0, exposure: 1.15,
  },
};

const vert = /* glsl */`
varying vec3 vDir;
void main(){
  vDir = normalize((modelMatrix * vec4(position,0.0)).xyz);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  gl_Position = p.xyww;
}`;

const frag = /* glsl */`
uniform vec3 uSunDir, uZenith, uMid, uHorizon, uGlow, uGround, uSunCol;
uniform float uTime, uCloud, uNight;
varying vec3 vDir;
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec2(1.7,9.2); a*=0.5;} return s; }
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  float sa = max(dot(d, uSunDir), 0.0);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
  col = mix(col, uZenith, smoothstep(0.18, 0.75, h));
  float band = pow(sa, 5.0) * (1.0 - smoothstep(0.0, 0.45, abs(h)));
  col = mix(col, uGlow, band * 0.85);
  col += uGlow * pow(sa, 2.0) * 0.12 * (1.0 - uNight);
  col = mix(col, uGround, smoothstep(0.0, -0.12, h));
  // sun / moon disc
  float disc = smoothstep(0.9993, 0.99945, sa);
  col += uSunCol * (disc * 0.55 + pow(sa, 420.0) * 0.12 + pow(sa, 40.0) * 0.05);
  // stars
  if (uNight > 0.01 && h > 0.0) {
    vec2 sp = d.xz / (h + 0.3) * 220.0;
    float s = hash(floor(sp));
    float st = step(0.996, s) * smoothstep(0.5, 0.0, length(fract(sp) - 0.5)) * uNight;
    col += vec3(st) * 1.4 * smoothstep(0.05, 0.3, h);
  }
  // clouds
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.06) * 0.9;
    float c = fbm(uv * 0.9 + vec2(uTime * 0.004, uTime * 0.0015));
    float c2 = fbm(uv * 2.6 - vec2(uTime * 0.006, 0.0));
    c = smoothstep(0.48, 0.85, c * 0.75 + c2 * 0.35);
    c *= uCloud * smoothstep(0.0, 0.12, h) * (1.0 - smoothstep(0.55, 0.95, h) * 0.6);
    float lit = pow(sa, 3.0);
    vec3 cc = mix(uMid * 0.85 + uZenith * 0.2, uGlow * 1.35, lit * 0.8 + 0.15);
    cc = mix(cc, uHorizon * 1.1, (1.0 - smoothstep(0.0, 0.25, h)) * 0.5);
    col = mix(col, cc, c * 0.85);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Sky {
  constructor() {
    this.uniforms = {
      uSunDir: { value: new THREE.Vector3(1, 0.1, 0).normalize() },
      uZenith: { value: new THREE.Color() }, uMid: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() },
      uGround: { value: new THREE.Color() }, uSunCol: { value: new THREE.Color() },
      uTime: { value: 0 }, uCloud: { value: 1 }, uNight: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: vert, fragmentShader: frag,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(5000, 48, 24), mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -10;
    this.fogA = new THREE.Color(); this.fogB = new THREE.Color();
  }
  apply(p) {
    const u = this.uniforms;
    const el = THREE.MathUtils.degToRad(p.sunElev), az = THREE.MathUtils.degToRad(p.sunAzim);
    // azimuth 0 => sun toward +X (over the bay)
    u.uSunDir.value.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)).normalize();
    u.uZenith.value.set(p.zenith); u.uMid.value.set(p.mid); u.uHorizon.value.set(p.horizon);
    u.uGlow.value.set(p.glow); u.uGround.value.set(p.ground); u.uSunCol.value.set(p.sunCol);
    u.uCloud.value = p.cloud; u.uNight.value = p.night;
    this.fogA.set(p.fogA); this.fogB.set(p.fogB);
  }
  get sunDir() { return this.uniforms.uSunDir.value; }
}
