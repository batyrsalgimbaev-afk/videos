import * as THREE from 'three';
import { rng } from './util.js';
import { N, PITCH, HALF, ROAD } from './city.js';

// Traffic with car-following + traffic lights, and pedestrians walking around blocks.
const CAR_COLS = [0xd8d8d8, 0x1d1f24, 0xb0201c, 0x2048a0, 0xe0b020, 0x6b6f75, 0x0f5a48, 0xf0f0ea, 0x8a2a5a, 0xd06a20];

export class Traffic {
  constructor(scene, quality) {
    const r = rng(42);
    this.cars = [];
    this.lanes = [];
    // lanes: axis 0 = moves along z (road at fixed x), axis 1 = moves along x
    for (let k = 0; k <= N; k++) {
      const c = -HALF + k * PITCH;
      for (const off of [-5.6, -1.9, 1.9, 5.6]) {
        this.lanes.push({ axis: 0, c: c + off, dir: off < 0 ? 1 : -1, cars: [] });
        this.lanes.push({ axis: 1, c: c + off, dir: off > 0 ? 1 : -1, cars: [] });
      }
    }
    const count = quality === 'low' ? 160 : 320;
    for (let i = 0; i < count; i++) {
      const lane = r.pick(this.lanes);
      const car = { lane, s: r.range(-HALF, HALF), v: r.range(8, 14), vmax: r.range(11, 17), col: r.pick(CAR_COLS), kind: r() < 0.12 ? 1 : 0 };
      lane.cars.push(car);
      this.cars.push(car);
    }
    const body = new THREE.BoxGeometry(1.9, 0.75, 4.4).translate(0, 0.62, 0);
    const cab = new THREE.BoxGeometry(1.7, 0.62, 2.3).translate(0, 1.3, -0.2);
    const wheel = new THREE.BoxGeometry(2.0, 0.6, 3.2).translate(0, 0.3, 0);
    const head = new THREE.BoxGeometry(1.6, 0.18, 0.05).translate(0, 0.7, 2.21);
    const tail = new THREE.BoxGeometry(1.7, 0.16, 0.05).translate(0, 0.78, -2.21);
    const n = this.cars.length;
    const paint = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.6 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: 0.05, metalness: 0.9 });
    const rub = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.9 });
    this.headMat = new THREE.MeshBasicMaterial({ color: 0xfff2cc });
    this.tailMat = new THREE.MeshBasicMaterial({ color: 0xff2010 });
    this.meshes = [
      new THREE.InstancedMesh(body, paint, n), new THREE.InstancedMesh(cab, glass, n), new THREE.InstancedMesh(wheel, rub, n),
      new THREE.InstancedMesh(head, this.headMat, n), new THREE.InstancedMesh(tail, this.tailMat, n),
    ];
    const c = new THREE.Color();
    this.cars.forEach((car, i) => this.meshes[0].setColorAt(i, c.set(car.col)));
    this.meshes[0].castShadow = true; this.meshes[1].castShadow = true;
    for (const m of this.meshes) { m.frustumCulled = false; scene.add(m); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }
    this.t = 0;
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._p = new THREE.Vector3(); this._s = new THREE.Vector3(1, 1, 1);
  }

  light(axis) {
    // 20 s cycle: axis 0 green for 9 s, yellow 1, then axis 1
    const ph = this.t % 20;
    return axis === 0 ? ph < 9 : ph >= 10 && ph < 19;
  }

  update(dt) {
    this.t += dt;
    const L = HALF * 2;
    for (const lane of this.lanes) {
      const cars = lane.cars;
      if (!cars.length) continue;
      cars.sort((a, b) => (a.s - b.s) * lane.dir);
      const green = this.light(lane.axis);
      for (let i = 0; i < cars.length; i++) {
        const car = cars[i];
        const lead = cars[(i + 1) % cars.length];
        let gap = (lead.s - car.s) * lane.dir;
        if (gap <= 0) gap += L;
        if (cars.length === 1) gap = 1e9;
        let target = car.vmax;
        // car following (simple IDM-like)
        const safe = 7 + car.v * 0.9;
        if (gap < safe) target = Math.min(target, Math.max(0, (gap - 6) * 0.9));
        // traffic light at the next intersection
        if (!green) {
          const sl = car.s + HALF;
          const next = lane.dir > 0 ? Math.ceil((sl + ROAD / 2 + 1) / PITCH) * PITCH - ROAD / 2 - 1 : Math.floor((sl - ROAD / 2 - 1) / PITCH) * PITCH + ROAD / 2 + 1;
          const dstop = (next - sl) * lane.dir;
          if (dstop > 0 && dstop < 26) target = Math.min(target, Math.max(0, (dstop - 2) * 0.8));
        }
        const a = target > car.v ? 3.5 : 9;
        car.v += Math.sign(target - car.v) * Math.min(Math.abs(target - car.v), a * dt);
        car.s += car.v * dt * lane.dir;
        if (car.s > HALF) car.s -= L;
        if (car.s < -HALF) car.s += L;
      }
    }
    const m = this._m, q = this._q, p = this._p;
    this.cars.forEach((car, i) => {
      const ln = car.lane;
      if (ln.axis === 0) { p.set(ln.c, 0, car.s); q.setFromAxisAngle(UPV, ln.dir > 0 ? 0 : Math.PI); }
      else { p.set(car.s, 0, ln.c); q.setFromAxisAngle(UPV, ln.dir > 0 ? Math.PI / 2 : -Math.PI / 2); }
      m.compose(p, q, this._s);
      for (const mesh of this.meshes) mesh.setMatrixAt(i, m);
    });
    for (const mesh of this.meshes) mesh.instanceMatrix.needsUpdate = true;
  }

  setNight(nf) {
    this.headMat.color.setRGB(1 + nf * 5, 0.95 + nf * 4.5, 0.8 + nf * 3);
    this.tailMat.color.setRGB(1 + nf * 3, 0.1, 0.05);
  }

  // cars as moving obstacles the hero can land on
  carTopAt(x, z) {
    for (const car of this.cars) {
      const ln = car.lane;
      const cx = ln.axis === 0 ? ln.c : car.s, cz = ln.axis === 0 ? car.s : ln.c;
      const hx = ln.axis === 0 ? 1 : 2.2, hz = ln.axis === 0 ? 2.2 : 1;
      if (Math.abs(x - cx) < hx && Math.abs(z - cz) < hz) return { y: 1.62, car, vx: ln.axis === 1 ? car.v * ln.dir : 0, vz: ln.axis === 0 ? car.v * ln.dir : 0 };
    }
    return null;
  }
}
const UPV = new THREE.Vector3(0, 1, 0);

