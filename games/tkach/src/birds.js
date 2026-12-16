import * as THREE from 'three';
import { rng } from './util.js';

// Rooftop pigeons: they peck around their roof and burst into a boids flock
// when the hero comes close, then circle and settle back down.
export class Birds {
  constructor(scene, city) {
    const r = rng(31);
    const roofs = city.roofs.filter((f) => f.y > 15 && f.y < 140 && f.w > 12);
    this.flocks = [];
    this.birds = [];
    for (let f = 0; f < 26; f++) {
      const roof = r.pick(roofs);
      const fl = { home: new THREE.Vector3(roof.x, roof.y, roof.z), w: roof.w * 0.35, d: roof.d * 0.35, state: 'rest', t: 0, center: new THREE.Vector3() };
      this.flocks.push(fl);
      const n = r.int(6, 12);
      for (let i = 0; i < n; i++) {
        const p = new THREE.Vector3(roof.x + r.range(-fl.w, fl.w), roof.y + 0.15, roof.z + r.range(-fl.d, fl.d));
        this.birds.push({ fl, pos: p, vel: new THREE.Vector3(), yaw: r() * 6.28, peck: r() * 5, ph: r() * 6.28, home: p.clone(), grey: r() });
      }
    }
    const body = new THREE.SphereGeometry(0.13, 7, 5); body.scale(0.9, 0.85, 1.6);
    const head = new THREE.SphereGeometry(0.075, 6, 5); head.translate(0, 0.1, 0.18);
    const geo = mergeTwo(body, head);
    const wing = new THREE.BufferGeometry();
    wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.1, 0.42, 0, 0.0, 0, 0, -0.14, 0.3, 0, -0.18], 3));
    wing.setIndex([0, 1, 2, 2, 1, 3]);
    wing.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide });
    const n = this.birds.length;
    this.body = new THREE.InstancedMesh(geo, mat, n);
    this.wl = new THREE.InstancedMesh(wing, mat, n);
    this.wr = new THREE.InstancedMesh(wing, mat, n);
    const c = new THREE.Color();
    this.birds.forEach((b, i) => {
      c.setHSL(0.62, 0.06, 0.3 + b.grey * 0.25);
      this.body.setColorAt(i, c); this.wl.setColorAt(i, c); this.wr.setColorAt(i, c);
    });
    for (const m of [this.body, this.wl, this.wr]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._q2 = new THREE.Quaternion(); this._e = new THREE.Euler(); this._s = new THREE.Vector3(1, 1, 1);
    this._a = new THREE.Vector3(); this._b = new THREE.Vector3();
  }

  update(dt, hero, onScatter) {
    for (const fl of this.flocks) {
      fl.t -= dt;
      const d = fl.home.distanceTo(hero.pos);
      if (fl.state === 'rest' && d < 16 + hero.speed * 0.3) { fl.state = 'fly'; fl.t = 9 + Math.random() * 5; onScatter?.(fl.home); }
      if (fl.state === 'fly' && fl.t <= 0) fl.state = 'land';
      if (fl.state === 'land' && fl.t < -12) fl.state = 'rest';
      fl.center.set(0, 0, 0);
    }
    for (const b of this.birds) b.fl.center.add(b.pos);
    for (const fl of this.flocks) fl.n = 0;
    for (const b of this.birds) b.fl.n++;
    for (const fl of this.flocks) fl.center.divideScalar(Math.max(1, fl.n));
    const m = this._m, a = this._a;
    this.birds.forEach((b, i) => {
      const fl = b.fl;
      let flap = 0;
      if (fl.state === 'rest') {
        b.vel.set(0, 0, 0);
        b.peck -= dt;
        if (b.peck < 0) { b.peck = 1 + Math.random() * 4; b.yaw += (Math.random() - 0.5) * 2; }
        b.pos.lerp(b.home, Math.min(1, dt * 2));
      } else {
        // boids: cohesion to flock centre, separation, a wide orbit above the roof, flee hero
        a.set(0, 0, 0);
        const orbit = this._b.copy(fl.home); orbit.y += 18;
        const t = performance.now() / 1000;
        orbit.x += Math.cos(t * 0.6 + fl.home.x) * 22; orbit.z += Math.sin(t * 0.6 + fl.home.x) * 22;
        if (fl.state === 'land') orbit.copy(b.home);
        a.addScaledVector(this._b.subVectors(orbit, b.pos), fl.state === 'land' ? 1.6 : 0.6);
        a.addScaledVector(this._b.subVectors(fl.center, b.pos), 0.4);
        const hd = this._b.subVectors(b.pos, hero.pos); const hl = hd.length();
        if (hl < 14) a.addScaledVector(hd, (14 - hl) * 2 / Math.max(hl, 0.1));
        for (let k = 0; k < 3; k++) { // a few random neighbours for separation (cheap)
          const o = this.birds[(i + 1 + k * 3) % this.birds.length];
          if (o.fl !== fl) continue;
          const sd = this._b.subVectors(b.pos, o.pos); const sl = sd.length();
          if (sl < 1.2 && sl > 0) a.addScaledVector(sd, (1.2 - sl) * 6 / sl);
        }
        a.y += Math.sin(b.ph + t * 3) * 1.5;
        b.vel.addScaledVector(a, dt);
        const sp = b.vel.length(), mx = fl.state === 'land' ? 9 : 14;
        if (sp > mx) b.vel.multiplyScalar(mx / sp);
        b.pos.addScaledVector(b.vel, dt);
        if (b.pos.y < b.home.y) b.pos.y = b.home.y;
        if (sp > 0.5) b.yaw = Math.atan2(b.vel.x, b.vel.z);
        flap = Math.sin((b.ph += dt * 22)) * 1.1;
        if (fl.state === 'land' && b.pos.distanceTo(b.home) < 0.6) flap = 0;
      }
      const pitch = fl.state === 'rest' ? (b.peck < 0.3 ? 0.6 : 0) : -b.vel.y * 0.04;
      this._e.set(pitch, b.yaw, 0, 'YXZ');
      this._q.setFromEuler(this._e);
      m.compose(b.pos, this._q, this._s);
      this.body.setMatrixAt(i, m);
      const fold = fl.state === 'rest' ? 1.35 : 0;
      for (const [mesh, side] of [[this.wl, 1], [this.wr, -1]]) {
        // wing mesh extends +X; the right wing is the same mesh turned 180° about Y
        this._q2.setFromEuler(this._e.set(0, side > 0 ? 0 : Math.PI, flap - fold, 'XYZ'));
        const q = this._q2.premultiply(this._q);
        m.compose(b.pos, q, this._s);
        mesh.setMatrixAt(i, m);
      }
    });
    this.body.instanceMatrix.needsUpdate = this.wl.instanceMatrix.needsUpdate = this.wr.instanceMatrix.needsUpdate = true;
  }
}

function mergeTwo(a, b) {
  const pos = [...a.attributes.position.array, ...b.attributes.position.array];
  const nor = [...a.attributes.normal.array, ...b.attributes.normal.array];
  const off = a.attributes.position.count;
  const idx = [...a.index.array, ...[...b.index.array].map((i) => i + off)];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}
