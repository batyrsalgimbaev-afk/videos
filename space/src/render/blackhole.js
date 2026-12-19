// Чёрная дыра: гравитационное линзирование (интегрирование нулевых геодезических Шварцшильда)
// и тонкий аккреционный диск с доплеровским усилением и гравитационным красным смещением.
// Все длины в шейдере — в радиусах Шварцшильда (Rs = 1).
import * as THREE from 'three';
import { FullscreenPass } from './post.js';
import { BLACKBODY, NOISE } from './glsl.js';

const FRAG = /* glsl */`
precision highp float;
uniform sampler2D tScene; uniform sampler2D tDepth; uniform samplerCube tSky;
uniform mat4 uInvProj; uniform mat4 uProj; uniform mat3 uCamRot; uniform float uLogFar;
uniform vec3 uBH; uniform float uRs; uniform float uRmax;
uniform float uDiskOn; uniform vec3 uDiskN; uniform vec3 uDiskX; uniform float uDiskIn; uniform float uDiskOut;
uniform float uDiskT; uniform float uDiskI; uniform float uSpin; uniform float uTime;
uniform int uSteps; uniform float uSkyOn; uniform float uSkyI;
in vec2 vUv; out vec4 fragColor;
${NOISE}
${BLACKBODY}

// фон в направлении d (вид): из экранного буфера, если попадает в кадр, иначе из кубической карты
vec3 background(vec3 d) {
  if (d.z < -1e-4) {
    vec4 c = uProj * vec4(d, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x > 0.002 && uv.x < 0.998 && uv.y > 0.002 && uv.y < 0.998) {
      // не берём пиксели, закрытые самой дырой (там уже чёрное)
      return texture(tScene, uv).rgb;
    }
  }
  return uSkyOn > 0.5 ? texture(tSky, normalize(uCamRot * d)).rgb * uSkyI : vec3(0.0);
}

// излучение диска в точке q (система дыры), v — направление луча (от камеры)
vec4 diskAt(vec3 q, vec3 v) {
  float r = length(q);
  if (r < uDiskIn || r > uDiskOut) return vec4(0.0);
  // температурный профиль тонкого диска
  float x = uDiskIn / r;
  float prof = pow(x, 0.75) * pow(max(1.0 - sqrt(x), 0.0), 0.25) * 2.2;
  // скорость вращения (доли c) и доплер
  vec3 tang = normalize(cross(uDiskN, q)) * uSpin;
  float beta = clamp(sqrt(0.5 / max(r - 1.0, 0.05)), 0.0, 0.95);
  float gam = 1.0 / sqrt(1.0 - beta * beta);
  float D = 1.0 / (gam * (1.0 + beta * dot(tang, v)));
  float g = D * sqrt(max(1.0 - 1.0 / r, 0.0));
  // узор: спиральные волокна, вращающиеся с кеплеровской скоростью
  float ang = atan(dot(q, cross(uDiskN, uDiskX)), dot(q, uDiskX));
  float om = beta / r * 0.9;
  float ph = ang - om * uTime * uSpin * 6.0;
  vec3 np = vec3(log(r) * 11.0, cos(ph) * 3.0, sin(ph) * 3.0);
  float n = fbm3(np, 4) * 1.1 + 0.5;
  float rings = 0.75 + 0.25 * sin(log(r) * 40.0 + n * 3.0);
  float edge = smoothstep(uDiskIn, uDiskIn * 1.12, r) * smoothstep(uDiskOut, uDiskOut * 0.45, r);
  float dens = clamp(n * rings, 0.0, 1.5) * edge;
  float T = uDiskT * prof * g;
  vec3 col = blackbody(T) * pow(max(g, 0.0), 4.0) * prof * prof * dens * uDiskI;
  float a = clamp(dens * 0.75 * (0.4 + 0.6 * prof), 0.0, 0.9);
  return vec4(col, a);
}

void main() {
  vec3 scene = texture(tScene, vUv).rgb;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
  vec3 dv = vp.xyz / vp.w;
  vec3 dir = normalize(dv);
  vec3 C = uBH;                  // центр дыры относительно камеры (вид, в Rs)
  float camR = length(C);
  float tc = dot(C, dir);
  vec3 cp = dir * tc - C;        // от центра к ближайшей точке луча
  float b = length(cp);
  // объект перед дырой — не трогаем
  float dep = texture(tDepth, vUv).x;
  if (dep < 0.9999999) {
    float w = (exp2(dep * uLogFar) - 1.0) / uRs;
    float dist = w / max(-dir.z, 1e-6);
    if (dist < camR - uDiskOut * 1.2) { fragColor = vec4(scene, 1.0); return; }
  }
  float Rm = uRmax;
  if (b > Rm || (tc < 0.0 && camR > Rm)) {
    // слабое поле: отклонение на угол (1+cosθ)·Rs/b
    float cth = clamp(dot(dir, C / camR), -1.0, 1.0);
    float alpha = (1.0 + cth) / max(b, 1e-3);
    if (alpha < 2e-4) { fragColor = vec4(scene, 1.0); return; }
    vec3 toB = -cp / b;
    vec3 d2 = normalize(dir * cos(alpha) + toB * sin(alpha));
    fragColor = vec4(background(d2), 1.0);
    return;
  }
  // сильное поле: интегрируем луч
  vec3 p = -C;
  if (camR > Rm) p = dir * (tc - sqrt(max(Rm * Rm - b * b, 0.0))) - C;
  vec3 v = dir;
  vec3 hv = cross(p, v);
  float h2 = dot(hv, hv);
  vec3 acc = vec3(0.0);
  float T = 1.0;
  bool captured = false;
  for (int i = 0; i < 400; i++) {
    if (i >= uSteps) break;
    float r = length(p);
    if (r < 1.0) { captured = true; break; }
    if (r > Rm * 1.01 && dot(p, v) > 0.0) break;
    float dt = clamp(0.12 * (r - 0.6), 0.015, 4.0);
    // RK2 (средняя точка)
    vec3 a1 = -1.5 * h2 * p / pow(r, 5.0);
    vec3 pm = p + v * dt * 0.5;
    vec3 vm = v + a1 * dt * 0.5;
    float rm = length(pm);
    vec3 a2 = -1.5 * h2 * pm / pow(rm, 5.0);
    vec3 pn = p + vm * dt;
    vec3 vn = normalize(v + a2 * dt);
    // пересечение плоскости диска
    if (uDiskOn > 0.5) {
      float s0 = dot(p, uDiskN), s1 = dot(pn, uDiskN);
      if (s0 * s1 < 0.0) {
        vec3 q = mix(p, pn, s0 / (s0 - s1));
        vec4 e = diskAt(q, vn);
        acc += T * e.rgb;
        T *= 1.0 - e.a;
        if (T < 0.02) break;
      }
    }
    p = pn; v = vn;
  }
  vec3 bg = captured ? vec3(0.0) : background(v);
  fragColor = vec4(acc + T * bg, 1.0);
}`;

