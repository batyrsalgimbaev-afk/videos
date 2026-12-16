import * as THREE from 'three';
import { canvasTex, clamp, lerp, UP } from './util.js';

// «Ткач» — an original web-slinging hero: graphite suit woven with a hex-silk
// pattern, amber shuttle emblem, glowing cyan silk spinnerets on the wrists,
// angular white lenses and a long amber scarf that streams behind him.

function suitTexture() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#20243a'; g.fillRect(0, 0, w, h);
    // subtle fabric noise
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random() * 0.03})`;
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    // hex weave
    const R = 22, hx = R * Math.sqrt(3);
    g.strokeStyle = 'rgba(120,140,200,0.35)'; g.lineWidth = 2;
    for (let row = -1; row < h / (R * 1.5) + 1; row++) {
      for (let col = -1; col < w / hx + 1; col++) {
        const cx = col * hx + (row % 2 ? hx / 2 : 0), cy = row * R * 1.5;
        g.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = Math.PI / 6 + (k * Math.PI) / 3;
          const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
          k ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.closePath(); g.stroke();
      }
    }
    // amber seams
    g.strokeStyle = 'rgba(255,140,50,0.55)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(w * 0.25, 0); g.lineTo(w * 0.25, h); g.stroke();
    g.beginPath(); g.moveTo(w * 0.75, 0); g.lineTo(w * 0.75, h); g.stroke();
  }, { repeat: true });
}

function emblemTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.translate(w / 2, h / 2);
    // shuttle / spindle emblem
    g.fillStyle = '#ff8a2a';
    g.beginPath();
    g.moveTo(0, -100); g.quadraticCurveTo(46, 0, 0, 100); g.quadraticCurveTo(-46, 0, 0, -100);
    g.fill();
    g.fillStyle = '#20243a';
    g.beginPath(); g.ellipse(0, 0, 12, 40, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#ff8a2a'; g.lineWidth = 10; g.lineCap = 'round';
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(s * 20, -30); g.quadraticCurveTo(s * 80, -50, s * 110, -95); g.stroke();
      g.beginPath(); g.moveTo(s * 22, 0); g.lineTo(s * 118, 0); g.stroke();
      g.beginPath(); g.moveTo(s * 20, 30); g.quadraticCurveTo(s * 80, 50, s * 110, 95); g.stroke();
    }
  });
}

const J = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export class Hero {
  constructor() {
    this.root = new THREE.Group();
    this.model = new THREE.Group();
    this.root.add(this.model);
    const suitTex = suitTexture();
    suitTex.repeat.set(2, 2);
    const ramp = (() => {
      const d = new Uint8Array([70, 70, 70, 255, 150, 150, 150, 255, 255, 255, 255, 255]);
      const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
    })();
    this.mats = {
      suit: new THREE.MeshToonMaterial({ color: 0xffffff, map: suitTex, gradientMap: ramp }),
      dark: new THREE.MeshToonMaterial({ color: 0x1a1d2e, gradientMap: ramp }),
      amber: new THREE.MeshToonMaterial({ color: 0xff7a1f, gradientMap: ramp, emissive: 0x501400, emissiveIntensity: 0.5 }),
      glow: new THREE.MeshStandardMaterial({ color: 0x0a2a33, emissive: 0x39e6ff, emissiveIntensity: 2.2 }),
      lens: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.45, 1.5) }),
      scarf: new THREE.MeshToonMaterial({ color: 0xff7a1f, gradientMap: ramp, side: THREE.DoubleSide, emissive: 0x3a0e00, emissiveIntensity: 0.5 }),
    };
    const M = this.mats;
    const mesh = (geo, mat, parent, pos, rot, scale) => {
      const m = new THREE.Mesh(geo, mat);
      if (pos) m.position.copy(pos);
      if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
      if (scale) m.scale.set(scale[0], scale[1], scale[2]);
      m.castShadow = true;
      parent.add(m);
      return m;
    };
    const joint = (parent, pos) => { const g = new THREE.Group(); g.position.copy(pos); parent.add(g); return g; };
    const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12);
    const sph = (r) => new THREE.SphereGeometry(r, 18, 14);

    const j = (this.j = {});
    j.hips = joint(this.model, J(0, 0, 0));
    mesh(sph(1), M.suit, j.hips, J(0, 0, 0), null, [0.165, 0.12, 0.12]);
    // belt
    mesh(new THREE.TorusGeometry(0.15, 0.025, 8, 24), M.dark, j.hips, J(0, 0.06, 0), [Math.PI / 2, 0, 0], [1, 0.82, 1]);
    mesh(new THREE.BoxGeometry(0.07, 0.05, 0.03), M.amber, j.hips, J(0, 0.06, 0.12));
    j.spine = joint(j.hips, J(0, 0.08, 0));
    mesh(cap(0.13, 0.12), M.suit, j.spine, J(0, 0.09, 0), null, [1.1, 1, 0.82]);
    j.chest = joint(j.spine, J(0, 0.2, 0));
    mesh(sph(1), M.suit, j.chest, J(0, 0.11, 0), null, [0.225, 0.175, 0.145]);
    // pecs + lats for a heroic silhouette
    for (const s of [-1, 1]) { mesh(sph(1), M.suit, j.chest, J(s * 0.075, 0.13, 0.065), null, [0.09, 0.075, 0.07]); mesh(sph(1), M.suit, j.chest, J(s * 0.13, 0.06, -0.02), null, [0.08, 0.12, 0.09]); }
    // amber side stripes
    for (const s of [-1, 1]) mesh(cap(0.012, 0.26), M.amber, j.chest, J(s * 0.215, 0.08, 0), [0, 0, s * 0.12]);
    const emb = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshStandardMaterial({ map: emblemTexture(), transparent: true, roughness: 0.4, emissive: 0xff6a10, emissiveMap: emblemTexture(), emissiveIntensity: 0.35 }));
    emb.position.set(0, 0.12, 0.134);
    j.chest.add(emb);
    // shoulder pads
    for (const s of [-1, 1]) mesh(sph(1), M.dark, j.chest, J(s * 0.2, 0.2, 0), null, [0.09, 0.075, 0.095]);
    j.neck = joint(j.chest, J(0, 0.27, 0));
    mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.09, 10), M.suit, j.neck, J(0, 0.03, 0));
    // scarf collar
    mesh(new THREE.TorusGeometry(0.075, 0.035, 8, 18), M.scarf, j.neck, J(0, 0.0, 0), [Math.PI / 2, 0, 0]);
    j.head = joint(j.neck, J(0, 0.08, 0));
    mesh(sph(1), M.dark, j.head, J(0, 0.105, 0.005), null, [0.105, 0.125, 0.115]);
    // hood ridge
    mesh(new THREE.TorusGeometry(0.1, 0.018, 6, 20, Math.PI), M.amber, j.head, J(0, 0.11, -0.005), [0, Math.PI / 2, Math.PI / 2], [1.05, 1.22, 1]);
    const lensGeo = (() => {
      // angular, swept-back lens shape
      const sh = new THREE.Shape();
      sh.moveTo(0.0, 0.0); sh.lineTo(0.062, 0.018); sh.lineTo(0.07, 0.05); sh.quadraticCurveTo(0.03, 0.045, 0.0, 0.022); sh.closePath();
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 });
      g.translate(-0.008, -0.022, 0);
      return g;
    })();
    for (const s of [-1, 1]) {
      const rim = new THREE.Mesh(lensGeo, M.amber);
      rim.scale.set(s * 1.25, 1.25, 1);
      rim.position.set(s * 0.012, 0.118, 0.098); rim.rotation.set(-0.15, s * 0.42, 0);
      j.head.add(rim);
      const lens = new THREE.Mesh(lensGeo, M.lens);
      lens.scale.set(s * 1.0, 1.0, 1);
      lens.position.set(s * 0.016, 0.12, 0.106); lens.rotation.set(-0.15, s * 0.42, 0);
      j.head.add(lens);
    }
    // seam lines on the mask
    mesh(new THREE.TorusGeometry(0.108, 0.006, 4, 24, Math.PI), M.amber, j.head, J(0, 0.105, 0.0), [0, 0, 0], [1, 1.16, 1.08]).castShadow = false;
    const limbs = (side) => {
      const s = side; // +1 = left (+X), -1 = right
      const sh = joint(j.chest, J(s * 0.2, 0.18, 0));
      mesh(cap(0.066, 0.18), M.suit, sh, J(0, -0.13, 0));
      const el = joint(sh, J(0, -0.28, 0));
      mesh(cap(0.056, 0.17), M.suit, el, J(0, -0.11, 0), null, [1, 1, 0.95]);
      mesh(new THREE.CylinderGeometry(0.058, 0.06, 0.07, 14), M.glow, el, J(0, -0.2, 0));
      mesh(new THREE.BoxGeometry(0.03, 0.03, 0.05), M.amber, el, J(0, -0.2, 0.06));
      const hand = joint(el, J(0, -0.26, 0));
      mesh(sph(1), M.dark, hand, J(0, -0.035, 0.005), null, [0.045, 0.065, 0.03]);
      const hp = joint(j.hips, J(s * 0.095, -0.06, 0));
      mesh(cap(0.088, 0.26), M.suit, hp, J(0, -0.2, 0));
      const kn = joint(hp, J(0, -0.42, 0));
      mesh(cap(0.068, 0.26), M.suit, kn, J(0, -0.19, 0));
      mesh(sph(1), M.dark, kn, J(0, 0.0, 0.045), null, [0.055, 0.06, 0.04]);
      mesh(cap(0.072, 0.12), M.dark, kn, J(0, -0.31, 0));
      const an = joint(kn, J(0, -0.41, 0));
      mesh(new THREE.BoxGeometry(0.1, 0.07, 0.23), M.dark, an, J(0, -0.04, 0.05));
      mesh(new THREE.BoxGeometry(0.105, 0.02, 0.235), M.amber, an, J(0, -0.08, 0.05));
      const k = s > 0 ? 'L' : 'R';
      j['sh' + k] = sh; j['el' + k] = el; j['hand' + k] = hand; j['hip' + k] = hp; j['kn' + k] = kn; j['an' + k] = an;
    };
    limbs(1); limbs(-1);
    // comic ink outline: inverted hulls behind every body part
    const inkMat = new THREE.MeshBasicMaterial({ color: 0x120a24, side: THREE.BackSide });
    const outlined = [];
    this.model.traverse((o) => { if (o.isMesh && o.material !== M.glow && o.material !== M.lens && !o.geometry.type.startsWith('Plane') && o.geometry.type !== 'ExtrudeGeometry' && o.geometry.type !== 'TorusGeometry') outlined.push(o); });
    for (const o of outlined) {
      const h = new THREE.Mesh(o.geometry, inkMat);
      h.position.copy(o.position); h.rotation.copy(o.rotation); h.scale.copy(o.scale).multiplyScalar(1.09);
      o.parent.add(h);
    }

    this.jointNames = Object.keys(j);
    this.cur = {};
    for (const k of this.jointNames) this.cur[k] = new THREE.Quaternion();
    this._e = new THREE.Euler();
    this._q = new THREE.Quaternion();
    this.hipOffset = 0;
    this.flip = 0; this.flipAxis = 0;
    this.phase = 0;
    this.aimArm = null; // 'L' | 'R'
    this.aimTarget = new THREE.Vector3();
    this.aimBlend = 0;

    this._buildScarf();
  }

  _buildScarf() {
    const N = 14;
    this.sN = N;
    this.sP = Array.from({ length: N }, () => new THREE.Vector3());
    this.sO = Array.from({ length: N }, () => new THREE.Vector3());
    this.sSeg = 0.11;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 2 * 3);
    const uv = new Float32Array(N * 2 * 2);
    const idx = [];
    for (let i = 0; i < N; i++) {
      uv.set([0, i / (N - 1), 1, i / (N - 1)], i * 4);
      if (i < N - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    this.scarf = new THREE.Mesh(geo, this.mats.scarf);
    this.scarf.frustumCulled = false;
    this.scarf.castShadow = true;
    this._scarfInit = false;
  }

  handWorld(side, out) {
    return this.j['hand' + side].getWorldPosition(out);
  }

  // pose: computes target joint rotations from the player state
  animate(dt, p) {
    const S = p.state, j = this.j;
    const t = (this.time = (this.time || 0) + dt);
    const T = {}; // euler targets [x,y,z]
    const set = (k, x = 0, y = 0, z = 0) => (T[k] = [x, y, z]);
    for (const k of this.jointNames) set(k);
    let hipY = 0;
    const spd = p.hSpeed;
    let rate = 14;
    if (S === 'ground') {
      if (spd > 0.6) {
        const run = clamp(spd / 14, 0, 1);
        this.phase += dt * (5 + spd * 0.55);
        const ph = this.phase, sn = Math.sin(ph), cs = Math.cos(ph);
        const a = lerp(0.5, 1.0, run);
        set('hipL', -sn * a, 0, 0.03); set('hipR', sn * a, 0, -0.03);
        set('knL', 0.25 + Math.max(0, cs) * 1.5 * a); set('knR', 0.25 + Math.max(0, -cs) * 1.5 * a);
        set('anL', -0.2 + sn * 0.3); set('anR', -0.2 - sn * 0.3);
        set('shL', sn * 0.9 * a, 0, 0.12); set('shR', -sn * 0.9 * a, 0, -0.12);
        set('elL', -1.3 * a - 0.2); set('elR', -1.3 * a - 0.2);
        set('spine', 0.15 + run * 0.3, -sn * 0.12, 0); set('chest', 0.05, -sn * 0.18, 0);
        set('head', -0.15 - run * 0.2);
        hipY = Math.abs(Math.cos(ph)) * 0.06 * a - 0.03;
      } else {
        const br = Math.sin(t * 2.2);
        // heroic idle crouch-stance
        set('hipL', -0.25, 0, 0.18); set('hipR', 0.1, 0, -0.14);
        set('knL', 0.45); set('knR', 0.25);
        set('anL', -0.2); set('anR', -0.1);
        set('shL', 0.1, 0, 0.18 + br * 0.02); set('shR', -0.1, 0, -0.2 - br * 0.02);
        set('elL', -0.35); set('elR', -0.6);
        set('spine', 0.08 + br * 0.015); set('chest', 0.02 + br * 0.02);
        set('head', -0.05, Math.sin(t * 0.37) * 0.35, 0);
        hipY = -0.08 + br * 0.008;
      }
      if (p.landT > 0) { // landing absorb
        const k = p.landT;
        set('knL', 1.6 * k + 0.3); set('knR', 1.4 * k + 0.3); set('hipL', -1.3 * k, 0, 0.3); set('hipR', -0.4 * k, 0, -0.3);
        set('spine', 0.6 * k); set('shL', -0.4, 0, 0.9 * k); set('shR', 0.3, 0, -0.5 * k); set('anL', 0.4 * k); set('anR', 0.4 * k);
        hipY = -0.45 * k;
        rate = 30;
      }
    } else if (S === 'wall') {
      this.phase += dt * (6 + p.wallSpeed * 0.7);
      const ph = this.phase, sn = Math.sin(ph), cs = Math.cos(ph);
      set('hipL', -0.6 - sn * 0.7, 0, 0.15); set('hipR', -0.6 + sn * 0.7, 0, -0.15);
      set('knL', 0.7 + Math.max(0, cs) * 1.3); set('knR', 0.7 + Math.max(0, -cs) * 1.3);
      set('shL', -1.2 + sn * 1.2, 0, 0.4); set('shR', -1.2 - sn * 1.2, 0, -0.4);
      set('elL', -0.9); set('elR', -0.9);
      set('spine', 0.5); set('head', -0.6);
      hipY = 0;
    } else if (S === 'swing') {
      const sw = clamp(p.swingPhase, -1, 1); // -1 descending, +1 rising
      const tuck = clamp(p.vel.y / 25, -1, 1);
      set('hipL', -0.5 - sw * 0.6, 0, 0.12); set('hipR', -0.2 - sw * 0.8, 0, -0.1);
      set('knL', 0.9 - sw * 0.4); set('knR', 1.4 - sw * 0.3);
      set('anL', 0.3); set('anR', 0.4);
      set('spine', 0.25 - tuck * 0.2); set('chest', 0.1);
      set('head', -0.25);
      const free = p.webSide === 'L' ? 'R' : 'L';
      set('sh' + free, 0.6 + sw * 0.4, 0, (free === 'L' ? 1 : -1) * (0.6 + Math.sin(t * 3) * 0.05));
      set('el' + free, -0.6);
    } else if (S === 'zip' || S === 'strike') {
      set('hipL', 0.4, 0, 0.1); set('hipR', 0.2, 0, -0.1); set('knL', 0.9); set('knR', 0.7);
      set('shL', -2.6, 0, 0.25); set('shR', -2.6, 0, -0.25); set('elL', -0.1); set('elR', -0.1);
      set('spine', -0.1); set('head', -0.5);
      if (S === 'strike') { set('hipR', -1.6); set('knR', 0.1); set('hipL', 0.6); set('knL', 1.8); set('shR', 0.6, 0, -1); set('shL', -1.5, 0, 0.6); }
    } else { // air
      const fall = clamp(-p.vel.y / 30, -1, 1);
      if (p.dive) {
        set('hipL', 0.1, 0, 0.06); set('hipR', 0.1, 0, -0.06); set('knL', 0.15); set('knR', 0.3);
        set('shL', 0.5, 0, 0.35); set('shR', 0.5, 0, -0.35); set('elL', -0.2); set('elR', -0.2);
        set('spine', -0.1); set('head', -0.9); set('anL', 0.8); set('anR', 0.8);
      } else if (fall > 0.2) {
        const fl = Math.sin(t * 9) * 0.08;
        set('hipL', -0.7 + fl, 0, 0.25); set('hipR', 0.2 - fl, 0, -0.2); set('knL', 1.1); set('knR', 0.6);
        set('shL', -0.3, 0, 1.6 + fl); set('shR', -0.5, 0, -1.4 - fl); set('elL', -0.5); set('elR', -0.4);
        set('spine', 0.1); set('head', -0.2);
      } else {
        set('hipL', -1.3, 0, 0.15); set('hipR', -0.4, 0, -0.1); set('knL', 1.9); set('knR', 1.2);
        set('shL', 0.6, 0, 0.6); set('shR', 0.8, 0, -0.5); set('elL', -0.8); set('elR', -0.7);
        set('spine', 0.35); set('head', -0.2);
      }
    }
    // apply with exponential smoothing
    const k = 1 - Math.exp(-rate * dt);
    for (const name of this.jointNames) {
      const e = T[name];
      this._e.set(e[0], e[1], e[2]);
      this._q.setFromEuler(this._e);
      this.cur[name].slerp(this._q, k);
      j[name].quaternion.copy(this.cur[name]);
    }
    this.hipOffset = lerp(this.hipOffset, hipY, k);
    j.hips.position.y = this.hipOffset;

    // flips (after a web jump)
    if (this.flip > 0) {
      this.flip = Math.max(0, this.flip - dt * 1.7);
      const a = (1 - this.flip) * Math.PI * 2;
      const ease = a * (1 - 0.15 * Math.sin(a));
      this.model.rotation.set(this.flipAxis === 0 ? ease : 0, 0, this.flipAxis === 1 ? ease : 0);
    } else this.model.rotation.set(0, 0, 0);

    // aim the web arm straight at the anchor
    this.aimBlend = lerp(this.aimBlend, this.aimArm ? 1 : 0, 1 - Math.exp(-25 * dt));
    if (this.aimArm && this.aimBlend > 0.01) {
      const sh = j['sh' + this.aimArm];
      this.root.updateMatrixWorld(true);
      const sp = sh.getWorldPosition(_v1);
      const dir = _v2.copy(this.aimTarget).sub(sp).normalize();
      sh.parent.getWorldQuaternion(_q1).invert();
      dir.applyQuaternion(_q1);
      _q2.setFromUnitVectors(_down, dir);
      sh.quaternion.slerp(_q2, this.aimBlend);
      j['el' + this.aimArm].quaternion.slerp(_qi, this.aimBlend);
    }
  }

  updateScarf(dt, vel) {
    this.root.updateMatrixWorld(true);
    const anchor = this.j.neck.localToWorld(_v1.set(0, 0.01, -0.07));
    const P = this.sP, O = this.sO, N = this.sN, seg = this.sSeg;
    if (this._scarfInit && P[0].distanceToSquared(anchor) > 25) this._scarfInit = false;
    if (!this._scarfInit) {
      for (let i = 0; i < N; i++) { P[i].copy(anchor).y -= i * seg; O[i].copy(P[i]); }
      this._scarfInit = true;
    }
    const steps = 3, h = dt / steps;
    const spd = vel.length();
    const drag = Math.exp(-h * 3.5);
    for (let s = 0; s < steps; s++) {
      for (let i = 1; i < N; i++) {
        const p = P[i], o = O[i];
        const vx = (p.x - o.x) * drag, vy = (p.y - o.y) * drag, vz = (p.z - o.z) * drag;
        o.copy(p);
        // gravity + air drag (air is at rest in world space, so the scarf trails) + flutter
        const amp = 3 + spd * 1.2;
        const f1 = Math.sin(this.time * 17 + i * 0.9) * amp, f2 = Math.cos(this.time * 13 + i * 1.3) * amp;
        const ad = Math.min(1, h * (0.8 + spd * 0.12));
        p.x += vx * (1 - ad) + f1 * h * h;
        p.y += vy * (1 - ad) + (-9.8 + f2 * 0.4) * h * h;
        p.z += vz * (1 - ad) + f2 * h * h;
      }
      P[0].copy(anchor);
      for (let it = 0; it < 3; it++) {
        for (let i = 0; i < N - 1; i++) {
          const a = P[i], b = P[i + 1];
          _v4.subVectors(b, a);
          const l = _v4.length() || 1e-6;
          const diff = (l - seg) / l;
          if (i === 0) b.addScaledVector(_v4, -diff);
          else { a.addScaledVector(_v4, diff * 0.5); b.addScaledVector(_v4, -diff * 0.5); }
        }
      }
      // keep out of the torso
      const c = this.j.chest.localToWorld(_v5.set(0, 0.08, 0));
      for (let i = 1; i < N; i++) {
        _v4.subVectors(P[i], c);
        const l = _v4.length();
        if (l < 0.22) P[i].copy(c).addScaledVector(_v4, 0.22 / (l || 1));
      }
    }
    // build the ribbon
    const pos = this.scarf.geometry.attributes.position.array;
    const side = this.j.chest.getWorldQuaternion(_q1);
    const right = _v4.set(1, 0, 0).applyQuaternion(side);
    for (let i = 0; i < N; i++) {
      const w = 0.09 * (1 - i / N * 0.35);
      const p = P[i];
      // twist a little along the length
      const tw = Math.sin(this.time * 6 + i * 0.5) * 0.3 * (i / N);
      const rx = right.x + tw * 0.3, ry = right.y + tw, rz = right.z;
      pos.set([p.x - rx * w, p.y - ry * w, p.z - rz * w, p.x + rx * w, p.y + ry * w, p.z + rz * w], i * 6);
    }
    this.scarf.geometry.attributes.position.needsUpdate = true;
    this.scarf.geometry.computeVertexNormals();
  }
}

const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3(), _v5 = new THREE.Vector3();
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _qi = new THREE.Quaternion();
const _down = new THREE.Vector3(0, -1, 0);
