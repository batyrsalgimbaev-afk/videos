import * as THREE from 'three';
import { rng } from './util.js';
import { HALF, PITCH, BRIDGE } from './city.js';

// Golden spools to collect + a checkpoint race through the rings.
export class Spools {
  constructor(scene, city) {
    const r = rng(2024);
    const pts = [];
    const roofs = city.roofs.slice();
    // on/above rooftops, prefer interesting heights
    for (let i = 0; i < 46; i++) {
      const f = r.pick(roofs);
      pts.push(new THREE.Vector3(f.x + r.range(-f.w / 3, f.w / 3), f.y + 2.5, f.z + r.range(-f.d / 3, f.d / 3)));
    }
    // floating over streets, mid-air between towers
    for (let i = 0; i < 26; i++) {
      const k = r.int(1, 17), s = r.range(-HALF + 40, HALF - 40);
      const y = r.range(18, 70);
      pts.push(r() < 0.5 ? new THREE.Vector3(-HALF + k * PITCH, y, s) : new THREE.Vector3(s, y, -HALF + k * PITCH));
    }
    // along the bridge, top of towers and cables
    for (const tx of BRIDGE.towers) pts.push(new THREE.Vector3(tx, BRIDGE.towerH + 3, 0));
    for (let x = BRIDGE.x0 + 60; x < BRIDGE.x1 - 40; x += 160) pts.push(new THREE.Vector3(x, BRIDGE.deckY + 4, 0));
    this.pts = pts;
    this.got = new Array(pts.length).fill(false);
    this.count = 0;
    const g = new THREE.CylinderGeometry(0.35, 0.35, 0.9, 14);
    const cap = new THREE.CylinderGeometry(0.7, 0.7, 0.14, 18);
    const merged = mergeGeos([g, cap.clone().translate(0, 0.45, 0), cap.clone().translate(0, -0.45, 0)]);
    this.mat = new THREE.MeshStandardMaterial({ color: 0xffc04a, emissive: 0xff9a1a, emissiveIntensity: 1.6, metalness: 0.6, roughness: 0.3 });
    this.mesh = new THREE.InstancedMesh(merged, this.mat, pts.length);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    // glow halos
    this.halo = new THREE.InstancedMesh(new THREE.SphereGeometry(1.5, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.55, 0.15), transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending }), pts.length);
    this.halo.frustumCulled = false;
    scene.add(this.halo);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3();
    this.t = 0;
  }
  get total() { return this.pts.length; }
  update(dt, heroPos, onGet) {
    this.t += dt;
    const m = this._m, q = this._q, s = this._s;
    for (let i = 0; i < this.pts.length; i++) {
      const p = this.pts[i];
      if (this.got[i]) { m.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, m); this.halo.setMatrixAt(i, m); continue; }
      if (p.distanceToSquared(heroPos) < 3.2 * 3.2) { this.got[i] = true; this.count++; onGet?.(p, i); continue; }
      q.setFromEuler(_e.set(0.35, this.t * 2 + i, 0));
      _p.copy(p); _p.y += Math.sin(this.t * 2 + i) * 0.3;
      m.compose(_p, q, s.set(1, 1, 1));
      this.mesh.setMatrixAt(i, m);
      const pulse = 1 + Math.sin(this.t * 4 + i) * 0.15;
      m.compose(_p, q, s.set(pulse, pulse, pulse));
      this.halo.setMatrixAt(i, m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.halo.instanceMatrix.needsUpdate = true;
  }
  nearest(p) {
    let best = null, bd = Infinity;
    this.pts.forEach((q, i) => { if (!this.got[i]) { const d = q.distanceToSquared(p); if (d < bd) { bd = d; best = q; } } });
    return best;
  }
}
const _e = new THREE.Euler(), _p = new THREE.Vector3();

