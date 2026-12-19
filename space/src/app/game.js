// Главный модуль игры: связывает Вселенную, рендер, камеру, управление и интерфейс
import * as THREE from 'three';
import { Engine, PRESETS } from '../render/engine.js';
import { WorkerPool } from '../render/terrain/pool.js';
import { Clock } from '../core/time.js';
import { UPos } from '../core/upos.js';
import { LY, AU, L_SUN, R_SUN, M_SUN, G, C, DAY, YEAR, R_EARTH } from '../core/const.js';
import { m3mulT } from '../core/frames.js';
import { makeMilkyWay, makeRealStars } from '../universe/universe.js';
import { Cosmos } from '../universe/cosmos.js';
import { GalaxyImpostors } from '../render/galaxies.js';
import { Nebulae } from '../universe/nebulae.js';
import { NebulaRenderer } from '../render/nebula.js';
import { StarCatalog, starName, starInfo, starUPos } from '../universe/catalog.js';
import { buildSolarSystem } from '../universe/solar.js';
import { generateSystem } from '../universe/planetgen.js';
import { tempToRGB, bhHasDisk, bhDiskLum } from '../universe/starphys.js';
import { SystemRenderer } from '../render/system.js';
import { BlackHolePass } from '../render/blackhole.js';
import { GalaxyParticles } from '../render/galaxyview.js';
import { CameraRig } from './camera.js';
import { Input } from './input.js';
import { UI } from '../ui/ui.js';
import { Overlay } from '../ui/overlay.js';
import { GalaxyMap } from '../ui/map.js';
import { fmtDist, fmtSpeed, fmtMass, fmtRadius, fmtTime, fmtTemp, fmtNum } from '../core/format.js';

const DEFAULTS = { preset: 'medium', adaptive: true, fpsTarget: 45, orbits: true, labels: true, limiter: true, clouds: true, showFps: false, sens: 1 };
const KIND_RU = { star: 'Звезда', planet: 'Планета', dwarf: 'Карликовая планета', moon: 'Спутник', whitedwarf: 'Белый карлик', neutron: 'Нейтронная звезда', blackhole: 'Чёрная дыра' };
const _q = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _v = new THREE.Vector3(), _m3 = new THREE.Matrix3(), _m4 = new THREE.Matrix4();
const _p = { x: 0, y: 0 }, _t = { x: 0, y: 0, z: 0 }, _qInv = new THREE.Quaternion();
const MAX_SPEED = 1e7 * LY;
const GAL_POINT_K = 3e-8, GAL_QUAD_K = 0.35, NEB_K = 0.4;

function galParams(g) {
  const keys = ['id', 'code', 'name', 'type', 'seed', 'radius', 'Rd', 'zd', 'arms', 'pitch', 'armSharp', 'armStrength', 'armPhase', 'bulgeR', 'bulge', 'barLen', 'barAngle', 'axes', 'blobs', 'n0', 'sbh', 'youngBias', 'oldBias', 'dust', 'normAt', 'rot'];
  const o = {};
  for (const k of keys) if (g[k] !== undefined) o[k] = g[k];
  return JSON.parse(JSON.stringify(o));
}

