// Туманности: реальные (Млечный Путь) и процедурные — в ячейках галактики, чаще в рукавах (молодое население).
import { RNG, hashOf } from '../core/rng.js';
import { radecToWorld } from '../core/frames.js';
import { m3mul } from '../core/frames.js';
import { properName } from './names.js';

export const NEB_TYPE_RU = {
  emission: 'Эмиссионная туманность (область H II)',
  reflection: 'Отражательная туманность',
  dark: 'Тёмная туманность',
  planetary: 'Планетарная туманность',
  snr: 'Остаток сверхновой',
};

// [id, имя, RA°, Dec°, расстояние св.л., тип, радиус св.л.]
const REAL_NEB = [
  ['m42', 'Туманность Ориона (M42)', 83.822, -5.391, 1344, 'emission', 12],
  ['m8', 'Лагуна (M8)', 270.92, -24.38, 4100, 'emission', 50],
  ['m16', 'Туманность Орёл (M16)', 274.7, -13.8, 5700, 'emission', 35],
  ['carina', 'Туманность Киля', 161.265, -59.867, 7500, 'emission', 120],
  ['m1', 'Крабовидная туманность (M1)', 83.633, 22.0145, 6500, 'snr', 5.5],
  ['m57', 'Туманность Кольцо (M57)', 283.396, 33.029, 2283, 'planetary', 0.65],
  ['m27', 'Гантель (M27)', 299.9, 22.72, 1360, 'planetary', 1.4],
  ['helix', 'Туманность Улитка', 337.41, -20.84, 655, 'planetary', 1.4],
  ['b33', 'Конская Голова', 85.245, -2.458, 1375, 'dark', 3.5],
  ['pleiades', 'Туманность Плеяд', 56.75, 24.117, 444, 'reflection', 7],
  ['veil', 'Туманность Вуаль', 312.75, 30.7, 2400, 'snr', 55],
];

const NCELL = 2500; // св. лет (локальные координаты галактики)

function nebDesc(o) {
  const n = { ...o };
  n.cls = NEB_TYPE_RU[n.type];
  const r = new RNG(n.seed ^ 0x3c3c);
  // ориентация (для формы оболочек)
  const a = r.range(0, Math.PI * 2), b = Math.acos(r.range(-1, 1)), c = r.range(0, Math.PI * 2);
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  n.rot = [ca * cc - sa * cb * sc, -ca * sc - sa * cb * cc, sa * sb, sa * cc + ca * cb * sc, -sa * sc + ca * cb * cc, -ca * sb, sb * sc, sb * cc, cb];
  n.shape = r.next(); // вариант формы (биполярность и т.п.)
  return n;
}

// матрица поворота (по строкам), третий столбец которой — единичный вектор (zx, zy, zz)
function faceBasis(zx, zy, zz) {
  let ux = 0, uy = 1, uz = 0;
  if (Math.abs(zy) > 0.9) { ux = 1; uy = 0; }
  // x = up × z, y = z × x
  let xx = uy * zz - uz * zy, xy = uz * zx - ux * zz, xz = ux * zy - uy * zx;
  const l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  return [xx, yx, zx, xy, yy, zy, xz, yz, zz];
}

