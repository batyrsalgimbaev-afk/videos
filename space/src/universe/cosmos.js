// Вселенная галактик: Местная группа и известные галактики (реальные координаты и расстояния)
// плюс процедурные галактики в ячейках по 4 млн св. лет. Всё детерминировано.
import { GalaxyModel } from './galaxy.js';
import { RNG, hashOf } from '../core/rng.js';
import { radecToWorld } from '../core/frames.js';
import { UPos } from '../core/upos.js';
import { tempToRGB } from './starphys.js';
import { galaxyName } from './names.js';

export const GCELL = 4e6;          // размер ячейки (св. лет)
const USEED = 0x5eed2026;
const DEG = Math.PI / 180;

// [id, имя, RA°, Dec°, расстояние св.л., тип, радиус св.л., наклон°, позиционный угол°, масса ЧД (M☉), доп. параметры]
const REAL_GAL = [
  ['m31', 'Андромеда (M31)', 10.6847, 41.2687, 2.537e6, 'spiral', 110000, 77, 38, 1.4e8, { arms: 2, pitch: 9 * DEG, Rd: 17000, bulgeR: 6000, bulge: 160, armStrength: 1.4, armSharp: 3 }],
  ['m33', 'Треугольник (M33)', 23.4621, 30.6599, 2.73e6, 'spiral', 30000, 54, 23, 3e3, { arms: 2, pitch: 22 * DEG, Rd: 6000, bulgeR: 800, bulge: 20, armStrength: 2.4, armSharp: 2, youngBias: 1.6 }],
  ['lmc', 'Большое Магелланово Облако', 80.894, -69.756, 163000, 'irregular', 9000, 35, 170, 0, { barLen: 4000 }],
  ['smc', 'Малое Магелланово Облако', 13.187, -72.829, 200000, 'irregular', 4500, 60, 45, 0, {}],
  ['m32', 'M32', 10.674, 40.865, 2.49e6, 'elliptical', 4000, 0, 0, 2.5e6, { axes: [1, 0.85, 0.8] }],
  ['m110', 'M110', 10.092, 41.685, 2.69e6, 'elliptical', 9000, 0, 0, 0, { axes: [1, 0.6, 0.55] }],
  ['m81', 'Галактика Боде (M81)', 148.888, 69.065, 11.8e6, 'spiral', 45000, 59, 157, 7e7, { arms: 2, pitch: 14 * DEG, Rd: 9000, bulgeR: 4000, bulge: 140, armSharp: 3 }],
  ['m82', 'Сигара (M82)', 148.968, 69.68, 11.5e6, 'irregular', 20000, 82, 65, 3e7, { starburst: true }],
  ['m51', 'Водоворот (M51)', 202.47, 47.195, 23e6, 'spiral', 38000, 20, 163, 1e6, { arms: 2, pitch: 18 * DEG, Rd: 8000, bulgeR: 2000, bulge: 80, armStrength: 2.6, armSharp: 2.5, youngBias: 1.5 }],
  ['m104', 'Сомбреро (M104)', 189.998, -11.623, 31.1e6, 'spiral', 50000, 84, 90, 1e9, { arms: 2, pitch: 6 * DEG, Rd: 9000, bulgeR: 9000, bulge: 400, armStrength: 0.6, dust: 2.5 }],
  ['m87', 'Дева A (M87)', 187.706, 12.391, 53.5e6, 'elliptical', 120000, 0, 0, 6.5e9, { axes: [1, 0.92, 0.9] }],
  ['m101', 'Вертушка (M101)', 210.802, 54.349, 20.9e6, 'spiral', 85000, 18, 39, 1e6, { arms: 4, pitch: 20 * DEG, Rd: 14000, bulgeR: 2000, bulge: 40, armStrength: 2.4, armSharp: 2.5, youngBias: 1.4 }],
];

// ортонормированный базис с осью y = n (в мировых осях); rot хранит столбцы (x, y, z) по строкам
function basisFromNormal(n, rng) {
  let a = Math.abs(n.x) < 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 0, z: 1 };
  if (rng) { const t = rng.range(0, Math.PI * 2); a = { x: Math.cos(t), y: rng.range(-1, 1), z: Math.sin(t) }; }
  // x = a - (a·n) n
  const d = a.x * n.x + a.y * n.y + a.z * n.z;
  let ex = { x: a.x - d * n.x, y: a.y - d * n.y, z: a.z - d * n.z };
  let l = Math.hypot(ex.x, ex.y, ex.z);
  if (l < 1e-6) { ex = { x: n.y, y: -n.x, z: 0 }; l = Math.hypot(ex.x, ex.y) || 1; }
  ex.x /= l; ex.y /= l; ex.z /= l;
  const ez = { x: ex.y * n.z - ex.z * n.y, y: ex.z * n.x - ex.x * n.z, z: ex.x * n.y - ex.y * n.x };
  return [ex.x, n.x, ez.x, ex.y, n.y, ez.y, ex.z, n.z, ez.z];
}

