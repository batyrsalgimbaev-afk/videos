import * as THREE from 'three';

// Silk strands drawn as camera-facing ribbons. The active web is a taut line
// with a decaying vibration; released strands become verlet ropes that hang
// from their anchor, sway and fade out.
const MAXR = 10, K = 16;

export class Webs {
  constructor(scene) {
    const n = MAXR * K * 2;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    const idx = [];
    for (let r = 0; r < MAXR; r++) for (let i = 0; i < K - 1; i++) {
      const a = (r * K + i) * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    this.geo.setIndex(idx);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    scene.add(this.mesh);
    this.active = null; // {a: anchor Vector3, t}
    this.loose = []; // {P:[], O:[], life, seg}
    this.zip = null;
  }

  attach(anchor) {
    this.active = { a: anchor.clone(), t: 0 };
  }

  release(hand, handVel) {
    if (!this.active) return;
    const a = this.active.a;
    const P = [], O = [];
    for (let i = 0; i < K; i++) {
      const u = i / (K - 1);
      const p = new THREE.Vector3().lerpVectors(a, hand, u);
      P.push(p);
      O.push(p.clone().addScaledVector(handVel, -u * (1 / 60)));
    }
    const seg = a.distanceTo(hand) / (K - 1) * 1.04;
    this.loose.push({ P, O, life: 1.6, seg });
    if (this.loose.length > MAXR - 2) this.loose.shift();
    this.active = null;
  }

  update(dt, hand, camPos) {
    // simulate loose strands
    for (const s of this.loose) {
      s.life -= dt;
      const P = s.P, O = s.O;
      for (let i = 1; i < K; i++) {
        const p = P[i], o = O[i];
        const vx = (p.x - o.x) * 0.99, vy = (p.y - o.y) * 0.99, vz = (p.z - o.z) * 0.99;
        o.copy(p);
        p.x += vx; p.y += vy - 14 * dt * dt; p.z += vz;
      }
      for (let it = 0; it < 4; it++) for (let i = 0; i < K - 1; i++) {
        const a = P[i], b = P[i + 1];
        _t.subVectors(b, a);
        const l = _t.length() || 1e-6;
        const d = (l - s.seg) / l;
        if (i === 0) b.addScaledVector(_t, -d);
        else { a.addScaledVector(_t, d * 0.5); b.addScaledVector(_t, -d * 0.5); }
      }
    }
    this.loose = this.loose.filter((s) => s.life > 0);

    // build ribbons
    let r = 0;
    const pts = _pts;
    if (this.active) {
      const A = this.active;
      A.t += dt;
      const shot = Math.min(1, A.t / 0.07);
      const L = hand.distanceTo(A.a);
      _dir.subVectors(A.a, hand).normalize();
      _side.set(-_dir.z, 0, _dir.x).normalize();
      if (_side.lengthSq() < 0.01) _side.set(1, 0, 0);
      const vib = Math.exp(-A.t * 7) * Math.min(1.2, L * 0.03);
      for (let i = 0; i < K; i++) {
        const u = (i / (K - 1)) * shot;
        const p = pts[i].lerpVectors(hand, A.a, u);
        const w = Math.sin(u * Math.PI) * Math.sin(A.t * 55 - u * 9) * vib;
        p.addScaledVector(_side, w);
        p.y += w * 0.5;
      }
      this._ribbon(r++, pts, 1, camPos);
    }
    if (this.zip) {
      const z = this.zip;
      z.t += dt;
      const shot = Math.min(1, z.t / 0.06);
      for (let i = 0; i < K; i++) pts[i].lerpVectors(hand, z.a, (i / (K - 1)) * shot);
      this._ribbon(r++, pts, 1, camPos);
    }
    for (const s of this.loose) {
      if (r >= MAXR) break;
      this._ribbon(r++, s.P, Math.min(1, s.life / 0.8), camPos);
    }
    for (; r < MAXR; r++) this._ribbon(r, null, 0, camPos);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }

  _ribbon(r, P, alpha, camPos) {
    const base = r * K * 2;
    for (let i = 0; i < K; i++) {
      const vi = base + i * 2;
      if (!P || alpha <= 0) {
        this.pos.fill(0, vi * 3, vi * 3 + 6);
        this.col.fill(0, vi * 4, vi * 4 + 8);
        continue;
      }
      const p = P[i];
      const q = P[Math.min(K - 1, i + 1)], o = P[Math.max(0, i - 1)];
      _t.subVectors(q, o);
      _c.subVectors(camPos, p);
      const dist = _c.length();
      _s.crossVectors(_t, _c).normalize();
      const w = Math.max(0.025, dist * 0.0022);
      this.pos.set([p.x - _s.x * w, p.y - _s.y * w, p.z - _s.z * w, p.x + _s.x * w, p.y + _s.y * w, p.z + _s.z * w], vi * 3);
      const a = alpha * (0.85 - 0.25 * (i / K));
      this.col.set([0.92, 0.97, 1.0, a, 0.92, 0.97, 1.0, a], vi * 4);
    }
  }
}

const _t = new THREE.Vector3(), _c = new THREE.Vector3(), _s = new THREE.Vector3(), _dir = new THREE.Vector3(), _side = new THREE.Vector3();
const _pts = Array.from({ length: K }, () => new THREE.Vector3());
