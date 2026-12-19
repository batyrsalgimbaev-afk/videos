// Проход атмосферы: однократное рассеяние Рэлея/Ми + поглощение + слой облаков с тенями.
// Работает по буферу глубины (логарифмическому), поэтому корректен и в космосе, и на поверхности.
import * as THREE from 'three';
import { FullscreenPass } from './post.js';
import { NOISE } from './glsl.js';

const FRAG = /* glsl */`
precision highp float;
${NOISE}
uniform sampler2D tScene; uniform sampler2D tDepth;
uniform mat4 uInvProj; uniform mat3 uViewToPlanet; uniform float uLogFar;
uniform vec3 uCamP; uniform float uCg; uniform float uCa; uniform float uCc;
uniform float uR; uniform float uRa; uniform float uRc; uniform float uFlat;
uniform vec3 uSunP; uniform vec3 uSunI;
uniform vec3 uBR; uniform vec3 uBM; uniform vec3 uBA; uniform float uHR; uniform float uHM; uniform float uG; uniform vec3 uMsF;
uniform int uSteps; uniform float uInside;
uniform float uCloudOn; uniform float uCov; uniform vec3 uCCol; uniform float uCOp; uniform float uCScale; uniform float uCRot; uniform float uCBands; uniform float uCSeed;
in vec2 vUv; out vec4 fragColor;

vec3 toOb(vec3 v) { return vec3(v.x, v.y / (1.0 - uFlat), v.z); }
// пересечение луча с (сплюснутой) сферой радиуса r; c — заранее вычисленный |p|²-r² в масштабированном пространстве
vec2 isect(vec3 o, vec3 d, float r, float c) {
  vec3 o2 = toOb(o), d2 = toOb(d);
  float a = dot(d2, d2), b = dot(o2, d2);
  float disc = b * b - a * c;
  if (disc < 0.0) return vec2(1e30, -1e30);
  float s = sqrt(disc);
  return vec2((-b - s) / a, (-b + s) / a);
}
float chap(float x, float mu) {
  float c = sqrt(1.5707963 * x);
  if (mu >= 0.0) return c / ((c - 1.0) * mu + 1.0);
  float s = sqrt(max(1.0 - mu * mu, 0.0));
  float x0 = x * s;
  float c0 = sqrt(1.5707963 * x0);
  return 2.0 * c0 * exp(min(x - x0, 60.0)) - c / ((c - 1.0) * (-mu) + 1.0);
}
float cloudDen(vec3 p, int oct) {
  vec3 dir = normalize(p);
  float ca = cos(uCRot), sa = sin(uCRot);
  vec3 q = vec3(ca * dir.x - sa * dir.z, dir.y, sa * dir.x + ca * dir.z);
  float lat = dir.y;
  vec3 w = q * uCScale + vec3(uCSeed);
  float warp = gnoise(w * 0.7) * 0.6;
  float n = fbm3(w + vec3(warp, 0.0, -warp), min(oct, 6)) * 0.9 + 0.5;
  // мелкие детали вблизи (от ~14 км до ~2 км)
  if (oct > 6) n += fbm3(w * 90.0 + vec3(3.1, warp, 1.7), oct - 6) * 0.24;
  n += uCBands * 0.25 * sin(lat * 30.0 + warp * 4.0);
  float cov = uCov + (uCov < 0.99 ? 0.12 * cos(lat * 9.0) - 0.05 : 0.0);
  return smoothstep(1.0 - cov - 0.05, 1.0 - cov + 0.22, n) * uCOp;
}
void main() {
  vec3 scene = texture(tScene, vUv).rgb;
  float dep = texture(tDepth, vUv).r;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
  vec3 dv = normalize(vp.xyz / vp.w);
  float tS = 1e30;
  if (dep < 0.9999999) tS = (exp2(dep * uLogFar) - 1.0) / max(-dv.z, 1e-6) * 0.001;
  vec3 d = normalize(uViewToPlanet * dv);
  vec3 o = uCamP;
  vec2 ta = isect(o, d, uRa, uCa);
  if (ta.y <= 0.0 || ta.x > ta.y) { fragColor = vec4(scene, 1.0); return; }
  float t0 = max(ta.x, 0.0);
  float t1 = min(ta.y, tS);
  vec2 tg = isect(o, d, uR, uCg);
  bool hitG = tg.x > 0.0 && tg.x < tg.y;
  if (hitG) t1 = min(t1, tg.x);
  if (t1 <= t0) { fragColor = vec4(scene, 1.0); return; }
  float mu = dot(d, uSunP);
  float phR = 0.0596831 * (1.0 + mu * mu);
  float g = uG, g2 = g * g;
  float phM = 0.1193662 * (1.0 - g2) * (1.0 + mu * mu) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5));
  // облака: пересечения со сферой облаков
  float tc1 = -1.0, tc2 = -1.0;
  if (uCloudOn > 0.5) {
    vec2 tc = isect(o, d, uRc, uCc);
    if (tc.x < tc.y) {
      if (tc.x > t0 && tc.x < t1) tc1 = tc.x;
      if (tc.y > t0 && tc.y < t1) { if (tc1 < 0.0) tc1 = tc.y; else tc2 = tc.y; }
    }
  }
  vec3 T = vec3(1.0), S = vec3(0.0);
  int N = uSteps;
  float L = t1 - t0;
  float kpow = uInside > 0.5 ? 2.0 : 1.0;
  float prevT = t0;
  for (int i = 0; i < 24; i++) {
    if (i >= N) break;
    float f1 = pow(float(i + 1) / float(N), kpow);
    float tb = t0 + L * f1;
    float dt = tb - prevT;
    float t = prevT + dt * 0.5;
    // облако внутри шага
    for (int k = 0; k < 2; k++) {
      float tc = k == 0 ? tc1 : tc2;
      if (tc > prevT && tc <= tb) {
        vec3 pc = o + d * tc;
        int oct = tc < 60.0 ? 10 : (tc < 250.0 ? 8 : (tc < 3000.0 ? 6 : 5));
        float a = cloudDen(pc, oct);
        if (a > 0.003) {
          vec3 n = normalize(toOb(pc));
          float rc = length(toOb(pc));
          float hc = rc - uR;
          float mus = dot(n, uSunP);
          vec3 tauc = (uBR + uBA) * uHR * exp(-hc / uHR) * chap(rc / uHR, mus) + uBM * 1.1 * uHM * exp(-hc / uHM) * chap(rc / uHM, mus);
          vec3 Tsc = exp(-tauc);
          float below = length(toOb(o)) < rc ? 1.0 : 0.0;
          float lit = below > 0.5 ? (0.25 + 0.75 * (1.0 - a)) * smoothstep(-0.15, 0.3, mus) : (0.15 + 0.85 * max(mus + 0.1, 0.0));
          vec3 cr = uCCol * Tsc * lit * 0.15 + uCCol * (0.004 + uMsF * 0.035) * smoothstep(-0.25, 0.15, mus);
          S += T * cr * a;
          T *= 1.0 - a;
        }
      }
    }
    vec3 p = o + d * t;
    vec3 pb = toOb(p);
    float r = length(pb);
    float h = max(r - uR, 0.0);
    float rhoR = exp(-h / uHR), rhoM = exp(-h / uHM);
    float mus = dot(pb / r, uSunP);
    vec3 tauS = (uBR + uBA) * uHR * rhoR * chap(r / uHR, mus) + uBM * 1.1 * uHM * rhoM * chap(r / uHM, mus);
    vec3 Ts = exp(-tauS);
    vec3 ext = (uBR + uBA) * rhoR + uBM * 1.1 * rhoM;
    vec3 Tstep = exp(-ext * dt);
    vec3 sc = (uBR * rhoR * phR + uBM * rhoM * phM) * Ts;
    // грубая оценка многократного рассеяния: изотропная добавка цвета неба
    float muM = max(mus, 0.3);
    vec3 Tms = exp(-((uBR + uBA) * uHR * rhoR * chap(r / uHR, muM) + uBM * 1.1 * uHM * rhoM * chap(r / uHM, muM)));
    sc += (uBR * rhoR + uBM * rhoM) * Tms * uMsF * (0.16 * smoothstep(-0.25, 0.15, mus));
    S += T * sc * (1.0 - Tstep) / max(ext, vec3(1e-9));
    T *= Tstep;
    prevT = tb;
  }
  // тени облаков на поверхности
  if (uCloudOn > 0.5 && tS < 1e29 && tS <= t1 + 1.0) {
    vec3 pg = o + d * tS;
    vec2 tcs = isect(pg, uSunP, uRc, dot(toOb(pg), toOb(pg)) - uRc * uRc);
    if (tcs.y > 0.0) {
      float a = cloudDen(pg + uSunP * tcs.y, 4);
      scene *= 1.0 - a * 0.75;
    }
  }
  vec3 col = scene * T + S * uSunI;
  fragColor = vec4(col, 1.0);
}`;

