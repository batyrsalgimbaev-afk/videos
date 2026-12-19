// Физика звёзд: главная последовательность, эволюция, остатки, цвет абсолютно чёрного тела.
import { RNG } from '../core/rng.js';
import { M_SUN, R_SUN, L_SUN, T_SUN } from '../core/const.js';

// --- Цвет абсолютно чёрного тела: интеграл Планка с функциями сложения цветов CIE 1931
// (многолепестковая гауссова аппроксимация Wyman–Sloan–Shirley 2013)
function g(x, mu, s1, s2) { const t = (x - mu) / (x < mu ? s1 : s2); return Math.exp(-0.5 * t * t); }
function cie(l) {
  const x = 1.056 * g(l, 599.8, 37.9, 31.0) + 0.362 * g(l, 442.0, 16.0, 26.7) - 0.065 * g(l, 501.1, 20.4, 26.2);
  const y = 0.821 * g(l, 568.8, 46.9, 40.5) + 0.286 * g(l, 530.9, 16.3, 31.1);
  const z = 1.217 * g(l, 437.0, 11.8, 36.0) + 0.681 * g(l, 459.0, 26.0, 13.8);
  return [x, y, z];
}
const CIE = []; for (let l = 380; l <= 780; l += 5) CIE.push([l, ...cie(l)]);
const cache = new Map();
export function tempToRGB(T) {
  T = Math.max(1000, Math.min(60000, T));
  const key = Math.round(T / 50);
  if (cache.has(key)) return cache.get(key);
  let X = 0, Y = 0, Z = 0;
  for (const [l, cx, cy, cz] of CIE) {
    const lm = l * 1e-9;
    const B = 1 / (Math.pow(lm, 5) * (Math.exp(1.4388e-2 / (lm * T)) - 1));
    X += B * cx; Y += B * cy; Z += B * cz;
  }
  // XYZ -> линейный sRGB
  let r = 3.2406 * X - 1.5372 * Y - 0.4986 * Z;
  let gg = -0.9689 * X + 1.8758 * Y + 0.0415 * Z;
  let b = 0.0557 * X - 0.2040 * Y + 1.0570 * Z;
  r = Math.max(r, 0); gg = Math.max(gg, 0); b = Math.max(b, 0);
  const m = Math.max(r, gg, b);
  const res = [r / m, gg / m, b / m];
  cache.set(key, res);
  return res;
}

// --- Главная последовательность (массы в солнечных)
export function msLum(M) {
  if (M < 0.43) return 0.23 * Math.pow(M, 2.3);
  if (M < 2) return Math.pow(M, 4);
  if (M < 55) return 1.4 * Math.pow(M, 3.5);
  return 32000 * M;
}
export function msRadius(M) { return M < 1 ? Math.pow(M, 0.8) : Math.pow(M, 0.57); }
export function msLifetime(M) { return 1e10 * M / msLum(M); } // лет
export function tempFrom(L, R) { return T_SUN * Math.pow(L / (R * R), 0.25); }

export function spectralClass(T, lumClass) {
  const bounds = [['O', 30000, 50000], ['B', 10000, 30000], ['A', 7500, 10000], ['F', 6000, 7500], ['G', 5200, 6000], ['K', 3700, 5200], ['M', 2000, 3700]];
  for (const [c, lo, hi] of bounds) {
    if (T >= lo || c === 'M') {
      const f = Math.max(0, Math.min(0.999, (hi - T) / (hi - lo)));
      return `${c}${Math.floor(f * 10)}${lumClass}`;
    }
  }
  return 'M9' + lumClass;
}

// Начальная функция масс Кроупы: 0.08–0.5 (α=1.3), 0.5–120 (α=2.3)
export function sampleIMF(rng) {
  // доли интегралов по двум участкам
  const a1 = 1.3, a2 = 2.3, m0 = 0.08, m1 = 0.5, m2 = 120;
  const I1 = (Math.pow(m1, 1 - a1) - Math.pow(m0, 1 - a1)) / (1 - a1);
  const k2 = Math.pow(m1, a2 - a1); // непрерывность
  const I2 = k2 * (Math.pow(m2, 1 - a2) - Math.pow(m1, 1 - a2)) / (1 - a2);
  const u = rng.next() * (I1 + I2);
  if (u < I1) return Math.pow(Math.pow(m0, 1 - a1) + u * (1 - a1), 1 / (1 - a1));
  const v = (u - I1) / k2;
  return Math.pow(Math.pow(m1, 1 - a2) + v * (1 - a2), 1 / (1 - a2));
}

