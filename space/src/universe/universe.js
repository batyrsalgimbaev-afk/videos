// Вселенная: Млечный Путь, реальные звёзды окрестностей Солнца
import { GalaxyModel } from './galaxy.js';
import { milkyWayMatrix, m3mul, radecToWorld } from '../core/frames.js';
import { UPos } from '../core/upos.js';
import { LY, AU, R_SUN } from '../core/const.js';
import { tempToRGB, spectralClass, bhHasDisk, bhDiskLum } from './starphys.js';

export const R0 = 26000, Z0 = 55; // положение Солнца в Галактике (св. лет)

export function makeMilkyWay() {
  const rot = milkyWayMatrix();
  // центр Галактики относительно Солнца: модель (R0, -Z0, 0)
  const v = m3mul(rot, R0, -Z0, 0);
  const center = new UPos().addBig(v.x * LY, v.y * LY, v.z * LY);
  const g = new GalaxyModel({
    id: 'mw', code: 'МП', name: 'Млечный Путь', type: 'spiral', seed: 20250101,
    radius: 52000, Rd: 9800, zd: 1000, arms: 4, pitch: 12.5 * Math.PI / 180, armSharp: 4, armStrength: 2.0, armPhase: 0.0,
    bulgeR: 3200, bulge: 120, barLen: 15000, barAngle: 28 * Math.PI / 180, n0: 0.004, sbh: 4.15e6,
    center, rot, normAt: { x: -R0, y: Z0, z: 0 }, cls: 'Спиральная галактика с перемычкой (SBbc)',
  });
  // фаза рукавов: Солнце — между рукавами (рукав Ориона — небольшой отрог)
  let best = 0, bestF = 1;
  for (let i = 0; i < 64; i++) {
    g.armPhase = i / 64 * Math.PI * 2 / g.arms;
    const f = g.armFactor(-R0, 0, R0);
    if (Math.abs(f - 0.35) < Math.abs(bestF - 0.35)) { bestF = f; best = g.armPhase; }
  }
  g.armPhase = best;
  g._norm = g.n0 / g.densityRaw(-R0, Z0, 0, true);
  g.sunLocal = { x: -R0, y: Z0, z: 0 };
  return g;
}

