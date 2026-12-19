// Материалы: газовые гиганты, кольца, звёзды, свечение
import * as THREE from 'three';
import { NOISE, BLACKBODY, LOGDEPTH_V_PARS, LOGDEPTH_V, LOGDEPTH_F_PARS, LOGDEPTH_F, FARSAFE_V } from './glsl.js';
import { ECLIPSE } from './terrain/material.js';
import { RNG } from '../core/rng.js';

// ---------- Газовые гиганты
const GAS_V = /* glsl */`
${LOGDEPTH_V_PARS}
out vec3 vP; out vec3 vNv; out vec3 vView;
void main() {
  vP = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vNv = normalize(normalMatrix * normal);
  ${FARSAFE_V}
}`;
const GAS_F = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
${NOISE}
${ECLIPSE}
uniform vec3 uCols[5]; uniform float uBandFreq; uniform float uTurb; uniform float uContrast; uniform float uTime; uniform float uSeed;
uniform vec4 uSpots[3]; uniform vec3 uSpotCol; uniform vec3 uSunDirV; uniform vec3 uSunDirP; uniform vec3 uSunCol;
uniform sampler2D tRing; uniform vec2 uRing; uniform float uHasRing; uniform float uEmis; uniform vec3 uEmisCol; uniform float uFlat;
in vec3 vP; in vec3 vNv; in vec3 vView; out vec4 fragColor;
vec3 pal(float t) {
  t = clamp(t, 0.0, 1.0) * 4.0;
  if (t < 1.0) return mix(uCols[0], uCols[1], t);
  if (t < 2.0) return mix(uCols[1], uCols[2], t - 1.0);
  if (t < 3.0) return mix(uCols[2], uCols[3], t - 2.0);
  return mix(uCols[3], uCols[4], t - 3.0);
}
void main() {
  vec3 d = normalize(vP * vec3(1.0, 1.0 / (1.0 - uFlat), 1.0));
  float lat = asin(clamp(d.y, -1.0, 1.0));
  float lon = atan(d.z, d.x);
  // дифференциальное вращение полос
  float jet = sin(lat * uBandFreq) * 0.04;
  float lon2 = lon + uTime * jet;
  vec3 q = vec3(cos(lat) * cos(lon2), sin(lat), cos(lat) * sin(lon2));
  vec3 sq = q + vec3(uSeed);
  float w1 = fbm3(sq * vec3(2.0, 5.0, 2.0), 4);
  float w2 = fbm3(sq * vec3(6.0, 24.0, 6.0) + w1 * 1.5, 4);
  float b = lat * uBandFreq + (w1 * 1.2 + w2 * 0.35) * uTurb;
  float band = 0.5 + 0.5 * sin(b) * uContrast + 0.18 * sin(b * 2.7 + 1.3) * uContrast;
  float det = fbm3(sq * 14.0 + vec3(w2 * 2.0), 3);
  band += det * 0.12 * uTurb;
  vec3 col = pal(band);
  // полярные области
  col = mix(col, uCols[4] * 0.85, smoothstep(0.65, 1.0, abs(d.y)) * 0.5);
  // вихри
  for (int i = 0; i < 3; i++) {
    vec4 s = uSpots[i];
    if (s.z <= 0.0) continue;
    float slon = s.y + uTime * sin(s.x * uBandFreq) * 0.04;
    vec3 c = vec3(cos(s.x) * cos(slon), sin(s.x), cos(s.x) * sin(slon));
    vec3 o = d - c;
    float dl = length(o * vec3(1.0, 1.6, 1.0)) / s.z;
    if (dl < 1.5) {
      float sw = fbm3((d + vec3(uSeed)) * 30.0 + vec3(dl * 3.0), 3) * 0.2;
      float m = (1.0 - smoothstep(0.4, 1.0, dl + sw));
      col = mix(col, uSpotCol * (0.85 + 0.3 * (1.0 - smoothstep(0.0, 0.6, dl))), m * s.w);
    }
  }
  vec3 N = normalize(vNv);
  vec3 L = normalize(uSunDirV);
  vec3 V = -normalize(vView);
  float mu0 = dot(N, L);
  float lit = max(mu0, 0.0);
  // мягкий терминатор и потемнение к краю
  lit = smoothstep(-0.05, 0.25, mu0) * mix(1.0, lit, 0.7);
  float limb = pow(max(dot(N, V), 0.0), 0.25);
  float sh = eclipse(vView);
  // тень колец
  if (uHasRing > 0.5 && abs(uSunDirP.y) > 1e-4) {
    float t = -vP.y / uSunDirP.y;
    if (t > 0.0) {
      vec3 h = vP + uSunDirP * t;
      float r = length(h.xz);
      float u = (r - uRing.x) / (uRing.y - uRing.x);
      if (u > 0.0 && u < 1.0) sh *= 1.0 - texture(tRing, vec2(u, 0.5)).a * 0.92;
    }
  }
  vec3 c = col * uSunCol * lit * limb * sh + col * 0.0012;
  c += uEmisCol * uEmis * (0.6 + 0.4 * band) * (0.5 + 0.5 * limb);
  fragColor = vec4(c, 1.0);
  ${LOGDEPTH_F}
}`;

const hex = (h) => new THREE.Vector3(((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255);
export const GAS_PRESETS = {
  jupiter: { cols: [0x6e4a33, 0xa8805e, 0xd9c4a5, 0xf2ebdc, 0x9a9a98], freq: 22, turb: 1.0, contrast: 1.0, spots: [[-22.0, 1.2, 0.11, 1.0], [33, -2.0, 0.03, 0.8], [-40, 2.5, 0.025, 0.7]], spot: 0xc06a44, flat: 0.0649 },
  saturn: { cols: [0xa88c60, 0xc4a878, 0xdcc89c, 0xe8dcb8, 0xb0a890], freq: 26, turb: 0.45, contrast: 0.55, spots: [], spot: 0xffffff, flat: 0.098 },
  uranus: { cols: [0x8cc0c8, 0x9fd0d6, 0xaad8de, 0xb8e0e4, 0xa6d4da], freq: 14, turb: 0.15, contrast: 0.2, spots: [], spot: 0xffffff, flat: 0.023 },
  neptune: { cols: [0x2a4a9a, 0x3459b8, 0x4a70cc, 0x6a8ad8, 0x3a5ab0], freq: 16, turb: 0.5, contrast: 0.45, spots: [[-20, 0.5, 0.06, 0.9], [-45, 2.0, 0.025, 0.9]], spot: 0x18265a, flat: 0.017 },
};

export function makeGasPreset(seed, tempK, massJ) {
  const r = new RNG(seed);
  let base;
  if (tempK > 1100) base = [0x2a1a14, 0x4a2a1e, 0x6a3a26, 0x8a4a2a, 0x3a2420];
  else if (tempK > 400) base = [0x5a6a8a, 0x7a8aa8, 0x9aa8c0, 0xc0c8d8, 0x6a7a98];
  else if (tempK > 150) base = r.chance(0.5) ? [0x6e4a33, 0xa8805e, 0xd9c4a5, 0xf2ebdc, 0x9a9a98] : [0x80603a, 0xb09068, 0xd8c098, 0xece0c4, 0xa09078];
  else if (tempK > 90) base = [0xa88c60, 0xc4a878, 0xdcc89c, 0xe8dcb8, 0xb0a890];
  else base = r.chance(0.5) ? [0x2a4a9a, 0x3459b8, 0x4a70cc, 0x6a8ad8, 0x3a5ab0] : [0x8cc0c8, 0x9fd0d6, 0xaad8de, 0xb8e0e4, 0xa6d4da];
  const jit = (h) => {
    const c = hex(h); const k = r.range(0.85, 1.12); const s = r.range(-0.05, 0.05);
    return [Math.min(1, c.x * k + s), Math.min(1, c.y * k), Math.min(1, c.z * k - s)];
  };
  const spots = [];
  const ns = r.int(0, 3);
  for (let i = 0; i < ns; i++) spots.push([r.range(-55, 55), r.range(-3, 3), r.range(0.02, 0.12), r.range(0.5, 1)]);
  return {
    cols: base.map(jit), freq: r.range(12, 30), turb: tempK > 1100 ? 0.3 : r.range(0.3, 1.1), contrast: r.range(0.3, 1.0), spots,
    spot: r.pick([0xc06a44, 0xf0e8d8, 0x2a3a6a, 0x8a5a3a]), flat: Math.min(0.12, 0.02 + 0.08 * r.next() / Math.max(0.3, massJ)),
    emis: tempK > 1000 ? Math.min(1, (tempK - 1000) / 1500) : 0,
  };
}

export function createGasMaterial(body, ringTex) {
  const s = body.surf;
  const P = s.gas || GAS_PRESETS[s.preset] || GAS_PRESETS.jupiter;
  const cols = P.cols.map((c) => (Array.isArray(c) ? new THREE.Vector3(c[0], c[1], c[2]) : hex(c)));
  const spots = [0, 1, 2].map((i) => {
    const sp = P.spots[i];
    return sp ? new THREE.Vector4(sp[0] * Math.PI / 180, sp[1], sp[2], sp[3]) : new THREE.Vector4(0, 0, 0, 0);
  });
  const spotCol = Array.isArray(P.spot) ? new THREE.Vector3(...P.spot) : hex(P.spot);
  return new THREE.ShaderMaterial({
    vertexShader: GAS_V, fragmentShader: GAS_F, glslVersion: THREE.GLSL3,
    uniforms: {
      uCols: { value: cols }, uBandFreq: { value: P.freq }, uTurb: { value: P.turb }, uContrast: { value: P.contrast }, uTime: { value: 0 },
      uSeed: { value: (body.seed % 1000) * 0.137 }, uSpots: { value: spots }, uSpotCol: { value: spotCol },
      uSunDirV: { value: new THREE.Vector3(0, 0, 1) }, uSunDirP: { value: new THREE.Vector3(0, 0, 1) }, uSunCol: { value: new THREE.Vector3(1, 1, 1) },
      tRing: { value: ringTex || null }, uRing: { value: new THREE.Vector2(1, 2) }, uHasRing: { value: ringTex ? 1 : 0 },
      uEmis: { value: P.emis || 0 }, uEmisCol: { value: new THREE.Vector3(0.9, 0.25, 0.08) }, uFlat: { value: P.flat || 0 },
      uOcc: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uNOcc: { value: 0 }, uSunV: { value: new THREE.Vector4(0, 0, -1e12, 7e8) },
    },
  });
}

// ---------- Кольца
export function makeRingTexture(rings, R) {
  const W = 1024;
  const data = new Uint8Array(W * 4);
  const rng = new RNG(rings.seed || 3);
  const inner = rings.inner, outer = rings.outer;
  const waves = [];
  for (let i = 0; i < 40; i++) waves.push([rng.range(20, 400), rng.range(0, 6.28), rng.range(0.05, 0.3)]);
  const base = rings.color || [0.8, 0.75, 0.65];
  for (let i = 0; i < W; i++) {
    const r = inner + (outer - inner) * (i + 0.5) / W;
    let op = 0;
    for (const [r0, r1, o] of rings.bands) if (r >= r0 && r <= r1) op = Math.max(op, o);
    const x = i / W;
    let v = 1;
    for (const [f, ph, a] of waves) v += Math.sin(x * f + ph) * a / 4;
    op *= Math.max(0, Math.min(1.2, v));
    op = Math.min(1, op);
    const cv = 0.85 + 0.25 * Math.sin(x * 37 + 1) * Math.sin(x * 11);
    data[i * 4] = Math.min(255, base[0] * cv * 255); data[i * 4 + 1] = Math.min(255, base[1] * cv * 255); data[i * 4 + 2] = Math.min(255, base[2] * cv * 255);
    data[i * 4 + 3] = op * 255;
  }
  const t = new THREE.DataTexture(data, W, 1, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  t.wrapS = THREE.ClampToEdgeWrapping;
  return t;
}

const RING_V = /* glsl */`
${LOGDEPTH_V_PARS}
out vec3 vL; out vec3 vView;
void main() {
  vL = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  ${FARSAFE_V}
}`;
const RING_F = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
uniform sampler2D tRing; uniform vec2 uRing; uniform vec3 uSunDirP; uniform vec3 uCamP; uniform vec3 uSunCol; uniform float uR; uniform float uFlat;
in vec3 vL; in vec3 vView; out vec4 fragColor;
void main() {
  float r = length(vL.xz);
  float u = (r - uRing.x) / (uRing.y - uRing.x);
  if (u < 0.0 || u > 1.0) discard;
  vec4 t = texture(tRing, vec2(u, 0.5));
  if (t.a < 0.01) discard;
  vec3 V = normalize(uCamP - vL);
  vec3 S = normalize(uSunDirP);
  float mu0 = abs(S.y), mu = abs(V.y);
  float same = sign(S.y) * sign(V.y);
  float b;
  if (same > 0.0) b = 2.0 * mu0 / (mu0 + mu + 1e-3) * 0.6 + 0.15;
  else {
    float ph = pow(max(dot(-V, S), 0.0), 6.0);
    b = (1.0 - t.a) * 1.6 * (0.25 + ph * 2.0) + 0.05;
  }
  // тень планеты
  vec3 p = vL * vec3(1.0, 1.0 / (1.0 - uFlat), 1.0);
  vec3 s2 = normalize(S * vec3(1.0, 1.0 / (1.0 - uFlat), 1.0));
  float bb = dot(p, s2), cc = dot(p, p) - uR * uR;
  float disc = bb * bb - cc;
  float sh = 1.0;
  if (disc > 0.0 && -bb - sqrt(disc) > 0.0) sh = 0.0;
  else if (bb < 0.0) { float dmin = sqrt(max(cc - bb * bb + uR * uR, 0.0)); sh = smoothstep(uR * 0.98, uR * 1.02, dmin); }
  vec3 c = t.rgb * uSunCol * b * sh + t.rgb * 0.001;
  fragColor = vec4(c, t.a * 0.95);
  ${LOGDEPTH_F}
}`;

