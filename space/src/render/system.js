// Отрисовка тел текущей звёздной системы с плавающим началом координат
import * as THREE from 'three';
import { StarView, TerrainView, GasView, OrbitLine, BodyDots, orientQuat } from './views.js';
import { AU, L_SUN, LY } from '../core/const.js';
import { m3mulT } from '../core/frames.js';

const ORBIT_COL = { planet: 0x4f8fd8, dwarf: 0x9f7fd8, moon: 0x58b090 };
const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _qi = new THREE.Quaternion();
const _t = { x: 0, y: 0, z: 0 };

export class SystemRenderer {
  constructor(engine, pool) {
    this.engine = engine;
    this.pool = pool;
    this.scene = engine.scene;
    this.system = null;
    this.views = new Map();
    this.orbits = new Map();
    this.dots = new BodyDots(160);
    this.scene.add(this.dots.points);
    this.labels = [];
    this.atmoTarget = null;
    this.focus = null;
    this.quality = engine.quality;
  }
  setSystem(sys) {
    if (this.system === sys) return;
    for (const v of this.views.values()) { this.scene.remove(v.group); v.dispose(); }
    for (const o of this.orbits.values()) { this.scene.remove(o.line); o.dispose(); }
    this.views.clear(); this.orbits.clear();
    this.system = sys;
  }
  _view(b) {
    let v = this.views.get(b);
    if (!v) {
      if (b.isStarLike()) v = b.kind === 'blackhole' ? null : new StarView(b);
      else if (b.surf && b.surf.kind === 'gas') v = new GasView(b);
      else if (b.surf && b.surf.kind === 'terrain') v = new TerrainView(b, this.pool, this.quality);
      if (!v) return null;
      v.lastSeen = performance.now();
      this.views.set(b, v);
      this.scene.add(v.group);
    }
    return v;
  }
  // главный кадр
  update(cam, ctx) {
    const sys = this.system;
    this.labels.length = 0;
    this.dots.begin();
    this.atmoTarget = null;
    this.bh = null;
    if (!sys) { this.dots.end(); return; }
    const camQ = ctx.camQuat;
    _qi.copy(camQ).invert();
    const px = ctx.px;
    const oRel = sys.origin.sub(cam, { x: 0, y: 0, z: 0 });
    const star = sys.root;
    const starL = star.star ? star.star.lum / L_SUN : 0;
    const now = performance.now();
    let bestAtmo = 0;
    // ближайшее тело (фокус) — для орбит спутников
    let focus = null, focusScore = 0;
    for (const b of sys.bodies) {
      const rx = oRel.x + b.rel.x, ry = oRel.y + b.rel.y, rz = oRel.z + b.rel.z;
      const d = Math.sqrt(rx * rx + ry * ry + rz * rz);
      b._rel = b._rel || { x: 0, y: 0, z: 0 };
      b._rel.x = rx; b._rel.y = ry; b._rel.z = rz; b._dist = d;
      const ang = b.radius / d;
      const ppx = ang * px;
      b._px = ppx;
      if (b.kind === 'planet' || b.kind === 'dwarf') {
        const sc = b.radius * 50 / d;
        if (sc > focusScore) { focusScore = sc; focus = b; }
      }
    }
    if (focus && focusScore < 0.05) focus = null;
    // ближайшая чёрная дыра — для прохода линзирования
    this.bh = null;
    for (const b of sys.bodies) if (b.kind === 'blackhole' && (!this.bh || b._dist < this.bh._dist)) this.bh = b;
    this.focus = focus;
    for (const b of sys.bodies) {
      const rx = b._rel.x, ry = b._rel.y, rz = b._rel.z, d = b._dist, ppx = b._px;
      // свет звезды
      const lx = star.rel.x - b.rel.x, ly = star.rel.y - b.rel.y, lz = star.rel.z - b.rel.z;
      const ld = Math.sqrt(lx * lx + ly * ly + lz * lz) || 1;
      const F = b === star ? 0 : starL / Math.pow(ld / AU, 2);
      const starCol = star.star ? star.star.color : [1, 1, 1];
      let v = null;
      const isStar = b.isStarLike();
      const showMesh = isStar ? (ppx > 0.25 || d < 0.05 * LY) : ppx > 0.45;
      if (showMesh) v = this._view(b);
      else { const vv = this.views.get(b); if (vv) { vv.group.visible = false; if (now - vv.lastSeen > 15000) { this.scene.remove(vv.group); vv.dispose(); this.views.delete(b); } } }
      if (v) {
        v.lastSeen = now;
        v.group.visible = true;
        v.group.position.set(rx, ry, rz);
        orientQuat(b, v.group.quaternion);
        _v.set(lx / ld, ly / ld, lz / ld).applyQuaternion(_qi);
        if (isStar) this._updateStar(v, b, d, ppx, ctx);
        else {
          const u = v.mat.uniforms;
          u.uSunDirV.value.copy(_v);
          const k = F * ctx.lightK;
          u.uSunCol.value.set(starCol[0] * k, starCol[1] * k, starCol[2] * k);
          u.uTime.value = ctx.time;
          // затмения
          this._occluders(b, u, oRel, star);
          if (v instanceof TerrainView) {
            m3mulT(b.orient, -rx, -ry, -rz, _t);
            v.lod.update(_t, px);
            const at = b.atmo;
            if (at) { u.uSkyCol.value.set(at.rayleigh[0], at.rayleigh[1], at.rayleigh[2]).multiplyScalar(2.2e4 * k * 0.3); }
            else u.uSkyCol.value.set(0, 0, 0);
            u.uDetail.value = ctx.quality.detail;
          } else if (v instanceof GasView) {
            m3mulT(b.orient, lx / ld, ly / ld, lz / ld, _t);
            u.uSunDirP.value.set(_t.x, _t.y, _t.z);
            if (v.ring) {
              const ru = v.ring.material.uniforms;
              ru.uSunDirP.value.set(_t.x, _t.y, _t.z);
              m3mulT(b.orient, -rx, -ry, -rz, _t);
              ru.uCamP.value.set(_t.x, _t.y, _t.z);
              ru.uSunCol.value.copy(u.uSunCol.value);
            }
          }
        }
      }
      // атмосфера: выбираем самую заметную
      if (b.atmo && !isStar) {
        const ra = (b.radius + b.atmo.top) / d;
        if (ra > 0.0015 && ra > bestAtmo) { bestAtmo = ra; this.atmoTarget = { body: b, F, starCol, view: v }; }
      }
      // точки и метки
      if (!isStar && ppx <= 0.6) {
        const pa = (lx * -rx + ly * -ry + lz * -rz) / (ld * d); // cos фазового угла (от тела к камере и к звезде)
        const phase = (1 + pa) * 0.5;
        const albedo = b.phys.albedo ?? 0.3;
        const flux = albedo * F * phase * Math.PI * ang2(b.radius, d) * px * px;
        const I = flux * ctx.dotBoost;
        const col = b.surf && b.surf.kind === 'gas' ? [1, 0.92, 0.8] : [0.95, 0.95, 0.95];
        if (I > 1e-4) this.dots.add(rx, ry, rz, col, I, b.radius);
      }
      this._label(b, rx, ry, rz, d, ppx, ctx);
      // орбиты
      if (b.orbit && ctx.showOrbits && (ctx.uiK ?? 1) > 0.005 && (b.parent === star || (b.parent === focus && b.kind === 'moon'))) {
        let o = this.orbits.get(b);
        if (!o) { o = new OrbitLine(b, ORBIT_COL[b.kind] || 0x8899aa); this.orbits.set(b, o); this.scene.add(o.line); }
        if (Math.abs(ctx.time - o.lastT) > Math.max(o.body.orbit.period * 0.002, 3600) || ctx.timeJump) o.rebuild(ctx.time);
        const p = b.parent._rel;
        o.line.position.set(p.x, p.y, p.z);
        o.line.visible = true;
        const bx = b.rel.x - b.parent.rel.x, by = b.rel.y - b.parent.rel.y, bz = b.rel.z - b.parent.rel.z;
        o.mat.uniforms.uBody.value.set(bx, by, bz);
        o.mat.uniforms.uFadeR.value = Math.min(d * 0.6, b.orbit.a * 0.08);
        const sel = ctx.selected === b;
        o.mat.uniforms.uAlpha.value = (sel ? 0.9 : 0.4) * (b.kind === 'moon' ? 0.6 : 1) * (ctx.uiK ?? 1);
      } else {
        const o = this.orbits.get(b); if (o) o.line.visible = false;
      }
    }
    this.dots.end();
  }
  _updateStar(v, b, d, ppx, ctx) {
    const st = b.star;
    // яркость диска (ограниченная) и ореола по видимому блеску
    const bLY = (st.lum / L_SUN) / Math.pow(d / LY, 2); // Lsun/св.год²
    v.mat.uniforms.uI.value = Math.min(4000, 60 + Math.sqrt(st.temp / 5772) * 400) * ctx.starDiskK;
    v.mat.uniforms.uTime.value = ctx.time * 0.002 % 1000;
    v.mesh.visible = ppx > 0.5;
    const g = v.glow;
    const app = Math.log10(Math.max(bLY, 1e-8));
    // угловой размер ореола (рад)
    const angGlow = Math.min(0.6, Math.max(0.006, 0.012 * Math.pow(Math.max(bLY, 1e-6), 0.12)));
    const size = Math.max(b.radius * 3.2, d * angGlow);
    g.material.uniforms.uSize.value = size;
    g.material.uniforms.uCore.value = Math.min(0.95, b.radius / size);
    g.material.uniforms.uI.value = Math.min(30, 0.15 * Math.pow(Math.max(bLY, 1e-8), 0.35)) * ctx.glowK;
    g.material.uniforms.uTime.value = ctx.time * 0.01 % 1000;
    g.material.uniforms.uRays.value = ctx.quality.rays;
    g.visible = true;
  }
  _occluders(b, u, oRel, star) {
    const list = [];
    if (b.parent && b.parent !== star) list.push(b.parent);
    for (const c of b.children) list.push(c);
    if (b.parent && b.parent !== star) for (const s of b.parent.children) if (s !== b) list.push(s);
    let n = 0;
    for (const o of list) {
      if (n >= 4) break;
      _v.set(o._rel.x, o._rel.y, o._rel.z).applyQuaternion(_qi);
      u.uOcc.value[n].set(_v.x, _v.y, _v.z, o.radius);
      n++;
    }
    u.uNOcc.value = n;
    _v.set(star._rel.x, star._rel.y, star._rel.z).applyQuaternion(_qi);
    u.uSunV.value.set(_v.x, _v.y, _v.z, star.radius);
  }
  _label(b, rx, ry, rz, d, ppx, ctx) {
    if (!ctx.labels) return;
    _v.set(rx, ry, rz).applyQuaternion(_qi);
    if (_v.z >= 0) return;
    const important = b.kind === 'star' || b.kind === 'planet' || b.kind === 'dwarf' || ctx.selected === b || (b.kind === 'moon' && b.parent === this.focus);
    if (!important) return;
    this.labels.push({ body: b, vx: _v.x, vy: _v.y, vz: _v.z, d, px: ppx, name: b.name, kind: b.kind });
  }
}
function ang2(R, d) { const a = R / d; return a * a; }
