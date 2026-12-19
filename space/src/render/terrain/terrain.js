// Процедурный рельеф и раскраска поверхностей. Работает с двойной точностью (CPU/воркер).
import { Noise3 } from '../../core/noise.js';
import { hash32 } from '../../core/rng.js';

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
function mix3(o, a, b, t) { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; return o; }
const hex = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];

// Палитры пресетов
const PAL = {
  earth: { deep: hex(0x0a2a5a), shallow: hex(0x1d6fa0), beach: hex(0xd8c99a), grass: hex(0x4f7a2e), forest: hex(0x24461c), dry: hex(0xa8955c), desert: hex(0xd2b27a), rock: hex(0x6e655a), snow: hex(0xf2f4f8), tundra: hex(0x7d8063) },
  mars: { a: hex(0xb4562e), b: hex(0x8a3d20), c: hex(0xd28a58), dark: hex(0x4e2e22), ice: hex(0xf0ece6) },
  moon: { a: hex(0x8b8a87), b: hex(0x5a5957), c: hex(0xb7b5b0), dark: hex(0x3e3d3c) },
  mercury: { a: hex(0x8c8378), b: hex(0x5f5850), c: hex(0xb3aa9e), dark: hex(0x423c36) },
  venus: { a: hex(0x8a5a32), b: hex(0x5c3a22), c: hex(0xb07a48), dark: hex(0x3b2414) },
  io: { a: hex(0xe2c94e), b: hex(0xc98a2c), c: hex(0xf3ecb0), dark: hex(0x3a2412), red: hex(0xb2452a) },
  europa: { a: hex(0xe8dccb), b: hex(0xb7906a), c: hex(0xf6f2ea), dark: hex(0x8a5a3a) },
  ganymede: { a: hex(0x9a8f80), b: hex(0x5b5248), c: hex(0xcfc6b8), dark: hex(0x3d362e) },
  callisto: { a: hex(0x5e554b), b: hex(0x3c352e), c: hex(0xb9b0a3), dark: hex(0x2a2420) },
  titan: { a: hex(0x7a5a32), b: hex(0x4a3420), c: hex(0xa88a5a), dark: hex(0x1e1610), liquid: hex(0x14100c) },
  ice: { a: hex(0xc9cdd2), b: hex(0x9fa4aa), c: hex(0xeef1f4), dark: hex(0x6d7177) },
  rock: { a: hex(0x6c645b), b: hex(0x4b453f), c: hex(0x8e867b), dark: hex(0x302c28) },
  enceladus: { a: hex(0xf2f5f8), b: hex(0xd5dde6), c: hex(0xffffff), dark: hex(0x9fb4c8) },
  iapetus: { a: hex(0xd8d2c6), b: hex(0xa79e8e), c: hex(0xf0ece4), dark: hex(0x2a1e16) },
  triton: { a: hex(0xd7b8a8), b: hex(0xa88878), c: hex(0xf0e2d8), dark: hex(0x6a5048) },
  pluto: { a: hex(0xc8a888), b: hex(0x8a5a3a), c: hex(0xf4eee6), dark: hex(0x4a2a1c) },
  desert: { a: hex(0xc99a5a), b: hex(0x9a6a3a), c: hex(0xe4c590), dark: hex(0x5a3a22) },
  lava: { a: hex(0x2a2522), b: hex(0x15110f), c: hex(0x4a403a), dark: hex(0x0a0807), lava: hex(0xff5a10) },
  frozen: { a: hex(0xdfe6ee), b: hex(0xaab8c8), c: hex(0xffffff), dark: hex(0x7890a8) },
};

export const PRESETS = Object.keys(PAL);