export class Game {
  constructor() {
    this.settings = { ...DEFAULTS, ...this._loadSettings() };
    this.canvas = document.getElementById('gl');
    this.engine = new Engine(this.canvas, this.settings.preset);
    this.ui = new UI(this);
    this.ui.loading('создание Вселенной…');
    this.overlay = new Overlay(document.getElementById('overlay'));
    const nW = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 1));
    this.pool = new WorkerPool('worker.js', nW);
    this.clock = new Clock();
    // Вселенная
    this.mw = makeMilkyWay();
    this.galaxies = [this.mw];
    this.sunRec = {
      id: 'real:sun', name: 'Солнце', code: 'Солнце', real: true, gal: this.mw, wx: 0, wy: 0, wz: 0,
      phys: { kind: 'star', mass: 1, lum: 1, radius: 1, temp: 5772, stage: 'ms', lumClass: 'V', age: 4.6e9 },
      spec: 'G2V', cls: 'Жёлтый карлик', col: tempToRGB(5772), vis: 1, seed: 1, band: -1,
    };
    this.realStars = [this.sunRec, ...makeRealStars(this.mw)];
    const exclude = [];
    for (const r of this.realStars) {
      const l = this.mw.toLocal(UPos.fromLY(r.wx, r.wy, r.wz));
      r.lx = l.x; r.ly = l.y; r.lz = l.z;
      exclude.push({ x: l.x, y: l.y, z: l.z, r: r === this.sunRec ? 9 : 1.5 });
    }
    this._mwExclude = exclude;
    this.cosmos = new Cosmos(this.mw);
    this.galDesc = this.cosmos.mwDesc;
    this.galModel = this.mw;
    this.impostors = new GalaxyImpostors();
    this.engine.skyExtra = this.impostors.group;
    this.engine.sky.scene.add(this.impostors.group);
    this.galList = null; this.galListAt = null; this._galTexPending = 0;
    this.nebulae = new Nebulae();
    this.nebulae.setGalaxy(this.mw);
    this.nebR = new NebulaRenderer(this.engine.bgScene);
    this.catalog = new StarCatalog();
    this.catalog.setGalaxy(this.mw, this.realStars, exclude);
    this.catalog.setQuality(this.engine.quality.stars);
    this.sol = buildSolarSystem();
    this.sol.ref = this.sunRec;
    this.sysCache = new Map();
    this.system = null;
    this.sysRender = new SystemRenderer(this.engine, this.pool);
    // камера
    this.cam = new CameraRig();
    this.cam.limiter = this.settings.limiter;
    this.cam.surfaceFn = (b, l) => {
      const v = this.sysRender.views.get(b);
      return v && v.lod ? v.lod.heightAt(l.x, l.y, l.z) : null;
    };
    this.input = new Input(this.canvas, document.getElementById('joy'), { onKey: (e) => this._key(e) });
    this.input.sens = 0.0042 * this.settings.sens;
    this.input.bindHold(document.getElementById('bUp'), (on) => { this.input.vert = on ? 1 : (this.input.vert > 0 ? 0 : this.input.vert); });
    this.input.bindHold(document.getElementById('bDn'), (on) => { this.input.vert = on ? -1 : (this.input.vert < 0 ? 0 : this.input.vert); });
    this.map = new GalaxyMap(this);
    this.selected = null;   // {type:'body', body} | {type:'star', rec}
    this.exposure = 2.5;
    this.camLY = { x: 0, y: 0, z: 0 };
    this.camLocal = { x: 0, y: 0, z: 0 };
    this.frameN = 0;
    this.fpsAvg = 60; this.dtAvg = 1 / 60; this._adaptT = 0; this._fpsShow = 0;
    this.starLabels = [];
    this.sfOrigin = null; this.sfVersion = -1; this.sfSys = undefined;
    this.cubeAt = null; this.cubePending = null;
    this.timeJump = false;
    this._applyFps();
    this._startPosition();
    this._requestGalaxy();
    window.addEventListener('resize', () => this._resize());
    this._resize();
    this.last = performance.now();
    this.ui.loading('', true);
    this.ui.toast('Добро пожаловать в Безбрежье! Тап по объекту — информация, джойстик — полёт, щипок — скорость.');
    const loop = (t) => { requestAnimationFrame(loop); this._frame(t); };
    requestAnimationFrame(loop);
  }
  // ---------- настройки
  _loadSettings() { try { return JSON.parse(localStorage.getItem('bzb.settings') || '{}'); } catch { return {}; } }
  setSetting(k, v) {
    this.settings[k] = v;
    try { localStorage.setItem('bzb.settings', JSON.stringify(this.settings)); } catch { /* приватный режим */ }
    if (k === 'preset') {
      this.engine.setPreset(v);
      this.catalog.setQuality(this.engine.quality.stars);
      for (const view of this.sysRender.views.values()) if (view.lod) view.lod.setQuality(this.engine.quality.terrainN, this.engine.quality.lodFactor, this.engine.quality.maxChunks);
      this._requestGalaxy();
      this._resize();
    }
    if (k === 'sens') this.input.sens = 0.0042 * v;
    if (k === 'limiter') this.cam.limiter = v;
    if (k === 'showFps') this._applyFps();
    if (k === 'adaptive' && !v) this.engine.setRenderScale(this.engine.quality.scale);
  }
  _applyFps() { document.getElementById('fps').classList.toggle('hidden', !this.settings.showFps); }
  _resize() {
    const e = this.engine;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const fov = 2 * Math.atan(Math.tan(33 * Math.PI / 180) / Math.min(1, aspect)) * 180 / Math.PI;
    e.camera.fov = Math.max(50, Math.min(80, fov));
    e.resize(true);
    this.overlay.resize();
    this.map.resize();
  }
  // ---------- старт у Земли
  _startPosition() {
    this.sol.update(this.clock.t);
    this._setSystem(this.sol);
    this.placeNear(this.sol.find('earth'), 3.6, 0.68, 0.22);
    this.cam.look(0.18, -0.05);
    this.cam.userSpeed = 2e6;
  }
  // поставить камеру у тела: D — в радиусах, side — угол от направления на звезду (рад), elev — подъём над плоскостью
  placeNear(body, D, side = 0.6, elev = 0.2) {
    const sys = body.system;
    if (sys !== this.system) { sys.update(this.clock.t); this._setSystem(sys); }
    const star = sys.root;
    let sx = star.rel.x - body.rel.x, sy = star.rel.y - body.rel.y, sz = star.rel.z - body.rel.z;
    let sl = Math.hypot(sx, sy, sz);
    if (sl < 1) { sx = 1; sy = 0; sz = 0; sl = 1; }
    const ux = sx / sl, uz = sz / sl;
    const c = Math.cos(side), s = Math.sin(side);
    let dx = ux * c - uz * s, dy = elev, dz = uz * c + ux * s;
    const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
    const R = D * body.radius;
    this.cam.cancelAuto && (this.cam.auto = null);
    if (this.cam.frame) this.cam.detach();
    this.cam.landed = false;
    this.cam.pos.copy(body.upos(new UPos())).add(dx * R, dy * R, dz * R);
    _m4.lookAt(new THREE.Vector3(0, 0, 0), _v.set(-dx, -dy, -dz), new THREE.Vector3(0, 1, 0));
    this.cam.q.setFromRotationMatrix(_m4);
    if (!body.isStarLike()) this.cam.attach(body, false);
  }
  // ---------- частицы галактики для фона
  _requestGalaxy() {
    const q = this.engine.quality;
    const gal = this.galModel;
    this._galReq = (this._galReq || 0) + 1;
    const req = this._galReq;
    if (!gal) { if (this.galParticles) { this.engine.sky.setContent(null); this.galParticles.dispose(); this.galParticles = null; } this.cubeAt = null; return; }
    this.pool.submit({ type: 'galaxy', params: galParams(gal), nStars: q.galStars, nGlow: q.galGlow, nDust: q.galDust, imgN: 640 }, -1000, (d) => {
      if (req !== this._galReq) return;
      if (this.galParticles) this.galParticles.dispose();
      this.galParticles = new GalaxyParticles(gal, d);
      this.galData = d;
      this.engine.sky.setContent(this.galParticles);
      this.cubeAt = null;
      this.map.setGalaxyData(gal, d);
    });
  }
  _updateSky() {
    const sky = this.engine.sky;
    if (this.galModel && !this.galParticles) return;
    const c = this.camLY;
    if (!this.cubeAt) { this.cubePending = { ...c, local: { ...this.camLocal } }; sky.request(); this.cubeAt = { ...c }; this._cubeFull = true; }
    else {
      const dc = Math.hypot(c.x - this.cubeAt.x, c.y - this.cubeAt.y, c.z - this.cubeAt.z);
      const rc = this._skyRefD || 1e9;
      if (dc > Math.max(25, rc * 0.01) && sky.face >= 6) { this.cubePending = { ...c, local: { ...this.camLocal } }; sky.request(); this.cubeAt = { ...c }; }
    }
    const faces = this._cubeFull || !sky.ready ? 6 : 1;
    const done = sky.step(this.engine.renderer, faces, (f) => {
      if (f === 0) {
        // снаружи текущей галактики — плавный переход от частиц к изображению
        const t = this._outsideK(this.cubePending.local);
        if (this.galParticles) this.galParticles.setUniforms(this.cubePending.local, sky.size / 2, 1.0 - 0.85 * t, this.catalog.cap * 0.75, 1);
        const want = this.impostors.update(this.cubePending, sky.size / 2, GAL_POINT_K, GAL_QUAD_K, this.galDesc, t);
        for (const g of want) this._requestGalImage(g);
      }
    });
    if (done) this._cubeFull = false;
  }
  // 0 — внутри диска галактики, 1 — вид снаружи
  _outsideK(l) {
    const g = this.galModel;
    if (!g || !l) return 0;
    const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const r = Math.hypot(l.x, l.y, l.z);
    if (g.type === 'spiral') return Math.max(sm(g.zd * 2, g.zd * 9, Math.abs(l.y)), sm(g.radius * 0.95, g.radius * 1.35, Math.hypot(l.x, l.z)));
    return sm(g.radius * 0.7, g.radius * 1.4, r);
  }
  // ---------- галактики Вселенной
  _requestGalImage(g) {
    if (this._galTexPending >= 2 || this._galTexReq?.has(g.id)) return;
    this._galTexReq = this._galTexReq || new Set();
    this._galTexReq.add(g.id);
    this._galTexPending++;
    const m = this.cosmos.model(g);
    const N = this.engine.quality.cube >= 768 ? 256 : 128;
    this.pool.submit({ type: 'galimg', params: galParams(m), norm: m._norm, N }, -500, (d) => {
      this._galTexPending--;
      this._galTexReq.delete(g.id);
      this.impostors.addTexture(g.id, d.rgba, d.N);
      this.cubeAt = this.cubeAt ? { ...this.cubeAt, x: this.cubeAt.x + 1e9 } : null; // перерисовать небо
    });
  }
  _updateGalaxies(force) {
    const c = this.camLY;
    // список ближайших галактик (обновляется при заметном смещении)
    if (force || !this.galListAt || Math.hypot(c.x - this.galListAt.x, c.y - this.galListAt.y, c.z - this.galListAt.z) > 1.5e6) {
      this.galListAt = { ...c };
      this.galAll = this.cosmos.around(c, 30e6);
      for (const g of this.cosmos.real) if (!this.galAll.includes(g)) this.galAll.push(g);
      this._setImpostorList();
    }
    // текущая галактика (внутри 1.6 радиуса, выход — за 1.8)
    let cur = this.galDesc, best = null, bestS = 1.6, nearD = Infinity;
    for (const g of this.galAll) {
      const d = Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z);
      nearD = Math.min(nearD, Math.max(d - g.radius, g.radius * 0.2));
      const sc = d / g.radius;
      if (sc < bestS) { bestS = sc; best = g; }
    }
    if (cur) {
      const d = Math.hypot(cur.x - c.x, cur.y - c.y, cur.z - c.z);
      if (d < cur.radius * 1.8 && (!best || best === cur || d / cur.radius < 1.2)) best = cur;
    }
    this._skyRefD = nearD;
    if (best !== cur) this._switchGalaxy(best);
  }
  _setImpostorList() {
    const list = this.galAll.filter((g) => g !== this.galDesc);
    this.impostors.setList(list, this.galListAt);
    this.cubeAt = null;
  }
  _switchGalaxy(desc) {
    const prev = this.galDesc;
    this.galDesc = desc;
    this.galModel = desc ? this.cosmos.model(desc) : null;
    if (desc === this.cosmos.mwDesc) this.catalog.setGalaxy(this.mw, this.realStars, this._mwExclude);
    else if (desc) {
      const extra = [];
      if (desc.sbh > 0) extra.push(this._smbhRec(desc));
      this.catalog.setGalaxy(this.galModel, extra, []);
    } else this.catalog.setGalaxy(null, [], []);
    this.catalog.setQuality(this.engine.quality.stars);
    this.nebulae.setGalaxy(this.galModel);
    if (this.galParticles) { this.engine.sky.setContent(null); this.galParticles.dispose(); this.galParticles = null; }
    this._requestGalaxy();
    this._setImpostorList();
    this.sfVersion = -1;
    if (this.galModel) this.galModel.toLocal(this.cam.pos, this.camLocal);
    if (desc) this.ui.toast(`${desc.name}: ${desc.cls.toLowerCase()}`);
    else if (prev) this.ui.toast(`Вы покинули галактику ${prev.name}. Межгалактическое пространство.`);
  }
  // сверхмассивная чёрная дыра в центре галактики
  _smbhRec(desc) {
    const M = desc.sbh;
    let seed = (desc.seed ^ 0xb1ac) >>> 0;
    while (!bhHasDisk(seed)) seed = (seed + 1) >>> 0;
    return {
      id: 'smbh:' + desc.id, name: `Центральная чёрная дыра (${desc.name})`, code: 'ЧД ' + desc.code, real: true, gal: this.galModel,
      wx: desc.x, wy: desc.y, wz: desc.z, lx: 0, ly: 0, lz: 0,
      phys: { kind: 'blackhole', mass: M, lum: 0, radius: 2 * G * M * M_SUN / (C * C) / R_SUN, temp: 0, stage: 'bh', age: 1e10 },
      spec: 'BH', cls: 'Сверхмассивная чёрная дыра', col: tempToRGB(8000), vis: bhDiskLum(M), seed, band: -1,
    };
  }
  // ---------- звёздные системы
  getSystem(rec) {
    if (rec === this.sunRec || rec.id === 'real:sun') return this.sol;
    let s = this.sysCache.get(rec.id);
    if (s) { this.sysCache.delete(rec.id); this.sysCache.set(rec.id, s); return s; }
    s = generateSystem(rec);
    this.sysCache.set(rec.id, s);
    if (this.sysCache.size > 60) {
      for (const [k, v] of this.sysCache) { if (v !== this.system) { this.sysCache.delete(k); break; } }
    }
    return s;
  }
  _actR(s) { return Math.max(0.02, 0.006 * Math.sqrt(Math.max(s.vis || s.phys.lum || 0, 0))); }
  _updateSystem() {
    const c = this.camLY;
    const cur = this.system;
    if (cur && cur.ref) {
      const r = cur.ref;
      const d = Math.hypot(r.wx - c.x, r.wy - c.y, r.wz - c.z);
      if (d < this._actR(r) * 1.5) return;
    }
    let best = null, bestS = 1;
    for (const s of this.catalog.active) {
      const dx = s.wx - c.x, dy = s.wy - c.y, dz = s.wz - c.z;
      const R = this._actR(s);
      if (Math.abs(dx) > R || Math.abs(dy) > R || Math.abs(dz) > R) continue;
      const sc = Math.sqrt(dx * dx + dy * dy + dz * dz) / R;
      if (sc < bestS) { bestS = sc; best = s; }
    }
    const sys = best ? this.getSystem(best) : null;
    if (sys !== this.system) this._setSystem(sys);
  }
  _setSystem(sys) {
    this.system = sys;
    if (sys) sys.update(this.clock.t);
    this.sysRender.setSystem(sys);
    if (sys) {
      const np = sys.bodies.filter((b) => b.kind === 'planet' || b.kind === 'dwarf').length;
      this.ui.toast(`${sys.name}: ${np ? np + ' ' + plural(np, 'планета', 'планеты', 'планет') : 'планет нет'}`);
    }
  }
  // ---------- главный кадр
  _frame(now) {
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!(dt > 0)) dt = 1 / 60;
    const rawDt = dt;
    dt = Math.min(dt, 0.1);
    this.frameN++;
    const cam = this.cam;
    const inp = this.input.consume();
    // скорость
    if (inp.speedMul !== 1) cam.userSpeed = Math.min(MAX_SPEED, Math.max(0.5, cam.userSpeed * inp.speedMul));
    // взгляд: «перетаскивание неба»
    if (inp.lookDX || inp.lookDY) cam.look(-inp.lookDX, -inp.lookDY);
    if (inp.roll) cam.roll(inp.roll * dt * 1.2);
    cam.move(inp.mx, inp.my, inp.mz, dt);
    // время
    this.clock.step(dt);
    if (this.system) this.system.update(this.clock.t);
    cam.update(this.system, dt);
    for (const e of cam.events.splice(0)) this._camEvent(e);
    // положение в Галактике
    cam.pos.toLY(this.camLY);
    if (this.frameN % 10 === 1 || !this.galAll) this._updateGalaxies();
    if (this.galModel) { this.galModel.toLocal(cam.pos, this.camLocal); this.catalog.update(this.camLocal); }
    if (this.frameN % 3 === 0 || !this.system) this._updateSystem();
    // звёздное небо
    const e = this.engine;
    this._updateStarfield();
    this._updateSky();
    // экспозиция по освещённости в точке камеры
    const day = this._daylight();
    this._dayK = day;
    // в атмосфере у поверхности при низком солнце глаз адаптируется к сумеркам
    const twi = Math.max(0.15, Math.min(1, (this._sunEl + 0.12) / 0.4));
    const F = this._fluxAtCamera() * (1 - this._airK * (1 - twi));
    const Et = Math.min(3000, Math.max(0.02, 1.6 * Math.pow(Math.max(F, 1e-12), -0.85)));
    this.exposure = Math.exp(Math.log(this.exposure) + (Math.log(Et) - Math.log(this.exposure)) * (1 - Math.exp(-dt * 2.5)));
    e.exposure = this.exposure;
    const adapt = Math.pow(2.5 / this.exposure, 0.8);
    // камера
    e.camera.quaternion.copy(cam.qW);
    e.camera.near = cam.alt < 50 ? 0.05 : 0.5;
    e.camera.updateProjectionMatrix();
    const px = e.pxPerRad;
    // звёзды и фон
    const sf = e.starfield.material.uniforms;
    sf.uGain.value = 14 * adapt * (1 - 0.985 * day);
    sf.uPx.value = Math.max(1, e.h / 900);
    if (this.sfOrigin) sf.uCam.value.set(this.camLY.x - this.sfOrigin.x, this.camLY.y - this.sfOrigin.y, this.camLY.z - this.sfOrigin.z);
    e.skyMat.uniforms.uI.value = 1.0 * adapt * (1 - 0.99 * day);
    // туманности
    if (this.galModel) {
      const nl = this.nebulae.update(this.camLocal, this.camLY);
      this.nebR.update(nl, this.camLY, px, NEB_K * adapt * (1 - 0.995 * day), e.quality.nebSteps, e.quality.nebOct);
    } else this.nebR.hideAll();
    // система
    const q = e.quality;
    this.sysRender.quality = q;
    this.sysRender.update(cam.pos, {
      camQuat: cam.qW, px, time: this.clock.t, lightK: 1, quality: q, showOrbits: this.settings.orbits,
      selected: this.selected && this.selected.type === 'body' ? this.selected.body : null, labels: this.settings.labels,
      dotBoost: 2.0, starDiskK: 2.5 / this.exposure, glowK: adapt, timeJump: this.timeJump, uiK: 1.5 / this.exposure * Math.max(0, 1 - 1.5 * this._dayK),
    });
    this.timeJump = false;
    // атмосфера
    const atmoOn = this._setupAtmosphere();
    this._setupBlackHole(px, adapt);
    e.time = now / 1000;
    e.render({ atmo: atmoOn });
    // подписи
    this._drawOverlay();
    // выбор касанием
    for (const t of inp.taps) this._tap(t.x, t.y);
    // HUD
    this._hud(rawDt);
    this._adaptive(rawDt);
    if (this.map.open) this.map.tick(rawDt);
  }
  _fluxAtCamera() {
    const sys = this.system;
    if (!sys || !sys.root.star) return 1e-9;
    const s = sys.root;
    const d = Math.max(this.cam.pos.distTo(s.upos(_bu)), s.radius * 1.5);
    return (s.star.lum / L_SUN) / Math.pow(d / AU, 2) + 1e-9;
  }
  // доля дневного неба в атмосфере (гасит звёзды)
  _daylight() {
    const cam = this.cam, b = cam.frame;
    this._airK = 0; this._sunEl = 1;
    if (!b || !b.atmo || !this.system) return 0;
    const d = Math.hypot(cam.local.x, cam.local.y, cam.local.z);
    const alt = d - b.radius;
    const top = b.atmo.top;
    if (alt > top * 0.6) return 0;
    const star = this.system.root;
    const lx = star.rel.x - b.rel.x, ly = star.rel.y - b.rel.y, lz = star.rel.z - b.rel.z;
    const ll = Math.hypot(lx, ly, lz) || 1;
    // направление «вверх» в мировых осях
    let ux = cam.local.x / d, uy = cam.local.y / d, uz = cam.local.z / d;
    if (cam.corot) { const o = b.orient; const x = o[0] * ux + o[1] * uy + o[2] * uz, y = o[3] * ux + o[4] * uy + o[5] * uz, z = o[6] * ux + o[7] * uy + o[8] * uz; ux = x; uy = y; uz = z; }
    const el = (ux * lx + uy * ly + uz * lz) / ll;
    const thick = Math.min(1, (b.atmo.rayleigh[2] * b.atmo.H + b.atmo.mie[1] * (b.atmo.mieH || 1200)) / 0.29 * 1.2 + (b.atmo.thick ? 1 : 0));
    // яркость неба ~ столб воздуха над головой
    const hk = Math.min(1, Math.exp(-Math.max(0, alt) / b.atmo.H) * 6);
    this._sunEl = el; this._airK = thick * hk;
    return Math.min(1, Math.max(0, (el + 0.12) / 0.22)) * thick * hk;
  }
  // линзирование и аккреционный диск ближайшей чёрной дыры
  _setupBlackHole(px, adapt) {
    const e = this.engine;
    if (!this.bhPass) { this.bhPass = new BlackHolePass(); e.extraPasses.push(this.bhPass); }
    const p = this.bhPass;
    const b = this.sysRender.bh;
    p.active = false;
    if (!b) return;
    const Rs = b.radius, d = b._dist;
    const bh = b.bh || {};
    const Rmax = 40;
    const outer = Math.max(Rmax, bh.disk ? bh.diskOut * 1.2 : 0);
    // заметно ли? (угловой размер зоны линзирования в пикселях)
    if ((outer * Rs / d) * px < 1.5) return;
    p.active = true;
    const u = p.uniforms;
    _v.set(b._rel.x, b._rel.y, b._rel.z).applyQuaternion(_qInv.copy(this.cam.qW).invert()).multiplyScalar(1 / Rs);
    u.uBH.value.copy(_v);
    u.uRs.value = Rs;
    u.uRmax.value = Rmax;
    const o = b.orient;
    u.uDiskN.value.set(o[1], o[4], o[7]).applyQuaternion(_qInv).normalize();
    u.uDiskX.value.set(o[0], o[3], o[6]).applyQuaternion(_qInv).normalize();
    u.uDiskOn.value = bh.disk ? 1 : 0;
    u.uDiskIn.value = bh.diskIn || 3; u.uDiskOut.value = bh.diskOut || 20;
    u.uDiskT.value = bh.diskT || 8000;
    u.uDiskI.value = 2.5 / this.exposure * 0.45;
    u.uSpin.value = bh.spinDir || 1;
    u.uTime.value = (performance.now() / 1000) % 10000;
    u.uSteps.value = e.quality.bhSteps;
    u.tSky.value = e.sky.texture;
    u.uSkyOn.value = e.sky.ready ? 1 : 0;
    u.uSkyI.value = e.skyMat.uniforms.uI.value;
  }
  _setupAtmosphere() {
    const tgt = this.sysRender.atmoTarget;
    if (!tgt || !this.system) return false;
    const b = tgt.body;
    const e = this.engine;
    const camP = m3mulT(b.orient, -b._rel.x, -b._rel.y, -b._rel.z, {});
    // вид → тело: Oᵀ · R(qW)
    _m4.makeRotationFromQuaternion(this.cam.qW);
    const o = b.orient;
    _m3.set(o[0], o[3], o[6], o[1], o[4], o[7], o[2], o[5], o[8]);
    const r3 = new THREE.Matrix3().setFromMatrix4(_m4);
    const v2p = _m3.multiply(r3);
    const star = this.system.root;
    const s = m3mulT(o, star.rel.x - b.rel.x, star.rel.y - b.rel.y, star.rel.z - b.rel.z, {});
    const sl = Math.hypot(s.x, s.y, s.z) || 1;
    const k = tgt.F * 4.5;
    const sc = tgt.starCol;
    e.atmo.setup({
      camP, viewToPlanet: v2p, R: b.radius, atmo: b.atmo, clouds: b.clouds, cloudsEnabled: this.settings.clouds && e.quality.clouds,
      sunP: _v.set(s.x / sl, s.y / sl, s.z / sl), sunI: new THREE.Vector3(sc[0] * k, sc[1] * k, sc[2] * k), flat: tgt.view ? tgt.view.flat || 0 : 0,
      time: this.clock.t, steps: e.quality.atmoSteps,
    });
    return true;
  }
  _updateStarfield() {
    const cat = this.catalog;
    const sysRef = this.system ? this.system.ref : null;
    const c = this.camLY;
    const far = !this.sfOrigin || Math.hypot(c.x - this.sfOrigin.x, c.y - this.sfOrigin.y, c.z - this.sfOrigin.z) > 2000;
    if (cat.version === this.sfVersion && sysRef === this.sfSys && !far) return;
    this.sfVersion = cat.version; this.sfSys = sysRef;
    this.sfOrigin = { x: Math.round(c.x), y: Math.round(c.y), z: Math.round(c.z) };
    const list = sysRef ? cat.active.filter((s) => s !== sysRef) : cat.active;
    this.engine.starfield.rebuild(list, this.sfOrigin);
    this._starLabelT = 0;
  }
  // ---------- подписи и выбор
  _viewDir(wx, wy, wz) { return _v.set(wx, wy, wz).applyQuaternion(_qi); }
  _drawOverlay() {
    const ov = this.overlay;
    const e = this.engine;
    ov.begin(e.camera.fov);
    _qi.copy(this.cam.qW).invert();
    const ratio = ov.h / e.h;
    const sel = this.selected;
    const showLabels = this.settings.labels;
    // тела системы
    if (showLabels) {
      const L = this.sysRender.labels.slice().sort((a, b) => (b.kind === 'star') - (a.kind === 'star') || b.px - a.px);
      for (const l of L) {
        if (!ov.project(l.vx, l.vy, l.vz, _p) || !ov.onScreen(_p, 20)) continue;
        const r = l.px * ratio;
        if (r > ov.h * 0.35) continue;
        const col = l.kind === 'moon' ? '#9fd8c0' : l.kind === 'star' ? '#ffe2a8' : l.kind === 'dwarf' ? '#c8b0ff' : '#cfe0ff';
        ov.label(_p.x, _p.y, l.name, { r, color: col, alpha: l.kind === 'moon' ? 0.75 : 0.9 });
      }
    }
    // яркие звёзды
    this._starLabelT = (this._starLabelT || 0) - 1;
    if (this._starLabelT <= 0) { this._pickStarLabels(); this._starLabelT = 20; }
    // диски близких тел закрывают звёзды
    const disks = [];
    if (this.system) for (const b of this.system.bodies) {
      if (!b._rel || !(b._px > 2)) continue;
      const v = this._viewDir(b._rel.x, b._rel.y, b._rel.z);
      if (ov.project(v.x, v.y, v.z, _p)) disks.push([_p.x, _p.y, b._px * ratio * (b.atmo ? 1.03 : 1)]);
    }
    this.disks = disks;
    if (showLabels) {
      for (const s of this.starLabels) {
        const d = this._viewDir(s.wx - this.camLY.x, s.wy - this.camLY.y, s.wz - this.camLY.z);
        if (!ov.project(d.x, d.y, d.z, _p) || !ov.onScreen(_p)) continue;
        if (disks.some((k) => Math.hypot(k[0] - _p.x, k[1] - _p.y) < k[2] + 4)) continue;
        if (this._dayK > 0.3) continue;
        ov.label(_p.x, _p.y, starName(s), { r: 2, color: '#ffe9c4', alpha: 0.7, ring: false, size: 11 });
      }
    }
    // выбранный объект
    if (sel) {
      const v = this._selView(sel);
      if (v) {
        if (ov.project(v.x, v.y, v.z, _p) && ov.onScreen(_p)) {
          ov.brackets(_p.x, _p.y, v.r * ratio);
          if (!showLabels || sel.type !== 'body') ov.label(_p.x, _p.y, this._selName(sel), { r: v.r * ratio + 6, color: '#ffcf96', force: true, ring: false, sub: fmtDist(v.d) });
        } else ov.edgeArrow(v.x, v.y, v.z, this._selName(sel));
      }
    }
    // цель автополёта
    const a = this.cam.auto;
    if (a) {
      const tp = a.target.getUPos();
      const r = tp.sub(this.cam.pos, {});
      const d = this._viewDir(r.x, r.y, r.z);
      if (ov.project(d.x, d.y, d.z, _p) && ov.onScreen(_p)) ov.diamond(_p.x, _p.y);
    }
  }
  _pickStarLabels() {
    const c = this.camLY;
    const sysRef = this.system ? this.system.ref : null;
    const best = [];
    for (const s of this.catalog.active) {
      if (s === sysRef || !(s.vis > 0)) continue;
      const d2 = (s.wx - c.x) ** 2 + (s.wy - c.y) ** 2 + (s.wz - c.z) ** 2;
      const I = s.vis / Math.max(d2, 1e-10);
      if (best.length < 10 || I > best[best.length - 1].I) {
        best.push({ s, I });
        best.sort((a, b) => b.I - a.I);
        if (best.length > 10) best.pop();
      }
    }
    const thr = 0.002;
    this.starLabels = best.filter((b) => b.I > thr || b.s.real).map((b) => b.s);
  }
  _selName(sel) { return sel.type === 'body' ? sel.body.name : sel.type === 'galaxy' ? sel.gal.name : sel.type === 'nebula' ? sel.neb.name : starName(sel.rec); }
  // положение выбранного объекта в осях вида: {x,y,z, r (px рендера), d (м)}
  _selView(sel) {
    if (sel.type === 'body') {
      const b = sel.body;
      if (b.system !== this.system || !b._rel) {
        const sys = b.system;
        if (sys !== this.system) sys.update(this.clock.t);
        const p = b.upos(new UPos()).sub(this.cam.pos, {});
        const d = Math.hypot(p.x, p.y, p.z);
        const v = this._viewDir(p.x, p.y, p.z);
        return { x: v.x, y: v.y, z: v.z, r: b.radius / d * this.engine.pxPerRad, d };
      }
      const v = this._viewDir(b._rel.x, b._rel.y, b._rel.z);
      return { x: v.x, y: v.y, z: v.z, r: b._px || 0, d: b._dist };
    }
    if (sel.type === 'nebula') {
      const n = sel.neb, c = this.camLY;
      const dx = n.x - c.x, dy = n.y - c.y, dz = n.z - c.z;
      const d = Math.hypot(dx, dy, dz);
      const v = this._viewDir(dx, dy, dz);
      return { x: v.x, y: v.y, z: v.z, r: Math.max(2, n.radius / d * this.engine.pxPerRad), d: d * LY };
    }
    if (sel.type === 'galaxy') {
      const g = sel.gal, c = this.camLY;
      const dx = g.x - c.x, dy = g.y - c.y, dz = g.z - c.z;
      const d = Math.hypot(dx, dy, dz);
      const v = this._viewDir(dx, dy, dz);
      return { x: v.x, y: v.y, z: v.z, r: Math.max(2, g.radius / d * this.engine.pxPerRad), d: d * LY };
    }
    const s = sel.rec;
    const p = starUPos(s).sub(this.cam.pos, {});
    const d = Math.hypot(p.x, p.y, p.z);
    const v = this._viewDir(p.x, p.y, p.z);
    return { x: v.x, y: v.y, z: v.z, r: 2, d };
  }
  _tap(x, y) {
    const ov = this.overlay;
    _qi.copy(this.cam.qW).invert();
    const ratio = ov.h / this.engine.h;
    let best = null, bestS = Infinity;
    // тела системы
    if (this.system) {
      let disk = null, diskD = Infinity;
      for (const b of this.system.bodies) {
        if (!b._rel) continue;
        const v = this._viewDir(b._rel.x, b._rel.y, b._rel.z);
        if (!ov.project(v.x, v.y, v.z, _p)) continue;
        const r = (b._px || 0) * ratio;
        const dd = Math.hypot(_p.x - x, _p.y - y);
        if (dd < r && b._dist < diskD) { disk = b; diskD = b._dist; }
        const vis = b.isStarLike() || b.kind === 'planet' || b.kind === 'dwarf' || (b.kind === 'moon' && (b.parent === this.sysRender.focus || r > 1.5));
        if (!vis) continue;
        const sc = dd - r - (b.kind === 'moon' ? 0 : 4);
        if (dd < r + 26 && sc < bestS) { bestS = sc; best = { type: 'body', body: b }; }
      }
      if (disk && (!best || best.body !== disk) && bestS > -2) { best = { type: 'body', body: disk }; bestS = -1; }
    }
    // звёзды
    const c = this.camLY;
    const sysRef = this.system ? this.system.ref : null;
    const gain = this.engine.starfield.material.uniforms.uGain.value;
    for (const s of this.catalog.active) {
      if (s === sysRef) continue;
      const dx = s.wx - c.x, dy = s.wy - c.y, dz = s.wz - c.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      const I = (s.vis || 0) / Math.max(d2, 1e-12) * gain;
      const isBH = s.phys.kind === 'blackhole';
      if (I < 0.01 && !(isBH && d2 < 400)) continue;
      const v = this._viewDir(dx, dy, dz);
      if (!ov.project(v.x, v.y, v.z, _p)) continue;
      const dd = Math.hypot(_p.x - x, _p.y - y);
      if (dd > 24) continue;
      const sc = dd - Math.min(10, 3 * Math.log10(1 + I * 10));
      if (sc < bestS) { bestS = sc; best = { type: 'star', rec: s }; }
    }
    // туманности и галактики — если тап внутри их видимого диска
    if (!best) {
      let bn = null, bs = Infinity;
      for (const it of this.nebR.items) {
        const n = it.neb; if (!n) continue;
        const dx = n.x - c.x, dy = n.y - c.y, dz = n.z - c.z, d = Math.hypot(dx, dy, dz);
        const v = this._viewDir(dx, dy, dz);
        if (!ov.project(v.x, v.y, v.z, _p)) continue;
        const r = Math.max(14, n.radius / d * this.engine.pxPerRad * ratio * 0.8);
        const dd = Math.hypot(_p.x - x, _p.y - y);
        if (dd < r && dd / r < bs) { bs = dd / r; bn = { type: 'nebula', neb: n }; }
      }
      for (const q of this.impostors.quads) {
        const g = q.gal; if (!g || !q.mesh.visible) continue;
        const dx = g.x - c.x, dy = g.y - c.y, dz = g.z - c.z, d = Math.hypot(dx, dy, dz);
        const v = this._viewDir(dx, dy, dz);
        if (!ov.project(v.x, v.y, v.z, _p)) continue;
        const r = Math.max(14, g.radius / d * this.engine.pxPerRad * ratio * 0.7);
        const dd = Math.hypot(_p.x - x, _p.y - y);
        if (dd < r && dd / r < bs) { bs = dd / r; bn = { type: 'galaxy', gal: g }; }
      }
      best = bn;
    }
    if (best) this.select(best);
    else if (this.ui.open === 'panel') this.ui.close('panel');
  }
  // ---------- выбор и информация
  select(sel) {
    if (!sel) return;
    // звезда текущей системы — это её центральное тело
    if (sel.type === 'star' && this.system && this.system.ref === sel.rec) sel = { type: 'body', body: this.system.root };
    this.selected = sel;
    this.ui.showObject(this.objectInfo(sel));
  }
  selectedPanelClosed() { /* выбор сохраняется, панель можно открыть повторным тапом */ }
  objectInfo(sel) {
    if (sel.type === 'star') return this._starInfo(sel.rec);
    if (sel.type === 'galaxy') return this._galInfo(sel.gal);
    if (sel.type === 'nebula') return this._nebInfo(sel.neb);
    return this._bodyInfo(sel.body);
  }
  _distTo(up) { return this.cam.pos.distTo(up); }
  _nebInfo(n) {
    const c = this.camLY;
    const d = Math.hypot(n.x - c.x, n.y - c.y, n.z - c.z);
    const rows = [['Расстояние', d < n.radius ? 'вы внутри' : fmtDist(d * LY)], ['Диаметр', fmtDist(n.radius * 2 * LY)]];
    const notes = {
      emission: 'Облако водорода, ионизованное горячими молодыми звёздами: красное свечение H-альфа и сине-зелёное — кислорода.',
      reflection: 'Пыль, отражающая свет соседних звёзд, — поэтому голубая.',
      dark: 'Плотное облако пыли и газа, заслоняющее звёзды позади.',
      planetary: 'Сброшенная оболочка умирающей звезды; в центре — белый карлик.',
      snr: 'Расширяющаяся оболочка после взрыва сверхновой.',
    };
    const mass = n.type === 'emission' ? Math.pow(n.radius, 2) * 8 : n.type === 'dark' ? Math.pow(n.radius, 2) * 15 : n.type === 'reflection' ? n.radius * 30 : n.type === 'planetary' ? 0.3 : 5;
    rows.push(['Масса газа', `≈ ${fmtNum(mass, mass < 10 ? 1 : 0)} M☉`]);
    if (n.real) rows.push(['Данные', 'реальные координаты и расстояние']);
    return { name: n.name, cls: n.cls, rows, note: notes[n.type], goText: 'Лететь сюда' };
  }
  _galInfo(g) {
    const c = this.camLY;
    const d = Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z);
    const rows = [['Расстояние', fmtDist(d * LY)], ['Диаметр', fmtDist(g.radius * 2 * LY)]];
    const mass = g.lum * (g.type === 'elliptical' ? 8 : g.type === 'irregular' ? 3 : 5) * 6;
    rows.push(['Масса (с тёмной материей)', `≈ ${fmtNum(mass / 1e9, 0)} млрд M☉`]);
    rows.push(['Звёзд', `≈ ${fmtNum(g.lum / 0.6 / 1e9, 0)} млрд`]);
    rows.push(['Светимость', `${fmtNum(g.lum / 1e9, 1)} млрд L☉`]);
    if (g.sbh > 0) rows.push(['Центральная чёрная дыра', fmtMass(g.sbh * M_SUN)]);
    if (g.real && g.id !== 'mw') rows.push(['Данные', 'реальные координаты и расстояние']);
    const inside = g === this.galDesc;
    return { name: g.name, cls: g.cls + (inside ? ' · вы здесь' : ''), rows, noGo: inside, goText: 'Лететь сюда' };
  }
  _starInfo(rec) {
    const p = rec.phys;
    const info = starInfo(rec);
    const d = this._distTo(starUPos(rec));
    const rows = [];
    rows.push(['Расстояние', fmtDist(d)]);
    if (p.kind === 'blackhole') {
      const rs = 2 * G * p.mass * M_SUN / (C * C);
      rows.push(['Масса', `${fmtNum(p.mass, 2)} M☉`], ['Радиус горизонта', fmtDist(rs)]);
    } else {
      rows.push(['Спектральный класс', info.spec], ['Масса', `${fmtNum(p.mass, 3)} M☉`], ['Радиус', fmtRadius(p.radius * R_SUN)], ['Светимость', `${fmtNum(p.lum, 4)} L☉`], ['Температура', `${fmtNum(p.temp, 0)} K`]);
    }
    if (p.age) rows.push(['Возраст', `${fmtNum(p.age / 1e9, 2)} млрд лет`]);
    if (p.pulsar) rows.push(['Пульсар', `период ${fmtTime(p.spin || 1)}`]);
    const sys = this.getSystem(rec);
    const np = sys.bodies.filter((b) => b.kind === 'planet' || b.kind === 'dwarf').length;
    rows.push(['Планет', String(np)]);
    rows.push(['Код', rec.code]);
    const note = rec === this.sunRec ? 'Наша звезда.' : rec.real ? 'Реальная звезда; планетная система сгенерирована.' : null;
    return { name: starName(rec), cls: info.cls + (info.spec && info.spec !== 'BH' ? ` · ${info.spec}` : ''), rows, note, moreText: np ? 'Планеты' : '' };
  }
  _bodyInfo(b) {
    const rows = [];
    const d = b.system === this.system && b._dist != null ? b._dist : this._distTo(b.upos(new UPos()));
    rows.push(['Расстояние', fmtDist(Math.max(0, d - b.radius))]);
    const ph = b.phys || {};
    if (b.isStarLike()) {
      const st = b.star || {};
      if (b.kind === 'blackhole') rows.push(['Масса', fmtMass(b.mass)], ['Радиус горизонта', fmtDist(b.radius)]);
      else rows.push(['Масса', fmtMass(b.mass)], ['Радиус', fmtRadius(b.radius)], ['Светимость', `${fmtNum(st.lum / L_SUN, 4)} L☉`], ['Температура поверхности', `${fmtNum(st.temp, 0)} K`]);
      if (st.age) rows.push(['Возраст', `${fmtNum(st.age / 1e9, 2)} млрд лет`]);
      rows.push(['Период вращения', fmtTime(Math.abs(b.rotPeriod))]);
    } else {
      rows.push(['Масса', fmtMass(b.mass)], ['Радиус', fmtRadius(b.radius)]);
      rows.push(['Плотность', `${fmtNum(b.mass / (4 / 3 * Math.PI * b.radius ** 3), 0)} кг/м³`]);
      rows.push(['Ускорение свободного падения', `${fmtNum(b.gravity, 2)} м/с² (${fmtNum(b.gravity / 9.81, 2)} g)`]);
      rows.push(['Вторая космическая', fmtSpeed(b.escapeV)]);
      if (b.orbit) {
        rows.push(['Большая полуось', fmtDist(b.orbit.a)], ['Эксцентриситет', fmtNum(b.orbit.e, 3)], ['Орбитальный период', fmtTime(b.orbit.period)]);
      }
      rows.push(['Сутки (вращение)', b.locked ? `${fmtTime(Math.abs(b.rotPeriod))} (приливный захват)` : `${fmtTime(Math.abs(b.rotPeriod))}${b.rotPeriod < 0 ? ', обратное' : ''}`]);
      if (ph.T) rows.push(['Температура', fmtTemp(ph.T)]);
      if (ph.P != null && ph.P > 0) rows.push(['Давление у поверхности', `${fmtNum(ph.P, ph.P < 0.01 ? 6 : 2)} бар`]);
      if (ph.comp) rows.push(['Атмосфера', ph.comp]);
      if (ph.albedo != null) rows.push(['Альбедо', fmtNum(ph.albedo, 2)]);
      if (ph.wmf != null && ph.wmf > 0.001) rows.push(['Доля воды по массе', `${fmtNum(ph.wmf * 100, 1)}%`]);
      if (b.rings) rows.push(['Кольца', `${fmtDist(b.rings.inner)} – ${fmtDist(b.rings.outer)}`]);
      const nm = b.children.length;
      if (nm) rows.push(['Спутников', String(nm)]);
    }
    let note = null;
    if (b.surf && b.surf.kind === 'terrain') note = 'Можно приземлиться: подлетите к поверхности.';
    else if (b.surf && b.surf.kind === 'gas') note = 'Газовый гигант: твёрдой поверхности нет.';
    return { name: b.name, cls: b.cls || KIND_RU[b.kind], rows, note, moreText: b.children.length ? (b.isStarLike() ? 'Планеты' : `Спутники (${b.children.length})`) : '' };
  }
  selectedMore() {
    const sel = this.selected;
    if (!sel) return;
    let list = [], title = '';
    let root;
    if (sel.type === 'star') { root = this.getSystem(sel.rec).root; title = `Система ${starName(sel.rec)}`; }
    else { root = sel.body; title = root.isStarLike() ? root.system.name : `Спутники: ${root.name}`; }
    const sys = root.system;
    sys.update(this.clock.t);
    for (const b of root.children) list.push({ name: b.name, sub: `${b.cls} · ${fmtDist(b.orbit ? b.orbit.a : 0)}`, onClick: () => this.select({ type: 'body', body: b }) });
    this.ui.showObject({ name: title, cls: `${list.length} ${root.isStarLike() ? plural(list.length, 'объект', 'объекта', 'объектов') : plural(list.length, 'спутник', 'спутника', 'спутников')}`, rows: [], list, noGo: false, goText: `Лететь: ${root.name}`, moreText: '' });
    this.selected = { type: 'body', body: root };
  }
  // ---------- автополёт
  _target(sel) {
    if (sel.type === 'body') {
      const b = sel.body;
      const sys = b.system;
      let arrive;
      if (b.isStarLike()) arrive = b.kind === 'blackhole' ? b.radius * 60 : Math.max(b.radius * 8, 0.25 * AU * Math.sqrt(Math.max(b.star.lum / L_SUN, 1e-4)) * 0.2);
      else if (b.rings) arrive = b.rings.outer * 2.4;
      else if (b.surf && b.surf.kind === 'gas') arrive = b.radius * 3.5;
      else arrive = b.radius * 3.2;
      const tmp = new UPos();
      return {
        name: b.name, radius: b.radius, body: b.isStarLike() ? null : b, arrive,
        getUPos: () => { if (sys !== this.system) sys.update(this.clock.t); return b.upos(tmp); },
      };
    }
    if (sel.type === 'nebula') {
      const n = sel.neb;
      const up = UPos.fromLY(n.x, n.y, n.z);
      return { name: n.name, radius: n.radius * LY, arrive: n.radius * LY * 0.7, getUPos: () => up, neb: n };
    }
    if (sel.type === 'galaxy') {
      const g = sel.gal;
      const up = UPos.fromLY(g.x, g.y, g.z);
      // подлёт сверху к диску: из точки над плоскостью галактики
      return { name: g.name, radius: g.radius * LY, arrive: g.radius * LY * 0.45, getUPos: () => up, gal: g };
    }
    const rec = sel.rec;
    const p = rec.phys;
    const R = Math.max(p.radius * R_SUN, 1);
    let arrive;
    if (p.kind === 'blackhole') arrive = R * 60;
    else arrive = Math.max(R * 20, 1.2 * AU * Math.sqrt(Math.max(p.lum, 1e-5)));
    return { name: starName(rec), radius: R, arrive, getUPos: () => starUPos(rec), rec };
  }
  flyToSelected() {
    if (!this.selected) return;
    this.cam.flyTo(this._target(this.selected));
  }
  goHome() {
    this.select({ type: 'body', body: this.sol.find('earth') });
    this.flyToSelected();
    this.ui.close('panel');
  }
  _camEvent(e) {
    if (e.type === 'toast') this.ui.toast(e.text, e.once);
    else if (e.type === 'arrive') {
      const t = e.target;
      this.cam.userSpeed = Math.min(MAX_SPEED, Math.max(10, (t.arrive || 1e7) / 4));
      if (t.gal) this._updateGalaxies();
      if (t.rec) {
        // прибытие к звезде — активировать систему и выбрать звезду
        this._updateSystem();
        if (this.system && this.system.ref === t.rec) this.selected = { type: 'body', body: this.system.root };
      }
      this.ui.toast(`Прибытие: ${t.name}`);
    } else if (e.type === 'landed') {
      this.ui.toast(`Посадка: ${e.body.name}. Джойстик — идти, ▲ или «Взлёт» — подняться.`);
    }
  }
  speedStep(dir) {
    this.cam.userSpeed = Math.min(MAX_SPEED, Math.max(0.5, this.cam.userSpeed * Math.pow(10, dir * 0.5)));
  }
  setTimeScale(v) {
    const c = this.clock;
    if (v === 'now') { c.setNow(); c.scale = 1; c.paused = false; this.timeJump = true; return; }
    if (v === 0) { c.paused = !c.paused; return; }
    c.paused = false; c.scale = v;
  }
  // ---------- поиск
  _allBodies() {
    const out = [...this.sol.bodies];
    if (this.system && this.system !== this.sol) for (const b of this.system.bodies) out.push(b);
    return out;
  }
  search(q) {
    q = (q || '').trim().toLowerCase();
    const res = [];
    const c = this.camLY;
    const starRow = (s) => ({ name: starName(s), kind: starInfo(s).cls, dist: fmtDist(Math.hypot(s.wx - c.x, s.wy - c.y, s.wz - c.z) * LY), sel: { type: 'star', rec: s }, _d: Math.hypot(s.wx - c.x, s.wy - c.y, s.wz - c.z) });
    const bodyRow = (b) => {
      const sys = b.system;
      if (sys !== this.system) sys.update(this.clock.t);
      const d = this._distTo(b.upos(new UPos()));
      return { name: b.name, kind: `${b.cls || KIND_RU[b.kind]}${sys !== this.system ? ' · ' + sys.name : ''}`, dist: fmtDist(d), sel: { type: 'body', body: b }, _d: d / LY };
    };
    if (!q) {
      if (this.system) for (const b of this.system.bodies) { if (b.kind !== 'moon' || b.children.length) res.push(bodyRow(b)); }
      const near = this.catalog.active.filter((s) => !this.system || s !== this.system.ref).map((s) => [s, Math.hypot(s.wx - c.x, s.wy - c.y, s.wz - c.z)]).sort((a, b) => a[1] - b[1]).slice(0, 12);
      for (const [s] of near) res.push(starRow(s));
      return res.slice(0, 40);
    }
    const galRow = (g) => { const d = Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z); return { name: g.name, kind: g.cls, dist: fmtDist(d * LY), sel: { type: 'galaxy', gal: g }, _d: d }; };
    for (const g of this.cosmos.real) if (g.name.toLowerCase().includes(q) || g.id === q) res.push(galRow(g));
    const nebRow = (n) => { const d = Math.hypot(n.x - c.x, n.y - c.y, n.z - c.z); return { name: n.name, kind: n.cls, dist: fmtDist(d * LY), sel: { type: 'nebula', neb: n }, _d: d }; };
    const nebs = new Set([...this.nebulae.real, ...this.nebulae.list]);
    for (const n of nebs) if (n.name.toLowerCase().includes(q)) res.push(nebRow(n));
    if ('туманность'.startsWith(q) || q === 'туманности') for (const n of [...this.nebulae.list].sort((a, b) => nebRow(a)._d - nebRow(b)._d).slice(0, 15)) res.push(nebRow(n));
    if (this.galAll) for (const g of this.galAll) if (!g.real && (g.name.toLowerCase().includes(q) || g.code.toLowerCase().includes(q))) res.push(galRow(g));
    if ('галактика'.startsWith(q) || q === 'галактики') for (const g of (this.galAll || []).slice().sort((a, b) => galRow(a)._d - galRow(b)._d).slice(0, 12)) res.push(galRow(g));
    // код звезды
    const byCode = this.catalog.byCode(q.toUpperCase()) || this.catalog.byCode(q);
    if (byCode) res.push(starRow(byCode));
    for (const b of this._allBodies()) if (b.name.toLowerCase().includes(q)) res.push(bodyRow(b));
    for (const s of this.realStars) if (s.name.toLowerCase().includes(q) || (s.code && s.code.toLowerCase().includes(q))) res.push(starRow(s));
    let n = 0;
    for (const s of this.catalog.active) {
      if (s.real) continue;
      if (starName(s).toLowerCase().startsWith(q)) { res.push(starRow(s)); if (++n > 30) break; }
    }
    const seen = new Set();
    const out = [];
    for (const r of res) { const k = r.sel.type === 'body' ? r.sel.body.id : r.sel.type === 'galaxy' ? 'G' + r.sel.gal.id : r.sel.type === 'nebula' ? r.sel.neb.id : r.sel.rec.id; if (!seen.has(k)) { seen.add(k); out.push(r); } }
    out.sort((a, b) => (b.name.toLowerCase().startsWith(q)) - (a.name.toLowerCase().startsWith(q)) || a._d - b._d);
    return out.slice(0, 40);
  }
  searchChips() {
    return [['Ближайшая чёрная дыра', 'blackhole'], ['Нейтронная звезда', 'neutron'], ['Белый карлик', 'whitedwarf'], ['Красный гигант', 'giant'], ['Голубая звезда', 'blue'], ['Землеподобная планета', 'earthlike'], ['Газовый гигант с кольцами', 'ringed'], ['Туманность', 'nebula'], ['Ближайшая галактика', 'galaxy'], ['Андромеда', 'g:m31']];
  }
  findNearest(kind) {
    const c = this.camLY, l = this.camLocal;
    if (kind.startsWith('g:')) { const g = this.cosmos.byId(kind.slice(2)); if (g) { this.ui.close('searchPanel'); this.select({ type: 'galaxy', gal: g }); } return; }
    if (kind === 'galaxy') {
      let best = null, bd = Infinity;
      for (const g of this.galAll || []) { if (g === this.galDesc) continue; const d = Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z); if (d < bd) { bd = d; best = g; } }
      if (best) { this.ui.close('searchPanel'); this.select({ type: 'galaxy', gal: best }); }
      return;
    }
    if (kind === 'nebula') {
      const n = this.nebulae ? this.nebulae.nearest(c) : null;
      if (!n) { this.ui.toast('Туманностей поблизости не найдено'); return; }
      this.ui.close('searchPanel');
      this.select({ type: 'nebula', neb: n });
      return;
    }
    if (!this.galModel) { this.ui.toast('Вы вне галактик: здесь нет звёзд'); return; }
    const cam = { x: l.x, y: l.y, z: l.z, wx: c.x, wy: c.y, wz: c.z };
    const preds = {
      blackhole: (s) => s.phys.kind === 'blackhole',
      neutron: (s) => s.phys.kind === 'neutron',
      whitedwarf: (s) => s.phys.kind === 'whitedwarf',
      giant: (s) => s.phys.kind === 'star' && (s.phys.stage === 'giant' || s.phys.stage === 'rsg') && s.phys.temp < 5200,
      blue: (s) => s.phys.kind === 'star' && s.phys.temp > 10000,
    };
    if (preds[kind]) {
      const s = this.catalog.findNearest(cam, preds[kind], 5000, 80000);
      if (!s) { this.ui.toast('Не найдено поблизости'); return; }
      this.ui.close('searchPanel');
      this.select({ type: 'star', rec: s });
      return;
    }
    // планеты: перебираем ближайшие звёзды и генерируем их системы
    const test = kind === 'earthlike' ? (b) => /Землеподобная|Океаническая/.test(b.cls) || (/земного типа/.test(b.cls) && b.mass < 3 * 5.97e24 && b.phys.T > 240 && b.phys.T < 330) : (b) => !!b.rings && b.surf && b.surf.kind === 'gas' && Math.max(...b.rings.bands.map((q) => q[2])) > 0.3;
    const cand = this.catalog.active.filter((s) => s.phys.kind === 'star' && s.phys.mass < 8).map((s) => [s, Math.hypot(s.wx - c.x, s.wy - c.y, s.wz - c.z)]).sort((a, b) => a[1] - b[1]);
    const t0 = performance.now();
    for (const [s] of cand) {
      const sys = this.getSystem(s);
      const b = sys.bodies.find((x) => x.kind === 'planet' && test(x) && !(sys === this.sol && kind === 'earthlike' && x.id === 'earth'));
      if (b) { this.ui.close('searchPanel'); this.select({ type: 'body', body: b }); return; }
      if (performance.now() - t0 > 400) break;
    }
    this.ui.toast('Не найдено среди ближайших звёзд — отлетите дальше и повторите');
  }
  // ---------- клавиатура
  _key(e) {
    if (e.code === 'KeyM') { if (this.map.open) this.map.hide(); else this.map.show(); }
    else if (e.code === 'KeyH') this.goHome();
    else if (e.code === 'KeyG') this.flyToSelected();
    else if (e.code === 'Escape') { this.ui.close(); this.map.hide(); }
    else if (e.code === 'KeyT') this.ui.toggle('timePanel');
    else if (e.code === 'Slash' || e.code === 'KeyK') { e.preventDefault?.(); this.ui.toggle('searchPanel'); }
  }
  // ---------- HUD
  _hud(rawDt) {
    this._fpsShow += rawDt;
    this.fpsAvg = this.fpsAvg * 0.95 + (1 / Math.max(rawDt, 1e-3)) * 0.05;
    if (this.frameN % 6 !== 0) return;
    const cam = this.cam;
    let loc, sub;
    if (cam.frame) {
      loc = cam.frame.name;
      sub = cam.landed ? `на поверхности · ${this.system ? this.system.name : ''}` : `высота ${fmtDist(Math.max(0, cam.alt))}`;
    } else if (this.system) {
      loc = this.system.name;
      const nb = cam.nearBody;
      sub = nb ? `${nb.name}: ${fmtDist(Math.max(0, cam.alt))}` : '';
    } else {
      const l = this.camLocal;
      const r = Math.hypot(l.x, l.z);
      const gal = this.galModel, nm = this.galDesc ? this.galDesc.name : '';
      if (!gal) loc = 'Межгалактическое пространство';
      else if (gal.type !== 'spiral') loc = Math.hypot(r, l.y) < gal.radius ? nm : `${nm} · гало`;
      else if (r < gal.bulgeR * 1.3 && Math.abs(l.y) < gal.bulgeR) loc = `${nm} · балдж`;
      else if (r < gal.radius && Math.abs(l.y) < gal.zd * 2.5) loc = `${nm} · диск`;
      else loc = `${nm} · гало`;
      sub = `до Солнца ${fmtDist(this.cam.pos.distTo(_origin))}`;
    }
    const auto = !!cam.auto;
    this.ui.hud({
      loc, locSub: sub,
      speed: fmtSpeed(cam.vel), speedSub: auto ? 'автополёт' : cam.landed ? 'пешком' : (cam.effSpeed() < cam.userSpeed * 0.99 ? 'ограничено у поверхности' : 'макс. ' + fmtSpeed(cam.userSpeed)),
      speedSet: fmtSpeed(cam.landed ? Math.min(cam.userSpeed, 30) : cam.effSpeed()),
      date: this.clock.format(), ts: this.clock.paused ? '⏸ пауза' : `×${fmtNum(this.clock.scale, 0)}`,
      fps: `${Math.round(this.fpsAvg)} FPS · ${Math.round(this.engine.renderScale * 100)}% · ${this.engine.w}×${this.engine.h}`,
      landed: cam.landed, auto,
    });
  }
  _adaptive(rawDt) {
    if (!this.settings.adaptive) return;
    this.dtAvg = this.dtAvg * 0.9 + Math.min(rawDt, 0.25) * 0.1;
    this._adaptT += rawDt;
    if (this._adaptT < 1.0) return;
    this._adaptT = 0;
    const fps = 1 / this.dtAvg;
    const tgt = this.settings.fpsTarget;
    const e = this.engine;
    let s = e.renderScale;
    if (fps < tgt * 0.9) s *= Math.max(0.8, Math.min(0.95, fps / tgt));
    else if (fps > tgt * 1.12 && s < e.quality.scale) s = Math.min(e.quality.scale, s * 1.06);
    else return;
    e.setRenderScale(s);
  }
}
const _bu = new UPos();
const _origin = new UPos();
function plural(n, a, b, c) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return a;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return b;
  return c;
}
export { PRESETS, KIND_RU, DAY, YEAR, R_EARTH };
