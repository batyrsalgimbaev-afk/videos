// Генерация планетных систем по физическим моделям (детерминированно по сиду звезды)
import { Body, StarSystem } from './body.js';
import { Orbit } from '../core/kepler.js';
import { RNG } from '../core/rng.js';
import { G, AU, M_SUN, R_SUN, L_SUN, M_EARTH, R_EARTH, M_JUP, R_JUP, DAY, YEAR, K_B, M_H, DEG } from '../core/const.js';
import { msLum, describeStar, tempToRGB, bhHasDisk, bhDiskLum } from './starphys.js';
import { planetLetter, roman } from './names.js';
import { starName, starInfo, starUPos } from './catalog.js';
import { poleFrame } from '../core/frames.js';
import { makeGasPreset } from '../render/bodymats.js';

const TAU = Math.PI * 2;
const vthermal = (T, amu) => Math.sqrt(2 * K_B * T / (amu * M_H));

function randomPole(rng, tiltSigma, ref) {
  // наклон относительно опорного полюса (по умолчанию — ось y мира со случайным разбросом)
  const tilt = Math.min(Math.PI, Math.abs(rng.normal() * tiltSigma));
  const az = rng.range(0, TAU);
  const r = ref || { x: 0, y: 1, z: 0 };
  const m = poleFrame(r.x, r.y, r.z);
  const lx = Math.sin(tilt) * Math.cos(az), ly = Math.cos(tilt), lz = Math.sin(tilt) * Math.sin(az);
  return { x: m[0] * lx + m[1] * ly + m[2] * lz, y: m[3] * lx + m[4] * ly + m[5] * lz, z: m[6] * lx + m[7] * ly + m[8] * lz, tilt };
}

export function makeStarBody(rec) {
  const p = rec.phys;
  const info = starInfo(rec);
  const rng = new RNG(rec.seed ^ 0x5717);
  let rot = 25 * DAY;
  if (p.kind === 'whitedwarf') rot = rng.range(0.5, 30) * 3600;
  else if (p.kind === 'neutron') rot = p.spin || 1;
  else if (p.kind === 'blackhole') rot = 1;
  else if (p.stage === 'giant' || p.stage === 'rsg') rot = rng.range(1, 20) * YEAR;
  else if (p.temp > 7000) rot = rng.range(0.5, 3) * DAY;
  else rot = rng.range(10, 45) * DAY;
  const pole = randomPole(rng, 1.0);
  const b = new Body({
    id: rec.id + '/*', name: starName(rec), kind: p.kind === 'star' ? 'star' : p.kind, cls: `${info.cls}${info.spec && info.spec !== 'BH' ? ' ' + info.spec : ''}`,
    mass: p.mass * M_SUN, radius: Math.max(p.radius * R_SUN, 1), rot: { period: rot, pole },
    star: { temp: p.temp, lum: p.lum * L_SUN, spec: info.spec, color: rec.col, age: p.age, pulsar: p.pulsar, stage: p.stage },
    phys: { T: p.temp }, seed: rec.seed,
  });
  if (p.kind === 'blackhole') {
    // аккреционный диск у части чёрных дыр; его свет освещает систему
    const disk = bhHasDisk(rec.seed);
    const acc = rng.range(0.3, 1);
    b.bh = { disk, diskIn: 3, diskOut: rng.range(12, 30), accretion: acc, spinDir: rng.chance(0.5) ? 1 : -1, diskT: 3800 + 4500 * acc };
    if (disk) {
      b.star.lum = bhDiskLum(p.mass, acc) * L_SUN;
      b.star.temp = b.bh.diskT;
      b.star.color = tempToRGB(b.bh.diskT);
    } else b.star.lum = 0;
  }
  return b;
}

