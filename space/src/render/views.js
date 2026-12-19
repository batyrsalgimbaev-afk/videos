// Визуальные представления тел текущей системы
import * as THREE from 'three';
import { TerrainLOD } from './terrain/quadtree.js';
import { createGasMaterial, createRingMaterial, makeRingTexture, createStarMaterial, createGlow } from './bodymats.js';
import { LOGDEPTH_V_PARS, LOGDEPTH_V, LOGDEPTH_F_PARS, LOGDEPTH_F, FARSAFE_V } from './glsl.js';

const _m4 = new THREE.Matrix4();
export function orientQuat(body, q) {
  const o = body.orient;
  _m4.set(o[0], o[1], o[2], 0, o[3], o[4], o[5], 0, o[6], o[7], o[8], 0, 0, 0, 0, 1);
  return q.setFromRotationMatrix(_m4);
}

export class StarView {
  constructor(body) {
    this.body = body;
    this.group = new THREE.Group();
    const geo = new THREE.SphereGeometry(1, 64, 32);
    this.mat = createStarMaterial(body);
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.scale.setScalar(body.radius);
    this.group.add(this.mesh);
    this.glow = createGlow(body.star.color);
    this.group.add(this.glow);
  }
  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); this.glow.material.dispose(); }
}

export class TerrainView {
  constructor(body, pool, q) {
    this.body = body;
    this.lod = new TerrainLOD(body, pool, { N: q.terrainN, lodFactor: q.lodFactor, maxChunks: q.maxChunks });
    this.group = this.lod.group;
    this.mat = this.lod.material;
    this.flat = 0;
  }
  dispose() { this.lod.dispose(); }
}

export class GasView {
  constructor(body) {
    this.body = body;
    this.group = new THREE.Group();
    this.ringTex = body.rings ? makeRingTexture(body.rings, body.radius) : null;
    this.mat = createGasMaterial(body, this.ringTex);
    this.flat = this.mat.uniforms.uFlat.value;
    const geo = new THREE.SphereGeometry(1, 128, 80);
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.scale.set(body.radius, body.radius * (1 - this.flat), body.radius);
    this.group.add(this.mesh);
    if (body.rings) {
      this.mat.uniforms.uRing.value.set(body.rings.inner / body.radius, body.rings.outer / body.radius);
      this.ring = makeRing(body, this.ringTex, this.flat);
      this.group.add(this.ring);
    }
  }
  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); if (this.ring) { this.ring.geometry.dispose(); this.ring.material.dispose(); this.ringTex.dispose(); } }
}

export function makeRing(body, tex, flat) {
  const r = body.rings;
  const geo = new THREE.RingGeometry(r.inner, r.outer, 256, 4);
  geo.rotateX(-Math.PI / 2);
  const mat = createRingMaterial(tex, r.inner, r.outer, body.radius, flat);
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = 5;
  m.frustumCulled = false;
  return m;
}

// ---------- Орбиты
const ORB_V = /* glsl */`
${LOGDEPTH_V_PARS}
uniform vec3 uBody; uniform float uFadeR;
out float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float db = length(position - uBody);
  vA = smoothstep(uFadeR * 0.2, uFadeR, db);
  ${FARSAFE_V}
}`;
const ORB_F = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
uniform vec3 uCol; uniform float uAlpha; in float vA; out vec4 fragColor;
void main() { fragColor = vec4(uCol * uAlpha * vA, 1.0); ${LOGDEPTH_F} }`;

export class OrbitLine {
  constructor(body, color) {
    this.body = body;
    this.n = 360;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.n * 3);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: ORB_V, fragmentShader: ORB_F, glslVersion: THREE.GLSL3,
      uniforms: { uCol: { value: new THREE.Color(color) }, uAlpha: { value: 0.5 }, uBody: { value: new THREE.Vector3() }, uFadeR: { value: 1 } },
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    this.line = new THREE.LineLoop(this.geo, this.mat);
    this.line.frustumCulled = false;
    this.line.renderOrder = 3;
    this.lastT = -Infinity;
  }
  rebuild(t) {
    const o = this.body.orbit;
    const tmp = { x: 0, y: 0, z: 0 };
    // точки по эксцентрической аномалии
    const e = o.e;
    const dt0 = t - o.epoch;
    const M = o.M0 + 2 * Math.PI * dt0 / o.period;
    for (let k = 0; k < this.n; k++) {
      const E = (k / this.n) * Math.PI * 2;
      const Mk = E - e * Math.sin(E);
      let dM = Mk - M; dM = ((dM % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      o.position(t + dM / (2 * Math.PI) * o.period, tmp);
      this.pos[k * 3] = tmp.x; this.pos[k * 3 + 1] = tmp.y; this.pos[k * 3 + 2] = tmp.z;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.lastT = t;
  }
  dispose() { this.geo.dispose(); this.mat.dispose(); }
}

// ---------- Точки далёких тел
const DOT_V = /* glsl */`
${LOGDEPTH_V_PARS}
in vec3 dcol; in float dI;
out vec3 vC; out float vI;
void main() {
  vC = dcol; vI = dI;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  ${FARSAFE_V}
  gl_PointSize = dI > 0.0005 ? clamp(2.5 + log2(max(dI, 1.0)) * 1.5, 2.5, 10.0) : 0.0;
}`;
const DOT_F = /* glsl */`
precision highp float;
${LOGDEPTH_F_PARS}
in vec3 vC; in float vI; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0; float r2 = dot(p, p); if (r2 > 1.0) discard;
  float f = exp(-r2 * 4.0);
  fragColor = vec4(vC * min(vI, 6.0) * f * 1.4, 1.0);
  ${LOGDEPTH_F}
}`;
export class BodyDots {
  constructor(max = 128) {
    this.max = max;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.I = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute('dcol', new THREE.BufferAttribute(this.col, 3));
    this.geo.setAttribute('dI', new THREE.BufferAttribute(this.I, 1));
    this.mat = new THREE.ShaderMaterial({ vertexShader: DOT_V, fragmentShader: DOT_F, glslVersion: THREE.GLSL3, blending: THREE.AdditiveBlending, transparent: true, depthTest: true, depthWrite: false });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 20;
    this.n = 0;
  }
  begin() { this.n = 0; }
  // dx,dy,dz — положение тела относительно камеры (м), R — радиус: точка ставится на ближнюю к камере сторону тела
  add(dx, dy, dz, c, I, R = 0) {
    if (this.n >= this.max) return;
    const l = Math.hypot(dx, dy, dz) || 1;
    const k = this.n * 3;
    const s = Math.max(0.5, 1 - R * 1.01 / l);
    this.pos[k] = dx * s; this.pos[k + 1] = dy * s; this.pos[k + 2] = dz * s;
    this.col[k] = c[0]; this.col[k + 1] = c[1]; this.col[k + 2] = c[2];
    this.I[this.n] = I;
    this.n++;
  }
  end() {
    this.geo.setDrawRange(0, this.n);
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.dcol.needsUpdate = true; this.geo.attributes.dI.needsUpdate = true;
  }
}