export class BlackHolePass {
  constructor() {
    this.pass = new FullscreenPass(FRAG, {
      tScene: { value: null }, tDepth: { value: null }, tSky: { value: null },
      uInvProj: { value: new THREE.Matrix4() }, uProj: { value: new THREE.Matrix4() }, uCamRot: { value: new THREE.Matrix3() }, uLogFar: { value: 1 },
      uBH: { value: new THREE.Vector3() }, uRs: { value: 1 }, uRmax: { value: 40 },
      uDiskOn: { value: 0 }, uDiskN: { value: new THREE.Vector3(0, 1, 0) }, uDiskX: { value: new THREE.Vector3(1, 0, 0) }, uDiskIn: { value: 3 }, uDiskOut: { value: 20 },
      uDiskT: { value: 9000 }, uDiskI: { value: 1 }, uSpin: { value: 1 }, uTime: { value: 0 },
      uSteps: { value: 90 }, uSkyOn: { value: 0 }, uSkyI: { value: 1 },
    });
    this.active = false;
  }
  get uniforms() { return this.pass.uniforms; }
  render(renderer, src, dst, depthTex, cam) {
    const u = this.pass.uniforms;
    u.tScene.value = src.texture;
    u.tDepth.value = depthTex;
    u.uInvProj.value.copy(cam.projectionMatrixInverse);
    u.uProj.value.copy(cam.projectionMatrix);
    u.uCamRot.value.setFromMatrix4(cam.matrixWorld);
    u.uLogFar.value = Math.log2(cam.far + 1);
    this.pass.render(renderer, dst);
  }
}