// ------------------------------------------------------------------ pedestrians
const SKIN = [0xf1c7a5, 0xd9a47e, 0xa8714f, 0x6e4630, 0xf5d6bf];
const CLOTH = [0x2f4a7a, 0x8a2f2f, 0x2e6b4f, 0xd9a03a, 0x3b3b44, 0xe6e1d6, 0x7b4fa0, 0x1f8a8a, 0xc75a2c, 0x4c5a2a];

export class Crowd {
  constructor(scene, city, quality) {
    const r = rng(7);
    const blocks = city.blockInfo;
    const n = quality === 'low' ? 160 : 300;
    this.people = [];
    for (let i = 0; i < n; i++) {
      const b = r.pick(blocks);
      const ins = r.range(1.2, 3.2);
      this.people.push({
        x0: b.x0 + ins, z0: b.z0 + ins, size: 60 - ins * 2, s: r() * 240, v: r.range(1.1, 1.7) * (r() < 0.5 ? 1 : -1),
        ph: r() * 6.28, h: r.range(0.9, 1.08), cheer: 0, yaw: 0, x: 0, z: 0, flee: 0,
      });
    }
    const torso = new THREE.CapsuleGeometry(0.2, 0.42, 4, 8).translate(0, 0, 0);
    const head = new THREE.SphereGeometry(0.13, 10, 8);
    const leg = new THREE.CapsuleGeometry(0.085, 0.7, 4, 6).translate(0, -0.42, 0);
    const arm = new THREE.CapsuleGeometry(0.06, 0.52, 4, 6).translate(0, -0.32, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    this.parts = {
      torso: new THREE.InstancedMesh(torso, mat, n), head: new THREE.InstancedMesh(head, mat, n),
      legL: new THREE.InstancedMesh(leg, mat, n), legR: new THREE.InstancedMesh(leg, mat, n),
      armL: new THREE.InstancedMesh(arm, mat, n), armR: new THREE.InstancedMesh(arm, mat, n),
    };
    const c = new THREE.Color();
    this.people.forEach((p, i) => {
      const top = r.pick(CLOTH), bot = r.pick([0x22252c, 0x3a3f4a, 0x2a3a5a, 0x5a4a3a, r.pick(CLOTH)]), skin = r.pick(SKIN);
      this.parts.torso.setColorAt(i, c.set(top));
      this.parts.armL.setColorAt(i, c.set(top)); this.parts.armR.setColorAt(i, c.set(top));
      this.parts.head.setColorAt(i, c.set(skin));
      this.parts.legL.setColorAt(i, c.set(bot)); this.parts.legR.setColorAt(i, c.set(bot));
    });
    for (const k in this.parts) { const m = this.parts[k]; m.castShadow = true; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._q2 = new THREE.Quaternion(); this._p = new THREE.Vector3(); this._s = new THREE.Vector3();
    this._e = new THREE.Euler();
  }

  _perim(p) {
    const S = p.size, s = ((p.s % (S * 4)) + S * 4) % (S * 4);
    if (s < S) return [p.x0 + s, p.z0, Math.PI / 2];
    if (s < 2 * S) return [p.x0 + S, p.z0 + (s - S), 0];
    if (s < 3 * S) return [p.x0 + S - (s - 2 * S), p.z0 + S, -Math.PI / 2];
    return [p.x0, p.z0 + S - (s - 3 * S), Math.PI];
  }

  react(pos, radius, kind) {
    for (const p of this.people) {
      const d = Math.hypot(p.x - pos.x, p.z - pos.z);
      if (d < radius) {
        if (kind === 'cheer') { p.cheer = 3 + Math.random() * 2; p.lookX = pos.x; p.lookZ = pos.z; }
        else { p.flee = 2.5; p.fx = p.x - pos.x; p.fz = p.z - pos.z; }
      }
    }
  }

  update(dt, camPos, hero) {
    if (hero && hero.pos.y < 4 && hero.hSpeed > 6) {
      for (const p of this.people) {
        const dx = p.x - hero.pos.x, dz = p.z - hero.pos.z;
        if (dx * dx + dz * dz < 9 && p.flee <= 0) { p.flee = 1.2; p.v = Math.sign(dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw) || 1) * Math.abs(p.v); }
      }
    }
    const m = this._m, q = this._q, P = this._p, S = this._s, parts = this.parts;
    this.people.forEach((p, i) => {
      let speed = p.v;
      p.cheer = Math.max(0, p.cheer - dt);
      p.flee = Math.max(0, p.flee - dt);
      if (p.cheer > 0) speed = 0;
      if (p.flee > 0) speed = Math.sign(p.v) * 4.5;
      p.s += speed * dt;
      const [x, z, yawBase] = this._perim(p);
      p.x = x; p.z = z;
      let yaw = yawBase + (speed < 0 ? Math.PI : 0);
      if (p.cheer > 0) yaw = Math.atan2(p.lookX - x, p.lookZ - z);
      p.yaw = yaw;
      const moving = Math.abs(speed) > 0.1;
      p.ph += dt * Math.abs(speed) * 4.2;
      const sw = moving ? Math.sin(p.ph) * 0.55 : 0;
      const bob = moving ? Math.abs(Math.cos(p.ph)) * 0.04 : 0;
      const hgt = p.h;
      const base = 0.25;
      q.setFromAxisAngle(UPV, yaw);
      // torso
      P.set(x, base + 1.12 * hgt + bob, z); S.set(hgt, hgt, hgt);
      m.compose(P, q, S); parts.torso.setMatrixAt(i, m);
      P.set(x, base + 1.64 * hgt + bob, z);
      m.compose(P, q, S); parts.head.setMatrixAt(i, m);
      const sx = Math.cos(yaw), sz = -Math.sin(yaw); // local +X in world
      for (const [k, side, ph] of [['legL', 1, sw], ['legR', -1, -sw]]) {
        this._e.set(-ph, yaw, 0, 'YXZ'); this._q2.setFromEuler(this._e);
        P.set(x + sx * 0.1 * side * hgt, base + 0.85 * hgt + bob, z + sz * 0.1 * side * hgt);
        m.compose(P, this._q2, S); parts[k].setMatrixAt(i, m);
      }
      const cheer = p.cheer > 0;
      for (const [k, side, ph] of [['armL', 1, -sw], ['armR', -1, sw]]) {
        let ax = -ph * 0.8, az = side * 0.12;
        if (cheer && (side > 0 || p.cheer > 4)) { ax = 0; az = side * (2.6 + Math.sin(p.cheer * 14) * 0.35); }
        if (p.flee > 0) { ax = -2.2; az = side * 0.3; }
        this._e.set(ax, yaw, az, 'YXZ'); this._q2.setFromEuler(this._e);
        P.set(x + sx * 0.27 * side * hgt, base + 1.42 * hgt + bob, z + sz * 0.27 * side * hgt);
        m.compose(P, this._q2, S); parts[k].setMatrixAt(i, m);
      }
    });
    for (const k in parts) parts[k].instanceMatrix.needsUpdate = true;
  }
}
