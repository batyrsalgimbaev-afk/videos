import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { StylePass } from './post.js';
import { Sky, PRESETS } from './sky.js';
import { City, HALF } from './city.js';
import { Hero } from './hero.js';
import { Player, FEET } from './player.js';
import { Webs } from './web.js';
import { Particles, Physics } from './fx.js';
import { Traffic, Crowd } from './life.js';
import { Drones } from './enemies.js';
import { Spools, Race } from './items.js';
import { Audio } from './audio.js';
import { Birds } from './birds.js';
import { Input } from './input.js';
import { clamp, lerp, damp, dampAngle, basisQuat, UP, isTouch } from './util.js';

const $ = (id) => document.getElementById(id);
const touch = isTouch();
if (touch) { document.body.classList.add('touch'); $('ctlPC').style.display = 'none'; $('ctlTouch').style.display = 'grid'; }
const setLoad = (s) => { $('load').textContent = s; };
const tick = () => new Promise((r) => setTimeout(r, 0));

let quality = 'auto';
const resolveQ = () => (quality !== 'auto' ? quality : touch ? 'medium' : 'high');

async function boot() {
  // ---------------------------------------------------------------- renderer
  const canvas = $('c');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !touch, powerPreference: 'high-performance' });
  } catch (e) {
    setLoad('WebGL недоступен в этом браузере :(');
    return;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.2, 7000);
  const shared = { uNight: { value: 0 }, uTime: { value: 0 } };

  setLoad('Небо и закат…'); await tick();
  const sky = new Sky();
  scene.add(sky.mesh);
  const envScene = new THREE.Scene();
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), sky.mesh.material);
  envScene.add(envSky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.camera.left = -75; sun.shadow.camera.right = 75; sun.shadow.camera.top = 75; sun.shadow.camera.bottom = -75;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 900;
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.35;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0x8a8fd0, 0x3a2a2a, 0.5);
  scene.add(hemi);
  scene.fog = new THREE.FogExp2(0x8b6a93, 0.00125);

  setLoad('Строим город…'); await tick();
  const city = new City(scene, shared, resolveQ());
  setLoad('Машины и прохожие…'); await tick();
  const traffic = new Traffic(scene, touch ? 'low' : 'high');
  const crowd = new Crowd(scene, city, touch ? 'low' : 'high');
  const particles = new Particles(scene);
  const physics = new Physics(scene, city, particles);
  const audio = new Audio();
  setLoad('Шьём костюм…'); await tick();
  const hero = new Hero();
  scene.add(hero.root, hero.scarf);
  const webs = new Webs(scene);
  const drones = new Drones(scene, city, particles, physics, audio);
  const spools = new Spools(scene, city);
  const birds = new Birds(scene, city);

  // spawn: a tall roof downtown with a view to the sunset over the bay
  const sunH = new THREE.Vector3(1, 0, Math.tan(THREE.MathUtils.degToRad(PRESETS.sunset.sunAzim))).normalize();
  let spawnRoof = null, bestS = -1e9;
  for (const r of city.roofs) {
    if (r.y < 70 || r.y > 190 || r.w < 14 || r.d < 14 || r.x < -100 || r.x > 520 || Math.abs(r.z) > 420) continue;
    const edge = new THREE.Vector3(r.x + r.w / 2 - 2.5, r.y + 2, r.z);
    const hit = city.raycast(edge, _t.copy(sunH).setY(0.03).normalize(), 600, (b) => b.solid);
    const open = hit ? hit.t : 600;
    const sc = Math.min(open, 400) - Math.abs(r.y - 120) * 0.8;
    if (sc > bestS) { bestS = sc; spawnRoof = r; }
  }
  spawnRoof = spawnRoof || city.roofs[0];
  const spawn = new THREE.Vector3(spawnRoof.x + spawnRoof.w / 2 - 2.2, spawnRoof.y + FEET + 0.2, spawnRoof.z);
  const race = new Race(scene, spawn);

  // crates and barrels on rooftops, plus a few at the spawn
  const crateQ = new THREE.Quaternion();
  for (const [x, y, z] of city.crateSpots.slice(0, 50)) {
    const n = 1 + Math.floor(Math.random() * 3);
    for (let k = 0; k < n; k++) {
      crateQ.setFromAxisAngle(UP, Math.random() * 3);
      const big = Math.random() < 0.7;
      if (big) physics.add('crate', new THREE.Vector3(x + k * 1.4, y + 0.62 + 0.01, z), [1.2, 1.2, 1.2], 30, { q: crateQ, sleep: true });
      else physics.add('barrel', new THREE.Vector3(x + k * 1.4, y + 0.6, z), [1, 1.1, 1], 25, { q: crateQ, sleep: true });
    }
  }
  for (let k = 0; k < 6; k++) physics.add('crate', new THREE.Vector3(spawnRoof.x - spawnRoof.w / 2 + 3 + (k % 3) * 1.3, spawnRoof.y + 0.62 + Math.floor(k / 3) * 1.22, spawnRoof.z - spawnRoof.d / 4), [1.2, 1.2, 1.2], 30, { sleep: true });

  // ---------------------------------------------------------------- game state
  const S = {
    playing: false, score: 0, pending: 0, mult: 1, hp: 100, hurtT: 0, regenT: 0,
    shake: 0, toastT: 0, hintStep: 0, hintT: 0, styleShow: 0, tod: 'sunset', fpsAcc: 0, fpsN: 0, dynScale: 1,
    done: { web: 0, jump: 0, zip: 0, strike: 0, dive: 0 },
  };
  const toast = (big, small = '', t = 2.2) => { $('toast').innerHTML = `${big}${small ? `<small>${small}</small>` : ''}`; $('toast').style.opacity = 1; S.toastT = t; };
  const addStyle = (pts) => { S.pending += pts; S.styleShow = 1.5; };
  const bank = () => {
    if (S.pending > 1) {
      const got = Math.round(S.pending * S.mult);
      S.score += got;
      if (got > 400) toast(`+${got}`, `стиль ×${S.mult.toFixed(1)}`, 1.4);
    }
    S.pending = 0; S.mult = 1;
  };

  const player = new Player(city, {
    onWebFire: (p) => { webs.attach(p.anchor); audio.thwip(); particles.burst(p.anchor, 8, { speed: 3, life: 0.4, size: 0.8, r: 1.6, g: 2, b: 2.2 }); S.mult = Math.min(6, 1 + p.chain * 0.15); addStyle(8); S.done.web++; },
    onWebRelease: (p) => { const h = hero.handWorld(hero.aimArm || 'R', _v); webs.release(h, p.vel); webs.zip = null; audio.release(); },
    onJump: (k) => { audio.jump(); if (k === 'web') { hero.flip = 1; hero.flipAxis = Math.random() < 0.7 ? 0 : 1; addStyle(60); } S.done.jump++; },
    onLand: (p, impact) => {
      if (impact > 12) audio.land(impact);
      if (impact > 30) {
        S.shake = Math.min(1, impact / 60);
        const fp = _v.copy(p.pos); fp.y -= FEET;
        particles.ring(fp, 26, { speed: 6 + impact * 0.15 });
        if (impact > 42) { physics.explodeAt(fp, 6, 'chunk', 8, 4); addStyle(120); toast('Супергеройское приземление!', '', 1.4); crowd.react(fp, 25, 'cheer'); }
      }
    },
    onGround: () => bank(),
    onWater: (p) => { particles.burst(p.pos, 40, { speed: 8, life: 1, size: 2, size1: 4, r: 0.8, g: 0.9, b: 1, dust: true, a: 0.7, lift: 6 }); respawn('Ткач не умеет плавать', 'возвращаемся на крышу'); },
    onWallStart: (p, s) => { if (s > 10) { particles.burst(p.pos, 10, { dust: true, speed: 3, life: 0.6, size: 1.5, size1: 3, r: 0.6, g: 0.55, b: 0.5, a: 0.4 }); audio.kick(); } addStyle(15); },
    onVault: () => addStyle(20),
    onPointLaunch: () => { addStyle(40); audio.jump(); },
    onStrikeHit: (d) => { drones.destroy(d); addStyle(250); S.score += 200; audio.kick(); S.shake = 0.6; toast('Шершень сбит!', `осталось ${drones.remaining}`, 1.5); },
  });
  player.spawn(spawn);
  player.state = 'ground';
  player.facing.copy(sunH);

  const respawn = (a, b) => {
    toast(a, b, 2.5);
    player.spawn(spawn); player.state = 'ground'; player.vel.set(0, 0, 0);
    hero._scarfInit = false; cam.target.copy(spawn);
    webs.active = null; webs.zip = null;
    S.pending = 0; S.mult = 1; S.hp = 100;
    race.cancel();
  };

  // ---------------------------------------------------------------- time of day
  const applyTOD = (key) => {
    const p = PRESETS[key];
    S.tod = key;
    sky.apply(p);
    sun.color.set(p.sunLight); sun.intensity = p.sunInt;
    hemi.intensity = p.amb;
    hemi.color.set(p.zenith).lerp(new THREE.Color(0xffffff), 0.4);
    hemi.groundColor.set(p.ground);
    scene.fog.density = p.fogDen;
    shared.uNight.value = p.night;
    renderer.toneMappingExposure = p.exposure;
    city.setNight(p.night); traffic.setNight(p.night);
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.02, 0.1, 200);
    scene.environment = envRT.texture;
    scene.environmentIntensity = key === 'night' ? 0.6 : 1.0;
    document.querySelectorAll('[data-tod]').forEach((b) => b.classList.toggle('sel', b.dataset.tod === key));
  };
  applyTOD('sunset');

  // ---------------------------------------------------------------- post
  let composer = null, bloom = null, stylePass = null;
  const setupQuality = () => {
    const q = resolveQ();
    const dpr = Math.min(devicePixelRatio || 1, q === 'high' ? 2 : q === 'medium' ? 1.5 : 1);
    S.baseDpr = touch ? Math.min(dpr, q === 'high' ? 1.75 : 1.25) : dpr;
    renderer.setPixelRatio(S.baseDpr * S.dynScale);
    renderer.setSize(innerWidth, innerHeight, false);
    const shOn = q !== 'low';
    const shChanged = renderer.shadowMap.enabled !== shOn;
    renderer.shadowMap.enabled = shOn;
    sun.castShadow = shOn;
    const ms = q === 'high' ? 2048 : 1024;
    if (sun.shadow.mapSize.x !== ms) { sun.shadow.mapSize.set(ms, ms); sun.shadow.map?.dispose(); sun.shadow.map = null; }
    if (shChanged) scene.traverse((o) => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => (m.needsUpdate = true)); } });
    if (!composer) {
      const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType });
      rt.depthTexture = new THREE.DepthTexture(innerWidth, innerHeight);
      composer = new EffectComposer(renderer, rt);
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.3, 0.12, 0.98);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
      stylePass = new StylePass(camera);
      composer.addPass(stylePass);
      window.__post = { bloom, stylePass };
    }
    bloom.enabled = q !== 'low';
    stylePass.mat.uniforms.uKuw.value = q === 'high' || (q === 'medium' && !touch) ? 1 : 0;
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    particles.setScale(innerHeight * renderer.getPixelRatio() * 0.9);
  };
  setupQuality();
  addEventListener('resize', setupQuality);

  // ---------------------------------------------------------------- input / ui
  const input = new Input(canvas, { root: $('touch'), zone: $('touch'), stick: $('stick'), knob: $('stick').firstElementChild });
  const fx = $('fxc'), fxg = fx.getContext('2d');
  const sizeFx = () => { fx.width = innerWidth; fx.height = innerHeight; };
  sizeFx(); addEventListener('resize', sizeFx);
  const radar = $('radar'), rg = radar.getContext('2d');

  document.querySelectorAll('[data-tod]').forEach((b) => b.addEventListener('click', () => applyTOD(b.dataset.tod)));
  document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => {
    quality = b.dataset.q; S.dynScale = 1;
    document.querySelectorAll('[data-q]').forEach((x) => x.classList.toggle('sel', x === b));
    setupQuality();
  }));
  const startGame = () => {
    audio.init();
    $('menu').classList.add('hide');
    $('hud').classList.add('on');
    if (touch) { $('touch').classList.add('on'); try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch {} }
    else { try { const p = canvas.requestPointerLock?.(); p?.catch?.(() => {}); } catch {} }
    if (!S.started) { S.started = true; S.hintStep = 0; S.hintT = 0; toast('ТКАЧ', 'город ждёт своего героя', 2.5); }
    S.playing = true;
  };
  const pause = () => {
    S.playing = false;
    $('menu').classList.remove('hide');
    $('hud').classList.remove('on');
    $('touch').classList.remove('on');
    $('play').textContent = 'Продолжить';
    try { document.exitPointerLock?.(); } catch {}
  };
  $('play').addEventListener('click', startGame);
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && S.playing && !touch && S.lockedOnce) pause(); if (document.pointerLockElement) S.lockedOnce = true; });

  const hints = touch
    ? [['web', 'Держи <kbd>ПАУТИНА</kbd> в прыжке — раскачка между домами'], ['jump', 'На паутине жми <kbd>ПРЫЖОК</kbd> — сальто и ускорение'], ['zip', '<kbd>РЫВОК</kbd> — к точке в центре экрана'], ['strike', 'Увидел дрона — <kbd>УДАР</kbd>. Рядом ящик — бросай его!'], ['dive', 'Держи <kbd>ПИКЕ</kbd> в падении, потом паутина — максимальная скорость']]
    : [['web', 'Прыгни с крыши и держи <kbd>ЛКМ</kbd> или <kbd>Shift</kbd> — паутина'], ['jump', 'На паутине — <kbd>Пробел</kbd>: прыжок-сальто с ускорением'], ['zip', '<kbd>E</kbd> — рывок к точке в прицеле'], ['strike', '<kbd>F</kbd> — удар по дрону, а рядом с ящиком — бросок паутиной'], ['dive', 'Держи <kbd>C</kbd> в падении, а потом паутину — максимальная скорость']];

  // ---------------------------------------------------------------- camera rig
  const cam = { yaw: -Math.PI / 2, pitch: 0.12, dist: 6, target: new THREE.Vector3().copy(spawn), pos: new THREE.Vector3(), fov: 70, menuT: 0 };
  const camFwd = new THREE.Vector3();
  const updateCamera = (dt, inp) => {
    if (inp) {
      cam.yaw -= inp.lookX; cam.pitch += inp.lookY;
    }
    cam.pitch = clamp(cam.pitch, -1.2, 1.35);
    const sp = player.speed;
    const sinceLook = performance.now() - input.lastLook;
    if (sinceLook > 1100 && player.hSpeed > 7 && player.state !== 'ground' && player.state !== 'wall') {
      const vy = Math.atan2(-player.vel.x, -player.vel.z);
      cam.yaw = dampAngle(cam.yaw, vy, 0.8 + sp * 0.02, dt);
      cam.pitch = damp(cam.pitch, clamp(0.32 - player.vel.y * 0.006, -0.2, 0.85), 1.2, dt);
    }
    if (player.state === 'wall' && sinceLook > 600) {
      const climbing = player.vel.y > 2;
      cam.pitch = damp(cam.pitch, climbing ? -0.55 : 0.1, 2.5, dt);
      const wy = Math.atan2(player.wallN.x, player.wallN.z);
      cam.yaw = dampAngle(cam.yaw, wy, 2, dt);
    }
    camFwd.set(-Math.sin(cam.yaw) * Math.cos(cam.pitch), -Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch));
    const tgt = _t.copy(player.pos);
    tgt.y += 0.75;
    cam.target.lerp(tgt, 1 - Math.exp(-dt * 22));
    if (cam.target.distanceTo(tgt) > 6) cam.target.copy(tgt);
    const want = 5.2 + clamp((sp - 10) * 0.08, 0, 6) + (player.state === 'wall' ? 1.2 : 0);
    cam.dist = damp(cam.dist, want, 4, dt);
    // shoulder offset
    const right = _r.set(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    const origin = _o.copy(cam.target).addScaledVector(right, 0.55);
    const back = _b.copy(camFwd).negate();
    let d = cam.dist;
    const hit = city.raycast(origin, back, d + 0.5, (b) => b.solid);
    if (hit) d = Math.max(0.6, hit.t - 0.45);
    cam.pos.copy(origin).addScaledVector(back, d);
    const gy = city.groundY(cam.pos.x, cam.pos.z);
    if (cam.pos.y < gy + 0.4) cam.pos.y = gy + 0.4;
    camera.position.copy(cam.pos);
    if (S.shake > 0) {
      S.shake = Math.max(0, S.shake - dt * 2.2);
      const k = S.shake * S.shake * 0.5;
      camera.position.x += (Math.random() - 0.5) * k; camera.position.y += (Math.random() - 0.5) * k; camera.position.z += (Math.random() - 0.5) * k;
    }
    camera.quaternion.setFromEuler(_e.set(-cam.pitch, cam.yaw, 0, 'YXZ'));
    const fov = 70 + clamp((sp - 15) * 0.45, 0, 28);
    cam.fov = damp(cam.fov, fov, 3, dt);
    camera.fov = cam.fov; camera.updateProjectionMatrix();
  };

  // menu attract camera: orbit the hero at the sunset
  const menuCamera = (dt) => {
    cam.menuT += dt * 0.12;
    const c = _t.copy(player.pos); c.y += 0.35;
    const a = Math.sin(cam.menuT) * 0.35 + 0.75; // orbit around the front of the hero
    const fx = sunH.x, fz = sunH.z;
    const ca = Math.cos(a), sa = Math.sin(a);
    const dx = fx * ca - fz * sa, dz = fx * sa + fz * ca;
    camera.fov = 50;
    camera.position.set(c.x + dx * 4.6, c.y - 0.15 + Math.sin(cam.menuT * 0.7) * 0.15, c.z + dz * 4.6);
    // frame the hero to the right of the menu (or low on portrait screens)
    const port = innerHeight > innerWidth;
    const wv = 2 * 4.6 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const right = _r.set(-dz, 0, dx); // camera's right when looking at the hero
    const look = _o.copy(c);
    if (port) look.y += wv * 0.28; else look.addScaledVector(right, wv * camera.aspect * 0.2);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
    cam.yaw = Math.atan2(-sunH.x, -sunH.z);
  };

  // ---------------------------------------------------------------- targeting
  let zipT = null, strikeT = null, throwT = null;
  const findZip = () => {
    const o = camera.position;
    const hit = city.raycast(o, camFwd, 120 + cam.dist, (b) => b.solid);
    if (!hit) return null;
    const hp = hit.p;
    if (hp.distanceTo(player.pos) < 6) return null;
    if (hit.n.y > 0.5) return { p: hp.clone().add(_t.set(0, FEET + 0.3, 0)), roof: true, show: hp.clone() };
    const b = hit.box;
    if (b.y1 - hp.y < 25 && b.kind !== 'spire') {
      const p = hp.clone().addScaledVector(hit.n, -1.6);
      p.y = b.y1 + FEET + 0.4;
      return { p, roof: true, show: new THREE.Vector3(hp.x, b.y1, hp.z) };
    }
    return { p: hp.clone().addScaledVector(hit.n, 0.5), roof: false, show: hp.clone() };
  };

  const placeMarker = (el, p) => {
    if (!p) { el.style.display = 'none'; return; }
    _t.copy(p).project(camera);
    if (_t.z > 1 || Math.abs(_t.x) > 1.1 || Math.abs(_t.y) > 1.1) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    el.style.left = ((_t.x + 1) / 2) * innerWidth + 'px';
    el.style.top = ((1 - _t.y) / 2) * innerHeight + 'px';
  };

  // ---------------------------------------------------------------- hero visual orientation
  const heroQ = new THREE.Quaternion();
  const heroOff = new THREE.Vector3();
  const orientHero = (dt) => {
    const p = player, v = p.vel;
    const up = _u.copy(UP), fwd = _f.copy(p.facing);
    let rate = 10;
    const offT = _t.set(0, 0, 0);
    if (p.state === 'swing') {
      up.subVectors(p.pivot, p.pos).normalize().add(_v.subVectors(p.anchor, p.pos).normalize()).normalize();
      fwd.copy(v).addScaledVector(up, -v.dot(up));
      if (fwd.lengthSq() < 0.5) fwd.copy(p.facing);
      fwd.normalize();
      rate = 9;
    } else if (p.state === 'wall') {
      up.copy(p.wallN);
      fwd.copy(v).addScaledVector(up, -v.dot(up));
      if (fwd.lengthSq() < 1) fwd.copy(UP);
      fwd.normalize();
      offT.copy(p.wallN).multiplyScalar(FEET - 0.36);
      offT.y -= 0.0;
      rate = 14;
    } else if (p.state === 'zip' || p.state === 'strike') {
      const tg = p.state === 'zip' ? p.zipTarget : p.strikeTarget?.pos || p.pos;
      up.subVectors(tg, p.pos).normalize();
      fwd.set(0, -1, 0).addScaledVector(up, up.y).normalize();
      if (fwd.lengthSq() < 0.5) fwd.copy(p.facing);
      rate = 12;
    } else if (p.state === 'air') {
      if (p.dive) {
        up.copy(v).normalize();
        fwd.set(0, -1, 0).addScaledVector(up, up.y).normalize();
        if (fwd.lengthSq() < 0.5) fwd.copy(p.facing);
      } else {
        up.addScaledVector(p.facing, clamp(p.hSpeed * 0.012, 0, 0.5)).normalize();
      }
      rate = 6;
    } else if (p.state === 'ground') {
      up.addScaledVector(p.facing, clamp(p.hSpeed * 0.006, 0, 0.12)).normalize();
      rate = 16;
    }
    basisQuat(fwd, up, _q);
    heroQ.slerp(_q, 1 - Math.exp(-rate * dt));
    hero.root.quaternion.copy(heroQ);
    heroOff.lerp(offT, 1 - Math.exp(-12 * dt));
    hero.root.position.copy(p.pos).add(heroOff);
  };

  // ---------------------------------------------------------------- HUD
  let hudT = 0;
  const updateHUD = (dt) => {
    hudT -= dt;
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').style.opacity = 0; }
    if (S.styleShow > 0 || S.pending > 0) {
      S.styleShow -= dt;
      $('style').style.opacity = S.pending > 1 ? 1 : 0;
    }
    if (hudT > 0) return;
    hudT = 0.08;
    $('hSpd').textContent = Math.round(player.speed * 3.6);
    $('hAlt').textContent = `${Math.max(0, Math.round(player.pos.y - FEET))} м`;
    $('hSpools').textContent = `${spools.count}/${spools.total}`;
    $('hDrones').textContent = `${drones.killed} · в небе ${drones.remaining}`;
    $('hRace').textContent = race.best ? fmt(race.best) : 'нет рекорда';
    $('hScore').textContent = S.score.toLocaleString('ru-RU');
    $('hHp').style.width = S.hp + '%';
    if (S.pending > 1) $('style').innerHTML = `+${Math.round(S.pending)}<small>стиль ×${S.mult.toFixed(1)}</small>`;
    const rc = $('race');
    if (race.active) { rc.style.display = 'block'; rc.textContent = `${fmt(race.time)}  ·  ${race.idx}/${race.rings.length - 1}`; }
    else rc.style.display = 'none';
    // tutorial hints
    const h = hints[S.hintStep];
    const hintEl = $('hint');
    if (player.noAnchorT > 0.6) { hintEl.innerHTML = 'Отсюда паутине не за что зацепиться — сначала прыгни'; hintEl.style.opacity = 1; }
    else if (h && S.started) {
      S.hintT += 0.08;
      if (S.done[h[0]] > 0 && S.hintT > 2) { S.hintStep++; S.hintT = 0; }
      hintEl.innerHTML = h[1]; hintEl.style.opacity = S.hintT > 0.3 ? 1 : 0;
    } else if (race.idx === 0 && !race.active && S.started && player.pos.distanceTo(race.rings[0].p) < 120) {
      hintEl.innerHTML = 'Пролети через оранжевое кольцо — старт гонки'; hintEl.style.opacity = 1;
    } else hintEl.style.opacity = 0;
    drawRadar();
  };
  const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;

  const drawRadar = () => {
    const W = radar.width, R = W / 2, scale = R / 260;
    rg.clearRect(0, 0, W, W);
    rg.save();
    rg.beginPath(); rg.arc(R, R, R - 2, 0, Math.PI * 2); rg.clip();
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    const toR = (x, z) => {
      const dx = x - player.pos.x, dz = z - player.pos.z;
      // rotate so camera forward is up
      const rx = dx * cy - dz * sy, rz = dx * sy + dz * cy;
      return [R + rx * scale, R + rz * scale];
    };
    // buildings nearby
    const near = city.query(player.pos.x - 260, player.pos.z - 260, player.pos.x + 260, player.pos.z + 260, []);
    rg.fillStyle = 'rgba(255,255,255,.12)';
    for (const b of near) {
      if (b.kind !== 'b') continue;
      const pts = [toR(b.x0, b.z0), toR(b.x1, b.z0), toR(b.x1, b.z1), toR(b.x0, b.z1)];
      rg.beginPath(); rg.moveTo(...pts[0]); for (const q of pts) rg.lineTo(...q); rg.fill();
    }
    const dot = (x, z, c, s) => { let [a, b] = toR(x, z); const dx = a - R, dy = b - R, l = Math.hypot(dx, dy); if (l > R - 8) { a = R + dx / l * (R - 8); b = R + dy / l * (R - 8); } rg.fillStyle = c; rg.beginPath(); rg.arc(a, b, s, 0, 7); rg.fill(); };
    spools.pts.forEach((p, i) => { if (!spools.got[i] && Math.abs(p.x - player.pos.x) < 400 && Math.abs(p.z - player.pos.z) < 400) dot(p.x, p.z, '#ffc04a', 5); });
    for (const d of drones.list) if (d.alive) dot(d.pos.x, d.pos.z, '#ff4a3a', 6);
    const nr = race.next; if (nr) dot(nr.p.x, nr.p.z, race.idx === 0 ? '#ffa040' : '#39e6ff', 7);
    rg.restore();
    // hero arrow
    rg.fillStyle = '#fff';
    rg.beginPath(); rg.moveTo(R, R - 10); rg.lineTo(R + 7, R + 7); rg.lineTo(R, R + 3); rg.lineTo(R - 7, R + 7); rg.fill();
  };

  const drawSpeedLines = (dt) => {
    const w = fx.width, h = fx.height;
    fxg.clearRect(0, 0, w, h);
    const sp = player.speed;
    const k = clamp((sp - 32) / 40, 0, 1);
    if (k <= 0 || !S.playing) return;
    fxg.strokeStyle = `rgba(255,255,255,${0.22 * k})`;
    fxg.lineWidth = 1.5;
    const cx = w / 2, cy = h / 2, n = Math.floor(30 * k);
    fxg.beginPath();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r0 = Math.max(w, h) * (0.35 + Math.random() * 0.25);
      const r1 = r0 + 80 + Math.random() * 160 * k;
      fxg.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      fxg.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    }
    fxg.stroke();
  };

  // ---------------------------------------------------------------- loop
  const H = 1 / 120;
  let acc = 0, last = performance.now(), swingRetry = 0, time = 0;
  let wasSwing = false;
  const frame = (now) => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    shared.uTime.value = time;
    sky.uniforms.uTime.value = time;

    const inp = input.poll(cam.yaw);
    if (inp.menu || input.pressedPause) { if (S.playing) pause(); }
    if (input.touch.btn.pause !== undefined && S.playing) { delete input.touch.btn.pause; pause(); }
    if (inp.tod) { const ks = Object.keys(PRESETS); applyTOD(ks[(ks.indexOf(S.tod) + 1) % ks.length]); toast(PRESETS[S.tod].name, '', 1.2); }
    if (inp.mute) { audio.setOn(!audio.on); toast(audio.on ? 'Звук включён' : 'Звук выключен', '', 1); }

    if (S.playing) {
      // ---- actions
      if (inp.jump) player.tryJump(inp);
      swingRetry -= dt;
      if (inp.swing) {
        const can = player.state === 'air' && player.webCooldown <= 0 && (player.vel.y < 3 || !wasSwing || player.airT > 0.6);
        const fromGround = player.state === 'ground' && !wasSwing;
        if ((can || fromGround) && swingRetry <= 0) {
          if (!player.fireWeb(inp)) swingRetry = 0.25;
        }
      } else if (player.state === 'swing') player.releaseWeb(true);
      wasSwing = inp.swing;
      if (inp.dive && player.state === 'air') S.done.dive += dt > 0 ? 1 : 0;

      zipT = findZip();
      strikeT = drones.pickTarget(camera.position, camFwd, player.pos);
      throwT = strikeT ? null : physics.nearestThrowable(player.pos, 30);
      if (inp.zip && zipT && player.state !== 'zip' && player.state !== 'strike') {
        player.startZip(zipT.p, zipT.roof);
        webs.zip = { a: zipT.show.clone(), t: 0 };
        audio.thwip(); S.done.zip++;
      }
      if (inp.strike) {
        if (strikeT) {
          player.startStrike(strikeT);
          webs.zip = { a: strikeT.pos, t: 0 };
          audio.thwip(); S.done.strike++;
        } else if (throwT) {
          // whip a crate with silk and hurl it
          const aim = drones.pickTarget(camera.position, camFwd, player.pos, 120);
          const dir = _t.copy(camFwd);
          if (aim) dir.subVectors(aim.pos, throwT.pos).normalize();
          throwT.vel.copy(dir).multiplyScalar(42); throwT.vel.y += 4;
          throwT.w.set(Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 5);
          throwT.awake = true; throwT.sleep = 0; throwT.thrown = 3;
          webs.zip = { a: throwT.pos.clone(), t: 0 }; S.zipClear = 0.25;
          audio.thwip(); S.done.strike++;
        }
      }
      if (S.zipClear > 0) { S.zipClear -= dt; if (S.zipClear <= 0) webs.zip = null; }

      // ---- simulate
      acc += dt;
      while (acc >= H) {
        player.step(H, inp);
        physics.step(H, player, (kind, b, s) => { if (kind === 'kick') { audio.kick(); addStyle(10); } });
        acc -= H;
      }
      // thrown crates vs drones
      for (const b of physics.bodies) {
        if (b.thrown <= 0) continue;
        for (const d of drones.list) if (d.alive && d.pos.distanceTo(b.pos) < 2.4) {
          drones.destroy(d); b.vel.multiplyScalar(-0.3); addStyle(300); S.score += 200; toast('Ящиком по шершню!', `осталось ${drones.remaining}`, 1.5);
        }
      }
      // style accumulation in flight
      if (player.state === 'swing' || (player.state === 'air' && player.speed > 20)) addStyle(player.speed * dt * 0.25);
      if (player.state !== 'ground' && player.pos.y - FEET < 7 && player.speed > 35 && player.vel.y > -5) addStyle(dt * 60);
      // health
      S.regenT -= dt;
      if (S.regenT <= 0 && S.hp < 100) S.hp = Math.min(100, S.hp + dt * 8);
      S.hurtT = Math.max(0, S.hurtT - dt);
      $('hurt').style.opacity = S.hurtT;
    } else {
      player.vel.set(0, 0, 0);
    }

    // ---- world
    orientHero(dt);
    hero.aimArm = player.state === 'swing' ? player.webSide : (player.state === 'zip' || player.state === 'strike' || (webs.zip && S.zipClear > 0)) ? 'R' : null;
    if (player.state === 'swing') hero.aimTarget.copy(player.anchor);
    else if (webs.zip) hero.aimTarget.copy(webs.zip.a);
    hero.animate(dt, player);
    hero.updateScarf(dt, player.vel);
    const hand = hero.handWorld(hero.aimArm || 'R', _h);
    if (S.playing) updateCamera(dt, inp); else menuCamera(dt);
    webs.update(dt, hand, camera.position);
    const wave = drones.update(dt, player, (dmg) => {
      if (!S.playing) return;
      S.hp -= dmg; S.hurtT = 0.8; S.regenT = 3; audio.hurt(); S.shake = Math.max(S.shake, 0.35);
      if (S.hp <= 0) respawn('Ткач оглушён', 'шершни сегодня злые');
    });
    if (wave) toast('Новая волна шершней!', 'город снова в опасности', 2.5);
    traffic.update(dt);
    birds.update(dt, player, () => audio.flutter?.());
    crowd.update(dt, camera.position, player);
    spools.update(dt, player.pos, (p) => {
      audio.pickup(); addStyle(100); S.score += 100;
      particles.burst(p, 30, { speed: 7, life: 0.8, size: 1.4, size1: 0.1, r: 3, g: 1.8, b: 0.5 });
      if (spools.count === spools.total) toast('Все катушки собраны!', 'город сплетён', 3);
      else if (spools.count % 10 === 0) toast(`${spools.count} катушек`, `осталось ${spools.total - spools.count}`, 1.5);
    });
    race.update(dt, player.pos, {
      start: () => { toast('Гонка!', 'лети через голубые кольца', 1.6); audio.ring(); },
      ring: () => { audio.ring(); addStyle(40); },
      finish: (t, rec) => { toast(`Финиш ${fmt(t)}`, rec ? 'новый рекорд!' : `рекорд ${fmt(race.best)}`, 3.5); S.score += Math.max(200, Math.round(3000 - t * 20)); audio.pickup(); },
    });
    physics.render();
    particles.update(dt);
    city.update(dt, time);
    audio.update(dt, S.playing ? player.speed : 0, player.pos.y);

    // sun shadow follows the hero, snapped to texels
    const sd = sky.sunDir;
    const ts = 150 / sun.shadow.mapSize.x;
    const cx = Math.round(player.pos.x / ts) * ts, cz = Math.round(player.pos.z / ts) * ts;
    sun.target.position.set(cx, player.pos.y - 10, cz);
    sun.position.set(cx + sd.x * 400, player.pos.y - 10 + Math.max(0.15, sd.y) * 400, cz + sd.z * 400);
    // fog tint toward the sun
    _f.set(camFwd.x, 0, camFwd.z).normalize();
    const toward = Math.max(0, _f.x * sd.x + _f.z * sd.z);
    scene.fog.color.copy(sky.fogA).lerp(sky.fogB, toward * toward);
    sky.mesh.position.copy(camera.position);

    // markers
    if (S.playing) {
      placeMarker($('mkZip'), zipT && player.state !== 'zip' ? zipT.show : null);
      placeMarker($('mkStrike'), strikeT ? strikeT.pos : throwT ? throwT.pos : null);
      $('mkStrike').querySelector('span').textContent = strikeT ? 'удар' : 'бросок';
      updateHUD(dt);
    }
    drawSpeedLines(dt);

    // dynamic resolution
    S.fpsAcc += dt; S.fpsN++;
    if (S.fpsAcc > 2) {
      const fps = S.fpsN / S.fpsAcc;
      S.fpsAcc = 0; S.fpsN = 0;
      let ns = S.dynScale;
      if (fps < 42) ns = Math.max(0.55, ns - 0.12);
      else if (fps > 57) ns = Math.min(1, ns + 0.06);
      if (Math.abs(ns - S.dynScale) > 0.01) { S.dynScale = ns; renderer.setPixelRatio(S.baseDpr * ns); renderer.setSize(innerWidth, innerHeight, false); if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight); } }
    }

    if (stylePass) {
      const u = stylePass.mat.uniforms;
      u.uSpeed.value = S.playing ? clamp((player.speed - 22) / 45, 0, 1) : 0;
      u.uTime.value = time; u.uNight.value = shared.uNight.value;
      stylePass.depth = composer.readBuffer.depthTexture;
    }
    if (composer) composer.render(); else renderer.render(scene, camera);
  };

  window.TKACH = { player, cam, S, drones, city, physics, race, spools, applyTOD, renderer, scene, birds };
  // warm up shaders, then let the player in
  setLoad('Готовим шейдеры…'); await tick();
  orientHero(1); hero.animate(0.016, player); hero.updateScarf(0.016, player.vel);
  menuCamera(0);
  renderer.compile(scene, camera);
  setLoad('');
  $('load').style.display = 'none';
  $('play').disabled = false;
  requestAnimationFrame((t) => { last = t; frame(t); });
}

const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _r = new THREE.Vector3(), _o = new THREE.Vector3(), _b = new THREE.Vector3();
const _u = new THREE.Vector3(), _f = new THREE.Vector3(), _h = new THREE.Vector3();
const _q = new THREE.Quaternion(), _e = new THREE.Euler();

boot().catch((e) => { console.error(e); setLoad('Ошибка запуска: ' + e.message); });