// нормаль диска по наклону i и позиционному углу PA (как видно с Земли)
function normalFromSky(ra, dec, iDeg, paDeg) {
  const s = radecToWorld(ra, dec);
  const sn = radecToWorld(ra, Math.min(89.99, dec + 0.05));
  let N = { x: sn.x - s.x, y: sn.y - s.y, z: sn.z - s.z };
  const k = N.x * s.x + N.y * s.y + N.z * s.z;
  N = { x: N.x - k * s.x, y: N.y - k * s.y, z: N.z - k * s.z };
  const nl = Math.hypot(N.x, N.y, N.z) || 1; N.x /= nl; N.y /= nl; N.z /= nl;
  // E = N × s (к востоку)
  const E = { x: N.y * s.z - N.z * s.y, y: N.z * s.x - N.x * s.z, z: N.x * s.y - N.y * s.x };
  const pa = paDeg * DEG, i = iDeg * DEG;
  const m = { x: -Math.sin(pa) * N.x + Math.cos(pa) * E.x, y: -Math.sin(pa) * N.y + Math.cos(pa) * E.y, z: -Math.sin(pa) * N.z + Math.cos(pa) * E.z };
  const n = { x: -Math.cos(i) * s.x + Math.sin(i) * m.x, y: -Math.cos(i) * s.y + Math.sin(i) * m.y, z: -Math.cos(i) * s.z + Math.sin(i) * m.z };
  const l = Math.hypot(n.x, n.y, n.z) || 1;
  return { x: n.x / l, y: n.y / l, z: n.z / l };
}

const TYPE_RU = { spiral: 'Спиральная галактика', elliptical: 'Эллиптическая галактика', irregular: 'Неправильная галактика' };

// светимость галактики (L☉) по типу и размеру
function galLum(type, R) {
  if (type === 'elliptical') return 2.5e10 * Math.pow(R / 50000, 2.2);
  if (type === 'irregular') return 1.5e9 * Math.pow(R / 10000, 2);
  return 2.5e10 * Math.pow(R / 50000, 2);
}

// описание галактики: лёгкий объект; модель (плотность звёзд) создаётся по требованию
function makeDesc(o) {
  const d = {
    id: o.id, name: o.name, code: o.code || o.name, type: o.type, real: !!o.real,
    x: o.x, y: o.y, z: o.z, radius: o.radius, seed: o.seed >>> 0, rot: o.rot,
    sbh: o.sbh || 0, extra: o.extra || {}, lum: o.lum || galLum(o.type, o.radius),
    cls: o.cls || TYPE_RU[o.type],
  };
  d.col = d.type === 'elliptical' ? [1.0, 0.84, 0.66] : d.type === 'irregular' ? [0.75, 0.83, 1.0] : [0.95, 0.9, 0.86];
  return d;
}