export class AtmospherePass extends FullscreenPass {
  constructor() {
    super(FRAG, {
      tScene: { value: null }, tDepth: { value: null }, uInvProj: { value: new THREE.Matrix4() }, uViewToPlanet: { value: new THREE.Matrix3() }, uLogFar: { value: 1 },
      uCamP: { value: new THREE.Vector3() }, uCg: { value: 0 }, uCa: { value: 0 }, uCc: { value: 0 }, uR: { value: 1 }, uRa: { value: 1 }, uRc: { value: 1 }, uFlat: { value: 0 },
      uSunP: { value: new THREE.Vector3(1, 0, 0) }, uSunI: { value: new THREE.Vector3(1, 1, 1) },
      uBR: { value: new THREE.Vector3() }, uBM: { value: new THREE.Vector3() }, uBA: { value: new THREE.Vector3() }, uHR: { value: 8 }, uHM: { value: 1.2 }, uG: { value: 0.76 }, uMsF: { value: new THREE.Vector3() },
      uSteps: { value: 12 }, uInside: { value: 0 },
      uCloudOn: { value: 0 }, uCov: { value: 0.5 }, uCCol: { value: new THREE.Vector3(1, 1, 1) }, uCOp: { value: 1 }, uCScale: { value: 5 }, uCRot: { value: 0 }, uCBands: { value: 0 }, uCSeed: { value: 0 },
    });
  }
  // a: {camP (м, система тела), viewToPlanet (Matrix3), R, atmo, clouds, sunP, sunI, flat, time, steps}
  setup(a) {
    const u = this.uniforms;
    const km = 0.001;
    const R = a.R * km, Ra = (a.R + a.atmo.top) * km;
    const f = a.flat || 0;
    const cx = a.camP.x * km, cy = a.camP.y * km, cz = a.camP.z * km;
    u.uCamP.value.set(cx, cy, cz);
    // |p'|² - r² в двойной точности (p' — масштабированная по y позиция)
    const yy = cy / (1 - f);
    const p2 = cx * cx + yy * yy + cz * cz;
    // для точности у поверхности: (|p'|-R)(|p'|+R)
    const pl = Math.sqrt(p2);
    u.uCg.value = (pl - R) * (pl + R);
    u.uCa.value = (pl - Ra) * (pl + Ra);
    u.uR.value = R; u.uRa.value = Ra; u.uFlat.value = f;
    u.uViewToPlanet.value.copy(a.viewToPlanet);
    u.uSunP.value.copy(a.sunP);
    u.uSunI.value.copy(a.sunI);
    const at = a.atmo;
    u.uBR.value.set(at.rayleigh[0] / km, at.rayleigh[1] / km, at.rayleigh[2] / km);
    u.uBM.value.set(at.mie[0] / km, at.mie[1] / km, at.mie[2] / km);
    const ab = at.absorb || [0, 0, 0];
    u.uBA.value.set(ab[0] / km, ab[1] / km, ab[2] / km);
    const mH = at.mieH || 1200;
    u.uMsF.value.set(1 - Math.exp(-(at.rayleigh[0] * at.H + at.mie[0] * mH)), 1 - Math.exp(-(at.rayleigh[1] * at.H + at.mie[1] * mH)), 1 - Math.exp(-(at.rayleigh[2] * at.H + at.mie[2] * mH)));
    u.uHR.value = at.H * km; u.uHM.value = (at.mieH || 1200) * km; u.uG.value = at.g ?? 0.76;
    u.uSteps.value = a.steps;
    u.uInside.value = pl < Ra ? 1 : 0;
    const c = a.clouds;
    if (c && a.cloudsEnabled) {
      const Rc = (a.R + c.alt) * km;
      u.uCloudOn.value = 1; u.uRc.value = Rc; u.uCc.value = (pl - Rc) * (pl + Rc);
      u.uCov.value = c.coverage; u.uCCol.value.set(c.color[0], c.color[1], c.color[2]); u.uCOp.value = c.opacity ?? 1;
      u.uCScale.value = c.scale || 5; u.uCRot.value = (a.time * (c.speed || 1e-5)) % (Math.PI * 2); u.uCBands.value = c.bands || 0; u.uCSeed.value = (c.seed || 0) % 100;
    } else u.uCloudOn.value = 0;
  }
}
