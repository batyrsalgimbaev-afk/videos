// Небесные тела и звёздные системы
import { UPos } from '../core/upos.js';
import { poleFrame } from '../core/frames.js';
import { G } from '../core/const.js';

const TAU = Math.PI * 2;
let _idc = 0;

export class Body {
  constructor(d) {
    this.id = d.id || `b${++_idc}`;
    this.name = d.name;
    this.kind = d.kind;           // star | planet | moon | dwarf | whitedwarf | neutron | blackhole
    this.cls = d.cls || '';       // описательный класс
    this.mass = d.mass;
    this.radius = d.radius;
    this.orbit = d.orbit || null;
    this.parent = null;
    this.children = [];
    this.system = null;
    // вращение: период (с, <0 — ретроградное), полюс (мировой вектор), начальный угол
    const r = d.rot || {};
    this.rotPeriod = r.period || 86400;
    this.pole = r.pole || { x: 0, y: 1, z: 0 };
    this.W0 = r.W0 || 0;
    this.locked = !!r.locked;
    this.poleM = poleFrame(this.pole.x, this.pole.y, this.pole.z);
    this.star = d.star || null;   // {temp, lum, spec, color:[r,g,b]}
    this.surf = d.surf || null;   // параметры поверхности
    this.atmo = d.atmo || null;   // параметры атмосферы
    this.clouds = d.clouds || null;
    this.rings = d.rings || null;
    this.phys = d.phys || {};
    this.seed = d.seed >>> 0 || 1;
    this.rel = { x: 0, y: 0, z: 0 };    // положение относительно начала системы
    this.orient = new Array(9).fill(0); // матрица ориентации (столбцы — оси тела в мире)
    this.real = !!d.real;
  }
  add(child) { child.parent = this; this.children.push(child); return child; }
  get gravity() { return G * this.mass / (this.radius * this.radius); }
  get escapeV() { return Math.sqrt(2 * G * this.mass / this.radius); }
  hillRadius() {
    if (!this.parent || !this.orbit) return Infinity;
    return this.orbit.a * (1 - this.orbit.e) * Math.cbrt(this.mass / (3 * this.parent.mass));
  }
  // радиус «зоны влияния» для привязки камеры
  influence() {
    const h = this.hillRadius();
    return Math.min(isFinite(h) ? h * 0.6 : Infinity, this.radius * 80);
  }
  updateOrient(t) {
    let W;
    if (this.locked && this.parent) {
      // приливный захват: ось x смотрит на родителя
      const p = this.rel, q = this.parent.rel;
      const dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z;
      // проекция на экватор тела
      const m = this.poleM;
      const e1x = m[0], e1y = m[3], e1z = m[6], e3x = m[2], e3y = m[5], e3z = m[8];
      const a = dx * e1x + dy * e1y + dz * e1z, b = dx * e3x + dy * e3y + dz * e3z;
      W = Math.atan2(-b, a);
    } else {
      W = this.W0 + TAU * (t / this.rotPeriod);
      W = W % TAU;
    }
    const m = this.poleM;
    const c = Math.cos(W), s = Math.sin(W);
    // x_b = c*e1 - s*e3 (e2 = pole x e1 = -e3), y_b = pole, z_b = x_b x y_b
    const xb = [c * m[0] - s * m[2], c * m[3] - s * m[5], c * m[6] - s * m[8]];
    const yb = [m[1], m[4], m[7]];
    const zb = [xb[1] * yb[2] - xb[2] * yb[1], xb[2] * yb[0] - xb[0] * yb[2], xb[0] * yb[1] - xb[1] * yb[0]];
    const o = this.orient;
    o[0] = xb[0]; o[1] = yb[0]; o[2] = zb[0];
    o[3] = xb[1]; o[4] = yb[1]; o[5] = zb[1];
    o[6] = xb[2]; o[7] = yb[2]; o[8] = zb[2];
  }
  // абсолютная позиция (UPos)
  upos(out = new UPos()) {
    return out.copy(this.system.origin).add(this.rel.x, this.rel.y, this.rel.z);
  }
  isStarLike() { return this.kind === 'star' || this.kind === 'whitedwarf' || this.kind === 'neutron' || this.kind === 'blackhole'; }
  hasSurface() { return this.surf && this.surf.kind === 'terrain'; }
}

export class StarSystem {
  constructor(d) {
    this.id = d.id;
    this.name = d.name;
    this.origin = d.origin || new UPos();
    this.bodies = [];
    this.root = null;
    this.ref = d.ref || null; // ссылка на запись каталога
    this._tmp = { x: 0, y: 0, z: 0 };
  }
  setRoot(b) { this.root = b; this.register(b); return b; }
  register(b) {
    b.system = this;
    this.bodies.push(b);
    for (const c of b.children) this.register(c);
  }
  update(t) {
    const tmp = this._tmp;
    for (const b of this.bodies) {
      if (!b.parent || !b.orbit) { b.rel.x = 0; b.rel.y = 0; b.rel.z = 0; }
      else {
        b.orbit.position(t, tmp);
        b.rel.x = b.parent.rel.x + tmp.x; b.rel.y = b.parent.rel.y + tmp.y; b.rel.z = b.parent.rel.z + tmp.z;
      }
    }
    for (const b of this.bodies) b.updateOrient(t);
  }
  find(id) { return this.bodies.find((b) => b.id === id); }
  // самый яркий/главный источник света
  get star() { return this.root; }
}