export class Cosmos {
  constructor(mw) {
    this.mw = mw;
    // Млечный Путь как описание
    const c = mw.center.toLY({});
    this.mwDesc = makeDesc({ id: 'mw', name: 'Млечный Путь', code: 'Млечный Путь', type: 'spiral', real: true, x: c.x, y: c.y, z: c.z, radius: mw.radius, seed: mw.seed, rot: mw.rot, sbh: mw.sbh, cls: mw.cls });
    this.mwDesc.model = mw;
    this.real = [this.mwDesc];
    for (const r of REAL_GAL) {
      const [id, name, ra, dec, dist, type, R, inc, pa, sbh, extra] = r;
      const dir = radecToWorld(ra, dec);
      const rot = type === 'elliptical' ? basisFromNormal(normalFromSky(ra, dec, 60, pa), null) : basisFromNormal(normalFromSky(ra, dec, inc, pa), null);
      this.real.push(makeDesc({ id, name, code: name, type, real: true, x: dir.x * dist, y: dir.y * dist, z: dir.z * dist, radius: R, seed: hashOf(USEED, id), rot, sbh, extra }));
    }
    this.cells = new Map();
  }
  // процедурные галактики ячейки
  cell(i, j, k) {
    const key = i + ',' + j + ',' + k;
    let c = this.cells.get(key);
    if (c) return c;
    c = [];
    const rng = new RNG(hashOf(USEED, i, j, k));
    const n = rng.poisson(1.6);
    for (let q = 0; q < n; q++) {
      const x = (i + rng.next()) * GCELL, y = (j + rng.next()) * GCELL, z = (k + rng.next()) * GCELL;
      // Местная группа и известные галактики — без процедурных соседей вплотную
      let near = false;
      for (const r of this.real) {
        const lim = r.id === 'mw' || r.id === 'm31' ? 3.2e6 : 6e5;
        if ((x - r.x) ** 2 + (y - r.y) ** 2 + (z - r.z) ** 2 < lim * lim) { near = true; break; }
      }
      if (near) continue;
      const u = rng.next();
      const type = u < 0.55 ? 'spiral' : u < 0.8 ? 'elliptical' : 'irregular';
      let R;
      if (type === 'spiral') R = rng.range(15000, 90000);
      else if (type === 'elliptical') R = Math.exp(rng.range(Math.log(5000), Math.log(150000)));
      else R = rng.range(3000, 18000);
      const nrm = { x: rng.normal(), y: rng.normal(), z: rng.normal() };
      const nl = Math.hypot(nrm.x, nrm.y, nrm.z) || 1;
      const rot = basisFromNormal({ x: nrm.x / nl, y: nrm.y / nl, z: nrm.z / nl }, rng);
      const seed = rng.u32();
      const code = `БЗГ ${((i & 0xfff) * 7919 + (j & 0xfff) * 104729 + (k & 0xfff) * 1299709 + q * 31) % 900000 + 100000}`;
      const sbh = (type === 'irregular' ? 0 : Math.pow(10, rng.range(5.5, 7.5) + (R / 50000) * 1.2));
      c.push(makeDesc({ id: `g:${i}:${j}:${k}:${q}`, name: galaxyName(seed) || code, code, type, x, y, z, radius: R, seed, rot, sbh }));
    }
    this.cells.set(key, c);
    if (this.cells.size > 20000) {
      let m = 0;
      for (const k2 of this.cells.keys()) { this.cells.delete(k2); if (++m > 5000) break; }
    }
    return c;
  }
  // все галактики в радиусе R (св. лет) от точки (мировые св. годы)
  around(p, R) {
    const out = [];
    const i0 = Math.floor((p.x - R) / GCELL), i1 = Math.floor((p.x + R) / GCELL);
    const j0 = Math.floor((p.y - R) / GCELL), j1 = Math.floor((p.y + R) / GCELL);
    const k0 = Math.floor((p.z - R) / GCELL), k1 = Math.floor((p.z + R) / GCELL);
    const R2 = R * R;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let k = k0; k <= k1; k++) {
      for (const g of this.cell(i, j, k)) {
        const d2 = (g.x - p.x) ** 2 + (g.y - p.y) ** 2 + (g.z - p.z) ** 2;
        if (d2 < R2) out.push(g);
      }
    }
    for (const g of this.real) {
      const d2 = (g.x - p.x) ** 2 + (g.y - p.y) ** 2 + (g.z - p.z) ** 2;
      if (d2 < R2) out.push(g);
    }
    return out;
  }
  byId(id) {
    const r = this.real.find((g) => g.id === id);
    if (r) return r;
    const m = /^g:(-?\d+):(-?\d+):(-?\d+):(\d+)$/.exec(id);
    if (!m) return null;
    return this.cell(+m[1], +m[2], +m[3]).find((g) => g.id === id) || null;
  }
  // модель галактики (плотность, частицы); центр и ориентация — из описания
  model(d) {
    if (d.model) return d.model;
    const e = d.extra || {};
    const R = d.radius;
    const p = {
      id: d.id, code: d.code, name: d.name, type: d.type, seed: d.seed, radius: R, rot: d.rot, sbh: d.sbh,
      center: UPos.fromLY(d.x, d.y, d.z), cls: d.cls,
    };
    const rng = new RNG(d.seed ^ 0x77);
    if (d.type === 'spiral') {
      Object.assign(p, {
        Rd: R * rng.range(0.16, 0.24), zd: Math.max(300, R * 0.02), arms: rng.pick([2, 2, 3, 4]), pitch: rng.range(9, 24) * DEG,
        armSharp: rng.range(2, 5), armStrength: rng.range(1.2, 2.6), armPhase: rng.range(0, 6.28),
        bulgeR: R * rng.range(0.03, 0.1), bulge: rng.range(40, 200), barLen: rng.chance(0.5) ? R * rng.range(0.15, 0.3) : 0, barAngle: rng.range(0, 6.28),
        youngBias: rng.range(0.7, 1.5), dust: rng.range(0.6, 1.6),
      });
    } else if (d.type === 'elliptical') {
      const b = rng.range(0.55, 1), c = b * rng.range(0.7, 1);
      Object.assign(p, { bulgeR: R * 0.12, axes: [1, b, c], youngBias: 0.05 });
    } else {
      Object.assign(p, { youngBias: 1.6, zd: R * 0.1 });
    }
    Object.assign(p, e);
    // нормировка плотности: в «типичной» точке диска ~ 0.004 зв/св.год³
    p.n0 = d.type === 'elliptical' ? 0.003 : d.type === 'irregular' ? 0.002 : 0.004;
    p.normAt = d.type === 'spiral' ? { x: -R * 0.5, y: 0, z: 0 } : { x: R * 0.25, y: 0, z: 0 };
    const g = new GalaxyModel(p);
    if (d.type === 'irregular') {
      // нормировка по самому плотному сгустку
      let mx = 0;
      for (const b of g.blobs) mx = Math.max(mx, g.densityRaw(b.x, b.y, b.z));
      g._norm = g.n0 / Math.max(mx, 1e-12);
      g.normAt = null;
    }
    g.desc = d;
    d.model = g;
    return g;
  }
}

export { TYPE_RU as GAL_TYPE_RU };
export function galaxyColor(d) { return d.col || tempToRGB(5500); }
