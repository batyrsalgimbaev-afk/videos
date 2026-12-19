// Далёкие галактики в фоне: точки для дальних и плоские изображения (из аналитической модели) для близких.
// Рисуются в кубическую карту неба. Координаты — мировые св. годы относительно камеры.
import * as THREE from 'three';

const PV = /* glsl */`
in float lum; in vec3 gcol; in float grad; in float qd;
uniform vec3 uCam; uniform float uPx; uniform float uK;
out vec3 vCol; out float vI;
void main() {
  vec3 rel = position - uCam;
  float d = max(length(rel), 1.0);
  float rpx = grad / d * uPx;
  float s = clamp(rpx * 2.0, 1.5, 12.0);
  // полный поток распределяем по площади пятна
  float I = lum / (d * d) * uK / (s * s) * 2.0;
  I *= 1.0 - qd;
  vCol = gcol; vI = I;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(rel / d * 1000.0, 1.0);
  gl_PointSize = I < 2e-4 ? 0.0 : s;
}`;
const PF = /* glsl */`
precision highp float;
in vec3 vCol; in float vI; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  fragColor = vec4(vCol * vI * exp(-r2 * 3.0) * 1.6, 1.0);
}`;

const QV = /* glsl */`
out vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const QF = /* glsl */`
precision highp float;
uniform sampler2D tImg; uniform float uI; uniform float uFade;
in vec2 vUv; out vec4 fragColor;
void main() {
  vec3 c = pow(texture(tImg, vUv).rgb, vec3(2.2));
  vec2 e = abs(vUv - 0.5) * 2.0;
  float edge = 1.0 - smoothstep(0.82, 1.0, max(e.x, e.y));
  fragColor = vec4(c * uI * uFade * edge, 1.0);
}`;

export class GalaxyImpostors {
  constructor(maxQuads = 14) {
    this.group = new THREE.Group();
    this.pmat = new THREE.ShaderMaterial({
      vertexShader: PV, fragmentShader: PF, glslVersion: THREE.GLSL3,
      uniforms: { uCam: { value: new THREE.Vector3() }, uPx: { value: 256 }, uK: { value: 1 } },
      blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true,
    });
    this.geo = new THREE.BufferGeometry();
    this.points = new THREE.Points(this.geo, this.pmat);
    this.points.frustumCulled = false;
    this.points.renderOrder = -95;
    this.group.add(this.points);
    this.list = [];
    this.origin = { x: 0, y: 0, z: 0 };
    this.quads = [];
    const plane = new THREE.PlaneGeometry(2, 2);
    for (let i = 0; i < maxQuads; i++) {
      const m = new THREE.ShaderMaterial({
        vertexShader: QV, fragmentShader: QF, glslVersion: THREE.GLSL3,
        uniforms: { tImg: { value: null }, uI: { value: 1 }, uFade: { value: 1 } },
        blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(plane, m);
      mesh.frustumCulled = false;
      mesh.renderOrder = -94;
      mesh.visible = false;
      this.group.add(mesh);
      this.quads.push({ mesh, mat: m, gal: null });
    }
    this.textures = new Map(); // id -> {tex, last}
  }
  // список галактик (описания) и точка отсчёта координат
  setList(list, origin) {
    this.list = list;
    this.origin = { x: origin.x, y: origin.y, z: origin.z };
    const n = list.length;
    const pos = new Float32Array(n * 3), lum = new Float32Array(n), col = new Float32Array(n * 3), rad = new Float32Array(n), qd = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const g = list[i];
      pos[i * 3] = g.x - origin.x; pos[i * 3 + 1] = g.y - origin.y; pos[i * 3 + 2] = g.z - origin.z;
      lum[i] = g.lum; rad[i] = g.radius;
      col[i * 3] = g.col[0]; col[i * 3 + 1] = g.col[1]; col[i * 3 + 2] = g.col[2];
    }
    this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.geo.setAttribute('lum', new THREE.BufferAttribute(lum, 1));
    this.geo.setAttribute('gcol', new THREE.BufferAttribute(col, 3));
    this.geo.setAttribute('grad', new THREE.BufferAttribute(rad, 1));
    this.qdAttr = new THREE.BufferAttribute(qd, 1);
    this.geo.setAttribute('qd', this.qdAttr);
    this.geo.setDrawRange(0, n);
    for (const q of this.quads) { q.gal = null; q.mesh.visible = false; }
  }
  hasTexture(id) { return this.textures.has(id); }
  addTexture(id, rgba, N) {
    const tex = new THREE.DataTexture(rgba, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    this.textures.set(id, { tex, last: performance.now() });
    if (this.textures.size > 40) {
      let oldK = null, oldT = Infinity;
      for (const [k, v] of this.textures) if (v.last < oldT && !this.quads.some((q) => q.gal && q.gal.id === k)) { oldT = v.last; oldK = k; }
      if (oldK) { this.textures.get(oldK).tex.dispose(); this.textures.delete(oldK); }
    }
  }
  // cam — мировые св. годы; возвращает галактики, которым нужна текстура
  update(cam, px, k, quadK, cur = null, curFade = 0) {
    const u = this.pmat.uniforms;
    u.uCam.value.set(cam.x - this.origin.x, cam.y - this.origin.y, cam.z - this.origin.z);
    u.uPx.value = px; u.uK.value = k;
    // крупные на небе — изображением
    const cand = [];
    for (let i = 0; i < this.list.length; i++) {
      const g = this.list[i];
      const d = Math.hypot(g.x - cam.x, g.y - cam.y, g.z - cam.z);
      const rpx = g.radius / d * px;
      if (rpx > 2.5) cand.push([rpx, i, d]);
    }
    cand.sort((a, b) => b[0] - a[0]);
    const want = [];
    // текущая галактика снаружи — тоже изображением (с плавным появлением)
    if (cur && curFade > 0.01) {
      const d = Math.hypot(cur.x - cam.x, cur.y - cam.y, cur.z - cam.z);
      cand.unshift([1e9, -1, d, cur, curFade]);
    }
    const qd = this.qdAttr ? this.qdAttr.array : null;
    if (qd) qd.fill(0);
    let qi = 0;
    for (const [rpx, i, d, cg, cf] of cand) {
      const g = cg || this.list[i];
      const t = this.textures.get(g.id);
      if (!t) { want.push(g); continue; }
      if (qi >= this.quads.length) break;
      t.last = performance.now();
      const q = this.quads[qi++];
      q.gal = g;
      q.mat.uniforms.tImg.value = t.tex;
      // плавный переход от точки к изображению
      const f = cg ? cf : Math.min(1, (rpx - 2.5) / 3);
      q.mat.uniforms.uFade.value = f;
      q.mat.uniforms.uI.value = quadK;
      if (qd && i >= 0) qd[i] = f;
      // положение: на расстоянии ≤ 1e6 по направлению, с сохранением углового размера
      const s = Math.min(1, 1e6 / d);
      const rx = (g.x - cam.x) * s, ry = (g.y - cam.y) * s, rz = (g.z - cam.z) * s;
      const m = q.mesh;
      m.position.set(rx, ry, rz);
      const L = g.radius * 1.3 * s;
      m.scale.set(L, L, L);
      const r = g.rot;
      if (g.type === 'elliptical') {
        // эллиптическая — к наблюдателю
        m.quaternion.setFromRotationMatrix(_m.lookAt(_a.set(rx, ry, rz), _b.set(0, 0, 0), _c.set(0, 1, 0)));
      } else {
        // плоскость диска: локальные x, z галактики
        _m.set(r[0], r[2], -r[1], 0, r[3], r[5], -r[4], 0, r[6], r[8], -r[7], 0, 0, 0, 0, 1);
        m.quaternion.setFromRotationMatrix(_m);
      }
      m.visible = true;
    }
    for (; qi < this.quads.length; qi++) { this.quads[qi].mesh.visible = false; this.quads[qi].gal = null; }
    if (this.qdAttr) this.qdAttr.needsUpdate = true;
    return want;
  }
}
const _m = new THREE.Matrix4(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
