// Тело: физика частиц (XPBD) + «мышцы» + перенос на скелет.
import * as T from 'three';
import { W, L, H } from './room.js';

// индексы частиц
export const N = { hipL: 0, hipR: 1, waist: 2, shL: 3, shR: 4, neck: 5, head: 6, nose: 7, elL: 8, elR: 9, wrL: 10, wrR: 11, haL: 12, haR: 13, knL: 14, knR: 15, anL: 16, anR: 17, toL: 18, toR: 19, stern: 20, belly: 21 };
export const NP = 22;
const RAD = [.105, .105, .105, .075, .075, .06, .1, .05, .045, .045, .035, .035, .032, .032, .058, .058, .045, .045, .034, .034, .055, .06];
const MASS = [7, 7, 8, 6, 6, 3, 4, 1.5, 2, 2, 1.1, 1.1, .6, .6, 5, 5, 2.4, 2.4, 1, 1, 6, 5];
const CORE = [0, 1, 2, 3, 4, 5, 20, 21], PEL = [0, 1, 2, 21], CHE = [2, 3, 4, 5, 20], HEA = [5, 6, 7];
const v = () => new T.Vector3();
const a1 = v(), a2 = v(), a3 = v(), a4 = v(), a5 = v(), a6 = v(), mt = new T.Matrix4();

