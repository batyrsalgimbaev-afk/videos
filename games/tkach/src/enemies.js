import * as THREE from 'three';
import { rng, clamp } from './util.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// «Шершни» — hostile patrol drones. They hover, track the hero and fire slow
// plasma bolts. Kick them with a web-strike, hit them at speed, or throw crates.

let _droneGeo = null;
function droneGeos() {
  if (_droneGeo) return _droneGeo;
  const shellG = [], stripeG = [], rotorG = [];
  const body = new THREE.SphereGeometry(0.75, 20, 14); body.scale(1, 0.55, 1.2); shellG.push(body);
  const band = new THREE.TorusGeometry(0.76, 0.07, 6, 24); band.rotateX(Math.PI / 2); band.scale(1, 1, 1.2); stripeG.push(band);
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
    const arm = new THREE.BoxGeometry(0.12, 0.08, 1.1); arm.rotateY(a); arm.translate(Math.sin(a) * 0.7, 0.1, Math.cos(a) * 0.7); shellG.push(arm);
    const rot = new THREE.CylinderGeometry(0.5, 0.5, 0.03, 16); rot.translate(Math.sin(a) * 1.2, 0.2, Math.cos(a) * 1.2); rotorG.push(rot);
    const hub = new THREE.CylinderGeometry(0.1, 0.12, 0.2, 8); hub.translate(Math.sin(a) * 1.2, 0.12, Math.cos(a) * 1.2); stripeG.push(hub);
  }
  const eye = new THREE.SphereGeometry(0.22, 12, 10); eye.translate(0, -0.05, 0.85);
  _droneGeo = { shell: mergeGeometries(shellG.map((g) => g.toNonIndexed())), stripe: mergeGeometries(stripeG.map((g) => g.toNonIndexed())), rotor: mergeGeometries(rotorG.map((g) => g.toNonIndexed())), eye };
  return _droneGeo;
}
const _shell = new THREE.MeshStandardMaterial({ color: 0x23262e, roughness: 0.35, metalness: 0.7 });
const _stripe = new THREE.MeshStandardMaterial({ color: 0xf0b000, roughness: 0.5, metalness: 0.2 });
const _rotor = new THREE.MeshBasicMaterial({ color: 0x999999, transparent: true, opacity: 0.3, depthWrite: false });

function droneModel() {
  const G = droneGeos();
  const g = new THREE.Group();
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2a1a, emissiveIntensity: 3 });
  const a = new THREE.Mesh(G.shell, _shell), b = new THREE.Mesh(G.stripe, _stripe), e = new THREE.Mesh(G.eye, eyeMat), r = new THREE.Mesh(G.rotor, _rotor);
  a.castShadow = b.castShadow = true;
  g.add(a, b, e, r);
  return { g, rotors: [], rotor: r, eyeMat };
}