export function createRingMaterial(tex, inner, outer, R, flat) {
  return new THREE.ShaderMaterial({
    vertexShader: RING_V, fragmentShader: RING_F, glslVersion: THREE.GLSL3,
    uniforms: {
      tRing: { value: tex }, uRing: { value: new THREE.Vector2(inner, outer) }, uSunDirP: { value: new THREE.Vector3(1, 0, 0) },
      uCamP: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Vector3(1, 1, 1) }, uR: { value: R }, uFlat: { value: flat || 0 },
    },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  });
}

// ---------- Звёзды: поверхность
const STAR_V = /* glsl */`
${LOGDEPTH_V_PARS}
out vec3 vP; out vec3 vNv; out vec3 vView;
void main() {
  vP = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vNv = normalize(normalMatrix * normal);
  ${FARSAFE_V}
}`;
const STAR_F = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
${NOISE}
uniform vec3 uCol; uniform float uI; uniform float uTime; uniform float uSeed; uniform float uGran; uniform float uSpots;
in vec3 vP; in vec3 vNv; in vec3 vView; out vec4 fragColor;
void main() {
  vec3 d = normalize(vP);
  vec3 N = normalize(vNv); vec3 V = -normalize(vView);
  float mu = max(dot(N, V), 0.0);
  float limb = 1.0 - 0.6 * (1.0 - mu) - 0.15 * (1.0 - mu) * (1.0 - mu);
  vec3 q = d * uGran + vec3(uSeed);
  float g = gnoise(q + vec3(0.0, uTime * 0.02, 0.0)) * 0.6 + gnoise(q * 2.3 - vec3(uTime * 0.03)) * 0.4;
  float cells = 0.85 + 0.15 * g;
  float sp = fbm3(d * 3.0 + vec3(uSeed * 2.0, uTime * 0.001, 0.0), 4);
  float spots = 1.0 - smoothstep(0.32, 0.42, sp) * uSpots * (1.0 - smoothstep(0.2, 0.75, abs(d.y)));
  float fac = fbm3(d * 6.0 + vec3(uSeed), 3);
  float bright = 1.0 + smoothstep(0.25, 0.4, fac) * 0.15;
  vec3 c = uCol * uI * limb * cells * spots * bright;
  fragColor = vec4(c, 1.0);
  ${LOGDEPTH_F}
}`;
export function createStarMaterial(body) {
  const c = body.star.color;
  return new THREE.ShaderMaterial({
    vertexShader: STAR_V, fragmentShader: STAR_F, glslVersion: THREE.GLSL3,
    uniforms: {
      uCol: { value: new THREE.Vector3(c[0], c[1], c[2]) }, uI: { value: 30 }, uTime: { value: 0 }, uSeed: { value: (body.seed % 997) * 0.31 },
      uGran: { value: body.kind === 'star' ? Math.min(160, 40 + body.radius / 1e7) : 10 }, uSpots: { value: body.star.temp < 7000 && body.kind === 'star' ? 0.6 : 0 },
    },
  });
}

// ---------- Свечение (корона/ореол) — билборд в видовом пространстве
const GLOW_V = /* glsl */`
${LOGDEPTH_V_PARS}
uniform float uSize; out vec2 vUv;
void main() {
  vUv = position.xy;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  ${FARSAFE_V}
}`;
const GLOW_F = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
${NOISE}
uniform vec3 uCol; uniform float uI; uniform float uCore; uniform float uRays; uniform float uTime; uniform float uSeed;
in vec2 vUv; out vec4 fragColor;
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  float a = atan(vUv.y, vUv.x);
  float x = max(r - uCore, 0.0) / max(1.0 - uCore, 1e-3);
  float g = exp(-x * 9.0) * 0.6 + exp(-x * 30.0) * 1.2 + pow(1.0 - x, 6.0) * 0.08;
  float rays = 0.0;
  if (uRays > 0.0) {
    float n = gnoise(vec3(a * 6.0, uSeed, uTime * 0.05)) * 0.5 + gnoise(vec3(a * 17.0, uSeed + 3.0, uTime * 0.08)) * 0.5;
    rays = pow(max(n, 0.0), 2.0) * exp(-x * 5.0) * uRays;
    float spikes = pow(abs(cos(a * 2.0)), 400.0) + pow(abs(sin(a * 2.0)), 400.0);
    rays += spikes * exp(-x * 4.0) * 0.6 * uRays;
  }
  float I = (g + rays) * uI * (1.0 - smoothstep(0.85, 1.0, r));
  if (r < uCore) I = uI * 1.5;
  fragColor = vec4(uCol * I, 1.0);
  ${LOGDEPTH_F}
}`;
const glowGeo = new THREE.PlaneGeometry(2, 2);
export function createGlow(color) {
  const mat = new THREE.ShaderMaterial({
    vertexShader: GLOW_V, fragmentShader: GLOW_F, glslVersion: THREE.GLSL3,
    uniforms: { uSize: { value: 1 }, uCol: { value: new THREE.Vector3(color[0], color[1], color[2]) }, uI: { value: 1 }, uCore: { value: 0.0 }, uRays: { value: 1 }, uTime: { value: 0 }, uSeed: { value: Math.random() * 10 } },
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  });
  const m = new THREE.Mesh(glowGeo, mat);
  m.frustumCulled = false;
  m.renderOrder = 10;
  return m;
}