// Состояние звезды по начальной массе и возрасту (лет)
export function evolveStar(M0, age, rng) {
  const tms = msLifetime(M0);
  const s = { mass0: M0, age };
  if (age < tms) {
    // главная последовательность; светимость растёт со временем (до ~2x к концу)
    const f = age / tms;
    const L = msLum(M0) * (0.75 + 0.6 * f * f);
    const R = msRadius(M0) * (0.9 + 0.35 * f);
    s.kind = 'star'; s.stage = 'ms'; s.mass = M0; s.lum = L; s.radius = R; s.temp = tempFrom(L, R);
    s.lumClass = 'V';
  } else if (age < tms * 1.15 && M0 >= 0.5) {
    // стадия гиганта / сверхгиганта
    const f = (age - tms) / (tms * 0.15);
    if (M0 >= 8) {
      const blue = rng ? rng.chance(0.25) : false;
      const L = msLum(M0) * (1.2 + 0.8 * f);
      const T = blue ? 12000 + 15000 * (1 - f) : 3400 + 900 * (1 - f);
      const R = Math.sqrt(L) * Math.pow(T_SUN / T, 2);
      s.kind = 'star'; s.stage = blue ? 'bsg' : 'rsg'; s.mass = M0 * 0.85; s.lum = L; s.radius = R; s.temp = T; s.lumClass = 'I';
    } else {
      // субгигант → ветвь красных гигантов (основное время — у основания) → «красное сгущение» → асимптотическая ветвь
      const Lms = msLum(M0) * 1.35;
      const Tms = tempFrom(Lms, msRadius(M0) * 1.25);
      const Lb = Math.max(Lms * 1.6, 4 * Math.pow(M0, 1.6));
      const tip = M0 < 2.2 ? 2200 : 60 * Math.pow(M0, 2.2);
      const Lc = 45 * Math.pow(M0, 1.2);
      let L, T, stage = 'giant', lc = 'III';
      if (f < 0.25) { const u = f / 0.25; L = Lms * Math.pow(Lb / Lms, u); T = Tms + (5000 - Tms) * u; stage = 'subgiant'; lc = 'IV'; }
      else if (f < 0.55) { const u = (f - 0.25) / 0.3; L = Lb * Math.pow(tip / Lb, u * u * u); T = 5000 - 1300 * u * u; }
      else if (f < 0.92) { L = Lc; T = M0 < 2.2 ? 4800 : 4800 + 3000 * Math.sin((f - 0.55) / 0.37 * Math.PI); }
      else { const u = (f - 0.92) / 0.08; L = Lc * Math.pow(tip * 1.6 / Lc, u); T = 4300 - 1300 * u; }
      const R = Math.sqrt(L) * Math.pow(T_SUN / T, 2);
      s.kind = 'star'; s.stage = stage; s.mass = M0 * (1 - 0.25 * f); s.lum = L; s.radius = R; s.temp = T; s.lumClass = lc;
    }
  } else if (M0 < 0.5) {
    // красные карлики живут дольше возраста Вселенной — не бывает
    s.kind = 'star'; s.stage = 'ms'; s.mass = M0; s.lum = msLum(M0); s.radius = msRadius(M0); s.temp = tempFrom(s.lum, s.radius); s.lumClass = 'V';
  } else if (M0 < 8) {
    // белый карлик: соотношение начальная–конечная масса, остывание
    const Mwd = Math.min(1.35, 0.109 * M0 + 0.394);
    const tcool = Math.max(1e6, age - tms * 1.15);
    const T = Math.max(3500, Math.min(150000, 25000 * Math.pow(tcool / 1e8, -0.32)));
    const R = 0.0126 * Math.pow(Mwd / 0.6, -1 / 3) * Math.sqrt(Math.max(0.05, 1 - Math.pow(Mwd / 1.44, 4 / 3)));
    s.kind = 'whitedwarf'; s.stage = 'wd'; s.mass = Mwd; s.radius = R; s.temp = T; s.lum = R * R * Math.pow(T / T_SUN, 4); s.lumClass = 'D';
  } else if (M0 < 22) {
    const tcool = Math.max(1e3, age - tms * 1.15);
    s.kind = 'neutron'; s.stage = 'ns'; s.mass = 1.2 + 0.03 * (M0 - 8); s.radius = 11000 / R_SUN;
    s.temp = Math.max(3e4, 3e6 * Math.pow(tcool / 1e5, -0.25));
    s.lum = s.radius * s.radius * Math.pow(s.temp / T_SUN, 4);
    s.pulsar = tcool < 3e8;
    s.spin = 0.0015 + 0.5 * Math.pow(tcool / 1e7, 0.5); // период, с
    s.lumClass = '';
  } else {
    s.kind = 'blackhole'; s.stage = 'bh'; s.mass = Math.max(4, 0.32 * M0 - 2); s.radius = 2 * 6.674e-11 * s.mass * M_SUN / (299792458 ** 2) / R_SUN;
    s.temp = 0; s.lum = 0; s.lumClass = '';
  }
  return s;
}

