// Отображение галактик из частиц: изнутри — в кубическую карту фона (с разбивкой по кадрам), снаружи — напрямую.
import * as THREE from 'three';

const PVERT = /* glsl */`
in vec4 pc; // r g b lum
in float psize;
uniform vec3 uCam;      // камера в локальных св. годах галактики
uniform float uPx;      // пикселей на радиан
uniform float uK;       // яркость
uniform float uFade;    // расстояние затухания близких частиц
uniform float uMode;    // 0 точки, 1 свечение, 2 пыль
uniform float uScale;   // масштаб (для прямого режима)
out vec3 vCol; out float vA;
void main() {
  vec3 rel = position - uCam;
  float d = max(length(rel), 1e-3);
  float sizePx = psize / d * uPx;
  float sp = max(sizePx, 1.5);
  float I = pc.a * uK * uPx * uPx / (d * d * sp * sp);
  float fade = uMode < 0.5 ? smoothstep(uFade * 0.4, uFade, d) : smoothstep(psize * 0.6, psize * 2.0, d);
  I *= fade;
  vCol = pc.rgb;
  vA = uMode > 1.5 ? clamp(pc.a * 0.55 * fade * min(1.0, sizePx / 4.0), 0.0, 0.85) : I;
  vec4 mv = modelViewMatrix * vec4(rel * uScale, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (uMode < 1.5 && I < 0.0005) ? 0.0 : min(sp, 512.0);
}`;
const PFRAG = /* glsl */`
precision highp float;
uniform float uMode;
in vec3 vCol; in float vA; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  if (uMode < 0.5) {
    float f = exp(-r2 * 4.0);
    fragColor = vec4(vCol * vA * f * 2.2, 1.0);
  } else if (uMode < 1.5) {
    float f = exp(-r2 * 3.0) * (1.0 - r2);
    fragColor = vec4(vCol * vA * f * 2.0, 1.0);
  } else {
    float f = (1.0 - r2) * (1.0 - r2);
    fragColor = vec4(0.0, 0.0, 0.0, vA * f);
  }
}`;

function makeMat(mode) {
  const blending = mode === 2 ? THREE.CustomBlending : THREE.AdditiveBlending;
  const m = new THREE.ShaderMaterial({
    vertexShader: PVERT, fragmentShader: PFRAG, glslVersion: THREE.GLSL3,
    uniforms: { uCam: { value: new THREE.Vector3() }, uPx: { value: 300 }, uK: { value: 1 }, uFade: { value: 800 }, uMode: { value: mode }, uScale: { value: 1 } },
    blending, depthTest: false, depthWrite: false, transparent: true,
  });
  if (mode === 2) { m.blendSrc = THREE.ZeroFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.blendEquation = THREE.AddEquation; }
  return m;
}

export class GalaxyParticles {
  constructor(gal, data) {
    this.gal = gal;
    this.group = new THREE.Group();
    this.mats = [];
    const add = (arr, mode, order) => {
      if (!arr || arr.length === 0) return;
      const n = arr.length / 8;
      const pos = new Float32Array(n * 3), pc = new Float32Array(n * 4), ps = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = arr[i * 8]; pos[i * 3 + 1] = arr[i * 8 + 1]; pos[i * 3 + 2] = arr[i * 8 + 2];
        ps[i] = arr[i * 8 + 3];
        pc[i * 4] = arr[i * 8 + 4]; pc[i * 4 + 1] = arr[i * 8 + 5]; pc[i * 4 + 2] = arr[i * 8 + 6]; pc[i * 4 + 3] = arr[i * 8 + 7];
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('pc', new THREE.BufferAttribute(pc, 4));
      g.setAttribute('psize', new THREE.BufferAttribute(ps, 1));
      const mat = makeMat(mode);
      const pts = new THREE.Points(g, mat);
      pts.frustumCulled = false;
      pts.renderOrder = order;
      this.group.add(pts);
      this.mats.push(mat);
    };
    add(data.glow, 1, -90);
    add(data.dust, 2, -89);
    add(data.stars, 0, -88);
    // ориентация галактики в мире
    const r = gal.rot;
    const m = new THREE.Matrix4().set(r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, 0, 1);
    this.group.quaternion.setFromRotationMatrix(m);
    this.group.matrixAutoUpdate = true;
  }
  setUniforms(camLocal, px, k, fade, scale = 1) {
    for (const m of this.mats) {
      const u = m.uniforms;
      u.uCam.value.set(camLocal.x, camLocal.y, camLocal.z);
      u.uPx.value = px; u.uK.value = k * (u.uMode.value === 1 ? 0.5 : 1); u.uFade.value = fade; u.uScale.value = scale;
    }
  }
  dispose() {
    this.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    for (const m of this.mats) m.dispose();
  }
}

// Фон: кубическая карта с отрисовкой галактики из текущей точки
export class SkyCube {
  constructor(size, type) {
    this.size = size;
    const opts = { type, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.rts = [new THREE.WebGLCubeRenderTarget(size, opts), new THREE.WebGLCubeRenderTarget(size, opts)];
    this.front = 0;
    this.scene = new THREE.Scene();
    this.cams = [];
    // соглашения как у THREE.CubeCamera (WebGL)
    const dirs = [[1, 0, 0, 0, 1, 0], [-1, 0, 0, 0, 1, 0], [0, 1, 0, 0, 0, -1], [0, -1, 0, 0, 0, 1], [0, 0, 1, 0, 1, 0], [0, 0, -1, 0, 1, 0]];
    for (const d of dirs) {
      const c = new THREE.PerspectiveCamera(-90, 1, 0.1, 1e12);
      c.up.set(d[3], d[4], d[5]);
      c.lookAt(d[0], d[1], d[2]);
      c.updateMatrixWorld(true);
      this.cams.push(c);
    }
    this.face = 6; // 6 = нет обновления
    this.pending = false;
    this.content = null;
    this.ready = false;
  }
  get texture() { return this.rts[this.front].texture; }
  setContent(particles) {
    if (this.content) this.scene.remove(this.content.group);
    this.content = particles;
    if (particles) this.scene.add(particles.group);
  }
  request() { this.pending = true; }
  // отрисовать 1–6 граней за кадр
  step(renderer, facesPerFrame, onBeforeFace) {
    if (this.face >= 6) {
      if (!this.pending) return false;
      this.pending = false; this.face = 0;
    }
    const back = this.rts[1 - this.front];
    const prevAuto = renderer.autoClear;
    renderer.autoClear = true;
    for (let k = 0; k < facesPerFrame && this.face < 6; k++, this.face++) {
      if (onBeforeFace) onBeforeFace(this.face);
      renderer.setRenderTarget(back, this.face);
      renderer.setClearColor(0x000000, 1);
      renderer.clear(true, false, false);
      if (this.content) renderer.render(this.scene, this.cams[this.face]);
    }
    renderer.autoClear = prevAuto;
    if (this.face >= 6) { this.front = 1 - this.front; this.ready = true; return true; }
    return false;
  }
}