export function generateSystem(rec) {
  const p = rec.phys;
  const rng = new RNG(rec.seed ^ 0xc0ffee);
  const sys = new StarSystem({ id: rec.id, name: `Система ${starName(rec)}`, origin: starUPos(rec), ref: rec });
  const star = makeStarBody(rec);
  sys.setRoot(star);
  // планеты бывают не у всех
  const M = p.mass0 || p.mass;
  let chance = 0.85;
  if (p.kind === 'neutron') chance = 0.06;
  else if (p.kind === 'blackhole') chance = 0.04;
  else if (p.kind === 'whitedwarf') chance = 0.4;
  else if (M > 8) chance = 0.25;
  if (!rng.chance(chance)) { sys.register(star); return finalize(sys); }

  const Lms = msLum(Math.min(M, 60));
  const Lnow = Math.max(p.lum, 1e-6);
  const Mstar = p.mass;
  const Z = Math.pow(10, rng.normal() * 0.2) * (rec.gal && rec.phys.age > 9e9 ? 0.5 : 1);
  const diskMass = 0.012 * Math.min(M, 8) * Math.pow(10, rng.normal() * 0.35); // M☉
  const snow = 2.7 * Math.sqrt(Lms);       // а.е.
  const aIn = Math.max(0.015, Math.sqrt(Lms) * rng.logUniform(0.03, 0.5));
  const aOut = 35 * Math.cbrt(Math.min(M, 8)) * rng.range(0.6, 1.4);
  const sigma0 = 70 * (diskMass / 0.012) * Z; // кг/м² твёрдого вещества на 1 а.е.
  const planets = [];
  let a = aIn;
  let giants = 0;
  while (a < aOut && planets.length < 11) {
    const beyond = a > snow;
    const sig = sigma0 * Math.pow(a, -1.5) * (beyond ? 3.5 : 1);
    // изоляционная масса (в массах Земли)
    const Miso = 0.1 * Math.pow(sig / 70, 1.5) * Math.pow(a, 3) / Math.sqrt(Math.max(0.08, Mstar));
    // рост за время жизни диска замедляется с расстоянием
    const tGrow = Math.pow(a / 5, 2.5) * 3e6 / Math.max(0.3, sig / 30);
    const growth = Math.min(1, 6e6 / tGrow);
    // внутри снеговой линии — слияние зародышей и дрейф камешков
    let Mcore = Miso * (beyond ? rng.range(2, 6) * (0.3 + 0.7 * growth) : rng.range(3, 14) * (1 + 0.6 / (a + 0.05)));
    Mcore = Math.max(0.01, Mcore * Math.pow(10, rng.normal() * 0.25));
    let kind = 'rocky', Mp = Mcore, wmf, cmf = rng.range(0.18, 0.42), env = 0;
    wmf = beyond ? rng.range(0.15, 0.5) : Math.pow(10, rng.range(-5, -1.7));
    const Mcrit = 6 * rng.range(0.7, 1.5);
    const gasLeft = rng.next() < Math.exp(-giants * 0.5) * Math.min(1, diskMass / 0.005);
    if (Mcore > Mcrit && beyond && gasLeft && growth > 0.15) {
      kind = 'gas';
      const Mgas = Math.exp(rng.range(Math.log(30), Math.log(1500))) * Math.min(2, diskMass / 0.012) * Math.sqrt(Math.min(M, 4));
      Mp = Mcore + Mgas;
      giants++;
    } else if (Mcore > 2.0 && beyond) {
      kind = 'icegiant'; env = rng.range(0.05, 0.2); Mp = Mcore * (1 + env * 1.5);
    } else if (Mcore > 3.0 && !beyond && rng.chance(0.45)) {
      kind = 'subnep'; env = rng.range(0.005, 0.05); Mp = Mcore * (1 + env);
    }
    planets.push({ a, Mp, kind, wmf, cmf, env, formed: a });
    // шаг по взаимным радиусам Хилла
    const mu = Mp * M_EARTH / (Mstar * M_SUN);
    const k = (kind === 'gas' ? rng.range(9, 14) : rng.range(14, 26)) * Math.cbrt(2 * mu / 3);
    a *= Math.max(1.3, 1 + k) * rng.range(1.05, 1.6);
  }
  // миграция: горячие юпитеры
  const g0 = planets.findIndex((q) => q.kind === 'gas');
  if (g0 >= 0 && rng.chance(0.12 * Math.min(2, diskMass / 0.012))) {
    const gp = planets[g0];
    gp.a = rng.range(0.025, 0.09) * Math.max(0.6, Math.sqrt(Lms) * 0.8);
    gp.migrated = true;
    // внутренние планеты рассеяны
    for (let i = g0 - 1; i >= 0; i--) planets.splice(i, 1);
  }
  // рассеяние гигантов: эксцентриситеты
  const scatter = giants >= 2 && rng.chance(0.35);
  planets.sort((x, y) => x.a - y.a);
  // судьба планет у проэволюционировавших звёзд
  const Rst = p.radius * R_SUN / AU;
  const engulf = p.stage === 'giant' || p.stage === 'rsg' || p.kind === 'whitedwarf' || p.kind === 'neutron' || p.kind === 'blackhole' ? Math.max(Rst * 1.5, p.kind === 'star' ? 0 : 1.5) : Rst * 3;
  const out = planets.filter((q) => q.a > engulf);
  if (p.kind === 'whitedwarf' || p.kind === 'neutron') for (const q of out) q.a *= M / Math.max(0.5, p.mass) * 0.5 + 0.5; // расширение орбит при потере массы
  let idx = 0;
  const sname = starName(rec);
  for (const q of out) {
    const b = makePlanet(q, idx, sname, rec, star, rng, Lnow, scatter, snow);
    star.add(b);
    idx++;
  }
  sys.register(star);
  // удалить дубли регистрации
  sys.bodies = [...new Set(sys.bodies)];
  return finalize(sys);
}