function mergeGeos(list) {
  const pos = [], nor = [], idx = [];
  let off = 0;
  for (const g of list) {
    const gi = g.index ? g.index.array : null;
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    pos.push(...p); nor.push(...n);
    if (gi) for (const i of gi) idx.push(i + off);
    off += p.length / 3;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setIndex(idx);
  return geo;
}

export class Race {
  constructor(scene, start) {
    // route: from the start roof, out to the bay along a street, up the waterfront, back inland, then the bridge
    const r = rng(9);
    const roadZ = Math.round((start.z + HALF) / PITCH) * PITCH - HALF;
    const pts = [];
    let x = start.x + 50;
    let y = 40;
    while (x < HALF - 40) { pts.push([x, y, roadZ, 0]); x += 70; y = 30 + r() * 25; }
    const dz = roadZ < 0 ? 1 : -1;
    for (let k = 1; k <= 4; k++) pts.push([HALF, 28 + k * 6, roadZ + dz * k * 75, Math.PI / 2]);
    const z2 = roadZ + dz * 5 * 75;
    const roadZ2 = Math.round((z2 + HALF) / PITCH) * PITCH - HALF;
    for (let xx = HALF - 80; xx > HALF - 420; xx -= 75) pts.push([xx, 35 + r() * 30, roadZ2, 0]);
    pts.push([HALF - 470, 110, roadZ2, 0]);
    this.rings = pts.map(([x, y, z, rot]) => ({ p: new THREE.Vector3(x, y, z), n: new THREE.Vector3(rot ? 0 : 1, 0, rot ? 1 : 0) }));
    // orient normals along the path
    for (let i = 0; i < this.rings.length; i++) {
      const a = this.rings[Math.max(0, i - 1)].p, b = this.rings[Math.min(this.rings.length - 1, i + 1)].p;
      this.rings[i].n.subVectors(b, a).setY(0).normalize();
    }
    this.geo = new THREE.TorusGeometry(6, 0.32, 10, 48);
    this.matNext = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 2.6, 3.2), toneMapped: false });
    this.matIdle = new THREE.MeshBasicMaterial({ color: 0x3aa6b8, transparent: true, opacity: 0.35 });
    this.matStart = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.6, 0.3), toneMapped: false });
    this.meshes = this.rings.map((rg, i) => {
      const m = new THREE.Mesh(this.geo, i === 0 ? this.matStart : this.matIdle);
      m.position.copy(rg.p);
      m.lookAt(_v.copy(rg.p).add(rg.n));
      scene.add(m);
      return m;
    });
    this.idx = 0; this.active = false; this.time = 0;
    try { this.best = parseFloat(localStorage.getItem('tkach_best') || '0') || 0; } catch { this.best = 0; }
    this._prev = new THREE.Vector3();
    this._init = false;
  }
  get next() { return this.rings[this.idx]; }
  update(dt, heroPos, ev) {
    if (!this._init) { this._prev.copy(heroPos); this._init = true; }
    if (this.active) this.time += dt;
    const rg = this.rings[this.idx];
    // crossing test: segment prev->now crosses ring plane within radius
    const a = _v.subVectors(this._prev, rg.p).dot(rg.n), b = _v2.subVectors(heroPos, rg.p).dot(rg.n);
    if ((a < 0 && b >= 0) || (a > 0 && b <= 0)) {
      const t = a / (a - b);
      _v.lerpVectors(this._prev, heroPos, t);
      if (_v.distanceTo(rg.p) < 6.6) {
        if (this.idx === 0) { this.active = true; this.time = 0; ev.start?.(); }
        else ev.ring?.(this.idx);
        this.idx++;
        if (this.idx >= this.rings.length) {
          const tm = this.time;
          const rec = !this.best || tm < this.best;
          if (rec) { this.best = tm; try { localStorage.setItem('tkach_best', String(tm)); } catch {} }
          ev.finish?.(tm, rec);
          this.idx = 0; this.active = false;
        }
        this._paint();
      }
    }
    this._prev.copy(heroPos);
    const pulse = 1 + Math.sin(performance.now() / 180) * 0.06;
    this.meshes.forEach((m, i) => { m.scale.setScalar(i === this.idx ? pulse : 1); });
  }
  _paint() {
    this.meshes.forEach((m, i) => {
      m.material = i === this.idx ? (this.idx === 0 ? this.matStart : this.matNext) : this.matIdle;
      m.visible = this.active ? i >= this.idx : true;
    });
  }
  cancel() { this.idx = 0; this.active = false; this._paint(); }
}
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
