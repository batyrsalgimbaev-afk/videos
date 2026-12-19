// Каталог звёзд вокруг наблюдателя: октавные уровни по светимости, детерминированная генерация по ячейкам
import { RNG, hashOf } from '../core/rng.js';
import { UPos } from '../core/upos.js';
import { LY } from '../core/const.js';
import { getPools, evolveStar, describeStar, tempToRGB, BAND_EDGES, NBANDS, DARK_BAND, bhHasDisk, bhDiskLum } from './starphys.js';
import { properName } from './names.js';
import { m3mul } from '../core/frames.js';

const STAR_BUDGET = 90000, CELL_CAP = 2500;
// типичная светимость полосы
const BAND_L = [];
for (let k = 0; k < NBANDS; k++) {
  if (k === DARK_BAND) BAND_L.push(0);
  else if (k === 0) BAND_L.push(0.004);
  else if (k > BAND_EDGES.length - 1) BAND_L.push(BAND_EDGES[BAND_EDGES.length - 1] * 3);
  else BAND_L.push(Math.sqrt(BAND_EDGES[k - 1] * BAND_EDGES[k]));
}

export class StarCatalog {
  constructor() {
    this.gal = null;
    this.cache = new Map();
    this.active = [];
    this.version = 0;
    this.centers = new Array(NBANDS).fill(null);
    this.radCells = new Array(NBANDS).fill(0);
    this.extra = [];   // реальные звёзды
    this.cap = 900;    // предельный радиус для ярких полос (св. лет)
    this.visScale = 1;
    this.exclude = []; // точки, вокруг которых не генерировать (Солнце, реальные звёзды)
    this.pools = getPools();
    this.cellSize = [];
    this.baseD = [];
    for (let k = 0; k < NBANDS; k++) {
      let D = k === DARK_BAND ? 250 : Math.max(30, 70 * Math.sqrt(BAND_L[k]));
      D = Math.min(D, 1600);
      this.baseD.push(D);
      this.cellSize.push(Math.max(10, Math.round(D / 3)));
    }
  }
  setGalaxy(gal, extra = [], exclude = []) {
    if (this.gal === gal) return;
    this.gal = gal;
    this.cache.clear();
    this.extra = extra;
    this.exclude = exclude;
    this.centers.fill(null);
    this.active = [];
    this.version++;
  }
  setQuality(stars) { this.visScale = stars; this.cap = 300 + 900 * stars; this.centers.fill(null); }
  bandRadius(k, densF) {
    let D = this.baseD[k] * (k <= 3 ? 1 : Math.sqrt(this.visScale));
    if (k !== DARK_BAND) D = Math.min(D, this.cap);
    return Math.max(D / densF, this.cellSize[k] * 0.8);
  }
  // cam — локальные координаты в галактике (св. годы)
  update(cam) {
    if (!this.gal) return false;
    const n = this.gal.density(cam.x, cam.y, cam.z);
    const densF = Math.cbrt(Math.max(1, n / 0.004));
    this._budgetRadii(cam, densF);
    let changed = false;
    for (let k = 0; k < NBANDS; k++) {
      const s = this.cellSize[k];
      const cx = Math.floor(cam.x / s), cy = Math.floor(cam.y / s), cz = Math.floor(cam.z / s);
      const rc = Math.ceil(this.bandR[k] / s);
      const c = this.centers[k];
      if (!c || c[0] !== cx || c[1] !== cy || c[2] !== cz || this.radCells[k] !== rc) {
        this.centers[k] = [cx, cy, cz];
        this.radCells[k] = rc;
        changed = true;
      }
    }
    // в плотных областях сферы полос меньше ячеек — перестраиваем по смещению
    let minF = Infinity;
    for (let k = 0; k < NBANDS; k++) if (this.filtered[k]) minF = Math.min(minF, this.bandR[k]);
    const lc = this._lastCam;
    if (minF < Infinity && lc && Math.hypot(cam.x - lc.x, cam.y - lc.y, cam.z - lc.z) > minF * 0.25) changed = true;
    if (changed) { this._rebuild(cam, densF); this._lastCam = { x: cam.x, y: cam.y, z: cam.z }; }
    return changed;
  }
  // радиусы полос с общим бюджетом числа звёзд: в очень плотных областях (ядро галактики)
  // сферы полос сжимаются так, чтобы сумма не превышала STAR_BUDGET (ближайшие звёзды сохраняются)
  _budgetRadii(cam, densF) {
    const gal = this.gal;
    const n = gal.density(cam.x, cam.y, cam.z);
    const pop = gal.pop, P = this.pools;
    const R = [], dens = [], est = [];
    let total = 0;
    for (let k = 0; k < NBANDS; k++) {
      const f = P.young.frac[k] * pop.y + P.disk.frac[k] * pop.d + P.old.frac[k] * pop.o;
      const s = this.cellSize[k];
      const nk = Math.min(n * f, CELL_CAP / (s * s * s)); // ячейки ограничены CELL_CAP
      const r = this.bandRadius(k, densF);
      R.push(r); dens.push(nk);
      const e = nk * 4.19 * Math.pow(r + s * 0.5, 3);
      est.push(e); total += e;
    }
    this.bandR = this.bandR || new Array(NBANDS);
    this.filtered = this.filtered || new Array(NBANDS);
    if (total <= STAR_BUDGET) {
      for (let k = 0; k < NBANDS; k++) { this.bandR[k] = R[k]; this.filtered[k] = false; }
      return;
    }
    // общий предел на полосу B: Σ min(e_k, B) = STAR_BUDGET
    const sorted = est.slice().sort((a, b) => a - b);
    let rest = STAR_BUDGET, B = 0;
    for (let i = 0; i < sorted.length; i++) {
      const left = sorted.length - i;
      if (sorted[i] * left <= rest) rest -= sorted[i];
      else { B = rest / left; break; }
    }
    for (let k = 0; k < NBANDS; k++) {
      if (B > 0 && est[k] > B) {
        // радиус, внутри которого в среднем B звёзд
        this.bandR[k] = Math.max(0.5, Math.cbrt(B / (dens[k] * 4.19)));
        this.filtered[k] = true;
      } else { this.bandR[k] = R[k]; this.filtered[k] = false; }
    }
  }
  _rebuild(cam, densF) {
    const list = [];
    const keep = new Set();
    for (let k = 0; k < NBANDS; k++) {
      const s = this.cellSize[k];
      const [cx, cy, cz] = this.centers[k];
      const rc = this.radCells[k];
      const R = this.bandR[k];
      const R2 = (R + s) * (R + s);
      const filt = this.filtered[k], Rf2 = R * R;
      for (let x = cx - rc; x <= cx + rc; x++) for (let y = cy - rc; y <= cy + rc; y++) for (let z = cz - rc; z <= cz + rc; z++) {
        const dx = (x + 0.5) * s - cam.x, dy = (y + 0.5) * s - cam.y, dz = (z + 0.5) * s - cam.z;
        if (dx * dx + dy * dy + dz * dz > R2) continue;
        const key = k + '|' + x + '|' + y + '|' + z;
        keep.add(key);
        let cell = this.cache.get(key);
        if (!cell) { cell = this.genCell(k, x, y, z); this.cache.set(key, cell); }
        if (filt) {
          for (const st of cell) { const ex = st.lx - cam.x, ey = st.ly - cam.y, ez = st.lz - cam.z; if (ex * ex + ey * ey + ez * ez <= Rf2) list.push(st); }
        } else for (const st of cell) list.push(st);
      }
    }
    if (this.cache.size > keep.size * 2 + 5000) {
      for (const key of this.cache.keys()) if (!keep.has(key)) this.cache.delete(key);
    }
    for (const e of this.extra) list.push(e);
    this.active = list;
    this.version++;
  }
  genCell(k, cx, cy, cz) {
    const gal = this.gal;
    const s = this.cellSize[k];
    const mx = (cx + 0.5) * s, my = (cy + 0.5) * s, mz = (cz + 0.5) * s;
    const n = gal.density(mx, my, mz);
    const pop = gal.pop;
    const P = this.pools;
    const fy = P.young.frac[k] * pop.y, fd = P.disk.frac[k] * pop.d, fo = P.old.frac[k] * pop.o;
    const lam = n * s * s * s * (fy + fd + fo);
    if (lam < 1e-7) return EMPTY;
    const rng = new RNG(hashOf(gal.seed, k, cx, cy, cz));
    const cnt = Math.min(CELL_CAP, rng.poisson(lam));
    if (!cnt) return EMPTY;
    const out = [];
    const ft = fy + fd + fo;
    for (let i = 0; i < cnt; i++) {
      const x = (cx + rng.next()) * s, y = (cy + rng.next()) * s, z = (cz + rng.next()) * s;
      const u = rng.next() * ft;
      const pname = u < fy ? 'young' : u < fy + fd ? 'disk' : 'old';
      const band = P[pname].bands[k];
      if (!band.length) continue;
      const smp = band[Math.floor(rng.next() * band.length)];
      const M0 = smp[0] * (1 + (rng.next() - 0.5) * 0.04), age = smp[1] * (1 + (rng.next() - 0.5) * 0.1);
      let skip = false;
      for (const e of this.exclude) { const ex = x - e.x, ey = y - e.y, ez = z - e.z; if (ex * ex + ey * ey + ez * ez < e.r * e.r) { skip = true; break; } }
      if (skip) continue;
      out.push(this._makeRecord(k, cx, cy, cz, i, x, y, z, M0, age, rng.u32()));
    }
    return out;
  }
  _makeRecord(k, cx, cy, cz, i, x, y, z, M0, age, seed) {
    const gal = this.gal;
    const phys = evolveStar(M0, age, new RNG(seed));
    phys.age = age;
    const w = m3mul(gal.rot, x, y, z);
    const c = gal.centerLY || (gal.centerLY = gal.center.toLY({}));
    const id = `${gal.id}|${k}|${cx}|${cy}|${cz}|${i}`;
    return {
      id, gal, band: k, lx: x, ly: y, lz: z, wx: c.x + w.x, wy: c.y + w.y, wz: c.z + w.z, phys, seed,
      col: phys.kind === 'blackhole' ? (bhHasDisk(seed) ? tempToRGB(8000) : [0, 0, 0]) : tempToRGB(phys.temp),
      vis: phys.kind === 'blackhole' ? (bhHasDisk(seed) ? bhDiskLum(phys.mass) : 0) : phys.lum,
      _name: null, code: `${gal.code} ${k}:${cx}:${cy}:${cz}:${i}`,
    };
  }
  // восстановить звезду по идентификатору или коду
  byId(id) {
    if (id.startsWith('real:')) return this.extra.find((e) => e.id === id) || null;
    const p = id.split('|');
    if (p.length !== 6 || !this.gal || p[0] !== this.gal.id) return null;
    const [k, cx, cy, cz, i] = p.slice(1).map(Number);
    return this.cellStar(k, cx, cy, cz, i);
  }
  cellStar(k, cx, cy, cz, i) {
    if (!(k >= 0 && k < NBANDS)) return null;
    const key = k + '|' + cx + '|' + cy + '|' + cz;
    let cell = this.cache.get(key);
    if (!cell) { cell = this.genCell(k, cx, cy, cz); this.cache.set(key, cell); }
    return cell.find((s) => s.id.endsWith(`|${i}`)) || null;
  }
  // поиск по коду вида «МП 5:-1003:2:15:0»
  byCode(code) {
    const m = code.trim().match(/^(\S+)\s+(\d+):(-?\d+):(-?\d+):(-?\d+):(\d+)$/);
    if (!m || !this.gal || m[1].toUpperCase() !== this.gal.code.toUpperCase()) return null;
    return this.cellStar(+m[2], +m[3], +m[4], +m[5], +m[6]);
  }
  // ближайшая звезда определённого вида — поиск по оболочкам ячеек
  findNearest(cam, pred, maxR = 3000, budget = 60000) {
    let best = null, bestD = Infinity;
    for (const s of this.active) {
      if (!pred(s)) continue;
      const d = Math.hypot(s.wx - cam.wx, s.wy - cam.wy, s.wz - cam.wz);
      if (d > 1e-3 && d < bestD) { bestD = d; best = s; }
    }
    if (best) return best;
    // расширенный поиск по полосам
    let evals = 0;
    for (let k = NBANDS - 1; k >= 0; k--) {
      const s = this.cellSize[k];
      const cx = Math.floor(cam.x / s), cy = Math.floor(cam.y / s), cz = Math.floor(cam.z / s);
      const rmax = Math.min(Math.ceil(maxR / s), 40);
      for (let r = 0; r <= rmax && evals < budget; r++) {
        for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) {
          if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) !== r) continue;
          evals++;
          const cell = this.genCell(k, cx + x, cy + y, cz + z);
          for (const st of cell) {
            if (!pred(st)) continue;
            const d = Math.hypot(st.lx - cam.x, st.ly - cam.y, st.lz - cam.z);
            if (d < bestD) { bestD = d; best = st; }
          }
        }
        if (best && bestD < (r - 1) * s) break;
      }
    }
    return best;
  }
}
const EMPTY = [];

export function starName(rec) {
  if (rec._name) return rec._name;
  if (rec.real) return (rec._name = rec.name);
  rec._name = properName(rec.seed);
  return rec._name;
}
export function starInfo(rec) {
  if (rec._info) return rec._info;
  const d = rec.real && rec.spec ? { spec: rec.spec, cls: rec.cls || describeStar(rec.phys).cls } : describeStar(rec.phys);
  rec._info = d;
  return d;
}
export function starUPos(rec) {
  if (!rec._upos) rec._upos = UPos.fromLY(rec.wx, rec.wy, rec.wz);
  return rec._upos;
}