export function describeStar(s) {
  switch (s.kind) {
    case 'whitedwarf': return { spec: 'D' + Math.min(9, Math.max(1, Math.round(50400 / s.temp))), cls: 'Белый карлик' };
    case 'neutron': return { spec: s.pulsar ? 'Пульсар' : 'NS', cls: s.pulsar ? 'Нейтронная звезда (пульсар)' : 'Нейтронная звезда' };
    case 'blackhole': return { spec: 'BH', cls: 'Чёрная дыра' };
  }
  const spec = spectralClass(s.temp, s.lumClass);
  const c = spec[0];
  let cls;
  if (s.stage === 'rsg') cls = 'Красный сверхгигант';
  else if (s.stage === 'bsg') cls = 'Голубой сверхгигант';
  else if (s.stage === 'giant') cls = s.temp < 4300 ? 'Красный гигант' : s.temp < 5300 ? 'Оранжевый гигант' : 'Жёлтый гигант';
  else if (s.stage === 'subgiant') cls = 'Субгигант';
  else cls = { O: 'Голубая звезда', B: 'Бело-голубая звезда', A: 'Белая звезда', F: 'Жёлто-белая звезда', G: 'Жёлтый карлик', K: 'Оранжевый карлик', M: 'Красный карлик' }[c];
  return { spec, cls };
}

// Пулы звёздных населений для генерации по полосам светимости
export const BAND_EDGES = [0.01, 0.04, 0.16, 0.63, 2.5, 10, 40, 160, 640, 2560, 10240];
export const NBANDS = BAND_EDGES.length + 2; // + полоса «тёмных» остатков (последняя)
export const DARK_BAND = NBANDS - 1;
export function bandOf(s) {
  if (s.kind === 'blackhole' || s.kind === 'neutron') return DARK_BAND;
  const L = s.lum;
  let b = 0; while (b < BAND_EDGES.length && L >= BAND_EDGES[b]) b++;
  return b;
}

const POPS = {
  young: { ageMin: 1e6, ageMax: 6e8 },
  disk: { ageMin: 1e7, ageMax: 1.0e10 },
  old: { ageMin: 7e9, ageMax: 1.3e10 },
};
export const POP_NAMES = Object.keys(POPS);
let pools = null;
export function getPools() {
  if (pools) return pools;
  pools = {};
  const N = 60000;
  for (const name of POP_NAMES) {
    const p = POPS[name];
    const rng = new RNG(0xabc + name.length * 7919);
    const bands = Array.from({ length: NBANDS }, () => []);
    for (let i = 0; i < N; i++) {
      const M0 = sampleIMF(rng);
      const age = Math.exp(rng.range(Math.log(p.ageMin), Math.log(p.ageMax))) * 0.5 + rng.range(p.ageMin, p.ageMax) * 0.5;
      const s = evolveStar(M0, age, rng);
      bands[bandOf(s)].push([M0, age]);
    }
    pools[name] = { frac: bands.map((b) => b.length / N), bands };
  }
  return pools;
}

// Аккреционный диск у чёрной дыры (детерминированно по зерну) и его светимость (L☉)
export function bhHasDisk(seed) { return ((Math.imul(seed >>> 0, 2654435761) >>> 0) % 100) < 85; }
export function bhDiskLum(massSun, acc = 0.6) { return 300 * Math.sqrt(massSun) * acc; }
