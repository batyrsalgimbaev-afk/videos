// Модель галактики: плотность звёзд, звёздные населения, выборка частиц для отрисовки.
import { Noise3 } from '../core/noise.js';
import { RNG, hashOf } from '../core/rng.js';
import { UPos } from '../core/upos.js';
import { LY } from '../core/const.js';
import { m3mul, m3mulT } from '../core/frames.js';

const TAU = Math.PI * 2;

export class GalaxyModel {
  constructor(p) {
    Object.assign(this, {
      type: 'spiral', radius: 50000, Rd: 9800, zd: 1000, arms: 4, pitch: 12 * Math.PI / 180, armSharp: 5, armStrength: 2.2,
      armPhase: 0, bulgeR: 2500, bulge: 120, barLen: 0, barAngle: 0, axes: [1, 1, 1], blobs: null, n0: 0.004, sbh: 4.1e6,
      youngBias: 1, oldBias: 1, dust: 1,
    }, p);
    this.noise = new Noise3(this.seed ^ 0x7777);
    this.center = this.center || new UPos();
    this.rot = this.rot || [1, 0, 0, 0, 1, 0, 0, 0, 1];
    this.pop = { y: 0, d: 0, o: 0 };
    this.tanP = Math.tan(this.pitch);
    if (this.type === 'irregular' && !this.blobs) {
      const r = new RNG(this.seed ^ 0xb10b);
      this.blobs = [];
      const n = r.int(4, 9);
      for (let i = 0; i < n; i++) {
        const rr = this.radius * Math.sqrt(r.next()) * 0.6;
        const t = r.range(0, TAU);
        this.blobs.push({ x: rr * Math.cos(t), y: r.normal() * this.radius * 0.08, z: rr * Math.sin(t), s: this.radius * r.range(0.12, 0.35), w: r.range(0.4, 1.2) });
      }
    }
    this._norm = 1;
    if (this.normAt) {
      const d = this.densityRaw(this.normAt.x, this.normAt.y, this.normAt.z, true);
      this._norm = this.n0 / Math.max(1e-12, d);
    } else this._norm = this.n0;
  }
  // множитель спиральных рукавов в точке диска (0..~1)
  armFactor(x, z, R) {
    if (this.arms <= 0 || R < 1) return 0;
    const c = 0.5 + 0.5 * Math.cos(this._armPh(x, z, R));
    return Math.pow(c, this.armSharp) * this._armStart(R);
  }
  // рукава начинаются от концов перемычки (или от края балджа)
  _armStart(R) {
    return this.barLen > 0 ? smooth(this.barLen * 0.45, this.barLen * 0.95, R) : smooth(this.bulgeR * 0.6, this.bulgeR * 1.8, R);
  }
  _armPh(x, z, R) {
    const th = Math.atan2(z, x);
    const warp = this.noise.get(x / this.radius * 3, 0.5, z / this.radius * 3) * 0.6;
    return this.arms * (th - Math.log(R / 1000) / this.tanP - this.armPhase) + warp * 2;
  }
  // яркость диска «плашмя» в точке (x, z) локальных св. лет: линейный RGB (произв. единицы)
  faceOnAt(x, z, o) {
    o[0] = 0; o[1] = 0; o[2] = 0;
    const R = Math.sqrt(x * x + z * z);
    if (this.type === 'elliptical') {
      let sum = 0;
      for (let k = 0; k < 6; k++) { const y = YS[k] * this.bulgeR; sum += this.densityRaw(x, y, z) * YW[k] * this.bulgeR; }
      o[0] = sum; o[1] = sum * 0.82; o[2] = sum * 0.62;
      return o;
    }
    if (this.type === 'irregular') {
      let nd = 0;
      for (const bl of this.blobs) {
        const d2 = ((x - bl.x) ** 2 + (z - bl.z) ** 2) / (bl.s * bl.s);
        if (d2 < 9) nd += bl.w * Math.exp(-d2) * bl.s;
      }
      const n = 0.55 + 0.45 * this.noise.get(x / this.radius * 4, 0.3, z / this.radius * 4);
      const k = Math.max(0, this.noise.get(x / this.radius * 18, 2.1, z / this.radius * 18) - 0.25);
      nd *= n;
      o[0] = nd * (0.75 + k * 3); o[1] = nd * (0.82 + k * 1.2); o[2] = nd * (1.0 + k * 1.8);
      return o;
    }
    const edge = smooth(this.radius * 1.15, this.radius * 0.75, R);
    const disk = Math.exp(-R / this.Rd) * edge;
    let af = 0, dl = 0;
    if (this.arms > 0 && R > 1) {
      const ph = this._armPh(x, z, R);
      const st = this._armStart(R);
      af = Math.pow(0.5 + 0.5 * Math.cos(ph), this.armSharp) * st;
      dl = Math.pow(0.5 + 0.5 * Math.cos(ph + 0.55), this.armSharp * 1.4) * st;
    }
    const inner = 1 - Math.exp(-R / (this.bulgeR * 1.5));
    const old = disk * (0.55 + 0.27 * this.armStrength * af) * 2 * this.zd + disk * 0.24 * this.zd;
    const young = disk * (0.01 + 0.08 * this.armStrength * af) * this.youngBias * 0.6 * this.zd * inner * 22;
    const kn = this.noise.get(x / 420, 7.7, z / 420);
    const hii = young * Math.pow(Math.max(0, kn - 0.3), 2) * 9 * af;
    // балдж и бар — интеграл по высоте
    let bul = 0;
    if (R < this.bulgeR * 10) {
      for (let k = 0; k < 6; k++) {
        const y = YS[k] * this.bulgeR;
        const r = Math.sqrt(R * R + y * y * 2.2);
        const m = r / this.bulgeR + 0.05;
        bul += this.bulge * 0.06 / (m * Math.pow(1 + m, 3)) * this.oldBias * YW[k] * this.bulgeR;
      }
    }
    if (this.barLen > 0) {
      const ca = Math.cos(this.barAngle), sa = Math.sin(this.barAngle);
      const bx = x * ca + z * sa, bz = -x * sa + z * ca;
      const q = (bx / this.barLen) ** 2 + (bz / (this.barLen * 0.3)) ** 2;
      bul += this.bulge * 0.02 * Math.exp(-q * 2) * this.zd * 1.5;
    }
    // пылевые полосы с внутренней стороны рукавов
    const tau = this.dust * disk / Math.exp(-8000 / this.Rd) * (0.25 + 2.2 * dl) * inner * 0.9;
    const T = Math.exp(-tau), Tb = Math.exp(-tau * 0.35);
    o[0] = (old * 1.0 + young * 0.55 + hii * 1.0) * T + bul * 1.0 * Tb;
    o[1] = (old * 0.9 + young * 0.7 + hii * 0.42) * T + bul * 0.8 * Tb;
    o[2] = (old * 0.74 + young * 1.0 + hii * 0.6) * T + bul * 0.55 * Tb;
    return o;
  }
  // изображение плашмя N×N на квадрате [-L, L]²
  faceOnImage(N, L) {
    const img = new Float32Array(N * N * 3);
    const px = (2 * L) / N, o = [0, 0, 0];
    for (let j = 0; j < N; j++) {
      const z = -L + (j + 0.5) * px;
      for (let i = 0; i < N; i++) {
        this.faceOnAt(-L + (i + 0.5) * px, z, o);
        const k = (j * N + i) * 3;
        img[k] = o[0]; img[k + 1] = o[1]; img[k + 2] = o[2];
      }
    }
    return img;
  }
  // сырая плотность (без нормировки); при avgArms — усреднение по рукавам
  densityRaw(x, y, z, avgArms = false) {
    const pop = this.pop;
    let ny = 0, nd = 0, no = 0;
    if (this.type === 'elliptical') {
      const [a, b, c] = this.axes;
      const m = Math.sqrt((x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2) / this.bulgeR + 0.02;
      no = 1 / (m * Math.pow(1 + m, 3));
      no *= smooth(this.radius * 1.2, this.radius * 0.7, m * this.bulgeR);
    } else if (this.type === 'irregular') {
      for (const bl of this.blobs) {
        const d2 = ((x - bl.x) ** 2 + (y - bl.y) ** 2 * 4 + (z - bl.z) ** 2) / (bl.s * bl.s);
        if (d2 < 9) nd += bl.w * Math.exp(-d2);
      }
      const n = 0.6 + 0.4 * this.noise.get(x / this.radius * 4, y / this.radius * 4, z / this.radius * 4);
      nd *= n; ny = nd * 0.6; nd *= 0.4;
    } else {
      const R = Math.sqrt(x * x + z * z);
      const disk = Math.exp(-R / this.Rd) * sech2(y / this.zd) * smooth(this.radius * 1.15, this.radius * 0.75, R);
      const af = avgArms ? Math.pow(0.5, this.armSharp) * 2.5 : this.armFactor(x, z, R);
      nd = disk * (0.55 + 0.45 * this.armStrength * af * 0.6);
      ny = disk * (0.01 + 0.08 * this.armStrength * af) * sech2(y / (this.zd * 0.3)) * this.youngBias;
      // балдж
      const r = Math.sqrt(R * R + y * y * 2.2);
      const m = r / this.bulgeR + 0.05;
      no = this.bulge * 0.06 / (m * Math.pow(1 + m, 3)) * this.oldBias;
      // бар
      if (this.barLen > 0) {
        const ca = Math.cos(this.barAngle), sa = Math.sin(this.barAngle);
        const bx = x * ca + z * sa, bz = -x * sa + z * ca;
        const q = (bx / this.barLen) ** 2 + (bz / (this.barLen * 0.3)) ** 2 + (y / (this.zd * 1.2)) ** 2;
        no += this.bulge * 0.02 * Math.exp(-q * 2);
      }
      // толстый диск / гало
      no += disk * 0.12 + 1e-4 * Math.exp(-r / (this.radius * 0.4));
    }
    const tot = ny + nd + no;
    if (tot > 0) { pop.y = ny / tot; pop.d = nd / tot; pop.o = no / tot; } else { pop.y = 0; pop.d = 0; pop.o = 1; }
    return tot;
  }
  // плотность звёзд (шт/св.год³); веса населений — в this.pop
  density(x, y, z) { return this.densityRaw(x, y, z) * this._norm; }

  // локальные св. годы -> UPos
  toWorld(lx, ly, lz, out = new UPos()) {
    const v = m3mul(this.rot, lx, ly, lz, _t);
    return out.copy(this.center).addBig(v.x * LY, v.y * LY, v.z * LY);
  }
  // UPos -> локальные св. годы
  toLocal(up, out = {}) {
    up.sub(this.center, _t);
    return m3mulT(this.rot, _t.x / LY, _t.y / LY, _t.z / LY, out);
  }
  // мировое направление (ед. вектор) из локального
  dirToWorld(x, y, z, out = {}) { return m3mul(this.rot, x, y, z, out); }

  // Выборка частиц для визуализации. Возвращает Float32Array'ы.
  sampleParticles(nStars, nGlow, nDust) {
    const rng = new RNG(this.seed ^ 0x9a1a);
    const stars = new Float32Array(nStars * 8); // x y z size r g b lum
    const glow = new Float32Array(nGlow * 8);
    const dust = new Float32Array(nDust * 8);
    const R = this.radius;
    const sample = (out, n, mode) => {
      let k = 0, tries = 0;
      const maxTries = n * 400;
      // огибающая для отбора: выборка из «грубой» модели
      let dmax = 0;
      for (let i = 0; i < 2000; i++) {
        const p = this._propose(rng, mode);
        const d = this._weight(p, mode);
        if (d > dmax) dmax = d;
      }
      dmax *= 1.5;
      while (k < n && tries < maxTries) {
        tries++;
        const p = this._propose(rng, mode);
        const w = this._weight(p, mode);
        if (rng.next() * dmax > w) continue;
        this._color(p, mode, rng);
        const o = k * 8;
        out[o] = p.x; out[o + 1] = p.y; out[o + 2] = p.z; out[o + 3] = p.size;
        out[o + 4] = p.r; out[o + 5] = p.g; out[o + 6] = p.b; out[o + 7] = p.lum;
        k++;
      }
      return k;
    };
    const ns = sample(stars, nStars, 0), ng = sample(glow, nGlow, 1), nd = this.dust > 0 && this.type !== 'elliptical' ? sample(dust, nDust, 2) : 0;
    return { stars: stars.subarray(0, ns * 8), glow: glow.subarray(0, ng * 8), dust: dust.subarray(0, nd * 8) };
  }
  _propose(rng, mode) {
    const p = _p;
    const R = this.radius;
    if (this.type === 'elliptical') {
      // радиус по профилю Хернквиста
      const u = rng.next() * 0.98;
      const s = Math.sqrt(u);
      const r = this.bulgeR * s / (1 - s);
      rng.sphere(p);
      p.x *= r * this.axes[0]; p.y *= r * this.axes[1]; p.z *= r * this.axes[2];
      return p;
    }
    if (this.type === 'irregular') {
      const bl = this.blobs[Math.floor(rng.next() * this.blobs.length)];
      p.x = bl.x + rng.normal() * bl.s * 0.7; p.y = bl.y + rng.normal() * bl.s * 0.25; p.z = bl.z + rng.normal() * bl.s * 0.7;
      return p;
    }
    // компонент: балдж или диск
    const bulgeFrac = mode === 2 ? 0.0 : Math.min(0.45, this.bulge / 400);
    if (rng.next() < bulgeFrac) {
      const u = rng.next() * 0.97; const s = Math.sqrt(u); const r = this.bulgeR * s / (1 - s);
      rng.sphere(p); p.x *= r; p.y *= r * 0.65; p.z *= r;
      if (this.barLen > 0 && rng.chance(0.5)) {
        const t = rng.range(-1, 1) * this.barLen, w = rng.normal() * this.barLen * 0.22;
        const ca = Math.cos(this.barAngle), sa = Math.sin(this.barAngle);
        p.x = t * ca - w * sa; p.z = t * sa + w * ca; p.y = rng.normal() * this.zd * 0.8;
      }
      return p;
    }
    // диск: R ~ Gamma(2, Rd)
    let r = -this.Rd * Math.log(rng.next() * rng.next() + 1e-12);
    if (r > R * 1.15) r = rng.next() * R;
    const t = rng.range(0, TAU);
    p.x = r * Math.cos(t); p.z = r * Math.sin(t);
    const zs = mode === 2 ? this.zd * 0.25 : (mode === 1 ? this.zd * 0.7 : this.zd);
    const u = rng.range(-0.999, 0.999);
    p.y = zs * 0.5 * Math.log((1 + u) / (1 - u)); // sech² распределение
    return p;
  }
  _weight(p, mode) {
    if (this.type === 'elliptical' || this.type === 'irregular') {
      if (this.type === 'irregular') return 1;
      return 1;
    }
    const R = Math.sqrt(p.x * p.x + p.z * p.z);
    if (R > this.radius * 1.2) return 0;
    const af = this.armFactor(p.x, p.z, R);
    const edge = smooth(this.radius * 1.15, this.radius * 0.6, R);
    p.af = af;
    if (mode === 2) return (0.08 + af) * edge * smooth(this.bulgeR * 0.5, this.bulgeR * 1.5, R);
    if (mode === 1) return (0.35 + af * this.armStrength * 0.6) * edge;
    return (0.25 + af * this.armStrength) * edge;
  }
  _color(p, mode, rng) {
    const R = Math.sqrt(p.x * p.x + p.z * p.z), r3 = Math.sqrt(R * R + p.y * p.y);
    const af = this.type === 'spiral' ? (p.af ?? this.armFactor(p.x, p.z, R)) : 0;
    let young = this.type === 'irregular' ? 0.6 : this.type === 'elliptical' ? 0.0 : af * (1 - Math.exp(-R / (this.bulgeR * 1.5)));
    young *= this.youngBias;
    const old = this.type === 'elliptical' ? 1 : Math.exp(-r3 / (this.bulgeR * 1.6));
    // цвет: молодые — голубые, старые — жёлто-оранжевые
    let cr = 1.0, cg = 0.93, cb = 0.82;
    cr += (0.62 - cr) * young; cg += (0.75 - cg) * young; cb += (1.0 - cb) * young;
    cr += (1.0 - cr) * old * 0.8; cg += (0.80 - cg) * old * 0.8; cb += (0.55 - cb) * old * 0.8;
    const j = 0.85 + rng.next() * 0.3;
    if (mode === 2) {
      p.r = 0.35; p.g = 0.27; p.b = 0.2; p.size = rng.range(250, 900) * this.radius / 50000; p.lum = rng.range(0.4, 1.0) * this.dust;
      return;
    }
    if (mode === 0 && young > 0.3 && rng.chance(0.06)) {
      // области HII
      p.r = 1.0; p.g = 0.45; p.b = 0.62; p.size = rng.range(60, 200) * this.radius / 50000; p.lum = 3.0;
      return;
    }
    p.r = cr * j; p.g = cg * j; p.b = cb * j;
    if (mode === 1) { p.size = rng.range(1500, 4000) * this.radius / 50000; p.lum = 1; }
    else { p.size = rng.range(20, 80) * this.radius / 50000; p.lum = (0.5 + young * 1.5) * rng.range(0.3, 1.7); }
  }
}
const _t = { x: 0, y: 0, z: 0 };
const _p = { x: 0, y: 0, z: 0, size: 0, r: 0, g: 0, b: 0, lum: 0, af: undefined };
// узлы интегрирования по высоте (в масштабах балджа), трапеции по 0..∞ с удвоением
const YS = [0, 0.4, 1, 2, 4, 8], YW = [0.4, 0.7, 0.8, 1.5, 3, 4];
function sech2(x) { const c = Math.cosh(Math.min(20, Math.abs(x))); return 1 / (c * c); }
function smooth(e0, e1, x) { let t = (x - e0) / (e1 - e0); t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
