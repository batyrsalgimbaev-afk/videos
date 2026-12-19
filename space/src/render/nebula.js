// Объёмные туманности: рэймаршинг процедурной плотности внутри ограничивающего куба.
// Координаты: мировые св. годы относительно камеры × K (чтобы ближняя плоскость не резала малые туманности).
import * as THREE from 'three';
import { NOISE } from './glsl.js';

const K = 1e6; // единиц сцены на световой год
const TYPES = { emission: 0, reflection: 1, dark: 2, planetary: 3, snr: 4 };

const VERT = /* glsl */`
uniform vec3 uCamL;
out vec3 vL;
void main() {
  vL = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = /* glsl */`
precision highp float;
uniform vec3 uCamL; uniform float uType; uniform float uSeed; uniform float uShape; uniform float uI; uniform int uSteps; uniform int uOct;
in vec3 vL; out vec4 fragColor;
${NOISE}
float ridged(vec3 p, int oct) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) { if (i >= oct) break; s += a * (1.0 - abs(gnoise(p))); p = p * 2.07 + vec3(3.1, 1.7, -2.3); a *= 0.5; }
  return s;
}
// x — излучающая плотность, y — параметр цвета, z — поглощающая плотность (пыль)
vec3 field(vec3 p) {
  vec3 q = p * 2.2 + vec3(uSeed);
  float r = length(p);
  if (uType < 0.5) {
    // эмиссионная: клочковатое облако с полостью от горячих звёзд
    float n = fbm3(q + 0.6 * vec3(gnoise(q * 0.7), gnoise(q * 0.7 + 4.0), 0.0), uOct);
    float cav = smoothstep(0.15, 0.45, r) * (0.6 + 0.4 * uShape);
    float d = max(0.0, n * 0.9 + 0.42 - r * 0.75) * cav * smoothstep(1.0, 0.75, r);
    d = d * d * 3.5;
    return vec3(d, smoothstep(0.2, 0.7, r + n * 0.4), d * 1.2);
  } else if (uType < 1.5) {
    float n = fbm3(q * 1.3, uOct);
    float d = max(0.0, n * 0.8 + 0.4 - r * 0.8) * smoothstep(1.0, 0.6, r);
    d = d * d * 3.0;
    return vec3(d, r, d * 0.35);
  } else if (uType < 2.5) {
    // тёмная: пылевое облако (+z, к наблюдателю) перед светящимся слоем водорода (−z) — силуэт с ярким краем
    float n = fbm3(q * 1.1, uOct);
    float edge = -0.05 + 0.25 * fbm3(vec3(p.x * 2.5, uSeed, 1.0), 3);
    float head = exp(-dot(p.xy - vec2(0.12, edge + 0.12), p.xy - vec2(0.12, edge + 0.12)) / 0.012);
    float dy = p.y - edge;
    float slab = smoothstep(0.28, 0.06, abs(p.z - 0.12)) * smoothstep(0.95, 0.6, length(p.xy));
    float dust = (smoothstep(0.03, -0.06, dy) + head) * slab * (0.6 + 0.8 * n) * 16.0;
    float back = smoothstep(-0.95, -0.55, p.z) * smoothstep(0.0, -0.25, p.z);
    float glow = back * smoothstep(1.0, 0.45, length(p.xy)) * (0.35 + 0.35 * fbm3(q * 0.8 + 7.0, 3));
    glow += exp(-dy * dy / 0.0015) * slab * 0.9;
    return vec3(max(glow, 0.0), r, max(dust, 0.0));
  } else if (uType < 3.5) {
    // планетарная: тонкая оболочка (лимб ярче центра), у части — биполярная
    vec3 s = p;
    if (uShape > 0.5) s.y *= mix(0.55, 0.35, uShape);
    float rs = length(s);
    float n = fbm3(q * 2.0, uOct);
    float rad = rs - n * 0.08;
    float shell = exp(-pow((rad - 0.6) / 0.09, 2.0));
    float inner = (1.0 - smoothstep(0.3, 0.6, rad)) * 0.18;
    float halo = exp(-pow((rs - 0.9) / 0.07, 2.0)) * 0.1;
    float e = shell * (0.7 + 0.5 * n) + inner + halo;
    return vec3(e, rad, e * 0.3);
  }
  // остаток сверхновой: тонкие волокна и голубое синхротронное свечение внутри
  float rr = ridged(q * 1.6, uOct);
  float shell = smoothstep(0.3, 0.8, r) * smoothstep(1.0, 0.86, r);
  float fil = pow(max(rr - 0.62, 0.0) * 3.5, 3.0) * shell * 5.0;
  float inner = (1.0 - smoothstep(0.0, 0.7, r)) * 0.22 * (0.5 + 0.5 * fbm3(q * 3.0, 3));
  return vec3(fil + inner, fil / (fil + inner + 1e-4), (fil + inner) * 0.3);
}
vec3 emitCol(float c, float r) {
  if (uType < 0.5) return mix(vec3(0.28, 0.95, 0.85), vec3(1.0, 0.22, 0.32), c) * (1.0 + 0.6 * (1.0 - c));
  if (uType < 1.5) return vec3(0.42, 0.6, 1.0) * (1.4 - r);
  if (uType < 2.5) return vec3(1.0, 0.22, 0.28) * 0.45;
  if (uType < 3.5) return mix(vec3(0.2, 0.9, 0.75), vec3(1.0, 0.25, 0.3), smoothstep(0.5, 0.68, c));
  return mix(vec3(0.45, 0.6, 1.0), vec3(1.0, 0.5, 0.25), c);
}
vec2 sph(vec3 o, vec3 d) {
  float b = dot(o, d), c = dot(o, o) - 1.0, h = b * b - c;
  if (h < 0.0) return vec2(1.0, -1.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
void main() {
  vec3 o = uCamL;
  vec3 d = normalize(vL - o);
  vec2 t = sph(o, d);
  t.x = max(t.x, 0.0);
  if (t.y <= t.x) discard;
  int N = uSteps;
  float dt = (t.y - t.x) / float(N);
  // сдвиг выборки против полос
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 col = vec3(0.0);
  float T = 1.0;
  for (int i = 0; i < 96; i++) {
    if (i >= N) break;
    vec3 p = o + d * (t.x + (float(i) + jit) * dt);
    vec3 f = field(p);
    if (f.x + f.z > 0.002) {
      float r = length(p);
      // пылевые прожилки в эмиссионных туманностях
      float dust = uType < 0.5 && f.x > 0.02 ? smoothstep(0.55, 0.8, fbm3(p * 5.0 + vec3(uSeed * 1.3), 3)) * 7.5 * f.x : 0.0;
      col += T * emitCol(f.y, r) * f.x * dt;
      T *= exp(-(f.z + dust) * dt);
      if (T < 0.01) break;
    }
  }
  fragColor = vec4(col * uI, 1.0 - T);
}`;

export class NebulaRenderer {
  constructor(scene, max = 8) {
    this.max = max;
    this.items = [];
    const geo = new THREE.BoxGeometry(2, 2, 2);
    for (let i = 0; i < max; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG, glslVersion: THREE.GLSL3,
        uniforms: { uCamL: { value: new THREE.Vector3() }, uType: { value: 0 }, uSeed: { value: 0 }, uShape: { value: 0 }, uI: { value: 1 }, uSteps: { value: 32 }, uOct: { value: 4 } },
        side: THREE.BackSide, depthTest: false, depthWrite: false, transparent: true,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = -40;
      mesh.visible = false;
      scene.add(mesh);
      this.items.push({ mesh, mat, neb: null });
    }
  }
  // list — описания туманностей; cam — мировые св. годы; px — пикселей на радиан
  update(list, cam, px, k, steps, oct) {
    const cand = [];
    for (const n of list) {
      const d = Math.hypot(n.x - cam.x, n.y - cam.y, n.z - cam.z);
      const rpx = d > n.radius ? n.radius / d * px : 1e9;
      if (rpx > 2) cand.push([rpx, n, d]);
    }
    cand.sort((a, b) => b[0] - a[0]);
    let i = 0;
    for (const [rpx, n, d] of cand) {
      if (i >= this.max) break;
      const it = this.items[i++];
      const m = it.mesh;
      it.neb = n;
      const R = n.radius;
      m.position.set((n.x - cam.x) * K, (n.y - cam.y) * K, (n.z - cam.z) * K);
      m.scale.set(R * K, R * K, R * K);
      const r = n.rot;
      _m.set(r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, 0, 1);
      m.quaternion.setFromRotationMatrix(_m);
      // камера в единицах туманности: Rᵀ·(cam - center)/R
      const cx = (cam.x - n.x) / R, cy = (cam.y - n.y) / R, cz = (cam.z - n.z) / R;
      const u = it.mat.uniforms;
      u.uCamL.value.set(r[0] * cx + r[3] * cy + r[6] * cz, r[1] * cx + r[4] * cy + r[7] * cz, r[2] * cx + r[5] * cy + r[8] * cz);
      u.uType.value = TYPES[n.type] ?? 0;
      u.uSeed.value = (n.seed % 1000) * 0.137;
      u.uShape.value = n.shape;
      // мелкие на экране — меньше шагов; плавное появление
      const fade = Math.min(1, (rpx - 2) / 4);
      u.uI.value = k * fade * (n.type === 'planetary' ? 0.35 : n.type === 'snr' ? 0.12 : 1);
      u.uSteps.value = rpx < 40 ? Math.max(12, steps >> 1) : steps;
      u.uOct.value = rpx < 40 ? Math.max(2, oct - 1) : oct;
      m.visible = true;
    }
    for (; i < this.max; i++) { this.items[i].mesh.visible = false; this.items[i].neb = null; }
  }
  hideAll() { for (const it of this.items) { it.mesh.visible = false; it.neb = null; } }
}
const _m = new THREE.Matrix4();
