// Камера: системы отсчёта, движение, автополёт, посадка
import * as THREE from 'three';
import { UPos } from '../core/upos.js';
import { m3mul, m3mulT } from '../core/frames.js';
import { LY, AU } from '../core/const.js';

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4();
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3();
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Zm = new THREE.Vector3(0, 0, -1);
const _t = { x: 0, y: 0, z: 0 };

function bodyQuat(body, q) {
  const o = body.orient;
  _m.set(o[0], o[1], o[2], 0, o[3], o[4], o[5], 0, o[6], o[7], o[8], 0, 0, 0, 0, 1);
  return q.setFromRotationMatrix(_m);
}

export class CameraRig {
  constructor() {
    this.pos = new UPos();
    this.frame = null;         // тело, к которому привязана камера
    this.corot = false;        // вращаемся вместе с телом
    this.local = { x: 0, y: 0, z: 0 };
    this.q = new THREE.Quaternion();     // ориентация в осях системы отсчёта
    this.qW = new THREE.Quaternion();    // мировая ориентация
    this.userSpeed = 2e6;      // м/с
    this.speed = 0;            // фактическая
    this.limiter = true;
    this.landed = false;
    this.eye = 1.7;
    this.auto = null;
    this.alt = Infinity;       // высота над ближайшей поверхностью
    this.nearBody = null;
    this.prev = new UPos();
    this.vel = 0;
    this.surfaceFn = null;     // (body, localBodyFixed) -> высота рельефа (м) или null
    this.events = [];
  }
  emit(e) { this.events.push(e); }
  // ----- системы отсчёта
  worldOffsetOfLocal(out) {
    if (!this.frame) return null;
    if (this.corot) return m3mul(this.frame.orient, this.local.x, this.local.y, this.local.z, out);
    out.x = this.local.x; out.y = this.local.y; out.z = this.local.z; return out;
  }
  attach(body, corot) {
    // перевести текущее состояние в систему тела
    const bp = body.upos(new UPos());
    const w = this.pos.sub(bp, {});
    this._qWorld(this.qW);
    this.frame = body;
    this.corot = !!corot;
    if (this.corot) {
      m3mulT(body.orient, w.x, w.y, w.z, this.local);
      bodyQuat(body, _q).invert();
      this.q.copy(_q).multiply(this.qW);
    } else {
      this.local.x = w.x; this.local.y = w.y; this.local.z = w.z;
      this.q.copy(this.qW);
    }
  }
  detach() {
    if (!this.frame) return;
    this._qWorld(this.qW);
    this._updatePos();
    this.frame = null; this.corot = false;
    this.q.copy(this.qW);
  }
  setCorot(on) {
    if (!this.frame || on === this.corot) return;
    this.attach(this.frame, on);
  }
  _qWorld(out) {
    if (this.frame && this.corot) return out.copy(bodyQuat(this.frame, _q)).multiply(this.q);
    return out.copy(this.q);
  }
  _updatePos() {
    if (!this.frame) return;
    const w = this.worldOffsetOfLocal(_t);
    this.frame.upos(this.pos).add(w.x, w.y, w.z);
  }
  // направление «вверх» (радиальное) в осях системы отсчёта
  radialUp(out) {
    const l = Math.hypot(this.local.x, this.local.y, this.local.z) || 1;
    return out.set(this.local.x / l, this.local.y / l, this.local.z / l);
  }
  // ----- управление
  look(dx, dy) {
    if (this.auto && this.auto.phase !== 'done') this.cancelAuto();
    const lock = this.frame && this.horizonLock;
    if (lock) {
      const up = this.radialUp(_v);
      _q.setFromAxisAngle(up, -dx);
      this.q.premultiply(_q);
      // ограничение наклона
      const f = _v2.copy(Zm).applyQuaternion(this.q);
      const pitchNow = Math.asin(Math.max(-1, Math.min(1, f.dot(up))));
      let np = pitchNow - dy;
      np = Math.max(-1.5, Math.min(1.5, np));
      _q.setFromAxisAngle(X, np - pitchNow);
      this.q.multiply(_q);
    } else {
      _q.setFromAxisAngle(Y, -dx); this.q.multiply(_q);
      _q.setFromAxisAngle(X, -dy); this.q.multiply(_q);
    }
    this.q.normalize();
  }
  roll(a) { _q.setFromAxisAngle(Zm, a); this.q.multiply(_q); }
  // move: x — вбок, y — вверх, z — вперёд (−1..1), dt — секунды
  move(mx, my, mz, dt) {
    if (!mx && !my && !mz) return;
    if (this.auto && this.auto.phase !== 'done') this.cancelAuto();
    const v = this.effSpeed() * dt;
    if (this.landed) {
      // ходьба по поверхности
      const up = this.radialUp(_v);
      const f = _v2.copy(Zm).applyQuaternion(this.q); f.addScaledVector(up, -f.dot(up)).normalize();
      const r = _v3.crossVectors(f, up).normalize();
      const sp = Math.min(this.userSpeed, 30) * dt;
      this.local.x += (f.x * mz + r.x * mx) * sp; this.local.y += (f.y * mz + r.y * mx) * sp; this.local.z += (f.z * mz + r.z * mx) * sp;
      if (my > 0.3) this.takeoff();
      return;
    }
    _v.set(mx, my, -mz).applyQuaternion(this.q).multiplyScalar(v);
    if (this.frame) { this.local.x += _v.x; this.local.y += _v.y; this.local.z += _v.z; }
    else this.pos.add(_v.x, _v.y, _v.z);
  }
  effSpeed() {
    let v = this.userSpeed;
    if (this.limiter && isFinite(this.alt)) v = Math.min(v, Math.max(2, this.alt * 1.2));
    return v;
  }
  takeoff() {
    if (!this.landed) return;
    this.landed = false;
    const up = this.radialUp(_v);
    const k = 5;
    this.local.x += up.x * k; this.local.y += up.y * k; this.local.z += up.z * k;
    this.emit({ type: 'toast', text: 'Взлёт' });
  }
  // ----- автополёт
  flyTo(target) {
    // target: {getUPos(): UPos, radius, body?, arrive (м), name}
    this.landed = false;
    const tp = target.getUPos();
    const d0 = Math.max(1, this.pos.distTo(tp) - target.radius);
    const arrive = Math.max(1, target.arrive ?? target.radius * 2.5);
    const d1 = Math.min(arrive, d0);
    const T = Math.min(14, Math.max(2.5, 1.8 + 0.45 * Math.log(Math.max(1, d0 / Math.max(d1, 1)))));
    this._qWorld(this.qW);
    if (this.frame) this.detach();
    const dir = this.pos.sub(tp, {});
    const l = Math.hypot(dir.x, dir.y, dir.z) || 1;
    this.auto = { target, phase: 'turn', t: 0, T, d0, d1, dir: { x: dir.x / l, y: dir.y / l, z: dir.z / l }, q0: this.qW.clone() };
    this.emit({ type: 'toast', text: `Автополёт: ${target.name}` });
  }
  cancelAuto() {
    if (!this.auto) return;
    this.auto = null;
    this.emit({ type: 'toast', text: 'Автополёт отменён' });
  }
  _stepAuto(dt) {
    const a = this.auto;
    const tp = a.target.getUPos();
    // направление на цель из текущей точки
    const toT = tp.sub(this.pos, {});
    const dl = Math.hypot(toT.x, toT.y, toT.z) || 1;
    _v.set(toT.x / dl, toT.y / dl, toT.z / dl);
    _m.lookAt(new THREE.Vector3(0, 0, 0), _v, _v2.set(0, 1, 0).applyQuaternion(this.q));
    _q2.setFromRotationMatrix(_m);
    if (a.phase === 'turn') {
      a.t += dt;
      const s = Math.min(1, a.t / 0.9);
      this.q.slerpQuaternions(a.q0, _q2, s * s * (3 - 2 * s));
      if (s >= 1) { a.phase = 'fly'; a.t = 0; }
      return;
    }
    if (a.phase === 'fly') {
      a.t += dt;
      let s = Math.min(1, a.t / a.T);
      s = s * s * (3 - 2 * s);
      const d = Math.exp(Math.log(a.d0) * (1 - s) + Math.log(a.d1) * s);
      const R = a.target.radius;
      this.pos.copy(tp).add(a.dir.x * (d + R), a.dir.y * (d + R), a.dir.z * (d + R));
      this.q.slerp(_q2, Math.min(1, dt * 4));
      if (a.t >= a.T) {
        a.phase = 'done';
        this.auto = null;
        if (a.target.body) this.attach(a.target.body, false);
        this.emit({ type: 'arrive', target: a.target });
      }
    }
  }
  _level(dt) {
    const up = this.radialUp(_v);
    const f = _v2.copy(Zm).applyQuaternion(this.q);
    const r = _v3.crossVectors(f, up);
    const rl = r.length();
    if (rl < 0.05) return;
    r.multiplyScalar(1 / rl);
    const u = new THREE.Vector3().crossVectors(r, f).normalize();
    _m.makeBasis(r, u, f.clone().negate());
    _q2.setFromRotationMatrix(_m);
    this.q.slerp(_q2, Math.min(1, dt * 2.5));
    this.q.normalize();
  }
  // ----- кадр
  // sys — текущая система (для привязки), dt — сек
  update(sys, dt) {
    this.prev.copy(this.pos);
    if (this.auto) {
      if (this.frame) this.detach();
      this._stepAuto(dt);
    }
    // привязка к телам
    if (!this.auto && sys) this._frames(sys);
    if (this.frame) {
      this._surface();
      this._updatePos();
    }
    // у поверхности: плавно выравниваем горизонт (убираем крен)
    if (this.frame && this.horizonLock && !this.auto) this._level(dt);
    this._qWorld(this.qW);
    // ближайшая поверхность в системе
    this._nearest(sys);
    // скорость относительно тела, к которому привязана камера (иначе — относительно звезды системы)
    if (this.frame && this._pf === this.frame && this._pc === this.corot) {
      const l = this.local, p = this._pl;
      this.vel = dt > 0 ? Math.hypot(l.x - p.x, l.y - p.y, l.z - p.z) / dt : 0;
    } else if (!this.frame && sys && this._pf === null) {
      this.vel = dt > 0 ? this.pos.distTo(this.prev) / dt : 0;
    } else this.vel = this.vel || 0;
    this._pf = this.frame; this._pc = this.corot;
    this._pl = this._pl || { x: 0, y: 0, z: 0 };
    this._pl.x = this.local.x; this._pl.y = this.local.y; this._pl.z = this.local.z;
    if (!this.frame && !sys) this.vel = dt > 0 ? this.pos.distTo(this.prev) / dt : 0;
  }
  _frames(sys) {
    // проверяем, не покинули ли зону влияния
    if (this.frame && this.frame.system !== sys) { this.detach(); }
    if (this.frame) {
      const d = Math.hypot(this.local.x, this.local.y, this.local.z);
      if (d > this.frame.influence() * 1.3) {
        const par = this.frame.parent;
        this.detach();
        this.landed = false;
        if (par && par.kind !== 'star' && this.pos.distTo(par.upos(new UPos())) < par.influence()) this.attach(par, false);
      }
    }
    // захват ближайшим телом
    let best = null, bestS = Infinity;
    for (const b of sys.bodies) {
      if (b === this.frame) continue;
      if (b.isStarLike() && b === sys.root) continue;
      const d = this.pos.distTo(b.upos(_bu));
      const inf = b.influence();
      if (d < inf && d / inf < bestS) { bestS = d / inf; best = b; }
    }
    if (best && (!this.frame || best.parent === this.frame)) this.attach(best, false);
    // совместное вращение у поверхности
    if (this.frame && this.frame.surf && this.frame.surf.kind === 'terrain') {
      const d = Math.hypot(this.local.x, this.local.y, this.local.z);
      const R = this.frame.radius;
      const near = d < R * 1.12 + 2e4;
      if (near !== this.corot) this.setCorot(near);
      this.horizonLock = d < R * 1.05 + 5e4;
    } else this.horizonLock = false;
  }
  _surface() {
    const b = this.frame;
    if (!b || !b.surf) return;
    const d = Math.hypot(this.local.x, this.local.y, this.local.z);
    let surfR = b.radius;
    if (b.surf.kind === 'terrain' && this.corot && this.surfaceFn) {
      const h = this.surfaceFn(b, this.local);
      if (h != null) surfR = b.radius + h;
    } else if (b.surf.kind === 'gas') surfR = b.radius * 0.985;
    const minR = surfR + (b.surf.kind === 'terrain' ? this.eye : 0);
    if (this.landed) {
      const k = minR / d;
      this.local.x *= k; this.local.y *= k; this.local.z *= k;
      this.alt = this.eye;
      return;
    }
    if (d < minR) {
      const k = minR / d;
      this.local.x *= k; this.local.y *= k; this.local.z *= k;
      if (b.surf.kind === 'terrain' && this.corot) {
        this.landed = true;
        this.emit({ type: 'landed', body: b });
      } else if (b.surf.kind === 'gas') this.emit({ type: 'toast', text: 'Посадка невозможна: у газового гиганта нет твёрдой поверхности', once: 'gas' });
    }
  }
  _nearest(sys) {
    this.alt = Infinity; this.nearBody = null;
    if (!sys) return;
    for (const b of sys.bodies) {
      let d;
      if (b === this.frame) d = Math.hypot(this.local.x, this.local.y, this.local.z);
      else d = this.pos.distTo(b.upos(_bu));
      let a = d - b.radius;
      if (b === this.frame && this.landed) a = this.eye;
      if (a < this.alt) { this.alt = a; this.nearBody = b; }
    }
    if (this.frame && this.frame.surf && this.frame.surf.kind === 'terrain' && this.surfaceFn && this.corot) {
      const h = this.surfaceFn(this.frame, this.local);
      if (h != null) this.alt = Math.min(this.alt, Math.hypot(this.local.x, this.local.y, this.local.z) - this.frame.radius - h);
    }
  }
  // сохранить/восстановить
  serialize() {
    this._updatePos();
    return { pos: this.pos.toJSON(), q: this.qW.toArray(), speed: this.userSpeed, frame: this.frame ? this.frame.id : null };
  }
}
const _bu = new UPos();
