// Шейдер поверхности планет: освещение, детализация, вода, лава, затмения
import * as THREE from 'three';
import { LOGDEPTH_V_PARS, LOGDEPTH_V, LOGDEPTH_F_PARS, LOGDEPTH_F, FARSAFE_V } from '../glsl.js';
import { DETAIL_PERIOD } from './chunk.js';
import { hash32 } from '../../core/rng.js';

let detailTex = null;
// бесшовная текстура деталей: R — шум, G/B — градиент, A — второй шум
export function getDetailTexture() {
  if (detailTex) return detailTex;
  const S = 256;
  const val = (ix, iy, g, seed) => {
    ix = ((ix % g) + g) % g; iy = ((iy % g) + g) % g;
    return (hash32(ix * 7919 + iy * 104729 + seed * 1299709) & 0xffff) / 65535;
  };
  const vnoise = (x, y, g, seed) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = val(ix, iy, g, seed), b = val(ix + 1, iy, g, seed), c = val(ix, iy + 1, g, seed), d = val(ix + 1, iy + 1, g, seed);
    return (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uy;
  };
  const fbm = (u, v, seed) => {
    let s = 0, a = 0.5, n = 0;
    for (let o = 0; o < 5; o++) { const g = 8 << o; s += a * vnoise(u * g, v * g, g, seed + o); n += a; a *= 0.55; }
    return s / n;
  };
  const h = new Float32Array(S * S), h2 = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { h[y * S + x] = fbm(x / S, y / S, 11); h2[y * S + x] = fbm(x / S, y / S, 97); }
  const data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x;
    const gx = h[y * S + ((x + 1) % S)] - h[y * S + ((x + S - 1) % S)];
    const gy = h[((y + 1) % S) * S + x] - h[((y + S - 1) % S) * S + x];
    data[i * 4] = h[i] * 255; data[i * 4 + 1] = Math.max(0, Math.min(255, 128 + gx * 900)); data[i * 4 + 2] = Math.max(0, Math.min(255, 128 + gy * 900)); data[i * 4 + 3] = h2[i] * 255;
  }
  detailTex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  detailTex.wrapS = detailTex.wrapT = THREE.RepeatWrapping;
  detailTex.magFilter = THREE.LinearFilter; detailTex.minFilter = THREE.LinearMipmapLinearFilter;
  detailTex.generateMipmaps = true; detailTex.anisotropy = 4;
  detailTex.needsUpdate = true;
  return detailTex;
}

export const ECLIPSE = /* glsl */`
uniform vec4 uOcc[4]; uniform int uNOcc; uniform vec4 uSunV; // xyz — позиция Солнца в видовых коорд., w — радиус
float eclipse(vec3 P) {
  float sh = 1.0;
  vec3 ts = uSunV.xyz - P; float ds = length(ts); vec3 ns = ts / ds; float as = uSunV.w / ds;
  for (int i = 0; i < 4; i++) {
    if (i >= uNOcc) break;
    vec3 to = uOcc[i].xyz - P; float dO = length(to);
    if (dO > ds || dO < uOcc[i].w) continue;
    float ao = uOcc[i].w / dO;
    float sep = acos(clamp(dot(to / dO, ns), -1.0, 1.0));
    float ov = clamp((as + ao - sep) / (2.0 * min(as, ao) + 1e-9), 0.0, 1.0);
    ov = ov * ov * (3.0 - 2.0 * ov);
    sh *= 1.0 - ov * min(1.0, (ao * ao) / (as * as));
  }
  return sh;
}
`;

const VERT = /* glsl */`
${LOGDEPTH_V_PARS}
in vec4 tcol; in vec2 taux; in vec3 dpos;
out vec3 vCol; out float vWater; out float vEmis; out float vDepth; out vec3 vN; out vec3 vNv; out vec3 vView; out vec3 vD;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vN = normal;
  vNv = normalize(normalMatrix * normal);
  vCol = tcol.rgb; vWater = tcol.a; vEmis = taux.x; vDepth = taux.y;
  vD = dpos;
  ${FARSAFE_V}
}`;