export class Nebulae {
  constructor() {
    this.real = [];
    for (const [id, name, ra, dec, dist, type, R] of REAL_NEB) {
      const d = radecToWorld(ra, dec);
      const n = nebDesc({ id: 'n:' + id, name, type, x: d.x * dist, y: d.y * dist, z: d.z * dist, radius: R, seed: hashOf('neb', id), real: true, galId: 'mw' });
      // тёмные туманности повёрнуты пылью к Солнцу (светящийся фон — позади)
      if (type === 'dark') n.rot = faceBasis(-d.x, -d.y, -d.z);
      this.real.push(n);
    }
    this.cells = new Map();
    this.gal = null;
    this.list = [];
    this.at = null;
  }
  setGalaxy(gal) {
    if (gal === this.gal) return;
    this.gal = gal; this.cells.clear(); this.at = null; this.list = [];
  }
  _cell(i, j, k) {
    const key = i + ',' + j + ',' + k;
    let c = this.cells.get(key);
    if (c) return c;
    c = [];
    const g = this.gal;
    const mx = (i + 0.5) * NCELL, my = (j + 0.5) * NCELL, mz = (k + 0.5) * NCELL;
    const n = g.density(mx, my, mz);
    const young = g.pop.y;
    // ожидаемое число туманностей в ячейке: от плотности молодых звёзд
    const V = NCELL * NCELL * NCELL;
    const lamY = n * young * V * 3.2e-7, lamO = n * V * 8e-9;
    const lam = Math.min(8, lamY + lamO);
    const pY = lamY / Math.max(1e-12, lamY + lamO);
    const rng = new RNG(hashOf(g.seed, 'neb', i, j, k));
    const cnt = rng.poisson(lam);
    const cg = g.centerLY || (g.centerLY = g.center.toLY({}));
    for (let q = 0; q < cnt; q++) {
      const lx = (i + rng.next()) * NCELL, ly = (j + 0.5) * NCELL + rng.normal() * Math.min(NCELL * 0.3, (g.zd || 1000) * 0.4), lz = (k + rng.next()) * NCELL;
      const u = rng.next();
      let type;
      if (rng.next() < pY) type = u < 0.65 ? 'emission' : u < 0.85 ? 'reflection' : 'dark';
      else type = u < 0.75 ? 'planetary' : 'snr';
      const R = type === 'emission' ? rng.range(15, 140) : type === 'reflection' ? rng.range(3, 14) : type === 'dark' ? rng.range(4, 35) : type === 'planetary' ? rng.range(0.3, 2) : rng.range(4, 50);
      const w = m3mul(g.rot, lx, ly, lz);
      const seed = rng.u32();
      const nm = (type === 'emission' || type === 'snr') && seed % 3 === 0 ? `Туманность ${properName(seed, 2, 3)}` : `${type === 'planetary' ? 'ПТ' : type === 'snr' ? 'ОСН' : 'ТМ'} ${(seed % 90000) + 10000}`;
      c.push(nebDesc({ id: `n:${g.id}:${i}:${j}:${k}:${q}`, name: nm, type, x: cg.x + w.x, y: cg.y + w.y, z: cg.z + w.z, lx, ly, lz, radius: R, seed, galId: g.id }));
    }
    this.cells.set(key, c);
    if (this.cells.size > 4000) this.cells.clear();
    return c;
  }
  // туманности вокруг камеры (локальные и мировые св. годы)
  update(local, world, R = 6000) {
    if (!this.gal) { this.list = []; return this.list; }
    if (this.at && Math.hypot(local.x - this.at.x, local.y - this.at.y, local.z - this.at.z) < 300) return this.list;
    this.at = { ...local };
    const out = [];
    const i0 = Math.floor((local.x - R) / NCELL), i1 = Math.floor((local.x + R) / NCELL);
    const j0 = Math.floor((local.y - R) / NCELL), j1 = Math.floor((local.y + R) / NCELL);
    const k0 = Math.floor((local.z - R) / NCELL), k1 = Math.floor((local.z + R) / NCELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let k = k0; k <= k1; k++) {
      for (const n of this._cell(i, j, k)) {
        if (Math.hypot(n.lx - local.x, n.ly - local.y, n.lz - local.z) < R) out.push(n);
      }
    }
    if (this.gal.id === 'mw') {
      // в окрестностях Солнца — только реальные (процедурные не ближе 1500 св. лет от Солнца)
      const sun = this.gal.sunLocal;
      const filt = out.filter((n) => Math.hypot(n.lx - sun.x, n.ly - sun.y, n.lz - sun.z) > 1500);
      for (const n of this.real) if (Math.hypot(n.x - world.x, n.y - world.y, n.z - world.z) < R * 1.5) filt.push(n);
      this.list = filt;
    } else this.list = out;
    return this.list;
  }
  nearest(world) {
    let best = null, bd = Infinity;
    for (const n of this.list) { const d = Math.hypot(n.x - world.x, n.y - world.y, n.z - world.z) - n.radius; if (d < bd) { bd = d; best = n; } }
    return best;
  }
}