function finalize(sys) {
  sys.bodies = [...new Set(sys.bodies)];
  sys.update(0);
  return sys;
}

function makePlanet(q, idx, sname, rec, star, rng, Lnow, scatter, snow) {
  const p = rec.phys;
  const Mst = star.mass;
  const a = q.a * AU;
  const e = scatter && q.kind !== 'rocky' ? Math.min(0.6, Math.abs(rng.normal() * 0.2)) : Math.min(0.3, Math.abs(rng.normal() * 0.035));
  const inc = Math.abs(rng.normal() * 1.5) * DEG;
  const period = TAU * Math.sqrt(a * a * a / (G * (Mst)));
  const orbit = new Orbit({ a, e, i: inc, node: rng.range(0, TAU), peri: rng.range(0, TAU), M0: rng.range(0, TAU), epoch: 0, period });
  const Mp = q.Mp * M_EARTH;
  // радиус по соотношениям масса–радиус
  let R;
  if (q.kind === 'gas') {
    const mj = Mp / M_JUP;
    R = R_JUP * Math.max(0.75, Math.min(1.12, 0.96 + 0.13 * Math.log10(mj)));
  } else if (q.kind === 'icegiant') R = R_EARTH * 3.9 * Math.pow(q.Mp / 17, 0.28) * (1 + q.env);
  else if (q.kind === 'subnep') R = R_EARTH * (1.07 - 0.21 * q.cmf) * Math.pow(q.Mp, 1 / 3.7) * (1 + 1.6 * Math.pow(q.env, 0.45));
  else R = R_EARTH * (1.07 - 0.21 * q.cmf) * Math.pow(q.Mp, 1 / 3.7) * (1 + 0.5 * Math.min(0.5, q.wmf));
  // равновесная температура
  const Tst = Math.max(p.temp, 100), Rst = p.radius * R_SUN;
  const Lfac = Lnow;
  let albedo = q.kind === 'gas' ? 0.4 : q.kind === 'icegiant' ? 0.3 : 0.3;
  const Teq0 = 278.6 * Math.pow(Lfac, 0.25) / Math.sqrt(q.a); // при A=0
  let Teq = Teq0 * Math.pow(1 - albedo, 0.25);
  if (q.kind === 'gas' && Teq > 1000) R *= 1 + 0.35 * Math.min(1, (Teq - 1000) / 1000);
  const g = G * Mp / (R * R);
  const vesc = Math.sqrt(2 * G * Mp / R);
  // приливный захват
  const lockR = 0.5 * Math.cbrt(Mst / M_SUN) * Math.pow(Math.max(p.age || 4e9, 1e8) / 4.5e9, 1 / 6) * Math.pow(q.Mp, -0.08);
  const locked = q.a < lockR && q.kind !== 'gas';
  const rotP = locked ? period : (q.kind === 'gas' || q.kind === 'icegiant' ? rng.range(8, 18) * 3600 : Math.exp(rng.range(Math.log(10), Math.log(80))) * 3600) * (rng.chance(0.1) ? -1 : 1);
  const pole = locked ? { x: 0, y: 1, z: 0 } : randomPole(rng, 0.45);
  const name = `${sname} ${planetLetter(idx)}`;
  const seed = (rec.seed ^ (idx * 0x9e3779b1)) >>> 0;
  const d = { id: `${rec.id}/${idx}`, name, kind: 'planet', mass: Mp, radius: R, orbit, rot: { period: rotP, pole }, seed };
  let cls, surf, atmo = null, clouds = null, rings = null, P = 0, Ts = Teq, comp = '';
  if (q.kind === 'gas' || q.kind === 'icegiant' || q.kind === 'subnep') {
    const mj = Mp / M_JUP;
    if (q.kind === 'gas') cls = Teq > 1000 ? 'Горячий юпитер' : Teq > 400 ? 'Тёплый газовый гигант' : 'Газовый гигант';
    else if (q.kind === 'icegiant') cls = 'Ледяной гигант';
    else cls = 'Мини-нептун';
    const gas = makeGasPreset(seed, Teq, q.kind === 'gas' ? mj : 0.08);
    surf = { kind: 'gas', preset: 'proc', gas };
    const H = K_B * Math.max(Teq, 60) / (2.3 * M_H * g);
    const bl = Teq > 400 ? [1.0e-6, 1.5e-6, 2.2e-6] : [1.2e-6, 2.4e-6, 5.0e-6];
    atmo = { H, top: H * 14, rayleigh: bl, mie: [1.5e-6, 1.5e-6, 1.5e-6], mieH: H * 0.8, g: 0.7, absorb: q.kind !== 'gas' || Teq < 90 ? [3e-6, 0.4e-6, 0.1e-6] : [0, 0, 0] };
    comp = 'H₂, He' + (Teq < 150 ? ', CH₄' : '') + (Teq < 200 && q.kind === 'gas' ? ', NH₃' : '');
    // кольца
    const ringP = q.kind === 'gas' ? (Teq < 200 ? 0.45 : 0.15) : 0.25;
    if (rng.chance(ringP)) {
      const inner = R * rng.range(1.15, 1.5), outer = R * rng.range(1.9, 2.4);
      const bands = [];
      let r0 = inner;
      while (r0 < outer) { const w = (outer - inner) * rng.range(0.04, 0.3); bands.push([r0, Math.min(outer, r0 + w), rng.chance(0.2) ? rng.range(0.02, 0.1) : rng.range(0.25, 0.95)]); r0 += w + (rng.chance(0.3) ? (outer - inner) * rng.range(0.01, 0.06) : 0); }
      const icy = q.formed > snow;
      rings = { bands, inner, outer, color: icy ? [0.86, 0.8, 0.7] : [0.5, 0.42, 0.36], seed: seed + 7 };
      if (q.kind !== 'gas') for (const b of bands) b[2] *= 0.4;
    }
    albedo = q.kind === 'gas' ? (Teq > 1000 ? 0.1 : 0.4) : 0.3;
    Teq = Teq0 * Math.pow(1 - albedo, 0.25);
    Ts = Teq;
    P = null;
  } else {
    // каменистая планета: атмосфера, парниковый эффект, вода
    const Texo = Teq * 2.2 + (q.a < 0.1 ? 600 : 0);
    const keepN2 = vesc > 6 * vthermal(Texo, 28);
    const keepCO2 = vesc > 6 * vthermal(Texo, 44);
    const mdwarfStrip = p.temp < 3800 && q.a < 0.08 && rng.chance(0.6);
    let wmf = q.wmf;
    if (q.formed > snow && q.a < snow) wmf = Math.max(wmf, 0.1);
    let co2 = false;
    if ((keepN2 || keepCO2) && !mdwarfStrip) {
      P = Math.pow(10, rng.normal() * 0.6) * Math.pow(q.Mp, 1.1) * (wmf > 0.1 ? 3 : 1);
      if (!keepN2) { P *= 0.05; co2 = true; }
      if (Teq > 300 && wmf < 0.05 && rng.chance(0.55)) { P = rng.range(30, 120) * Math.pow(q.Mp, 0.5); co2 = true; }
      if (q.Mp < 0.2) P *= 0.02;
    }
    P = P || 0;
    // альбедо и парниковый эффект
    const tau = co2 && P > 5 ? 0.84 * Math.pow(P, 0.9) : 0.84 * Math.pow(P, 0.6);
    albedo = P > 30 ? 0.7 : wmf > 0.1 ? 0.32 : P > 0.1 ? 0.3 : 0.12;
    Teq = Teq0 * Math.pow(1 - albedo, 0.25);
    Ts = Teq * Math.pow(1 + 0.75 * tau, 0.25);
    const pressureOK = P > 0.006;
    let preset, sea = false, seaBias = 0, lifeHue = null;
    if (Ts > 1000) { preset = 'lava'; cls = 'Лавовая планета'; }
    else if (!pressureOK) {
      if (Ts < 160 && wmf > 0.05) { preset = 'frozen'; cls = 'Ледяная планета'; }
      else { preset = rng.chance(0.5) ? 'mercury' : 'rock'; cls = 'Каменистая безатмосферная планета'; }
    } else if (P > 15 && Ts > 400) { preset = 'venus'; cls = 'Планета с плотной атмосферой (венероподобная)'; }
    else if (wmf > 0.1) {
      if (Ts >= 273 && Ts < 400) { preset = 'ocean'; sea = true; cls = 'Океаническая планета'; }
      else if (Ts < 273) { preset = 'frozen'; cls = 'Ледяная планета (подлёдный океан)'; }
      else { preset = 'venus'; cls = 'Паровая планета'; }
    } else if (wmf > 3e-4 && Ts >= 268 && Ts < 373) {
      preset = 'earth'; sea = true; seaBias = Math.max(-0.25, Math.min(0.35, (Math.log10(wmf) + 3) * 0.12));
      const life = Ts < 330 && (p.age || 0) > 1.0e9 && p.kind === 'star';
      if (life) {
        cls = 'Землеподобная планета (с жизнью)';
        const hues = [[[0.31, 0.48, 0.18], [0.14, 0.27, 0.11]], [[0.45, 0.25, 0.42], [0.25, 0.12, 0.25]], [[0.55, 0.35, 0.15], [0.35, 0.18, 0.08]], [[0.18, 0.42, 0.40], [0.08, 0.25, 0.24]], [[0.5, 0.45, 0.2], [0.3, 0.27, 0.1]]];
        lifeHue = rng.chance(0.55) ? hues[0] : rng.pick(hues);
      } else { cls = 'Планета земного типа'; lifeHue = [[0.55, 0.47, 0.35], [0.42, 0.36, 0.28]]; }
    } else if (Ts < 130 && P > 0.5) { preset = 'titan'; cls = 'Холодная планета с метановой дымкой'; }
    else if (Ts < 250) { preset = wmf > 0.01 ? 'frozen' : 'mars'; cls = wmf > 0.01 ? 'Ледяная планета' : 'Холодная пустынная планета'; }
    else { preset = 'desert'; cls = 'Пустынная планета'; }
    const amp = Math.min(15000, 8000 / Math.sqrt(Math.max(0.2, g / 9.8)));
    surf = { kind: 'terrain', preset, amp, sea, seaBias, craters: pressureOK ? (P < 0.05 ? 0.3 : 0.02) : 0.9, seed, lifeHue, tempK: Ts };
    if (pressureOK) {
      const mu = co2 ? 44 : 28.5;
      const H = K_B * Ts / (mu * M_H * g);
      const n = P / Math.max(Ts, 50) * 288; // относительная плотность у поверхности
      const kR = n * (co2 ? 2.4 : 1);
      if (preset === 'venus') atmo = { H, top: H * 12, rayleigh: [9e-6, 7.5e-6, 4e-6], mie: [8e-6, 7e-6, 5e-6], mieH: H, g: 0.7, absorb: [0.6e-6, 1.4e-6, 4.5e-6], thick: true };
      else if (preset === 'titan') atmo = { H, top: H * 12, rayleigh: [2e-6, 2.6e-6, 3.5e-6], mie: [9e-6, 6.5e-6, 3e-6], mieH: H * 1.5, g: 0.75, absorb: [0.3e-6, 1.6e-6, 4.5e-6], thick: true };
      else if (preset === 'mars' || preset === 'desert') atmo = { H, top: H * 10, rayleigh: [5.8e-6 * kR, 13.5e-6 * kR, 33.1e-6 * kR], mie: [17e-6 * Math.min(1, P * 3 + 0.3), 11.5e-6 * Math.min(1, P * 3 + 0.3), 6.5e-6 * Math.min(1, P * 3 + 0.3)], mieH: H, g: 0.65, absorb: [0, 0.2e-6, 0.6e-6] };
      else atmo = { H, top: H * 12, rayleigh: [5.8e-6 * Math.min(kR, 8), 13.5e-6 * Math.min(kR, 8), 33.1e-6 * Math.min(kR, 8)], mie: [21e-6, 21e-6, 21e-6], mieH: 1200 * H / 8000, g: 0.76, absorb: preset === 'earth' && lifeHue && cls.includes('жизнью') ? [0.65e-6, 1.88e-6, 0.085e-6] : [0, 0, 0] };
      if (preset === 'earth' || preset === 'ocean') clouds = { coverage: rng.range(0.35, 0.7), alt: H * 0.9, color: [1, 1, 1], opacity: 0.95, scale: rng.range(3.5, 6), speed: rng.range(0.5, 2) * 1e-5, seed: seed % 97 };
      else if (preset === 'venus') clouds = { coverage: 1.0, alt: H * 3.5, color: preset === 'venus' && Ts < 600 ? [0.95, 0.93, 0.85] : [0.96, 0.86, 0.66], opacity: 1, scale: 3, speed: 4e-6, bands: 0.6, seed: seed % 97 };
      else if (preset === 'frozen' || preset === 'mars' || preset === 'desert') clouds = { coverage: rng.range(0.03, 0.15), alt: H * 1.5, color: [1, 0.97, 0.94], opacity: 0.6, scale: 4, speed: 1e-5, seed: seed % 97 };
      comp = preset === 'titan' ? 'N₂, CH₄' : co2 ? 'CO₂, N₂' : (lifeHue && cls.includes('жизнью') ? 'N₂, O₂, Ar' : 'N₂, CO₂, Ar');
    } else comp = 'нет (следы)';
    d.phys = { T: Ts, Teq, P, albedo, wmf, comp, locked };
  }
  d.cls = cls;
  d.surf = surf; d.atmo = atmo; d.clouds = clouds; d.rings = rings;
  d.phys = d.phys || { T: Ts, Teq, P, albedo, comp, locked };
  d.phys.hz = q.a / Math.sqrt(Math.max(Lnow, 1e-6));
  const body = new Body(d);
  // спутники
  makeMoons(body, q, rng, rec, star, Teq0);
  return body;
}

