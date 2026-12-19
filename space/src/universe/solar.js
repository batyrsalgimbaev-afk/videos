// Солнечная система: реальные орбитальные и физические данные
import { Body, StarSystem } from './body.js';
import { Orbit } from '../core/kepler.js';
import { radecToWorld, poleFrame } from '../core/frames.js';
import { AU, DEG, DAY, M_SUN, R_SUN, L_SUN, M_EARTH } from '../core/const.js';
import { UPos } from '../core/upos.js';
import { tempToRGB } from './starphys.js';

const CENT = 36525 * DAY;
const KM = 1000;

// Таблица JPL (Standish): a, e, I, L, ϖ, Ω и их скорости за столетие
const PLANETS = [
  ['mercury', 'Меркурий', [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593], [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
  ['venus', 'Венера', [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255], [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418]],
  ['earth', 'Земля', [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0], [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0]],
  ['mars', 'Марс', [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
  ['jupiter', 'Юпитер', [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
  ['saturn', 'Сатурн', [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  ['uranus', 'Уран', [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503], [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
  ['neptune', 'Нептун', [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]],
  ['pluto', 'Плутон', [39.48211675, 0.24882730, 17.14001206, 238.92903833, 224.06891629, 110.30393684], [-0.00031596, 0.00005170, 0.00004818, 145.20780515, -0.04062942, -0.01183482]],
];

// Физика: радиус (км), масса (кг), период вращения (ч), полюс RA/Dec, данные для описания
const PHYS = {
  mercury: { r: 2439.7, m: 3.3011e23, rot: 1407.6, ra: 281.01, dec: 61.45, cls: 'Каменистая планета', T: 440, P: 0, A: 0.088,
    surf: { kind: 'terrain', preset: 'mercury', amp: 4500, craters: 1.0 } },
  venus: { r: 6051.8, m: 4.8675e24, rot: -5832.5, ra: 272.76, dec: 67.16, cls: 'Каменистая планета', T: 737, P: 92, A: 0.76,
    surf: { kind: 'terrain', preset: 'venus', amp: 5000, craters: 0.05 },
    atmo: { H: 15900, top: 250000, rayleigh: [9e-6, 7.5e-6, 4.0e-6], mie: [8e-6, 7e-6, 5e-6], mieH: 15000, g: 0.7, absorb: [0.6e-6, 1.4e-6, 4.5e-6], thick: true },
    clouds: { coverage: 1.0, alt: 60000, color: [0.96, 0.88, 0.70], opacity: 1.0, scale: 3, speed: 4e-6, bands: 0.6 } },
  earth: { r: 6371.0, m: 5.9722e24, rot: 23.9344696, ra: 0, dec: 90, cls: 'Каменистая планета (обитаемая)', T: 288, P: 1, A: 0.306, W0: 280.46 + 180,
    surf: { kind: 'terrain', preset: 'earth', amp: 8000, sea: true, craters: 0 },
    atmo: { H: 8000, top: 100000, rayleigh: [5.8e-6, 13.5e-6, 33.1e-6], mie: [21e-6, 21e-6, 21e-6], mieH: 1200, g: 0.76, absorb: [0.65e-6, 1.88e-6, 0.085e-6] },
    clouds: { coverage: 0.46, alt: 7000, color: [1, 1, 1], opacity: 0.92, scale: 5, speed: 1e-5 } },
  mars: { r: 3389.5, m: 6.4171e23, rot: 24.6229, ra: 317.68, dec: 52.89, cls: 'Каменистая планета', T: 210, P: 0.006, A: 0.25,
    surf: { kind: 'terrain', preset: 'mars', amp: 10000, craters: 0.45 },
    atmo: { H: 11100, top: 90000, rayleigh: [0.25e-6, 0.45e-6, 0.9e-6], mie: [17e-6, 11.5e-6, 6.5e-6], mieH: 11000, g: 0.65, absorb: [0, 0.4e-6, 1.3e-6] },
    clouds: { coverage: 0.08, alt: 20000, color: [1, 0.95, 0.9], opacity: 0.5, scale: 4, speed: 1e-5 } },
  jupiter: { r: 69911, m: 1.89819e27, rot: 9.925, ra: 268.06, dec: 64.50, cls: 'Газовый гигант', T: 165, P: null, A: 0.343,
    surf: { kind: 'gas', preset: 'jupiter' },
    atmo: { H: 27000, top: 400000, rayleigh: [1.2e-6, 2.4e-6, 5.0e-6], mie: [2e-6, 2e-6, 2e-6], mieH: 20000, g: 0.7, absorb: [0, 0, 0] },
    rings: { bands: [[122500, 129000, 0.03]], color: [0.55, 0.47, 0.40], seed: 5 } },
  saturn: { r: 58232, m: 5.6834e26, rot: 10.656, ra: 40.59, dec: 83.54, cls: 'Газовый гигант', T: 134, P: null, A: 0.342,
    surf: { kind: 'gas', preset: 'saturn' },
    atmo: { H: 59500, top: 600000, rayleigh: [1.0e-6, 1.8e-6, 3.5e-6], mie: [1.5e-6, 1.5e-6, 1.5e-6], mieH: 40000, g: 0.7, absorb: [0, 0, 0] },
    rings: { bands: [[66900, 74658, 0.02], [74658, 92000, 0.16], [92000, 117580, 0.92], [117580, 122170, 0.10], [122170, 133400, 0.62], [133400, 133700, 0.02], [133700, 136775, 0.55], [140180, 140300, 0.6]],
      color: [0.82, 0.74, 0.60], seed: 7 } },
  uranus: { r: 25362, m: 8.6810e25, rot: -17.24, ra: 257.31, dec: -15.18, cls: 'Ледяной гигант', T: 76, P: null, A: 0.30,
    surf: { kind: 'gas', preset: 'uranus' },
    atmo: { H: 27700, top: 300000, rayleigh: [1.5e-6, 4.0e-6, 6.0e-6], mie: [1e-6, 1e-6, 1e-6], mieH: 20000, g: 0.7, absorb: [2.5e-6, 0.3e-6, 0.2e-6] },
    rings: { bands: [[41837, 42000, 0.25], [42200, 42300, 0.2], [44700, 44800, 0.2], [47100, 47200, 0.3], [50000, 51149, 0.45]], color: [0.35, 0.35, 0.36], seed: 9 } },
  neptune: { r: 24622, m: 1.02413e26, rot: 16.11, ra: 299.36, dec: 43.46, cls: 'Ледяной гигант', T: 72, P: null, A: 0.29,
    surf: { kind: 'gas', preset: 'neptune' },
    atmo: { H: 19700, top: 250000, rayleigh: [1.2e-6, 3.5e-6, 8.0e-6], mie: [1e-6, 1e-6, 1e-6], mieH: 20000, g: 0.7, absorb: [3.5e-6, 0.4e-6, 0.1e-6] },
    rings: { bands: [[41900, 42000, 0.12], [53200, 53300, 0.1], [62900, 63000, 0.15]], color: [0.4, 0.38, 0.36], seed: 11 } },
  pluto: { r: 1188.3, m: 1.303e22, rot: -153.2935, ra: 132.99, dec: -6.16, cls: 'Карликовая планета', T: 44, P: 0.00001, A: 0.72,
    surf: { kind: 'terrain', preset: 'pluto', amp: 4000, craters: 0.5 },
    atmo: { H: 50000, top: 200000, rayleigh: [0.05e-6, 0.12e-6, 0.3e-6], mie: [0.06e-6, 0.06e-6, 0.06e-6], mieH: 30000, g: 0.7, absorb: [0, 0, 0] } },
};

// Спутники: [id, имя, родитель, a (км), e, i (°), период (сут), радиус (км), масса (кг), пресет, L0 (°)]
const MOONS = [
  ['phobos', 'Фобос', 'mars', 9376, 0.0151, 1.08, 0.31891023, 11.27, 1.0659e16, 'rock', 0],
  ['deimos', 'Деймос', 'mars', 23463, 0.00033, 1.79, 1.263, 6.2, 1.4762e15, 'rock', 120],
  ['io', 'Ио', 'jupiter', 421700, 0.0041, 0.05, 1.769138, 1821.6, 8.9319e22, 'io', 106.08],
  ['europa', 'Европа', 'jupiter', 671034, 0.009, 0.47, 3.551181, 1560.8, 4.7998e22, 'europa', 175.73],
  ['ganymede', 'Ганимед', 'jupiter', 1070412, 0.0013, 0.20, 7.154553, 2634.1, 1.4819e23, 'ganymede', 120.56],
  ['callisto', 'Каллисто', 'jupiter', 1882709, 0.0074, 0.19, 16.689018, 2410.3, 1.0759e23, 'callisto', 84.44],
  ['mimas', 'Мимас', 'saturn', 185539, 0.0196, 1.57, 0.942422, 198.2, 3.75e19, 'ice', 10],
  ['enceladus', 'Энцелад', 'saturn', 237948, 0.0047, 0.01, 1.370218, 252.1, 1.08e20, 'enceladus', 77],
  ['tethys', 'Тефия', 'saturn', 294619, 0.0001, 1.12, 1.887802, 531.1, 6.17e20, 'ice', 150],
  ['dione', 'Диона', 'saturn', 377396, 0.0022, 0.02, 2.736915, 561.4, 1.095e21, 'ice', 220],
  ['rhea', 'Рея', 'saturn', 527108, 0.0013, 0.35, 4.518212, 763.8, 2.306e21, 'ice', 300],
  ['titan', 'Титан', 'saturn', 1221870, 0.0288, 0.35, 15.945, 2574.7, 1.3452e23, 'titan', 30],
  ['iapetus', 'Япет', 'saturn', 3560820, 0.0283, 15.47, 79.3215, 734.5, 1.806e21, 'iapetus', 200],
  ['miranda', 'Миранда', 'uranus', 129390, 0.0013, 4.23, 1.413479, 235.8, 6.4e19, 'ice', 40],
  ['ariel', 'Ариэль', 'uranus', 191020, 0.0012, 0.26, 2.520379, 578.9, 1.25e21, 'ice', 100],
  ['umbriel', 'Умбриэль', 'uranus', 266000, 0.0039, 0.13, 4.144177, 584.7, 1.27e21, 'rock', 190],
  ['titania', 'Титания', 'uranus', 435910, 0.0011, 0.34, 8.705872, 788.4, 3.4e21, 'ice', 260],
  ['oberon', 'Оберон', 'uranus', 583520, 0.0014, 0.06, 13.463239, 761.4, 3.08e21, 'ice', 330],
  ['triton', 'Тритон', 'neptune', 354759, 0.000016, 156.885, 5.876854, 1353.4, 2.14e22, 'triton', 60],
  ['charon', 'Харон', 'pluto', 19591, 0.0002, 0.08, 6.387230, 606, 1.586e21, 'ice', 0],
];

function poleOf(ra, dec) { return radecToWorld(ra, dec); }

const COMP = {
  mercury: 'экзосфера (Na, K, O)', venus: 'CO₂ 96,5%, N₂ 3,5%', earth: 'N₂ 78%, O₂ 21%, Ar 0,9%', mars: 'CO₂ 95%, N₂ 2,8%, Ar 2%',
  jupiter: 'H₂ 90%, He 10%, CH₄, NH₃', saturn: 'H₂ 96%, He 3%, CH₄', uranus: 'H₂ 83%, He 15%, CH₄ 2,3%', neptune: 'H₂ 80%, He 19%, CH₄ 1,5%', pluto: 'N₂, CH₄, CO (разреженная)',
};
export function buildSolarSystem() {
  const sys = new StarSystem({ id: 'sol', name: 'Солнечная система', origin: new UPos() });
  const sun = new Body({
    id: 'sun', name: 'Солнце', kind: 'star', cls: 'Жёлтый карлик G2V', mass: M_SUN, radius: R_SUN, real: true,
    rot: { period: 25.38 * DAY, pole: poleOf(286.13, 63.87) },
    star: { temp: 5772, lum: L_SUN, spec: 'G2V', color: tempToRGB(5772), age: 4.6e9 },
    phys: { T: 5772 }, seed: 1,
  });
  const byId = {};
  for (const [id, name, el, rate] of PLANETS) {
    const [a, e, I, L, wbar, node] = el;
    const [ra_, re, rI, rL, rw, rn] = rate;
    const ph = PHYS[id];
    const orbit = new Orbit({
      a: a * AU, e, i: I * DEG, node: node * DEG, peri: (wbar - node) * DEG, M0: (L - wbar) * DEG, epoch: 0,
      period: 360 / (rL - rw) * CENT,
      da: ra_ * AU / CENT, de: re / CENT, di: rI * DEG / CENT, dNode: rn * DEG / CENT, dPeri: (rw - rn) * DEG / CENT,
    });
    const body = new Body({
      id, name, kind: id === 'pluto' ? 'dwarf' : 'planet', cls: ph.cls, mass: ph.m, radius: ph.r * KM, orbit, real: true,
      rot: { period: ph.rot * 3600, pole: poleOf(ph.ra, ph.dec), W0: (ph.W0 || 0) * DEG },
      surf: { ...ph.surf, seed: 1000 + id.length * 37 + id.charCodeAt(0) },
      atmo: ph.atmo || null, clouds: ph.clouds || null,
      rings: ph.rings ? { ...ph.rings, bands: ph.rings.bands.map(([r0, r1, o]) => [r0 * KM, r1 * KM, o]), inner: ph.rings.bands[0][0] * KM, outer: ph.rings.bands[ph.rings.bands.length - 1][1] * KM } : null,
      phys: { T: ph.T, P: ph.P, albedo: ph.A, comp: COMP[id] },
      seed: 1000 + id.charCodeAt(0) * 13 + id.length,
    });
    sun.add(body);
    byId[id] = body;
  }
  // Луна — орбита относительно эклиптики, реальные элементы на J2000
  const moon = new Body({
    id: 'moon', name: 'Луна', kind: 'moon', cls: 'Спутник Земли', mass: 7.342e22, radius: 1737.4 * KM, real: true,
    orbit: new Orbit({ a: 384400 * KM, e: 0.0549, i: 5.145 * DEG, node: 125.0445 * DEG, peri: 318.15 * DEG, M0: 134.963 * DEG, epoch: 0,
      period: 27.321661 * DAY, dNode: -2 * Math.PI / (18.612958 * 365.25 * DAY), dPeri: 2 * Math.PI / (5.997 * 365.25 * DAY) }),
    rot: { period: 27.321661 * DAY, pole: poleOf(269.9949, 66.5392), locked: true },
    surf: { kind: 'terrain', preset: 'moon', amp: 6000, craters: 1.0, seed: 4242 },
    phys: { T: 250, P: 0, albedo: 0.11 }, seed: 4242,
  });
  byId.earth.add(moon);
  for (const [id, name, pid, a, e, inc, per, r, m, preset, L0] of MOONS) {
    const parent = byId[pid];
    const frame = poleFrame(parent.pole.x, parent.pole.y, parent.pole.z);
    const seed = 5000 + id.charCodeAt(0) * 31 + id.charCodeAt(1) * 7 + id.length;
    const body = new Body({
      id, name, kind: 'moon', cls: `Спутник (${parent.name})`, mass: m, radius: r * KM, real: true,
      orbit: new Orbit({ a: a * KM, e, i: inc * DEG, node: 0, peri: 0, M0: L0 * DEG, epoch: 0, period: per * DAY, frame }),
      rot: { period: per * DAY, pole: parent.pole, locked: id !== 'triton' || true },
      surf: { kind: 'terrain', preset, amp: Math.min(8000, r * KM * 0.012), craters: preset === 'io' || preset === 'titan' || preset === 'europa' ? 0.05 : preset === 'enceladus' ? 0.4 : 0.9, seed },
      atmo: preset === 'titan' ? { H: 21000, top: 400000, rayleigh: [2.0e-6, 2.6e-6, 3.5e-6], mie: [9e-6, 6.5e-6, 3e-6], mieH: 40000, g: 0.75, absorb: [0.3e-6, 1.6e-6, 4.5e-6], thick: true } : null,
      phys: { comp: preset === 'titan' ? 'N₂ 95%, CH₄ 5%' : preset === 'io' ? 'SO₂ (следы)' : 'нет', T: preset === 'titan' ? 94 : preset === 'io' ? 110 : r > 1000 ? 110 : 80, P: preset === 'titan' ? 1.45 : 0, albedo: 0.3 },
      seed,
    });
    parent.add(body);
  }
  sys.setRoot(sun);
  return sys;
}

export const SOLAR_PLANET_IDS = PLANETS.map((p) => p[0]);