const FRAG = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
uniform vec3 uSunDirV; uniform vec3 uSunCol; uniform sampler2D tDetail; uniform float uTime; uniform vec3 uSkyCol;
uniform float uAirless; uniform vec3 uLavaCol; uniform float uAmbient; uniform float uDetail;
${ECLIPSE}
in vec3 vCol; in float vWater; in float vEmis; in float vDepth; in vec3 vN; in vec3 vNv; in vec3 vView; in vec3 vD;
out vec4 fragColor;
vec4 tri(vec3 p, vec3 w, float s) {
  return texture(tDetail, p.yz / s) * w.x + texture(tDetail, p.xz / s) * w.y + texture(tDetail, p.xy / s) * w.z;
}
void main() {
  float dist = length(vView);
  vec3 V = -vView / dist;
  vec3 N = normalize(vNv);
  vec3 col = vCol;
  vec3 w = abs(normalize(vN)); w = pow(w, vec3(4.0)); w /= (w.x + w.y + w.z);
  // детали на нескольких масштабах (затухают с расстоянием)
  float dsum = 0.0; vec2 grad = vec2(0.0);
  if (uDetail > 0.0) {
    float s1 = 2048.0, s2 = 256.0, s3 = 32.0, s4 = 4.0;
    float f1 = 1.0 - smoothstep(s1 * 20.0, s1 * 60.0, dist);
    float f2 = 1.0 - smoothstep(s2 * 20.0, s2 * 60.0, dist);
    float f3 = 1.0 - smoothstep(s3 * 20.0, s3 * 60.0, dist);
    float f4 = 1.0 - smoothstep(s4 * 25.0, s4 * 70.0, dist);
    if (f1 > 0.0) { vec4 t = tri(vD, w, s1); dsum += (t.r - 0.5) * f1 * 0.8; grad += (t.gb - 0.5) * f1 * 0.4; col *= 1.0 + (t.a - 0.5) * 0.25 * f1; }
    if (f2 > 0.0) { vec4 t = tri(vD, w, s2); dsum += (t.r - 0.5) * f2 * 0.6; grad += (t.gb - 0.5) * f2 * 0.6; }
    if (f3 > 0.0) { vec4 t = tri(vD, w, s3); dsum += (t.r - 0.5) * f3 * 0.5; grad += (t.gb - 0.5) * f3 * 0.8; col *= 1.0 + (t.a - 0.5) * 0.3 * f3; }
    if (f4 > 0.0) { vec4 t = tri(vD, w, s4); dsum += (t.r - 0.5) * f4 * 0.4; grad += (t.gb - 0.5) * f4 * 0.9; }
    col *= 1.0 + dsum * 0.45 * uDetail;
  }
  vec3 L = normalize(uSunDirV);
  float sh = eclipse(vView);
  vec3 lit;
  if (vWater > 0.5) {
    // вода: волны, френель, блик
    vec3 p = vD * 0.02;
    vec2 g1 = texture(tDetail, p.xz + vec2(uTime * 0.004, uTime * 0.003)).gb - 0.5;
    vec2 g2 = texture(tDetail, p.zy * 1.7 - vec2(uTime * 0.003, -uTime * 0.005)).gb - 0.5;
    float wf = 1.0 - smoothstep(2000.0, 30000.0, dist);
    vec3 Nw = normalize(N + (vec3(g1.x + g2.x, 0.0, g1.y + g2.y) * 0.5) * wf * 0.6);
    float NdL = max(dot(Nw, L), 0.0);
    vec3 H = normalize(L + V);
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(Nw, V), 0.0), 5.0);
    float rough = mix(0.08, 0.35, smoothstep(1e4, 5e6, dist));
    float a2 = rough * rough;
    float NdH = max(dot(Nw, H), 0.0);
    float D = a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0));
    float spec = D * fres * NdL * 0.25;
    lit = col * NdL * 0.9 * (1.0 - fres) + uSkyCol * fres * smoothstep(-0.1, 0.3, dot(N, L)) + vec3(spec);
    lit *= uSunCol * sh;
  } else {
    vec3 Nd = normalize(N + vec3(grad.x, 0.0, grad.y) * 0.0 + (vNv * 0.0));
    // возмущение нормали деталями в касательной плоскости
    vec3 T = normalize(cross(abs(N.y) < 0.95 ? vec3(0, 1, 0) : vec3(1, 0, 0), N));
    vec3 B = cross(N, T);
    Nd = normalize(N + (T * grad.x + B * grad.y) * 0.9 * uDetail);
    float mu0 = max(dot(Nd, L), 0.0), mu = max(dot(Nd, V), 0.0);
    float lam = mu0;
    float ls = 2.0 * mu0 / (mu0 + mu + 1e-4);
    float brdf = mix(lam, mix(lam, ls, 0.65), uAirless);
    lit = col * uSunCol * brdf * sh;
  }
  lit += col * uAmbient;
  if (vEmis > 0.0) {
    float fl = 0.85 + 0.15 * sin(uTime * 2.0 + vD.x * 0.01 + vD.z * 0.013);
    lit += uLavaCol * vEmis * vEmis * 2.5 * fl;
  }
  fragColor = vec4(lit, 1.0);
  ${LOGDEPTH_F}
}`;

export function createTerrainMaterial(body) {
  const lavaCol = body.surf.preset === 'io' ? new THREE.Color(1.0, 0.45, 0.12) : new THREE.Color(1.0, 0.32, 0.06);
  return new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, glslVersion: THREE.GLSL3,
    uniforms: {
      uSunDirV: { value: new THREE.Vector3(0, 0, 1) }, uSunCol: { value: new THREE.Vector3(1, 1, 1) },
      tDetail: { value: getDetailTexture() }, uTime: { value: 0 }, uSkyCol: { value: new THREE.Vector3(0.3, 0.5, 0.9) },
      uAirless: { value: body.atmo ? 0 : 1 }, uLavaCol: { value: lavaCol }, uAmbient: { value: 0.0015 }, uDetail: { value: 1 },
      uOcc: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uNOcc: { value: 0 }, uSunV: { value: new THREE.Vector4(0, 0, -1e12, 7e8) },
    },
  });
}
export { DETAIL_PERIOD };