export class Body {
  constructor(def, bones) {
    this.def = def; const J = this.J = def.J.map(j => new T.Vector3(...j)); this.bn = Object.fromEntries(bones.map((b, i) => [b.n, i])); const B = n => J[this.bn[n]];
    const r = this.rest = Array.from({ length: NP }, v); const set = (k, p) => r[N[k]].copy(p);
    for (const s of ['L', 'R']) { set('hip' + s, B('thigh' + s)); set('sh' + s, B('uarm' + s)); set('el' + s, B('farm' + s)); set('wr' + s, B('hand' + s)); set('ha' + s, B('f31' + s)); set('kn' + s, B('shin' + s)); set('an' + s, B('foot' + s)); set('to' + s, new T.Vector3(...def.toe[s])); r[N['to' + s]].y = .035; }
    set('waist', B('waist')); set('neck', B('neck')); set('head', B('head')); r[6].y = def.top - .1; r[6].z = B('head').z + .02; r[7].set(0, B('head').y + .045, def.nose[2] - .035);
    r[20].copy(r[3]).add(r[4]).multiplyScalar(.5); r[20].y -= .17; r[20].z += .075; r[21].copy(r[0]).add(r[1]).multiplyScalar(.5); r[21].y += .1; r[21].z += .06;
    this.hipY = (r[0].y + r[1].y) / 2; this.len = { ua: r[3].distanceTo(r[8]), fa: r[8].distanceTo(r[10]), th: r[0].distanceTo(r[14]), sh: r[14].distanceTo(r[16]) }; this.ankY = r[16].y;
    this.p = r.map(q => q.clone()); this.q = r.map(q => q.clone()); this.t = r.map(q => q.clone()); this.v = r.map(v); this.k = new Float32Array(NP); this.im = MASS.map(m => 1 / m); this.cont = new Uint8Array(NP); this.fr = .55;
    const D = this.D = []; const link = (a, b, s = 1) => D.push([a, b, r[a].distanceTo(r[b]), s]); for (const g of [PEL, CHE, HEA]) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) link(g[i], g[j]);
    for (const [a, b] of [[3, 8], [4, 9], [8, 10], [9, 11], [10, 12], [11, 13], [0, 14], [1, 15], [14, 16], [15, 17], [16, 18], [17, 19]]) link(a, b);
    // пределы суставов: [a, b, мин, макс]
    const R = this.R = [], rg = (a, b, lo, hi) => { const d = r[a].distanceTo(r[b]); R.push([a, b, d * lo, d * hi]); }, ab = (a, b, lo, hi = 9) => R.push([a, b, lo, hi]);
    for (const [s, h, o] of [[3, 0, 1], [4, 1, 0]]) { rg(s, h, .78, 1.09); rg(s, o, .82, 1.09); } rg(5, 21, .74, 1.08); rg(20, 21, .62, 1.2); rg(6, 20, .72, 1.12); rg(7, 20, .6, 1.13); rg(6, 3, .78, 1.15); rg(6, 4, .78, 1.15); rg(7, 3, .66, 1.24); rg(7, 4, .66, 1.24); rg(6, 2, .84, 1.06);
    rg(16, 14, 1, 1); for (const [k, t] of [[14, 18], [15, 19]]) rg(k, t, .86, 1.08); for (const [e, h] of [[8, 12], [9, 13]]) rg(e, h, .9, 1.02);
    ab(3, 10, .13); ab(4, 11, .13); ab(0, 16, .2); ab(1, 17, .2); ab(14, 15, .115); ab(16, 17, .1); ab(14, 17, .11); ab(15, 16, .11); ab(10, 11, .07); ab(12, 13, .055); for (const h of [10, 11, 12, 13, 8, 9]) { ab(h, 20, .1); ab(h, 2, .13); ab(h, 21, .1); ab(h, 6, .125); } for (const k of [14, 15]) { ab(k, 20, .34); ab(k, 2, .33); ab(k, 5, .44); ab(k, 6, .19); }
    this.lastN = [v().set(-1, 0, 0), v().set(-1, 0, 0), v().set(1, 0, 0), v().set(1, 0, 0)]; this.initSkel(bones); this.sleep = 0;
  }
  teleport() { for (let i = 0; i < NP; i++) { this.p[i].copy(this.t[i]); this.q[i].copy(this.t[i]); this.v[i].set(0, 0, 0); } }
  impulse(i, d, s) { this.v[i].addScaledVector(d, s); }

  // t — цели, k[i] — жёсткость мышцы (1/с); free=true: внутренние силы (импульс тела сохраняется)
  step(dt, col, free, grav = 9.8) {
    const { p, q, v: vel, im, cont } = this; const sub = 4, h = dt / sub;
    for (let s = 0; s < sub; s++) {
      for (let i = 0; i < NP; i++) { const g = free ? 1 : Math.max(0, 1 - this.k[i] / 14); vel[i].y -= grav * g * h; const dm = Math.exp(-h * (free ? .9 : 2.2)); vel[i].multiplyScalar(dm); const sp = vel[i].length(); if (sp > 9) vel[i].multiplyScalar(9 / sp); q[i].copy(p[i]); p[i].addScaledVector(vel[i], h); }
      // мышцы
      if (free) { // внутренние силы: корпус получает отдачу, поэтому тело не может «взлететь» само
        a1.set(0, 0, 0); a3.set(0, 0, 0); a4.set(0, 0, 0); let m = 0, I = 0, M = 0; for (let i = 0; i < NP; i++) { a4.addScaledVector(p[i], MASS[i]); M += MASS[i]; } a4.multiplyScalar(1 / M);
        for (let i = 0; i < NP; i++) { if (this.k[i] <= 0) continue; const a = 1 - Math.exp(-this.k[i] * h); a2.subVectors(this.t[i], p[i]); const l = a2.length(); if (l > .2) a2.multiplyScalar(.2 / l); a2.multiplyScalar(a); a5.subVectors(p[i], a4); p[i].add(a2); a1.addScaledVector(a2, MASS[i]); a3.addScaledVector(a6.crossVectors(a5, a2), MASS[i]); }
        for (const i of CORE) { m += MASS[i]; I += MASS[i] * p[i].distanceToSquared(a4); } a1.multiplyScalar(-1 / m); a3.multiplyScalar(-.8 / Math.max(I, .8)); const w = a3.length(); if (w > .06) a3.multiplyScalar(.06 / w); for (const i of CORE) { a5.subVectors(p[i], a4); p[i].add(a1).add(a6.crossVectors(a3, a5)); } }
      else for (let i = 0; i < NP; i++) if (this.k[i] > 0) p[i].lerp(this.t[i], 1 - Math.exp(-this.k[i] * h));
      for (let it = 0; it < 7; it++) {
        for (const c of this.D) this.dist(c[0], c[1], c[2], c[3]);
        for (const c of this.R) { a1.subVectors(p[c[1]], p[c[0]]); const d = a1.length() || 1e-5, g = d < c[2] ? c[2] : d > c[3] ? c[3] : 0; if (!g) continue; const w = im[c[0]] + im[c[1]], f = (d - g) / d / w * .6; p[c[0]].addScaledVector(a1, f * im[c[0]]); p[c[1]].addScaledVector(a1, -f * im[c[1]]); }
        this.knee(0, 14, 16); this.knee(1, 15, 17); this.elbow(3, 8, 10, 1); this.elbow(4, 9, 11, -1);
        if (it % 3 === 2 || it === 6) this.collide(col);
      }
      for (let i = 0; i < NP; i++) { vel[i].subVectors(p[i], q[i]).multiplyScalar(1 / h); const sp = vel[i].length(), mx = free ? 6.5 : 9; if (sp > mx) { vel[i].multiplyScalar(mx / sp); p[i].copy(q[i]).addScaledVector(vel[i], h); } }
      if (free) { let vy = 0, y = 0, M = 0; for (let i = 0; i < NP; i++) { vy += vel[i].y * MASS[i]; y += p[i].y * MASS[i]; M += MASS[i]; } vy /= M; y /= M; const lim = y > .3 ? 0 : .35; if (vy > lim) for (let i = 0; i < NP; i++) vel[i].y -= vy - lim; }
    }
  }
  dist(a, b, r, s) { const { p, im } = this; a1.subVectors(p[b], p[a]); const d = a1.length() || 1e-5, f = (d - r) / d / (im[a] + im[b]) * s; p[a].addScaledVector(a1, f * im[a]); p[b].addScaledVector(a1, -f * im[b]); }
  knee(h, k, a) { // колено гнётся только вперёд
    const p = this.p; this.pelvisAxes(a3, a4, a5); a1.subVectors(p[a], p[h]); a2.copy(p[k]).sub(p[h]); const l = a1.lengthSq() || 1e-6; a2.addScaledVector(a1, -a2.dot(a1) / l); // отклонение колена от прямой
    a6.copy(a5).addScaledVector(a1, -a5.dot(a1) / l); if (a6.lengthSq() < .05) { a6.copy(a4).addScaledVector(a1, -a4.dot(a1) / l); if (a5.dot(a1) < 0) a6.negate(); } a6.normalize(); const d = a2.dot(a6); if (d < .004) { const f = (.004 - d) * .35; p[k].addScaledVector(a6, f); p[h].addScaledVector(a6, -f * .25); p[a].addScaledVector(a6, -f * .4); }
    const sd = a2.dot(a3), lim = .1; if (Math.abs(sd) > lim) { const f = (Math.abs(sd) - lim) * Math.sign(sd) * .3; p[k].addScaledVector(a3, -f); } }
  elbow(s, e, w, sg) { const p = this.p; this.chestAxes(a3, a4, a5); a1.subVectors(p[w], p[s]); a2.copy(p[e]).sub(p[s]); const l = a1.lengthSq() || 1e-6; a2.addScaledVector(a1, -a2.dot(a1) / l); const d = a2.dot(a5) - sg * a2.dot(a3) * .6; if (d > .0) { const f = d * .25; a6.copy(a5).addScaledVector(a3, -sg * .6).normalize(); p[e].addScaledVector(a6, -f); p[w].addScaledVector(a6, f * .4); } }
  pelvisAxes(x, y, z) { const p = this.p; x.subVectors(p[0], p[1]).normalize(); y.copy(p[0]).add(p[1]).multiplyScalar(-.5).add(p[2]); y.addScaledVector(x, -y.dot(x)).normalize(); z.crossVectors(x, y); }
  chestAxes(x, y, z) { const p = this.p; x.subVectors(p[3], p[4]).normalize(); y.subVectors(p[5], p[2]); y.addScaledVector(x, -y.dot(x)).normalize(); z.crossVectors(x, y); }
  push(i, x, y, z, r, col, j, w) { // точка (частица i или смесь i/j) против стен и мебели
    const p = this.p; let nx = 0, ny = 0, nz = 0, d = 0;
    const fix = () => { const A = p[i], q = this.q[i]; const wi = j === undefined ? 1 : 1 - w, wj = j === undefined ? 0 : w, s = 1 / (wi * wi + wj * wj); for (const [n, k] of [[i, wi], [j, wj]]) { if (!k) continue; const P = p[n], Q = this.q[n]; P.x += nx * d * k * s; P.y += ny * d * k * s; P.z += nz * d * k * s; const dx = P.x - Q.x, dy = P.y - Q.y, dz = P.z - Q.z, vn = dx * nx + dy * ny + dz * nz, tx = dx - vn * nx, ty = dy - vn * ny, tz = dz - vn * nz, tl = Math.hypot(tx, ty, tz), lim = (d + .0012) * this.fr * 1.6, f = (tl < lim ? 1 : lim / tl) * k * .55; P.x -= tx * f; P.y -= ty * f; P.z -= tz * f; if (vn > 0) { P.x -= nx * vn * .3 * 0; } this.cont[n] = ny > .5 ? 1 : 2; } x += nx * d; y += ny * d; z += nz * d; };
    if (y < r) { d = r - y; nx = 0; ny = 1; nz = 0; fix(); } if (x < r) { d = r - x; nx = 1; ny = nz = 0; fix(); } if (x > W - r) { d = x - W + r; nx = -1; ny = nz = 0; fix(); } if (z < r) { d = r - z; nz = 1; nx = ny = 0; fix(); } if (z > L - r) { d = z - L + r; nz = -1; nx = ny = 0; fix(); }
    for (const b of col) { if (x < b.x0 - r || x > b.x1 + r || y < b.y0 - r || y > b.y1 + r || z < b.z0 - r || z > b.z1 + r) continue; const cx = Math.max(b.x0, Math.min(b.x1, x)), cy = Math.max(b.y0, Math.min(b.y1, y)), cz = Math.max(b.z0, Math.min(b.z1, z)); let dx = x - cx, dy = y - cy, dz = z - cz; const l = Math.hypot(dx, dy, dz);
      if (l > 1e-6) { if (l >= r) continue; nx = dx / l; ny = dy / l; nz = dz / l; d = r - l; } else { const e = [x - b.x0, b.x1 - x, y - b.y0, b.y1 - y, z - b.z0, b.z1 - z]; if (b.y0 < .02) e[2] = 9; let m = 0; for (let k = 1; k < 6; k++) if (e[k] < e[m]) m = k; nx = ny = nz = 0; if (m === 0) nx = -1; else if (m === 1) nx = 1; else if (m === 2) ny = -1; else if (m === 3) ny = 1; else if (m === 4) nz = -1; else nz = 1; d = Math.min(.05, e[m] + r); } fix(); } }
  collide(col) { const p = this.p; this.near = col; for (let i = 0; i < NP; i++) this.push(i, p[i].x, p[i].y, p[i].z, RAD[i], col); for (const [i, j, r] of [[0, 14, .075], [1, 15, .075], [14, 16, .05], [15, 17, .05], [3, 8, .05], [4, 9, .05], [8, 10, .04], [9, 11, .04], [2, 5, .1]]) this.push(i, (p[i].x + p[j].x) / 2, (p[i].y + p[j].y) / 2, (p[i].z + p[j].z) / 2, r, col, j, .5); }

  // ===== перенос на скелет: мировая матрица каждой кости = поворот от позы покоя
  initSkel(bones) {
    this.bones = bones; const n = bones.length; this.rot = Array.from({ length: n }, () => new T.Quaternion()); this.pos = Array.from({ length: n }, v); this.mat = new Float32Array(n * 16); const r = this.rest, inv = q => q.clone().invert(); this.p = r.map(q => q.clone());
    this.pelvisAxes(a3, a4, a5); this.b0p = inv(this.q3(a3, a4, a5)); this.chestAxes(a3, a4, a5); this.b0c = inv(this.q3(a3, a4, a5)); this.headAxes(a3, a4, a5); this.b0h = inv(this.q3(a3, a4, a5)); const Z = v().set(0, 0, 1), Zn = v().set(0, 0, -1); this.limb = {};
    const seg = (name, a, b, z, e) => { const u = r[b].clone().sub(r[a]).normalize(), nn = (e || v().crossVectors(u, z)).clone(); nn.addScaledVector(u, -nn.dot(u)).normalize(); this.limb[name] = { u, n: nn, b: inv(this.q3(u, nn, v().crossVectors(u, nn))) }; return nn; };
    for (const [s, sh, el, wr, ha, hi, kn, an, to] of [['L', 3, 8, 10, 12, 0, 14, 16, 18], ['R', 4, 9, 11, 13, 1, 15, 17, 19]]) { const e = seg('uarm' + s, sh, el, Z); seg('farm' + s, el, wr, Z, e); seg('hand' + s, wr, ha, Z, e); const k = seg('thigh' + s, hi, kn, Zn); seg('shin' + s, kn, an, Zn, k); seg('foot' + s, an, to, Zn, k); }
    this.curl = { L: .35, R: .35 }; this.pron = { L: 0, R: 0 }; this.palm = { L: v(), R: v() }; this.palmA = { L: 0, R: 0 }; this.palm0 = {}; // куда смотрит ладонь: вектор задан — кисть доворачивается
    for (const s of ['L', 'R']) { const a = this.J[this.bn['f21' + s]], b = this.J[this.bn['f51' + s]], w = this.J[this.bn['hand' + s]], u = v().subVectors(a, w).add(b).sub(w).normalize(), n = v().subVectors(b, a).cross(u).normalize(); if (n.dot(v().subVectors(this.J[this.bn['f33' + s]], this.J[this.bn['f31' + s]]).normalize().sub(u)) < 0) n.negate(); this.palm0[s] = n; }
  }
  q3(x, y, z) { return new T.Quaternion().setFromRotationMatrix(mt.makeBasis(x, y, z)); }
  headAxes(x, y, z) { const p = this.p; y.subVectors(p[6], p[5]).normalize(); z.subVectors(p[7], p[5]); z.addScaledVector(y, -z.dot(y)).normalize(); x.crossVectors(y, z); }
  solve() {
    const { p, rot, pos, bn, J, rest } = this, Q = this.Q ||= Array.from({ length: 6 }, () => new T.Quaternion()); this.pelvisAxes(a3, a4, a5); Q[0].copy(this.q3(a3, a4, a5)).multiply(this.b0p); this.chestAxes(a3, a4, a5); Q[1].copy(this.q3(a3, a4, a5)).multiply(this.b0c); this.headAxes(a3, a4, a5); Q[2].copy(this.q3(a3, a4, a5)).multiply(this.b0h);
    const off = (b, q, base, rp) => pos[bn[b]].copy(J[bn[b]]).sub(rp).applyQuaternion(q).add(base); const mid = a1.copy(p[0]).add(p[1]).multiplyScalar(.5), rm = a2.copy(rest[0]).add(rest[1]).multiplyScalar(.5);
    rot[bn.pelvis].copy(Q[0]); off('pelvis', Q[0], mid, rm); rot[bn.waist].copy(Q[0]).slerp(Q[1], .5); pos[bn.waist].copy(p[2]); rot[bn.chest].copy(Q[1]); off('chest', Q[1], p[5], rest[5]); rot[bn.neck].copy(Q[1]).slerp(Q[2], .5); pos[bn.neck].copy(p[5]); rot[bn.head].copy(Q[2]); pos[bn.head].copy(J[bn.head]).sub(J[bn.neck]).applyQuaternion(rot[bn.neck]).add(p[5]);
    for (const [s, k, sh, el, wr, ha, hi, kn, an, to] of [['L', 0, 3, 8, 10, 12, 0, 14, 16, 18], ['R', 1, 4, 9, 11, 13, 1, 15, 17, 19]]) {
      // плечо-ключица
      off('clav' + s, Q[1], p[5], rest[5]); { const c = 'clav' + s; a3.subVectors(rest[sh], J[bn[c]]).applyQuaternion(Q[1]).normalize(); a4.subVectors(p[sh], pos[bn[c]]).normalize(); rot[bn[c]].setFromUnitVectors(a3, a4).multiply(Q[1]); }
      this.chain(['uarm' + s, 'farm' + s, 'hand' + s], [sh, el, wr, ha], Q[1], this.lastN[k], s); this.chain(['thigh' + s, 'shin' + s, 'foot' + s], [hi, kn, an, to], Q[0], this.lastN[2 + k], null);
      // пальцы
      const lh = this.limb['hand' + s], hq = rot[bn['hand' + s]], ax = a5.crossVectors(lh.u, lh.n).normalize().clone(); for (let f = 1; f <= 5; f++) { let pr = 'hand' + s, ang = 0; for (let j = 1; j <= 3; j++) { const b = `f${f}${j}${s}`, i = bn[b], pi = bn[pr]; pos[i].copy(J[i]).sub(J[pi]).applyQuaternion(rot[pi]).add(pos[pi]); const cu = f === 2 && this.trig?.[s] !== undefined ? this.trig[s] : this.curl[s]; ang += f === 1 ? cu * (j === 1 ? .15 : .45) : cu * (j === 1 ? .85 : 1.05) + (f - 3) * .03; const fa = f === 1 ? this.thAx(s) : ax; rot[i].copy(hq).multiply(qt.setFromAxisAngle(fa, ang)); pr = b; } }
      const ti = bn['toe' + s], fi = bn['foot' + s]; pos[ti].copy(J[ti]).sub(J[fi]).applyQuaternion(rot[fi]).add(pos[fi]); rot[ti].copy(rot[fi]);
    }
    const m = this.mat; for (let i = 0; i < rot.length; i++) { mt.compose(a1.copy(J[i]).negate().applyQuaternion(rot[i]).add(pos[i]), rot[i], ONE); mt.toArray(m, i * 16); }
  }
  thAx(s) { return (this._th ||= {})[s] ||= (() => { const b = this.bn, d = this.J[b['f13' + s]].clone().sub(this.J[b['f12' + s]]).normalize(), to = this.J[b['f31' + s]].clone().sub(this.J[b['f12' + s]]).normalize(); return d.clone().cross(to).normalize(); })(); }
  chain(names, ix, parentQ, last, side) {
    const p = this.p, L0 = this.limb, bn = this.bn, u = b1.subVectors(p[ix[1]], p[ix[0]]).normalize(), f = b2.subVectors(p[ix[2]], p[ix[1]]).normalize(), n = b3.crossVectors(u, f), s = n.length();
    const A = L0[names[0]]; b4.copy(A.u).applyQuaternion(parentQ); qt.setFromUnitVectors(b4, u); b5.copy(A.n).applyQuaternion(parentQ).applyQuaternion(qt); // ось «по умолчанию»
    const k = Math.min(1, Math.max(0, (s - .1) / .28)); if (s > 1e-4) n.multiplyScalar(1 / s); if (n.dot(b5) < -.35 && s < .5) n.copy(b5); n.multiplyScalar(k).addScaledVector(b5, 1 - k); n.lerp(last, .5); n.addScaledVector(u, -n.dot(u)); if (n.lengthSq() < 1e-5) n.copy(b5); n.normalize(); last.copy(n);
    const put = (name, i, d, nn) => { b6.copy(nn).addScaledVector(d, -nn.dot(d)).normalize(); b7.crossVectors(d, b6); this.rot[bn[name]].copy(this.q3(d, b6, b7)).multiply(L0[name].b); this.pos[bn[name]].copy(p[i]); };
    put(names[0], ix[0], u, n); const g = b9.subVectors(p[ix[3]], p[ix[2]]).normalize(); let tw = 0; b8.copy(n);
    if (side) { put(names[2], ix[2], g, b8); let want = this.pron[side]; const pw = this.palm[side]; if (pw.lengthSq() > .01) { b4.copy(this.palm0[side]).applyQuaternion(this.rot[bn[names[2]]]); b4.addScaledVector(g, -b4.dot(g)).normalize(); b5.copy(pw).addScaledVector(g, -pw.dot(g)); if (b5.lengthSq() > .02) { b5.normalize(); want = Math.atan2(b6.crossVectors(b4, b5).dot(g), b4.dot(b5)); const hi = side === 'L' ? 2.6 : 1.9, lo = side === 'L' ? -1.9 : -2.6; want = Math.max(lo, Math.min(hi, want)); } } tw = this.palmA[side] += (want - this.palmA[side]) * .2; }
    b8.copy(n); if (tw) b8.applyAxisAngle(f, tw * .55); put(names[1], ix[1], f, b8); b8.copy(n); if (tw) b8.applyAxisAngle(g, tw); put(names[2], ix[2], g, b8);
  }
}
const ONE = new T.Vector3(1, 1, 1), qt = new T.Quaternion(), b1 = v(), b2 = v(), b3 = v(), b4 = v(), b5 = v(), b6 = v(), b7 = v(), b8 = v(), b9 = v();
export { RAD, MASS };
