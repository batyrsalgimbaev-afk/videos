// Квадродерево LOD для кубосферы планеты
import * as THREE from 'three';
import { cubeDir, dirToFace, buildIndices } from './chunk.js';
import { createTerrainMaterial } from './material.js';

const idxCache = new Map();
function getIndex(N, flip) {
  const k = N * 2 + (flip ? 1 : 0);
  if (!idxCache.has(k)) idxCache.set(k, new THREE.BufferAttribute(buildIndices(N, flip), 1));
  return idxCache.get(k);
}

class Node {
  constructor(lod, face, level, ix, iy) {
    this.lod = lod; this.face = face; this.level = level; this.ix = ix; this.iy = iy;
    this.children = null; this.mesh = null; this.state = 0; this.lastUsed = 0;
    const n = 1 << level, size = 2 / n;
    this.u0 = -1 + ix * size; this.v0 = -1 + iy * size; this.size = size;
    const d = cubeDir(face, this.u0 + size / 2, this.v0 + size / 2, [0, 0, 0]);
    this.dir = d;
    this.edge = lod.R * (Math.PI / 2) / n;
    this.ang = (Math.PI / 2) / n * 0.75 + 0.02 / n;
    this.hmin = -lod.amp; this.hmax = lod.amp;
    this.hgrid = null;
  }
}