function makeMoons(pl, q, rng, rec, star, Teq0) {
  const Mp = pl.mass, Rp = pl.radius;
  const hill = pl.orbit.a * (1 - pl.orbit.e) * Math.cbrt(Mp / (3 * star.mass));
  const maxA = hill * 0.35;
  const list = [];
  if (q.kind === 'gas' || q.kind === 'icegiant') {
    const n = q.kind === 'gas' ? rng.int(1, 6) : rng.int(0, 4);
    const totM = Mp * (q.kind === 'gas' ? 2e-4 : 1e-4);
    let a = Rp * rng.range(3.5, 6);
    for (let i = 0; i < n && a < maxA; i++) {
      const m = totM * Math.exp(rng.normal() * 0.8) / n;
      list.push({ a, m });
      a *= rng.range(1.5, 2.3);
    }
  } else if (q.kind === 'rocky' && Mp > 0.05 * M_EARTH) {
    if (rng.chance(0.22)) list.push({ a: Rp * rng.range(20, 70), m: Mp * rng.range(0.003, 0.03) });
    if (rng.chance(0.15)) list.push({ a: Rp * rng.range(2.5, 8), m: rng.range(1e15, 1e18), tiny: true });
  }
  let i = 0;
  const frame = poleFrame(pl.pole.x, pl.pole.y, pl.pole.z);
  for (const s of list) {
    if (s.a > maxA || s.a < Rp * 2.5) continue;
    const icy = Teq0 < 180;
    const rho = icy ? 1800 : 3300;
    const R = Math.cbrt(3 * s.m / (4 * Math.PI * rho));
    const period = TAU * Math.sqrt(s.a ** 3 / (G * (Mp + s.m)));
    const seed = (pl.seed ^ ((i + 1) * 0x85ebca6b)) >>> 0;
    const ecc = Math.abs(rng.normal() * 0.01);
    // приливный разогрев (вулканизм) у близких массивных спутников
    const tidal = (Mp / M_JUP) * Math.pow(Rp * 6 / s.a, 5) * (ecc + 0.004) * 400;
    let preset = icy ? rng.pick(['ice', 'ice', 'europa', 'callisto', 'ganymede', 'enceladus']) : rng.pick(['moon', 'moon', 'rock', 'mercury']);
    if (tidal > 1 && R > 6e5) preset = icy ? 'europa' : 'io';
    let atmo = null, cls = 'Спутник', P = 0;
    const T = Teq0 * Math.pow(0.7, 0.25);
    const vesc = Math.sqrt(2 * G * s.m / R);
    if (R > 1.5e6 && T < 130 && vesc > 6 * vthermal(T * 1.5, 28) && rng.chance(0.4)) {
      preset = 'titan';
      const g = G * s.m / (R * R);
      const H = K_B * T / (28 * M_H * g);
      atmo = { H, top: H * 12, rayleigh: [2e-6, 2.6e-6, 3.5e-6], mie: [9e-6, 6.5e-6, 3e-6], mieH: H * 1.5, g: 0.75, absorb: [0.3e-6, 1.6e-6, 4.5e-6], thick: true };
      P = rng.range(0.5, 3);
      cls = 'Спутник с плотной атмосферой';
    } else if (preset === 'io') cls = 'Вулканический спутник';
    else if (icy) cls = 'Ледяной спутник';
    else cls = 'Каменистый спутник';
    const m = new Body({
      id: `${pl.id}/${i}`, name: `${pl.name} ${roman(i)}`, kind: 'moon', cls, mass: s.m, radius: R,
      orbit: new Orbit({ a: s.a, e: ecc, i: Math.abs(rng.normal() * 0.5) * DEG, node: rng.range(0, TAU), peri: rng.range(0, TAU), M0: rng.range(0, TAU), epoch: 0, period, frame }),
      rot: { period, pole: pl.pole, locked: true },
      surf: { kind: 'terrain', preset, amp: Math.min(8000, R * 0.012), craters: preset === 'io' || preset === 'titan' || preset === 'europa' ? 0.05 : 0.9, seed },
      atmo, phys: { T, P, albedo: icy ? 0.6 : 0.12, comp: atmo ? 'N₂, CH₄' : 'нет', locked: true }, seed,
    });
    pl.add(m);
    i++;
  }
}