// Параметры генератора
export class Terrain {
  constructor(p) {
    this.p = p;
    this.R = p.R;
    this.preset = p.preset || 'rock';
    this.amp = p.amp || 3000;
    this.sea = !!p.sea;
    this.craters = p.craters || 0;
    this.seed = p.seed >>> 0;
    this.n1 = new Noise3(this.seed);
    this.n2 = new Noise3(this.seed ^ 0x5bd1e995);
    this.n3 = new Noise3(this.seed ^ 0x1b873593);
    this.pal = p.palette || PAL[this.preset] || PAL.rock;
    this.irregular = this.R < 3.2e5 ? clamp(1 - this.R / 3.2e5, 0, 1) : 0;
    // для землеподобных: сдвиг континентов под долю океана
    this.seaBias = p.seaBias ?? (this.preset === 'earth' ? 0.08 : 0);
    this.lifeHue = p.lifeHue || null; // цвет растительности для экзопланет
    this.tempK = p.tempK ?? 288;
    this.out = { h: 0, m: 0, c: 0, mount: 0, cont: 0 };
  }
  // число октав для заданной длины волны базовой октавы (м) и шага сетки (м)
  oct(baseLambda, spacing, max) {
    const o = Math.log2(baseLambda / Math.max(spacing * 2.5, 0.5)) + 1;
    return clamp(o, 1, max);
  }
  fbmF(n, x, y, z, octF, gain, lac = 2.0) {
    // фракционное число октав — плавное появление деталей
    let a = 1, f = 1, s = 0;
    const full = Math.floor(octF);
    for (let o = 0; o < full; o++) { s += a * n.get(x * f + o * 31.7, y * f - o * 17.3, z * f + o * 7.1); a *= gain; f *= lac; }
    const fr = octF - full;
    if (fr > 0.01) s += fr * a * n.get(x * f + full * 31.7, y * f - full * 17.3, z * f + full * 7.1);
    return s;
  }
  ridgedF(n, x, y, z, octF, gain) {
    let a = 1, f = 1, s = 0, w = 1;
    const full = Math.ceil(octF);
    for (let o = 0; o < full; o++) {
      let v = 1 - Math.abs(n.get(x * f + o * 5.3, y * f + o * 9.1, z * f - o * 2.7));
      v *= v;
      const k = o === full - 1 && octF < full ? octF - (full - 1) : 1;
      s += a * v * w * k;
      w = clamp(v * 1.6, 0, 1);
      a *= gain; f *= 2.03;
    }
    return s;
  }
  // кратеры: сумма октав ячеистых кратеров
  craterField(x, y, z, spacing) {
    if (this.craters <= 0) return 0;
    let total = 0;
    const R = this.R;
    // самые большие кратеры ~ R/2, самые мелкие — по шагу сетки
    for (let k = 0; k < 14; k++) {
      const freq = 3 * Math.pow(2, k);          // ячеек на радиус
      const cell = R / freq;                    // размер ячейки (м)
      if (cell < spacing * 3) break;
      const prob = this.craters * (k < 2 ? 0.35 : 0.6);
      const X = x * freq, Y = y * freq, Z = z * freq;
      const ix = Math.floor(X), iy = Math.floor(Y), iz = Math.floor(Z);
      const fx = X - ix, fy = Y - iy, fz = Z - iz;
      const ax = fx < 0.5 ? -1 : 1, ay = fy < 0.5 ? -1 : 1, az = fz < 0.5 ? -1 : 1;
      for (let c = 0; c < 8; c++) {
        const cx = ix + ((c & 1) ? ax : 0), cy = iy + ((c & 2) ? ay : 0), cz = iz + ((c & 4) ? az : 0);
        let h = hash32((cx * 73856093) ^ (cy * 19349663) ^ (cz * 83492791) ^ (k * 2654435761) ^ this.seed);
        if ((h & 0xffff) / 65536 > prob) continue;
        h = hash32(h);
        const px = cx + 0.2 + 0.6 * ((h & 255) / 255), py = cy + 0.2 + 0.6 * (((h >> 8) & 255) / 255), pz = cz + 0.2 + 0.6 * (((h >> 16) & 255) / 255);
        const rad = 0.12 + 0.22 * (((h >> 24) & 255) / 255); // в ячейках
        const dx = X - px, dy = Y - py, dz = Z - pz;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) / rad;
        if (d > 2.2) continue;
        const Dm = rad * 2 * cell;                // диаметр (м)
        const depth = Dm * (Dm > 15000 ? 0.06 : 0.18) * (0.7 + 0.3 * this.craters);
        let prof;
        if (d < 1) prof = (d * d - 1) * depth + 0.12 * depth * sstep(0.6, 1, d);
        else prof = 0.12 * depth * Math.exp(-(d - 1) * 3.5);
        // центральная горка у крупных
        if (Dm > 20000 && d < 0.25) prof += depth * 0.35 * (1 - d / 0.25);
        total += prof;
        if (d < 1.3) this.out.c = Math.max(this.out.c, (1 - k / 14) * 0.2 + sstep(1.3, 0.9, d) * (k > 4 ? 0.6 : 0.3));
      }
    }
    return total;
  }
  // высота над базовым радиусом (м) в точке единичной сферы; spacing — шаг сетки (м)
  height(x, y, z, spacing) {
    const o = this.out; o.c = 0; o.m = 0; o.mount = 0; o.cont = 0;
    const R = this.R, A = this.amp, n1 = this.n1, n2 = this.n2, n3 = this.n3;
    let h = 0;
    const pr = this.preset;
    // вариация для раскраски
    o.m = 0.5 + 0.5 * this.fbmF(n3, x * 6, y * 6, z * 6, this.oct(R / 6, spacing, 4), 0.5);
    // искривление
    const wx = n2.get(x * 2.1, y * 2.1, z * 2.1) * 0.25, wy = n2.get(x * 2.1 + 5.2, y * 2.1 + 1.3, z * 2.1) * 0.25, wz = n2.get(x * 2.1, y * 2.1 + 9.1, z * 2.1 + 3.3) * 0.25;
    const X = x + wx, Y = y + wy, Z = z + wz;
    if (pr === 'earth' || pr === 'terra' || pr === 'ocean') {
      let c = this.fbmF(n1, X * 1.3, Y * 1.3, Z * 1.3, this.oct(R / 1.3, spacing, 7), 0.52);
      c = c * 0.9 - this.seaBias + (pr === 'ocean' ? -0.35 : 0);
      o.cont = c;
      const land = sstep(-0.02, 0.18, c);
      const mmask = sstep(0.05, 0.45, c + 0.25 * n2.get(x * 4, y * 4, z * 4));
      const rid = this.ridgedF(n2, x * 5, y * 5, z * 5, this.oct(R / 5, spacing, 13), 0.5);
      o.mount = mmask * rid;
      h = c * A * 0.55 + land * mmask * rid * A * 0.9 + (1 - land) * c * A * 0.6;
      h += this.fbmF(n3, x * 60, y * 60, z * 60, this.oct(R / 60, spacing, 12), 0.55) * A * 0.035 * (0.3 + mmask);
    } else if (pr === 'mars') {
      // дихотомия полушарий, Фарсида, долины
      const dich = n1.get(x * 0.6 + 1.7, y * 0.6, z * 0.6) + y * 0.45;
      h = sstep(-0.25, 0.35, dich) * A * 0.5 - A * 0.25;
      const thx = 0.2, thy = 0.05, thz = -0.98; // Фарсида
      const dT = Math.hypot(x - thx, y - thy, z - thz);
      h += Math.exp(-dT * dT * 6) * A * 0.6;
      for (let v = 0; v < 4; v++) {
        const ang = v * 0.5 - 0.8; const vx = Math.cos(ang) * 0.3, vz = -0.95 + v * 0.05, vy = Math.sin(ang) * 0.3;
        const d = Math.hypot(x - vx, y - vy, z - vz);
        h += Math.exp(-d * d * 900) * A * (v === 0 ? 1.8 : 1.1);
      }
      const can = 1 - Math.abs(n2.get(x * 3, y * 9, z * 3));
      h -= Math.pow(sstep(0.9, 1, can), 2) * A * 0.35 * sstep(-0.4, 0.2, -Math.abs(y));
      h += this.fbmF(n1, X * 4, Y * 4, Z * 4, this.oct(R / 4, spacing, 14), 0.55) * A * 0.25;
      o.mount = sstep(0.2, 0.6, this.ridgedF(n3, x * 8, y * 8, z * 8, this.oct(R / 8, spacing, 6), 0.5));
    } else if (pr === 'moon' || pr === 'mercury' || pr === 'callisto' || pr === 'ganymede' || pr === 'rock' || pr === 'ice' || pr === 'iapetus') {
      const maria = (pr === 'moon') ? sstep(0.15, 0.45, n1.get(X * 1.4, Y * 1.4, Z * 1.4) + (x > 0.2 ? 0.15 : -0.2)) : (pr === 'ganymede' ? sstep(0.0, 0.3, n1.get(X * 2, Y * 2, Z * 2)) : 0);
      o.cont = maria;
      h = -maria * A * 0.35;
      h += this.fbmF(n1, X * 3, Y * 3, Z * 3, this.oct(R / 3, spacing, 14), 0.55) * A * 0.35;
      if (pr === 'ganymede') h += (1 - maria) * Math.abs(n2.get(x * 40, y * 40, z * 40)) * A * 0.08;
      if (pr === 'iapetus') h += Math.exp(-y * y * 3000) * A * 1.2;
    } else if (pr === 'venus') {
      const hl = this.fbmF(n1, X * 1.5, Y * 1.5, Z * 1.5, this.oct(R / 1.5, spacing, 8), 0.55);
      h = hl * A * 0.6 + this.ridgedF(n2, x * 6, y * 6, z * 6, this.oct(R / 6, spacing, 12), 0.5) * sstep(0.1, 0.4, hl) * A * 0.6;
      o.mount = sstep(0.1, 0.4, hl);
    } else if (pr === 'io') {
      h = this.fbmF(n1, X * 3, Y * 3, Z * 3, this.oct(R / 3, spacing, 12), 0.5) * A * 0.3;
      const volc = Math.pow(Math.max(0, n2.get(x * 9, y * 9, z * 9)), 6);
      h += volc * A * 2.0;
      o.mount = volc;
    } else if (pr === 'europa' || pr === 'enceladus' || pr === 'triton' || pr === 'frozen') {
      h = this.fbmF(n1, X * 3, Y * 3, Z * 3, this.oct(R / 3, spacing, 12), 0.5) * A * 0.2;
      const cr = this.ridgedF(n2, x * 7, y * 7, z * 7, this.oct(R / 7, spacing, 10), 0.6);
      h += cr * A * 0.25;
      o.mount = cr;
      if (pr === 'enceladus') { const tg = 1 - Math.abs(n3.get(x * 2, y * 12, z * 2)); o.mount = sstep(0.93, 1, tg) * sstep(-0.3, -0.7, y); h -= o.mount * A * 0.6; }
    } else if (pr === 'titan') {
      const c = this.fbmF(n1, X * 2, Y * 2, Z * 2, this.oct(R / 2, spacing, 10), 0.55);
      o.cont = c;
      h = c * A * 0.5;
      const dunes = Math.abs(Math.sin((x * 0.7 + z * 0.7) * 900 + n2.get(x * 30, y * 30, z * 30) * 3));
      h += dunes * A * 0.015 * sstep(0.5, 0.0, Math.abs(y));
    } else if (pr === 'pluto') {
      const sp = Math.hypot(x - 0.6, y - 0.3, z - 0.74);
      const basin = sstep(0.55, 0.3, sp);
      o.cont = basin;
      h = -basin * A * 0.5 + this.fbmF(n1, X * 3, Y * 3, Z * 3, this.oct(R / 3, spacing, 12), 0.55) * A * 0.4 * (1 - basin * 0.9);
      h += this.ridgedF(n2, x * 10, y * 10, z * 10, this.oct(R / 10, spacing, 8), 0.5) * A * 0.3 * (1 - basin);
    } else if (pr === 'desert') {
      h = this.fbmF(n1, X * 2, Y * 2, Z * 2, this.oct(R / 2, spacing, 10), 0.55) * A * 0.5;
      const rid = this.ridgedF(n2, x * 6, y * 6, z * 6, this.oct(R / 6, spacing, 12), 0.5);
      o.mount = sstep(0.3, 0.7, rid);
      h += o.mount * rid * A * 0.5;
      const dunes = Math.abs(Math.sin((x * 0.6 + y * 0.3 + z * 0.74) * R / 400 + n3.get(x * 50, y * 50, z * 50) * 4));
      h += dunes * 25 * (1 - o.mount) * sstep(400 * 3, 400, spacing);
    } else if (pr === 'lava') {
      h = this.fbmF(n1, X * 2.5, Y * 2.5, Z * 2.5, this.oct(R / 2.5, spacing, 12), 0.55) * A * 0.5;
      const rid = this.ridgedF(n2, x * 8, y * 8, z * 8, this.oct(R / 8, spacing, 10), 0.5);
      h += rid * A * 0.3;
      o.mount = rid;
    }
    // крупная неправильная форма малых тел
    if (this.irregular > 0) {
      const b = n3.get(x * 1.1 + 3, y * 1.1, z * 1.1) * 0.6 + n1.get(x * 2.3, y * 2.3 + 7, z * 2.3) * 0.3;
      h += b * R * 0.22 * this.irregular;
    }
    h += this.craterField(x, y, z, spacing);
    if (this.p.craters > 0 && spacing < 200) h += this.fbmF(n2, x * 3000, y * 3000, z * 3000, this.oct(R / 3000, spacing, 8), 0.5) * Math.min(60, A * 0.01);
    o.h = h;
    return h;
  }
  // цвет поверхности. lat — синус широты, slope — 1 - n·up
  color(out, h, slope, lat, x, y, z) {
    const o = this.out, P = this.pal, pr = this.preset, A = this.amp;
    const m = o.m;
    let water = 0, emis = 0;
    const alat = Math.abs(lat);
    if (pr === 'earth' || pr === 'terra' || pr === 'ocean') {
      if (h <= 0 && this.sea) {
        const t = sstep(-A * 0.25, 0, h);
        mix3(out, P.deep, P.shallow, t * t);
        water = 1;
        if (alat > 0.93 - (this.tempK - 288) * 0.004) { mix3(out, out, P.snow, 0.9); water = 0; }
      } else {
        const hn = h / A;
        const temp = 1 - alat * 1.15 - hn * 0.9 + (this.tempK - 288) * 0.01 + (m - 0.5) * 0.3;
        const moist = clamp(m * 1.3 - 0.15 + 0.3 * Math.cos(lat * 9) * 0.5, 0, 1);
        const veg = this.lifeHue;
        const grass = veg ? veg[0] : P.grass, forest = veg ? veg[1] : P.forest;
        mix3(out, P.desert, P.dry, sstep(0.15, 0.4, moist));
        mix3(out, out, grass, sstep(0.35, 0.6, moist));
        mix3(out, out, forest, sstep(0.6, 0.85, moist) * sstep(0.2, 0.5, temp));
        mix3(out, out, P.tundra, sstep(0.3, 0.1, temp));
        mix3(out, out, P.rock, sstep(0.12, 0.35, slope) * 0.85);
        mix3(out, out, P.beach, sstep(A * 0.012, 0, h) * (1 - sstep(0.1, 0.3, slope)));
        mix3(out, out, P.snow, sstep(0.08, -0.05, temp) * (1 - sstep(0.35, 0.6, slope) * 0.6));
      }
    } else if (pr === 'mars') {
      mix3(out, P.a, P.c, sstep(0.3, 0.8, m));
      mix3(out, out, P.dark, sstep(0.55, 0.75, 1 - m + o.mount * 0.2) * 0.7);
      mix3(out, out, P.b, sstep(0.1, 0.3, slope) * 0.6);
      mix3(out, out, P.ice, sstep(0.94, 0.975, alat + m * 0.02) * 0.95);
    } else if (pr === 'titan') {
      if (h < -A * 0.12 && alat > 0.75) { mix3(out, P.liquid, P.dark, 0.2); water = 1; }
      else { mix3(out, P.b, P.a, sstep(-0.2, 0.3, o.cont)); mix3(out, out, P.c, sstep(0.6, 0.9, m) * 0.5); }
    } else if (pr === 'io') {
      mix3(out, P.a, P.c, sstep(0.4, 0.8, m));
      mix3(out, out, P.b, sstep(0.6, 0.3, m) * 0.6);
      mix3(out, out, P.red, sstep(0.75, 0.95, alat) * 0.6);
      mix3(out, out, P.dark, sstep(0.25, 0.6, o.mount));
      emis = sstep(0.5, 0.9, o.mount) * 0.5;
    } else if (pr === 'europa') {
      mix3(out, P.a, P.c, sstep(0.3, 0.8, m));
      mix3(out, out, P.b, sstep(0.55, 0.85, o.mount) * 0.8);
    } else if (pr === 'pluto') {
      mix3(out, P.a, P.dark, sstep(0.3, -0.2, lat + (m - 0.5) * 0.4) * (1 - o.cont));
      mix3(out, out, P.c, o.cont * 0.95);
      mix3(out, out, P.b, sstep(0.15, 0.4, slope) * 0.4);
    } else if (pr === 'iapetus') {
      // тёмное ведущее полушарие
      const lead = sstep(-0.2, 0.35, -x + (m - 0.5) * 0.4);
      mix3(out, P.a, P.dark, lead);
    } else if (pr === 'lava') {
      mix3(out, P.a, P.c, sstep(0.4, 0.8, m));
      mix3(out, out, P.dark, sstep(0.3, 0.6, o.mount) * 0.5);
      const lowland = sstep(-A * 0.05, -A * 0.25, h) + sstep(0.85, 0.98, o.mount) * 0.6;
      emis = clamp(lowland, 0, 1);
      mix3(out, out, P.lava, emis * 0.85);
    } else if (pr === 'enceladus') {
      mix3(out, P.a, P.c, m);
      mix3(out, out, P.dark, o.mount * 0.8);
    } else {
      // универсальная раскраска: базовые цвета + кратеры + склоны
      const g = P;
      mix3(out, g.b, g.a, sstep(0.25, 0.75, m));
      if (pr === 'moon') mix3(out, out, g.dark, o.cont * 0.75);
      if (pr === 'ganymede') mix3(out, out, g.dark, o.cont * 0.6);
      mix3(out, out, g.c, sstep(0.75, 0.95, m) * 0.4);
      mix3(out, out, g.b, sstep(0.15, 0.45, slope) * 0.5);
      if (pr === 'triton') mix3(out, out, g.c, sstep(-0.2, -0.6, lat) * 0.8);
      if (pr === 'frozen' || pr === 'ice') mix3(out, out, g.dark, sstep(0.5, 0.9, o.mount) * 0.4);
      if (pr === 'desert') mix3(out, out, g.c, sstep(0.5, 0.0, slope) * sstep(0.4, 0.9, m) * 0.4);
    }
    // свежие кратеры — светлее (лучевые выбросы)
    if (o.c > 0) mix3(out, out, [Math.min(1, out[0] * 1.5 + 0.1), Math.min(1, out[1] * 1.5 + 0.1), Math.min(1, out[2] * 1.5 + 0.1)], clamp(o.c * 0.6, 0, 0.6));
    out[3] = water; out[4] = emis;
    return out;
  }
}