// Реальные звёзды: [id, имя, RA°, Dec°, расстояние св.л., спектр, M☉, L☉, T, R☉, вид]
const REAL = [
  ['alcen_a', 'Альфа Центавра A', 219.902, -60.834, 4.37, 'G2V', 1.1, 1.52, 5790, 1.22],
  ['alcen_b', 'Альфа Центавра B', 219.896, -60.837, 4.37, 'K1V', 0.91, 0.5, 5260, 0.86],
  ['proxima', 'Проксима Центавра', 217.429, -62.680, 4.246, 'M5.5V', 0.122, 0.0017, 3042, 0.154],
  ['barnard', 'Звезда Барнарда', 269.452, 4.693, 5.96, 'M4V', 0.16, 0.0035, 3134, 0.196],
  ['wolf359', 'Вольф 359', 164.120, 7.015, 7.9, 'M6V', 0.11, 0.0011, 2800, 0.144],
  ['lalande', 'Лаланд 21185', 165.836, 35.970, 8.3, 'M2V', 0.39, 0.021, 3550, 0.39],
  ['sirius_a', 'Сириус A', 101.287, -16.716, 8.6, 'A1V', 2.06, 25.4, 9940, 1.71],
  ['sirius_b', 'Сириус B', 101.290, -16.713, 8.6, 'DA2', 1.02, 0.056, 25000, 0.0084, 'whitedwarf'],
  ['eps_eri', 'Эпсилон Эридана', 53.233, -9.458, 10.5, 'K2V', 0.82, 0.34, 5084, 0.735],
  ['procyon', 'Процион', 114.825, 5.225, 11.46, 'F5IV', 1.5, 6.93, 6530, 2.05],
  ['tau_ceti', 'Тау Кита', 26.017, -15.937, 11.9, 'G8V', 0.78, 0.52, 5344, 0.79],
  ['altair', 'Альтаир', 297.696, 8.868, 16.7, 'A7V', 1.79, 10.6, 7700, 1.8],
  ['vega', 'Вега', 279.235, 38.784, 25.0, 'A0V', 2.14, 40, 9600, 2.36],
  ['fomalhaut', 'Фомальгаут', 344.413, -29.622, 25.1, 'A3V', 1.92, 16.6, 8590, 1.84],
  ['pollux', 'Поллукс', 116.329, 28.026, 33.8, 'K0III', 1.91, 32.7, 4586, 8.8],
  ['arcturus', 'Арктур', 213.915, 19.182, 36.7, 'K1.5III', 1.08, 170, 4286, 25.4],
  ['capella', 'Капелла', 79.172, 45.998, 42.9, 'G3III', 2.6, 79, 4970, 12],
  ['aldebaran', 'Альдебаран', 68.980, 16.509, 65, 'K5III', 1.16, 439, 3910, 44],
  ['regulus', 'Регул', 152.093, 11.967, 79, 'B8IV', 3.8, 316, 12460, 4.35],
  ['spica', 'Спика', 201.298, -11.161, 250, 'B1V', 11.4, 20500, 25300, 7.5],
  ['canopus', 'Канопус', 95.988, -52.696, 310, 'A9II', 8, 10700, 7400, 71],
  ['polaris', 'Полярная', 37.954, 89.264, 433, 'F7Ib', 5.4, 1260, 6015, 37.5],
  ['betelgeuse', 'Бетельгейзе', 88.793, 7.407, 550, 'M1Ia', 16.5, 100000, 3600, 764],
  ['antares', 'Антарес', 247.352, -26.432, 550, 'M1.5Iab', 12, 75000, 3660, 680],
  ['rigel', 'Ригель', 78.634, -8.202, 860, 'B8Ia', 21, 120000, 12100, 79],
  ['deneb', 'Денеб', 310.358, 45.280, 2600, 'A2Ia', 19, 196000, 8525, 203],
  ['cygx1', 'Лебедь X-1', 299.590, 35.202, 7200, 'BH', 21.2, 0, 0, 0, 'blackhole'],
  ['sgra', 'Стрелец A*', 266.417, -29.008, 26000, 'BH', 4.15e6, 0, 0, 0, 'blackhole'],
];

export function makeRealStars(mw) {
  const out = [];
  for (const r of REAL) {
    const [id, name, ra, dec, dist, spec, M, L, T, R, kind] = r;
    const dir = radecToWorld(ra, dec);
    const wx = dir.x * dist, wy = dir.y * dist, wz = dir.z * dist;
    const isBH = kind === 'blackhole';
    const k = kind || 'star';
    const lc = spec.includes('III') ? 'III' : spec.includes('I') && !spec.includes('IV') ? 'I' : 'V';
    const phys = { kind: k, mass: M, lum: L, radius: isBH ? 2 * 6.674e-11 * M * 1.989e30 / 299792458 ** 2 / R_SUN : R, temp: T, stage: isBH ? 'bh' : (lc === 'I' ? (T < 5000 ? 'rsg' : 'bsg') : lc === 'III' ? 'giant' : k === 'whitedwarf' ? 'wd' : 'ms'), lumClass: lc, age: 1e9 };
    const rec = {
      id: 'real:' + id, name, code: spec === 'BH' ? (id === 'sgra' ? 'Sgr A*' : 'Cyg X-1') : name, gal: mw, real: true, wx, wy, wz, phys,
      spec: isBH ? 'BH' : spec, cls: isBH ? (id === 'sgra' ? 'Сверхмассивная чёрная дыра в центре Галактики' : 'Чёрная дыра (рентгеновская двойная)') : null,
      col: isBH ? tempToRGB(8000) : tempToRGB(T), vis: isBH ? bhDiskLum(M) : L, seed: isBH ? bhDiskSeed(id) : hashStr(id), band: -1,
    };
    out.push(rec);
  }
  return out;
}
// зерно, при котором у дыры гарантированно есть диск
function bhDiskSeed(id) { let s = hashStr(id); while (!bhHasDisk(s)) s = (s + 1) >>> 0; return s; }
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
