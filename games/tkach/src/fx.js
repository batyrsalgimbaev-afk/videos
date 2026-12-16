import * as THREE from 'three';
import { FEET } from './player.js';

// ------------------------------------------------------------------ particles
const pVert = /* glsl */`
attribute float aSize; attribute vec4 aColor;
varying vec4 vColor;
uniform float uScale;
void main(){
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const pFrag = /* glsl */`
varying vec4 vColor;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}`;

class PointPool {
  constructor(scene, n, additive) {
    this.n = n;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.size = new Float32Array(n);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: pVert, fragmentShader: pFrag, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uScale: { value: 600 } },
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.ps = [];
    for (let i = 0; i < n; i++) this.ps.push({ life: 0 });
    this.head = 0;
  }
  emit(o) {
    const p = this.ps[this.head];
    this.head = (this.head + 1) % this.n;
    p.x = o.x; p.y = o.y; p.z = o.z;
    p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0;
    p.life = p.max = o.life || 1;
    p.s0 = o.size || 1; p.s1 = o.size1 ?? p.s0;
    p.r = o.r ?? 1; p.g = o.g ?? 1; p.b = o.b ?? 1; p.a = o.a ?? 1;
    p.grav = o.grav ?? 0; p.drag = o.drag ?? 0.5;
  }
  update(dt) {
    let k = 0;
    for (let i = 0; i < this.n; i++) {
      const p = this.ps[i];
      if (p.life <= 0) { this.size[i] = 0; this.col[i * 4 + 3] = 0; continue; }
      p.life -= dt;
      const d = Math.max(0, 1 - p.drag * dt);
      p.vx *= d; p.vy = p.vy * d - p.grav * dt; p.vz *= d;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const u = 1 - p.life / p.max;
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
      this.size[i] = p.s0 + (p.s1 - p.s0) * u;
      this.col[i * 4] = p.r; this.col[i * 4 + 1] = p.g; this.col[i * 4 + 2] = p.b;
      this.col[i * 4 + 3] = p.a * Math.min(1, (1 - u) * 2.5) * Math.min(1, u * 12 + 0.2);
      k++;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }
}

export class Particles {
  constructor(scene) {
    this.glow = new PointPool(scene, 1400, true);
    this.dust = new PointPool(scene, 700, false);
  }
  setScale(h) { this.glow.mat.uniforms.uScale.value = h; this.dust.mat.uniforms.uScale.value = h; }
  update(dt) { this.glow.update(dt); this.dust.update(dt); }
  burst(p, n, o) {
    for (let i = 0; i < n; i++) {
      const th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 2 - 1);
      const s = (o.speed || 5) * (0.4 + Math.random() * 0.6);
      (o.dust ? this.dust : this.glow).emit({
        x: p.x, y: p.y, z: p.z,
        vx: Math.sin(ph) * Math.cos(th) * s, vy: Math.cos(ph) * s * (o.up ?? 1) + (o.lift || 0), vz: Math.sin(ph) * Math.sin(th) * s,
        life: (o.life || 0.8) * (0.6 + Math.random() * 0.6), size: o.size || 1, size1: o.size1, r: o.r, g: o.g, b: o.b, a: o.a, grav: o.grav, drag: o.drag,
      });
    }
  }
  ring(p, n, o) {
    for (let i = 0; i < n; i++) {
      const th = (i / n) * Math.PI * 2;
      const s = (o.speed || 8) * (0.8 + Math.random() * 0.4);
      this.dust.emit({ x: p.x + Math.cos(th) * 0.5, y: p.y + 0.2, z: p.z + Math.sin(th) * 0.5, vx: Math.cos(th) * s, vy: Math.random() * 1.5, vz: Math.sin(th) * s, life: o.life || 1.1, size: o.size || 2.5, size1: o.size1 || 6, r: o.r ?? 0.62, g: o.g ?? 0.56, b: o.b ?? 0.52, a: o.a ?? 0.5, drag: 2.5 });
    }
  }
}

// ------------------------------------------------------------------ rigid bodies (boxes with corner contacts)
const _r = new THREE.Vector3(), _vc = new THREE.Vector3(), _n = new THREE.Vector3(), _t = new THREE.Vector3(), _tmp = new THREE.Vector3();
const _m3 = new THREE.Matrix3(), _R = new THREE.Matrix3(), _Rt = new THREE.Matrix3(), _m4 = new THREE.Matrix4();
const _corners = [];
for (let i = 0; i < 8; i++) _corners.push(new THREE.Vector3());
const _near = [];

class Body {
  constructor(type, hx, hy, hz, mass) {
    this.type = type;
    this.h = new THREE.Vector3(hx, hy, hz);
    this.m = mass;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.q = new THREE.Quaternion();
    this.w = new THREE.Vector3();
    this.invIb = new THREE.Vector3(
      12 / (mass * (4 * hy * hy + 4 * hz * hz)),
      12 / (mass * (4 * hx * hx + 4 * hz * hz)),
      12 / (mass * (4 * hx * hx + 4 * hy * hy)));
    this.sleep = 0;
    this.awake = true;
    this.life = Infinity;
    this.alive = true;
    this.r = Math.hypot(hx, hy, hz);
    this.thrown = 0;
  }
}

export class Physics {
  constructor(scene, city, particles) {
    this.city = city;
    this.parts = particles;
    this.bodies = [];
    this.meshes = {};
    const crateTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const g = c.getContext('2d');
      g.fillStyle = '#8b5a33'; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#7a4d2b' : '#94633b'; g.fillRect(0, i * 16, 128, 15); }
      g.strokeStyle = '#4a2e17'; g.lineWidth = 10; g.strokeRect(5, 5, 118, 118);
      g.beginPath(); g.moveTo(8, 8); g.lineTo(120, 120); g.stroke();
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const mk = (name, geo, mat, n) => {
      const im = new THREE.InstancedMesh(geo, mat, n);
      im.castShadow = true; im.receiveShadow = true;
      im.count = 0;
      im.frustumCulled = false;
      scene.add(im);
      this.meshes[name] = { im, list: [] };
    };
    mk('crate', new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map: crateTex, roughness: 0.85 }), 80);
    mk('chunk', new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x7d7973, roughness: 0.95, flatShading: true }), 160);
    mk('metal', new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x2b2f38, roughness: 0.35, metalness: 0.8 }), 160);
    mk('barrel', new THREE.CylinderGeometry(0.5, 0.5, 1, 14), new THREE.MeshStandardMaterial({ color: 0x2a6fb0, roughness: 0.5, metalness: 0.4 }), 40);
  }

  add(type, pos, size, mass, opts = {}) {
    const b = new Body(type, size[0] / 2, size[1] / 2, size[2] / 2, mass);
    b.pos.copy(pos);
    if (opts.vel) b.vel.copy(opts.vel);
    if (opts.w) b.w.copy(opts.w);
    if (opts.q) b.q.copy(opts.q);
    if (opts.life) b.life = opts.life;
    b.awake = !opts.sleep;
    this.bodies.push(b);
    return b;
  }

  _invI(b, out) {
    // world inverse inertia: R * diag(invIb) * R^T
    _m4.makeRotationFromQuaternion(b.q);
    _R.setFromMatrix4(_m4);
    _Rt.copy(_R).transpose();
    _m3.set(b.invIb.x, 0, 0, 0, b.invIb.y, 0, 0, 0, b.invIb.z);
    out.multiplyMatrices(_R, _m3).multiply(_Rt);
    return out;
  }

  _contact(b, r, n, depth, invI, e, mu, count) {
    // velocity at the contact point
    _vc.crossVectors(b.w, r).add(b.vel);
    const vn = _vc.dot(n);
    if (vn < 0) {
      _t.crossVectors(r, n).applyMatrix3(invI).cross(r);
      const k = 1 / b.m + n.dot(_t);
      const j = (-(1 + (vn < -2 ? e : 0)) * vn) / k / count;
      b.vel.addScaledVector(n, j / b.m);
      _tmp.crossVectors(r, n).multiplyScalar(j).applyMatrix3(invI);
      b.w.add(_tmp);
      // friction
      _vc.crossVectors(b.w, r).add(b.vel);
      _t.copy(_vc).addScaledVector(n, -_vc.dot(n));
      const vt = _t.length();
      if (vt > 1e-4) {
        _t.divideScalar(vt);
        const rt = _tmp.crossVectors(r, _t).applyMatrix3(invI).cross(r);
        const kt = 1 / b.m + _t.dot(rt);
        const jt = Math.min(vt / kt / count, mu * j);
        b.vel.addScaledVector(_t, -jt / b.m);
        _tmp.crossVectors(r, _t).multiplyScalar(-jt).applyMatrix3(invI);
        b.w.add(_tmp);
      }
    }
    b.pos.addScaledVector(n, (depth * 0.6) / count);
  }

  step(h, player, onHit) {
    const city = this.city;
    const invI = new THREE.Matrix3();
    for (const b of this.bodies) {
      if (!b.alive) continue;
      b.life -= h;
      if (b.life <= 0) { b.alive = false; continue; }
      b.thrown = Math.max(0, b.thrown - h);
      // hero interaction (push / kick)
      const hp = player.pos;
      const dx = b.pos.x - hp.x, dy = b.pos.y - (hp.y - 0.1), dz = b.pos.z - hp.z;
      const rr = b.r * 0.85 + 0.5;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < rr * rr && b.type !== 'chunk') {
        const d = Math.sqrt(d2) || 1;
        _n.set(dx / d, dy / d, dz / d);
        const rel = player.vel.dot(_n) - b.vel.dot(_n);
        if (rel > 0) {
          const imp = rel * 1.4 * (70 / (70 + b.m));
          b.vel.addScaledVector(_n, imp);
          b.vel.y += Math.min(6, rel * 0.25);
          b.w.set((Math.random() - 0.5) * rel, (Math.random() - 0.5) * rel, (Math.random() - 0.5) * rel);
          b.awake = true; b.sleep = 0;
          if (rel > 6) onHit?.('kick', b, rel);
        }
        b.pos.addScaledVector(_n, (rr - d) * 0.5);
      }
      if (!b.awake) continue;
      b.vel.y -= 30 * h;
      b.vel.multiplyScalar(1 - 0.02 * h * b.vel.length() * 0.05);
      b.pos.addScaledVector(b.vel, h);
      // integrate orientation
      const wl = b.w.length();
      if (wl > 1e-5) {
        _q.setFromAxisAngle(_tmp.copy(b.w).divideScalar(wl), wl * h);
        b.q.premultiply(_q).normalize();
      }
      b.w.multiplyScalar(1 - 0.4 * h);
      // contacts: compute corners
      this._invI(b, invI);
      let k = 0;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
        _corners[k++].set(sx * b.h.x, sy * b.h.y, sz * b.h.z).applyQuaternion(b.q);
      }
      const near = city.query(b.pos.x - b.r, b.pos.z - b.r, b.pos.x + b.r, b.pos.z + b.r, _near);
      const contacts = [];
      for (let i = 0; i < 8; i++) {
        const r = _corners[i];
        const cx = b.pos.x + r.x, cy = b.pos.y + r.y, cz = b.pos.z + r.z;
        const gy = city.groundY(cx, cz);
        if (cy < gy) { contacts.push([r.clone(), new THREE.Vector3(0, 1, 0), gy - cy]); continue; }
        for (const bx of near) {
          if (!bx.solid) continue;
          if (cx <= bx.x0 || cx >= bx.x1 || cy <= bx.y0 || cy >= bx.y1 || cz <= bx.z0 || cz >= bx.z1) continue;
          const pen = [cx - bx.x0, bx.x1 - cx, cy - bx.y0, bx.y1 - cy, cz - bx.z0, bx.z1 - cz];
          let mi = 3;
          for (let a = 0; a < 6; a++) if (pen[a] < pen[mi]) mi = a;
          const nn = new THREE.Vector3();
          nn.setComponent(mi >> 1, mi & 1 ? 1 : -1);
          contacts.push([r.clone(), nn, pen[mi]]);
          if (b.thrown > 0 && b.vel.length() > 12) onHit?.('wall', b, b.vel.length());
          break;
        }
      }
      for (const [r, n, depth] of contacts) this._contact(b, r, n, depth, invI, 0.3, 0.6, contacts.length);
      if (contacts.length && b.vel.lengthSq() > 25 && b.thrown <= 0 && b.type !== 'chunk' && Math.random() < 0.05) {
        this.parts.dust.emit({ x: b.pos.x, y: b.pos.y - b.h.y, z: b.pos.z, vx: 0, vy: 1, vz: 0, life: 0.6, size: 1.5, size1: 3, r: 0.6, g: 0.55, b: 0.5, a: 0.3, drag: 2 });
      }
      // sleep
      if (contacts.length && b.vel.lengthSq() < 0.05 && b.w.lengthSq() < 0.05) {
        b.sleep += h;
        if (b.sleep > 0.8) { b.awake = false; b.vel.set(0, 0, 0); b.w.set(0, 0, 0); }
      } else b.sleep = 0;
      if (b.pos.y < -30) b.alive = false;
    }
    // body vs body (sphere approximation, crates/barrels only)
    const big = this.bodies.filter((b) => b.alive && b.type !== 'chunk' && b.type !== 'metal');
    for (let i = 0; i < big.length; i++) for (let j = i + 1; j < big.length; j++) {
      const a = big[i], c = big[j];
      if (!a.awake && !c.awake) continue;
      _n.subVectors(c.pos, a.pos);
      const rr = (a.r + c.r) * 0.8;
      const d2 = _n.lengthSq();
      if (d2 > rr * rr || d2 < 1e-8) continue;
      const d = Math.sqrt(d2);
      _n.divideScalar(d);
      const rel = a.vel.dot(_n) - c.vel.dot(_n);
      if (rel > 0) {
        const j = (1.3 * rel) / (1 / a.m + 1 / c.m);
        a.vel.addScaledVector(_n, -j / a.m);
        c.vel.addScaledVector(_n, j / c.m);
        a.awake = c.awake = true; a.sleep = c.sleep = 0;
      }
      const corr = (rr - d) * 0.5;
      a.pos.addScaledVector(_n, -corr); c.pos.addScaledVector(_n, corr);
    }
    this.bodies = this.bodies.filter((b) => b.alive);
  }

  render() {
    for (const k in this.meshes) this.meshes[k].im.count = 0;
    for (const b of this.bodies) {
      const M = this.meshes[b.type];
      if (!M || M.im.count >= M.im.instanceMatrix.count) continue;
      const fade = Math.min(1, b.life / 0.6);
      _s.set(b.h.x * 2 * fade, b.h.y * 2 * fade, b.h.z * 2 * fade);
      _m4.compose(b.pos, b.q, _s);
      M.im.setMatrixAt(M.im.count++, _m4);
    }
    for (const k in this.meshes) this.meshes[k].im.instanceMatrix.needsUpdate = true;
  }

  explodeAt(p, n, type, speed, life = 6) {
    for (let i = 0; i < n; i++) {
      const s = 0.15 + Math.random() * 0.35;
      this.add(type, _tmp.set(p.x + (Math.random() - 0.5), p.y + (Math.random() - 0.5), p.z + (Math.random() - 0.5)), [s, s * (0.5 + Math.random()), s * (0.6 + Math.random())], 4, {
        vel: new THREE.Vector3((Math.random() - 0.5) * speed, Math.random() * speed * 0.8 + 2, (Math.random() - 0.5) * speed),
        w: new THREE.Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20),
        life: life + Math.random() * 2,
      });
    }
  }

  nearestThrowable(p, maxD) {
    let best = null, bd = maxD * maxD;
    for (const b of this.bodies) {
      if (b.type !== 'crate' && b.type !== 'barrel') continue;
      const d = b.pos.distanceToSquared(p);
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }
}
const _q = new THREE.Quaternion(), _s = new THREE.Vector3();