export class Drones {
  constructor(scene, city, parts, physics, audio) {
    this.scene = scene; this.city = city; this.parts = parts; this.phys = physics; this.audio = audio;
    this.r = rng(555);
    this.list = [];
    this.bolts = [];
    this.wave = 0;
    this.killed = 0;
    const bg = new THREE.SphereGeometry(0.35, 10, 8);
    this.boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.6, 0.3), toneMapped: false });
    this.boltGeo = bg;
    this.spawnWave(10);
  }

  spawnWave(n) {
    this.wave++;
    const r = this.r;
    const roofs = this.city.roofs.filter((f) => f.y > 25 && f.y < 200);
    for (let i = 0; i < n; i++) {
      const f = r.pick(roofs);
      const m = droneModel();
      const home = new THREE.Vector3(f.x, f.y + r.range(10, 25), f.z);
      m.g.position.copy(home);
      this.scene.add(m.g);
      this.list.push({ ...m, pos: m.g.position, vel: new THREE.Vector3(), home, ph: r() * 6.28, rad: r.range(12, 30), alive: true, shootT: r.range(1, 3), hp: 1, alert: 0, yaw: 0 });
    }
  }

  get remaining() { return this.list.filter((d) => d.alive).length; }

  destroy(d, by) {
    if (!d.alive) return;
    d.alive = false;
    this.killed++;
    this.scene.remove(d.g);
    this.parts.burst(d.pos, 40, { speed: 14, life: 0.7, size: 2.2, size1: 0.2, r: 3, g: 1.4, b: 0.4 });
    this.parts.burst(d.pos, 22, { dust: true, speed: 4, life: 1.6, size: 4, size1: 9, r: 0.2, g: 0.2, b: 0.22, a: 0.6, drag: 1.2, lift: 1.5 });
    this.phys.explodeAt(d.pos, 9, 'metal', 16, 7);
    this.audio?.boom(d.pos);
  }

  update(dt, player, onPlayerHit) {
    const t = performance.now() / 1000;
    const pp = player.pos;
    for (const d of this.list) {
      if (!d.alive) continue;
      d.rotor.material.opacity = 0.22 + Math.random() * 0.12;
      const toP = _v.subVectors(pp, d.pos);
      const dist = toP.length();
      d.alert = dist < 75 ? Math.min(1, d.alert + dt) : Math.max(0, d.alert - dt * 0.3);
      let target;
      if (d.alert > 0.3) {
        // keep a combat distance, hover above the hero
        const want = 22;
        target = _t.copy(pp).addScaledVector(toP.normalize(), -want);
        target.y = Math.max(pp.y + 7, target.y);
        target.x += Math.sin(t * 0.9 + d.ph) * 6; target.z += Math.cos(t * 1.1 + d.ph) * 6;
        d.shootT -= dt;
        if (d.shootT <= 0 && dist < 70) {
          d.shootT = 2.2 + this.r() * 1.4;
          this.fire(d, player);
        }
      } else {
        d.ph += dt * 0.35;
        target = _t.set(d.home.x + Math.cos(d.ph) * d.rad, d.home.y + Math.sin(d.ph * 2.3) * 2, d.home.z + Math.sin(d.ph) * d.rad);
      }
      // steer with a spring-damper
      _a.subVectors(target, d.pos).multiplyScalar(2.2).addScaledVector(d.vel, -1.6);
      const al = _a.length(); if (al > 30) _a.multiplyScalar(30 / al);
      d.vel.addScaledVector(_a, dt);
      d.pos.addScaledVector(d.vel, dt);
      // keep out of buildings
      const near = this.city.query(d.pos.x - 2, d.pos.z - 2, d.pos.x + 2, d.pos.z + 2, _near);
      for (const b of near) {
        if (!b.solid) continue;
        const R = 1.4;
        if (d.pos.x > b.x0 - R && d.pos.x < b.x1 + R && d.pos.y > b.y0 - R && d.pos.y < b.y1 + R && d.pos.z > b.z0 - R && d.pos.z < b.z1 + R) {
          const pen = [d.pos.x - (b.x0 - R), b.x1 + R - d.pos.x, d.pos.y - (b.y0 - R), b.y1 + R - d.pos.y, d.pos.z - (b.z0 - R), b.z1 + R - d.pos.z];
          let mi = 0; for (let k = 1; k < 6; k++) if (pen[k] < pen[mi]) mi = k;
          const ax = mi >> 1, s = mi & 1 ? 1 : -1;
          d.pos.setComponent(ax, d.pos.getComponent(ax) + s * pen[mi]);
          if (d.vel.getComponent(ax) * s < 0) d.vel.setComponent(ax, 0);
        }
      }
      if (d.pos.y < 4) { d.pos.y = 4; d.vel.y = Math.abs(d.vel.y); }
      // orientation: face the hero when alert, else face velocity; tilt with acceleration
      const fx = d.alert > 0.3 ? pp.x - d.pos.x : d.vel.x, fz = d.alert > 0.3 ? pp.z - d.pos.z : d.vel.z;
      const yaw = Math.atan2(fx, fz);
      let dy = yaw - d.yaw; while (dy > Math.PI) dy -= 6.283; while (dy < -Math.PI) dy += 6.283;
      d.yaw += dy * Math.min(1, dt * 5);
      d.g.rotation.set(clamp(d.vel.z * 0.03, -0.4, 0.4) * Math.cos(d.yaw) + clamp(d.vel.x * 0.03, -0.4, 0.4) * Math.sin(d.yaw), d.yaw, 0, 'YXZ');
      d.eyeMat.emissiveIntensity = d.alert > 0.3 ? 3 + Math.sin(t * 20) * 1.5 : 1.5;
      // rammed by the hero at speed
      if (dist < 1.9 && player.speed > 22) { this.destroy(d, 'ram'); player.vel.multiplyScalar(0.7); player.vel.y += 6; }
    }
    // bolts
    for (const b of this.bolts) {
      b.life -= dt;
      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);
      if (Math.random() < 0.7) this.parts.glow.emit({ x: b.pos.x, y: b.pos.y, z: b.pos.z, vx: 0, vy: 0, vz: 0, life: 0.35, size: 1.2, size1: 0.1, r: 3, g: 0.5, b: 0.2 });
      if (b.pos.distanceTo(pp) < 1.3) { b.life = 0; onPlayerHit?.(12, b); this.parts.burst(b.pos, 14, { speed: 6, life: 0.4, size: 1.2, r: 3, g: 0.6, b: 0.3 }); }
      else if (b.pos.y < this.city.groundY(b.pos.x, b.pos.z) || this._inside(b.pos)) { b.life = 0; this.parts.burst(b.pos, 10, { speed: 5, life: 0.4, size: 1, r: 3, g: 0.6, b: 0.3 }); }
      if (b.life <= 0) this.scene.remove(b.mesh);
    }
    this.bolts = this.bolts.filter((b) => b.life > 0);
    if (this.remaining === 0 && !this._waveTimer) this._waveTimer = 25;
    if (this._waveTimer) { this._waveTimer -= dt; if (this._waveTimer <= 0) { this._waveTimer = 0; this.spawnWave(8 + this.wave * 3); return 'wave'; } }
    return null;
  }

  _inside(p) {
    const near = this.city.query(p.x, p.z, p.x, p.z, _near);
    for (const b of near) if (b.solid && p.x > b.x0 && p.x < b.x1 && p.y > b.y0 && p.y < b.y1 && p.z > b.z0 && p.z < b.z1) return true;
    return false;
  }

  fire(d, player) {
    // lead the target a little
    const sp = 34;
    const dist = d.pos.distanceTo(player.pos);
    const tgt = _t.copy(player.pos).addScaledVector(player.vel, (dist / sp) * 0.6);
    const vel = tgt.sub(d.pos).normalize().multiplyScalar(sp);
    const mesh = new THREE.Mesh(this.boltGeo, this.boltMat);
    mesh.position.copy(d.pos);
    this.scene.add(mesh);
    this.bolts.push({ pos: d.pos.clone(), vel, life: 3.5, mesh });
    this.audio?.zap(d.pos);
  }

  // best target for a web-strike: in front of the camera and close enough
  pickTarget(camPos, camDir, heroPos, maxD = 55) {
    let best = null, bs = -1;
    for (const d of this.list) {
      if (!d.alive) continue;
      const dist = d.pos.distanceTo(heroPos);
      if (dist > maxD) continue;
      _v.subVectors(d.pos, camPos).normalize();
      const dot = _v.dot(camDir);
      if (dot < 0.8) continue;
      const s = dot * 2 - dist / maxD;
      if (s > bs) { bs = s; best = d; }
    }
    return best;
  }
}
const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _a = new THREE.Vector3();
const _near = [];