export class TerrainLOD {
  constructor(body, pool, opts = {}) {
    this.body = body;
    this.pool = pool;
    this.R = body.radius;
    const s = body.surf;
    // запас по высоте для отсечения: рельеф + кратеры + неправильная форма малых тел
    this.amp = s.amp * 1.3 + (s.craters || 0) * 0.02 * body.radius + (body.radius < 3.2e5 ? body.radius * 0.3 * (1 - body.radius / 3.2e5) : 0);
    this.params = { key: body.id + ':' + (s.seed || body.seed), R: body.radius, preset: s.preset, amp: s.amp, sea: !!s.sea, craters: s.craters || 0, seed: s.seed || body.seed, palette: s.palette, lifeHue: s.lifeHue, tempK: s.tempK, seaBias: s.seaBias };
    this.N = opts.N || 32;
    this.group = new THREE.Group();
    this.material = createTerrainMaterial(body);
    this.roots = [];
    for (let f = 0; f < 6; f++) this.roots.push(new Node(this, f, 0, 0, 0));
    // максимальный уровень: шаг сетки ~0.7 м
    this.maxLevel = Math.min(24, Math.max(0, Math.floor(Math.log2(this.R * Math.PI / 2 / this.N / 0.7))));
    this.frame = 0;
    this.visible = [];
    this.loaded = 0;
    this.maxChunks = opts.maxChunks || 600;
    this.lodFactor = opts.lodFactor || 1.0;
    this.disposed = false;
    this._fc = { face: 0, u: 0, v: 0 };
  }
  setQuality(N, lodFactor, maxChunks) {
    if (N !== this.N) { this.N = N; this.clear(); }
    this.lodFactor = lodFactor; this.maxChunks = maxChunks;
  }
  clear() {
    const rec = (n) => { this._drop(n); if (n.children) n.children.forEach(rec); n.children = null; };
    this.roots.forEach(rec);
  }
  _drop(n) {
    if (n.mesh) { this.group.remove(n.mesh); n.mesh.geometry.dispose(); n.mesh = null; this.loaded--; }
    n.state = 0; n.hgrid = null;
  }
  // cam — позиция камеры в системе тела (м), px — пикселей на радиан
  update(cam, px) {
    if (this.disposed) return;
    this.frame++;
    const D = Math.hypot(cam.x, cam.y, cam.z);
    this.cam = { x: cam.x, y: cam.y, z: cam.z }; this.camD = D;
    this.cdx = cam.x / D; this.cdy = cam.y / D; this.cdz = cam.z / D;
    const Rmin = this.R - this.amp, Rmax = this.R + this.amp;
    this.horizon = D > Rmin ? Math.acos(Math.min(1, Rmin / D)) + Math.acos(Math.min(1, Rmin / Rmax)) : Math.PI;
    // пиксельный критерий: делим, когда треугольник крупнее ~10/lodFactor пикселей
    this.k = Math.max(300, px) * this.lodFactor / (this.N * 10);
    const prev = this.visible;
    this.visible = [];
    for (const r of this.roots) this._select(r);
    for (const m of prev) m.visible = false;
    for (const m of this.visible) m.visible = true;
    if (this.frame % 30 === 0 || this.loaded > this.maxChunks) this._sweep();
  }
  _culled(n) {
    const c = n.dir[0] * this.cdx + n.dir[1] * this.cdy + n.dir[2] * this.cdz;
    const a = Math.acos(Math.max(-1, Math.min(1, c)));
    return a - n.ang > this.horizon;
  }
  _dist(n) {
    const r = this.R + (n.hmin + n.hmax) * 0.5;
    const x = n.dir[0] * r - this.cam.x, y = n.dir[1] * r - this.cam.y, z = n.dir[2] * r - this.cam.z;
    return Math.max(0, Math.sqrt(x * x + y * y + z * z) - n.edge * 0.71 - (n.hmax - n.hmin) * 0.5);
  }
  _select(n) {
    n.lastUsed = this.frame;
    if (n.level > 0 && this._culled(n)) return;
    const d = this._dist(n);
    const split = n.level < this.maxLevel && d < this.k * n.edge;
    if (split) {
      if (!n.children) {
        const L = n.level + 1, x = n.ix * 2, y = n.iy * 2;
        n.children = [new Node(this, n.face, L, x, y), new Node(this, n.face, L, x + 1, y), new Node(this, n.face, L, x, y + 1), new Node(this, n.face, L, x + 1, y + 1)];
      }
      let ready = true;
      for (const c of n.children) {
        c.lastUsed = this.frame;
        if (!c.mesh && !this._culled(c)) { ready = false; this._request(c, d); }
      }
      if (ready || !n.mesh) {
        if (ready) { for (const c of n.children) this._select(c); return; }
      }
    }
    if (n.mesh) this.visible.push(n.mesh);
    else this._request(n, d);
  }
  _request(n, d) {
    if (n.state !== 0) return;
    n.state = 1;
    // важнее всего крупные и близкие к камере чанки (d/edge мало), при равенстве — грубые
    const pr = Math.min(d / n.edge, 40) + n.level * 0.03;
    this.pool.submit({ type: 'chunk', params: this.params, face: n.face, level: n.level, ix: n.ix, iy: n.iy, N: this.N }, pr, (res) => this._onChunk(n, res.r), () => {
      const ok = !this.disposed && n.lastUsed >= this.frame - 3;
      if (!ok) n.state = 0;
      return ok;
    });
  }
  _onChunk(n, r) {
    if (this.disposed || n.state !== 1) return;
    if (r.pos.length !== ((this.N + 1) ** 2 + 4 * this.N) * 3) { n.state = 0; return; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(r.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(r.nor, 3));
    g.setAttribute('tcol', new THREE.BufferAttribute(r.col, 4, true));
    g.setAttribute('taux', new THREE.BufferAttribute(r.aux, 2, true));
    g.setAttribute('dpos', new THREE.BufferAttribute(r.dpos, 3));
    g.setIndex(getIndex(this.N, r.flip));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), r.radius);
    const m = new THREE.Mesh(g, this.material);
    m.position.set(r.center[0], r.center[1], r.center[2]);
    m.visible = false;
    m.renderOrder = 0;
    this.group.add(m);
    n.mesh = m; n.state = 2; n.hgrid = r.hgrid; n.hmin = r.hmin; n.hmax = r.hmax;
    this.loaded++;
  }
  _sweep() {
    const old = this.frame - (this.loaded > this.maxChunks ? 10 : 90);
    const rec = (n) => {
      if (n.children) {
        for (const c of n.children) rec(c);
        if (n.children.every((c) => !c.mesh && !c.children && c.lastUsed < old && c.state !== 1)) n.children = null;
      }
      if (n.level > 0 && n.lastUsed < old && n.mesh) this._drop(n);
    };
    this.roots.forEach(rec);
  }
  get ready() { return this.roots.every((r) => r.mesh); }
  // высота рельефа (м) по направлению в системе тела — по самому детальному загруженному чанку
  heightAt(x, y, z) {
    const l = Math.hypot(x, y, z); x /= l; y /= l; z /= l;
    const f = dirToFace(x, y, z, this._fc);
    let n = this.roots[f.face];
    if (!n.hgrid) return 0;
    for (;;) {
      if (!n.children) break;
      const cu = (f.u - n.u0) / n.size >= 0.5 ? 1 : 0, cv = (f.v - n.v0) / n.size >= 0.5 ? 1 : 0;
      const c = n.children[cv * 2 + cu];
      if (!c || !c.hgrid) break;
      n = c;
    }
    const N = this.N;
    const fu = Math.min(N - 1e-6, Math.max(0, (f.u - n.u0) / n.size * N)), fv = Math.min(N - 1e-6, Math.max(0, (f.v - n.v0) / n.size * N));
    const i = Math.floor(fu), j = Math.floor(fv), a = fu - i, b = fv - j;
    const H = n.hgrid, W = N + 1;
    const h00 = H[j * W + i], h10 = H[j * W + i + 1], h01 = H[(j + 1) * W + i], h11 = H[(j + 1) * W + i + 1];
    return (h00 * (1 - a) + h10 * a) * (1 - b) + (h01 * (1 - a) + h11 * a) * b;
  }
  dispose() {
    this.disposed = true;
    this.clear();
    this.material.dispose();
  }
}
