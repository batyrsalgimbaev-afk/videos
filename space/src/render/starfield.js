// Звёздное небо: точки звёзд каталога. Яркость считается в шейдере по светимости и расстоянию.
import * as THREE from 'three';

const VERT = /* glsl */`
in float lum; in vec3 scol;
uniform vec3 uCam; uniform float uGain; uniform float uPx; uniform float uNear; uniform float uMaxSize; uniform float uMinI;
out vec3 vCol; out float vI; out float vSize;
void main() {
  vec3 rel = position - uCam;
  float d2 = max(dot(rel, rel), 1e-14);
  float d = sqrt(d2);
  float I = lum / d2 * uGain;
  I *= smoothstep(uNear, uNear * 4.0, d);
  vCol = scol;
  float s = 2.2;
  if (I > 1.0) s *= 1.0 + log2(I) * 0.55;
  s = min(s, uMaxSize);
  vSize = s;
  vI = I;
  vec4 mv = modelViewMatrix * vec4(rel / d * 1000.0, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = I < uMinI ? 0.0 : s * uPx;
}`;
const FRAG = /* glsl */`
precision highp float;
in vec3 vCol; in float vI; in float vSize; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * vSize * vSize * 0.9);
  float halo = exp(-r2 * 5.0) * 0.12;
  float I = min(vI, 1.0) * core * 1.3 + max(vI - 1.0, 0.0) * (core * 0.8 + halo) ;
  fragColor = vec4(vCol * I, 1.0);
}`;

export class Starfield {
  constructor() {
    this.geo = new THREE.BufferGeometry();
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, glslVersion: THREE.GLSL3,
      uniforms: { uCam: { value: new THREE.Vector3() }, uGain: { value: 1 }, uPx: { value: 1 }, uNear: { value: 0.003 }, uMaxSize: { value: 28 }, uMinI: { value: 0.004 } },
      blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true,
    });
    this.points = new THREE.Points(this.geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = -50;
    this.origin = null; // UPos-якорь в св. годах (локальные координаты источника)
    this.version = -1;
    this.list = [];
  }
  // stars: массив {wx,wy,wz (мировые св. годы относительно якоря), lum, col}
  rebuild(list, originLY) {
    this.list = list;
    const n = list.length;
    const pos = new Float32Array(n * 3), lum = new Float32Array(n), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const s = list[i];
      pos[i * 3] = s.wx - originLY.x; pos[i * 3 + 1] = s.wy - originLY.y; pos[i * 3 + 2] = s.wz - originLY.z;
      lum[i] = s.vis; col[i * 3] = s.col[0]; col[i * 3 + 1] = s.col[1]; col[i * 3 + 2] = s.col[2];
    }
    this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.geo.setAttribute('lum', new THREE.BufferAttribute(lum, 1));
    this.geo.setAttribute('scol', new THREE.BufferAttribute(col, 3));
    this.geo.setDrawRange(0, n);
    this.originLY = { ...originLY };
  }
}
