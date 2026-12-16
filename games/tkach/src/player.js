import * as THREE from 'three';
import { clamp, lerp, UP } from './util.js';
import { BOUNDS, WATER_X0, FAR_X0 } from './city.js';

// Player physics. `pos` is the hip centre; feet are FEET below it.
export const FEET = 0.98;
const HW = 0.32, HEAD = 0.85; // collision half-width, head above hips
const G = 25;

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _d = new THREE.Vector3();
const _near = [];

export class Player {
  constructor(city, events) {
    this.city = city;
    this.ev = events; // callbacks: onLand, onWebFire, onWebRelease, onWater, onWallStart, onJump
    this.pos = new THREE.Vector3(0, 60, 0);
    this.vel = new THREE.Vector3();
    this.state = 'air';
    this.facing = new THREE.Vector3(0, 0, 1);
    this.anchor = new THREE.Vector3(); // where the silk sticks (visual)
    this.pivot = new THREE.Vector3(); // swing pivot used by the physics
    this._head = new THREE.Vector3(0, 0, 1);
    this.ropeLen = 0;
    this.webSide = 'R';
    this.webT = 0;
    this.webCooldown = 0;
    this.wallN = new THREE.Vector3();
    this.wallBox = null;
    this.wallSpeed = 0;
    this.wallT = 0;
    this.zipTarget = new THREE.Vector3();
    this.zipRoof = false;
    this.zipT = 0;
    this.strikeTarget = null;
    this.landT = 0;
    this.airT = 0;
    this.coyote = 0;
    this.swingPhase = 0;
    this.dive = false;
    this.hSpeed = 0;
    this.groundBox = null;
    this.noAnchorT = 0;
    this.lastWebDir = 1;
    this.chain = 0; // swings without touching ground
    this.wantSwing = false;
  }

  spawn(p) {
    this.pos.copy(p);
    this.vel.set(0, 0, 0);
    this.state = 'air';
  }

  get speed() { return this.vel.length(); }

  // ---------------------------------------------------------------- input-driven actions
  tryJump(inp) {
    if (this.state === 'ground' || this.coyote > 0) {
      const charge = 1;
      this.vel.y = 13.5 * charge;
      this.vel.addScaledVector(inp.moveDir, 3);
      this.state = 'air';
      this.coyote = 0;
      this.ev.onJump?.('ground');
      return true;
    }
    if (this.state === 'wall') {
      this.vel.copy(this.wallN).multiplyScalar(13).addScaledVector(UP, 12).addScaledVector(inp.moveDir, 6);
      this.state = 'air';
      this.wallT = 0.25;
      this.ev.onJump?.('wall');
      return true;
    }
    if (this.state === 'swing') {
      // web jump: release with a big boost and a flip
      const v = this.vel;
      const hs = Math.hypot(v.x, v.z);
      _v.set(v.x, 0, v.z).normalize();
      if (hs < 1) _v.copy(inp.camFwdFlat);
      v.y = Math.max(v.y, 0) + 13;
      v.addScaledVector(_v, 6);
      this.releaseWeb(false);
      this.ev.onJump?.('web');
      return true;
    }
    if (this.state === 'perch') {
      this.vel.set(0, 14, 0).addScaledVector(inp.moveDir, 6);
      this.state = 'air';
      return true;
    }
    return false;
  }

  findAnchor(inp) {
    const city = this.city, p = this.pos;
    // desired horizontal heading: stick direction (camera relative) else velocity else camera
    const hv = _v.set(this.vel.x, 0, this.vel.z);
    const hs = hv.length();
    const head = _v2;
    if (inp.moveLen > 0.2) head.copy(inp.moveDir);
    else if (hs > 4) head.copy(hv).divideScalar(hs);
    else head.copy(inp.camFwdFlat);
    if (hs > 6 && inp.moveLen > 0.2) head.lerp(hv.divideScalar(hs), 0.25).normalize();
    this._head.copy(head);
    let best = null, bestScore = -1e9;
    const right = _v3.set(-head.z, 0, head.x); // perpendicular
    const elevs = [0.45, 0.75, 0.95, 1.15, 1.35];
    const yaws = [0.15, 0.4, 0.65, 0.9];
    for (const side of [1, -1]) {
      for (const el of elevs) {
        for (const yw of yaws) {
          const cy = Math.cos(yw), sy = Math.sin(yw) * side;
          const ce = Math.cos(el), se = Math.sin(el);
          _d.set((head.x * cy + right.x * sy) * ce, se, (head.z * cy + right.z * sy) * ce).normalize();
          const hit = city.raycast(p, _d, 95, (b) => b.anchor);
          if (!hit) continue;
          const a = hit.p;
          const dy = a.y - p.y, dist = hit.t;
          if (dy < (this.vel.y < -3 ? 3 : 5)) continue;
          const fwd = ((a.x - p.x) * head.x + (a.z - p.z) * head.z) / Math.max(1, Math.hypot(a.x - p.x, a.z - p.z));
          let s = fwd * 2.2;
          s -= Math.abs(dist - 38) / 30;
          s -= Math.abs(dy - 24) / 40;
          if (hit.n.y < -0.5) s -= 0.4; // ceiling
          if (side === this.lastWebDir) s -= 0.12; // alternate hands
          // ground clearance at the bottom of the arc
          const gy = Math.max(0, city.groundY(p.x, p.z));
          if (a.y - dist < gy + 1.5 && p.y - FEET < gy + 3) s -= 0.6;
          if (s > bestScore) { bestScore = s; best = { p: a.clone().addScaledVector(hit.n, 0.05), n: hit.n.clone(), side }; }
        }
      }
    }
    return best;
  }

  fireWeb(inp) {
    if (this.webCooldown > 0) return false;
    if (this.state === 'ground' && this.pos.y - FEET > 30) {
      // on a roof: step off first is handled by jump; still allow swinging if anchor exists
    }
    let a = this.findAnchor(inp);
    if (!a) {
      // easy mode: no building in reach — the silk catches the sky ahead
      if (this.pos.y - FEET < 2 && this.state === 'ground') { this.noAnchorT = 1.2; return false; }
      const H = this._head;
      const side = this.lastWebDir * -1;
      a = { p: new THREE.Vector3(this.pos.x + H.x * 26 - H.z * side * 8, this.pos.y + 30, this.pos.z + H.z * 26 + H.x * side * 8), n: new THREE.Vector3(0, -1, 0), side, sky: true };
    }
    this.anchor.copy(a.p);
    this.webSide = a.side > 0 ? 'L' : 'R';
    // pick hand on the anchor side relative to facing
    const f = this.facing;
    const rx = -f.z, rz = f.x; // right-hand vector (character right = -X local)
    const sideDot = (a.p.x - this.pos.x) * rx + (a.p.z - this.pos.z) * rz;
    this.webSide = sideDot > 0 ? 'R' : 'L';
    this.lastWebDir = a.side;
    // Swing pivot: the real anchor's offset is turned partly toward the travel
    // heading so the swing plane follows the hero's path (keeps the flow while
    // the silk still visibly sticks to the building).
    const H = this._head, P = this.pos;
    const dx = a.p.x - P.x, dz = a.p.z - P.z;
    const dh = Math.hypot(dx, dz);
    const fwd = dx * H.x + dz * H.z;
    const sx = dx - H.x * fwd, sz = dz - H.z * fwd;
    const f2 = Math.max(fwd, dh * 0.7);
    this.pivot.set(P.x + H.x * f2 + sx * 0.4, a.p.y, P.z + H.z * f2 + sz * 0.4);
    let L = this.pos.distanceTo(this.pivot);
    // keep the bottom of the arc off the street
    const gy = Math.max(0, this.city.groundY(this.pos.x, this.pos.z));
    const maxL = this.pivot.y - (gy + FEET + 1.2);
    if (L > maxL) L = Math.max(4, maxL);
    this.ropeLen = L * 0.97;
    if (this.state === 'ground') { this.vel.y = Math.max(this.vel.y, 9); this.pos.y += 0.3; }
    this.state = 'swing';
    this.webT = 0;
    this.chain++;
    this.ev.onWebFire?.(this);
    return true;
  }

  releaseWeb(boost = true) {
    if (this.state !== 'swing') return;
    if (boost) {
      const v = this.vel;
      const hs = Math.hypot(v.x, v.z);
      if (v.y > -6 && hs > 4) {
        v.y += v.y > 14 ? 1 : 4.5;
        v.x += (v.x / hs) * 3.5; v.z += (v.z / hs) * 3.5;
      }
    }
    this.state = 'air';
    this.airT = 0;
    this.webCooldown = 0.12;
    this.ev.onWebRelease?.(this);
  }

  startZip(target, roof) {
    this.zipTarget.copy(target);
    this.zipRoof = roof;
    this.zipT = 0;
    if (this.state === 'swing') this.ev.onWebRelease?.(this);
    this.state = 'zip';
    this.ev.onZip?.(this);
  }

  startStrike(target) {
    this.strikeTarget = target;
    this.zipT = 0;
    if (this.state === 'swing') this.ev.onWebRelease?.(this);
    this.state = 'strike';
  }

  // ---------------------------------------------------------------- simulation step
  step(h, inp) {
    const v = this.vel, p = this.pos;
    this.webCooldown -= h;
    this.coyote -= h;
    this.landT = Math.max(0, this.landT - h * 2.2);
    this.noAnchorT -= h;
    this.wallT -= h;
    this.dive = false;
    const prev = _prevPos.copy(p);
    const st = this.state;

    if (st === 'ground') {
      this.chain = 0;
      const maxS = inp.sprint ? 18 : 14;
      const tx = inp.moveDir.x * maxS * inp.moveLen, tz = inp.moveDir.z * maxS * inp.moveLen;
      const acc = inp.moveLen > 0.1 ? 70 : 45;
      const dx = tx - v.x, dz = tz - v.z;
      const dl = Math.hypot(dx, dz), mx = acc * h;
      if (dl > mx) { v.x += (dx / dl) * mx; v.z += (dz / dl) * mx; } else { v.x = tx; v.z = tz; }
      v.y -= G * h;
    } else if (st === 'air') {
      const dive = inp.dive && v.y < 4;
      this.dive = dive;
      const g = dive ? G * 1.8 : G;
      v.y -= g * h;
      // air control
      const ac = dive ? 5 : 16;
      v.x += inp.moveDir.x * inp.moveLen * ac * h;
      v.z += inp.moveDir.z * inp.moveLen * ac * h;
      if (dive) { // steer the dive towards the view direction a bit
        const hs = Math.hypot(v.x, v.z);
        v.x = lerp(v.x, inp.camFwdFlat.x * hs, h * 0.8);
        v.z = lerp(v.z, inp.camFwdFlat.z * hs, h * 0.8);
      }
      const sp = v.length();
      const drag = (dive ? 0.0008 : 0.0016) * sp;
      v.multiplyScalar(Math.max(0, 1 - drag * h));
      this.airT += h;
    } else if (st === 'swing') {
      this.webT += h;
      v.y -= G * h;
      // pumping / steering: tangential force along stick and towards the arc
      _d.subVectors(this.pivot, p);
      const dist = _d.length();
      _d.divideScalar(dist);
      _v.copy(inp.moveDir).multiplyScalar(inp.moveLen * 22);
      _v.addScaledVector(_d, -_v.dot(_d)); // tangential only
      v.addScaledVector(_v, h);
      // extra pull at the bottom of the swing feels great: add along velocity
      const below = clamp((this.pivot.y - p.y) / Math.max(dist, 1), 0, 1);
      const sp = v.length();
      if (sp > 1 && sp < 70) v.addScaledVector(v, (below * 5 * h) / sp);
      // reel in slowly so arcs rise
      this.ropeLen = Math.max(6, this.ropeLen - h * (2 + inp.moveLen * 1.5));
      const drag = 0.0012 * sp;
      v.multiplyScalar(Math.max(0, 1 - drag * h));
      this.swingPhase = lerp(this.swingPhase, clamp(v.y / 20, -1, 1), h * 6);
    } else if (st === 'wall') {
      // run along the wall surface following the stick (projected onto the wall)
      const n = this.wallN;
      const up = UP;
      // tangent "right" on the wall
      const rt = _v.set(-n.z, 0, n.x);
      // stick forward means "up the wall" when facing the wall; we map: camera-relative move into wall plane
      const fwdInto = -(inp.moveDir.x * n.x + inp.moveDir.z * n.z); // >0 when pushing into wall
      const side = inp.moveDir.x * rt.x + inp.moveDir.z * rt.z;
      const climb = inp.moveLen > 0.1 ? Math.max(0.35, fwdInto) : 0;
      const spd = 15;
      const ty = (climb * spd + (inp.moveLen < 0.1 ? -0.5 : 0)) * 1;
      const ts = side * spd * inp.moveLen;
      v.y = lerp(v.y, ty, h * 10);
      const vs = v.x * rt.x + v.z * rt.z;
      const ns = lerp(vs, ts, h * 8);
      v.x = rt.x * ns - n.x * 2; v.z = rt.z * ns - n.z * 2; // slight push into the wall to stay attached
      this.wallSpeed = Math.hypot(ns, v.y);
      if (inp.moveLen < 0.1) {
        // cling: slow slide down
        v.y = lerp(v.y, -1.5, h * 4);
      }
    } else if (st === 'zip' || st === 'strike') {
      this.zipT += h;
      const tgt = st === 'zip' ? this.zipTarget : this.strikeTarget.pos;
      _d.subVectors(tgt, p);
      const dist = _d.length();
      _d.divideScalar(dist || 1);
      const spd = st === 'zip' ? 58 : 72;
      v.lerp(_d.multiplyScalar(spd), Math.min(1, h * 14));
      if (dist < 2.2 || this.zipT > 3) {
        if (st === 'zip') {
          if (this.zipRoof) {
            v.multiplyScalar(0.25); v.y = 11;
            this.ev.onPointLaunch?.(this);
          }
          this.state = 'air';
          this.ev.onWebRelease?.(this);
        } else {
          this.ev.onStrikeHit?.(this.strikeTarget);
          v.set(v.x * -0.15, 14, v.z * -0.15);
          this.state = 'air';
          this.ev.onWebRelease?.(this);
          this.strikeTarget = null;
        }
      }
    } else if (st === 'perch') {
      v.set(0, 0, 0);
    }

    const sp = v.length();
    if (sp > 95) v.multiplyScalar(95 / sp);
    p.addScaledVector(v, h);

    // rope constraint (inextensible web)
    if (this.state === 'swing') {
      _d.subVectors(p, this.pivot);
      const dist = _d.length();
      if (dist > this.ropeLen) {
        _d.divideScalar(dist);
        p.copy(this.pivot).addScaledVector(_d, this.ropeLen);
        const vr = v.dot(_d);
        if (vr > 0) v.addScaledVector(_d, -vr);
      }
      // auto release when we swing past and above the anchor, or the web gets very short
      const above = p.y > this.pivot.y - 2.5;
      const hs = Math.hypot(v.x, v.z);
      const past = ((p.x - this.pivot.x) * v.x + (p.z - this.pivot.z) * v.z) > 0;
      if ((above && past) || this.webT > 4.5) {
        this.releaseWeb(true);
        if (inp.swing) this.webCooldown = 0.18;
      }
    }

    this._collide(prev, inp);

    // world bounds
    if (p.x < BOUNDS.x0) { p.x = BOUNDS.x0; v.x = Math.abs(v.x) * 0.5; }
    if (p.x > BOUNDS.x1) { p.x = BOUNDS.x1; v.x = -Math.abs(v.x) * 0.5; }
    if (p.z < BOUNDS.z0) { p.z = BOUNDS.z0; v.z = Math.abs(v.z) * 0.5; }
    if (p.z > BOUNDS.z1) { p.z = BOUNDS.z1; v.z = -Math.abs(v.z) * 0.5; }
    if (p.y > 600) { p.y = 600; v.y = Math.min(v.y, 0); }

    // water
    if (p.y - FEET < -1.5 && p.x > WATER_X0 && p.x < FAR_X0) this.ev.onWater?.(this);

    // facing
    const hs = Math.hypot(v.x, v.z);
    this.hSpeed = this.state === 'ground' ? hs : hs;
    if (this.state === 'wall') {
      this.facing.copy(this.wallN).negate();
    } else if (hs > 0.8) {
      _v.set(v.x / hs, 0, v.z / hs);
      this.facing.lerp(_v, Math.min(1, h * (this.state === 'ground' ? 14 : 6))).normalize();
    }
  }

  _collide(prev, inp) {
    const p = this.pos, v = this.vel, city = this.city;
    const near = city.query(p.x - 3, p.z - 3, p.x + 3, p.z + 3, _near);
    let grounded = false, wallHit = null;
    for (let pass = 0; pass < 2; pass++) {
      for (const b of near) {
        if (!b.solid) continue;
        const px0 = p.x - HW, px1 = p.x + HW, pz0 = p.z - HW, pz1 = p.z + HW;
        const py0 = p.y - FEET, py1 = p.y + HEAD;
        if (px1 <= b.x0 || px0 >= b.x1 || pz1 <= b.z0 || pz0 >= b.z1 || py1 <= b.y0 || py0 >= b.y1) continue;
        const prevFeet = prev.y - FEET;
        // landed on top
        if (prevFeet >= b.y1 - 0.35 - Math.max(0, -v.y) * 0.02 || (b.y1 - py0 < 0.65 && v.y <= 2)) {
          p.y = b.y1 + FEET;
          if (v.y < 0) { this._landed(v.y); v.y = 0; }
          grounded = true;
          this.groundBox = b;
          continue;
        }
        // hit underside
        if (prev.y + HEAD <= b.y0 + 0.05) {
          p.y = b.y0 - HEAD - 0.01;
          if (v.y > 0) v.y = 0;
          continue;
        }
        // side: choose min penetration in x/z
        const ox = Math.min(px1 - b.x0, b.x1 - px0), oz = Math.min(pz1 - b.z0, b.z1 - pz0);
        const n = _v.set(0, 0, 0);
        if (ox < oz) {
          const s = (px1 - b.x0) < (b.x1 - px0) ? -1 : 1;
          p.x += s * ox; n.x = s;
        } else {
          const s = (pz1 - b.z0) < (b.z1 - pz0) ? -1 : 1;
          p.z += s * oz; n.z = s;
        }
        const vn = v.dot(n);
        if (vn < 0) {
          wallHit = { n: n.clone(), b, vn };
          v.addScaledVector(n, -vn);
        }
      }
    }
    // street / sidewalk
    const gy = city.groundY(p.x, p.z);
    if (p.y - FEET <= gy) {
      p.y = gy + FEET;
      if (v.y < 0) { this._landed(v.y); v.y = 0; }
      grounded = true;
      this.groundBox = null;
    }

    const st = this.state;
    const pushIn = wallHit && st === 'ground' && inp.moveLen > 0.5 && (inp.moveDir.x * wallHit.n.x + inp.moveDir.z * wallHit.n.z) < -0.6;
    if (wallHit && (st === 'air' || st === 'swing' || st === 'zip' || pushIn) && this.wallT <= 0) {
      const big = wallHit.b.y1 - wallHit.b.y0 > 3 && wallHit.b.kind !== 'cable';
      if (big && (p.y - FEET) < wallHit.b.y1 - 1.2) {
        if (st === 'swing' || st === 'zip') this.ev.onWebRelease?.(this);
        this.state = 'wall';
        this.wallN.copy(wallHit.n);
        this.wallBox = wallHit.b;
        // convert impact speed into climbing speed
        const keep = Math.hypot(v.x, v.z) * 0.5;
        v.y = Math.max(v.y, Math.min(keep, 20), pushIn ? 8 : 0);
        if (pushIn) p.y += 0.05;
        this.ev.onWallStart?.(this, -wallHit.vn);
        return;
      }
    }
    if (wallHit && this.state === 'zip') {
      // blocked by a small obstacle on the way: hop over it
      this.state = 'air';
      v.y = Math.max(v.y, 11);
      this.ev.onWebRelease?.(this);
    }
    if (grounded && st !== 'wall') {
      if (st !== 'ground' && st !== 'perch') {
        if (st !== 'swing' || v.y <= 0.5) {
          if (st === 'swing' || st === 'zip' || st === 'strike') this.ev.onWebRelease?.(this);
          this.state = 'ground';
          this.ev.onGround?.(this);
        }
      }
      this.coyote = 0.12;
    } else if (st === 'ground') {
      this.state = 'air';
      this.airT = 0;
    }
    // wall run maintenance
    if (this.state === 'wall') {
      const b = this.wallBox, n = this.wallN;
      // stick to the wall face
      const fx = n.x > 0 ? b.x1 + HW : n.x < 0 ? b.x0 - HW : null;
      const fz = n.z > 0 ? b.z1 + HW : n.z < 0 ? b.z0 - HW : null;
      if (fx !== null) p.x = fx;
      if (fz !== null) p.z = fz;
      const onFace = n.x !== 0 ? (p.z > b.z0 - 0.2 && p.z < b.z1 + 0.2) : (p.x > b.x0 - 0.2 && p.x < b.x1 + 0.2);
      if (p.y - FEET > b.y1 - 0.6) {
        // vault over the ledge onto the roof
        v.set(-n.x * 6, 10, -n.z * 6);
        this.state = 'air';
        this.wallT = 0.35;
        this.ev.onVault?.(this);
      } else if (!onFace) {
        this.state = 'air';
        this.wallT = 0.3;
        v.addScaledVector(n, 3);
      } else if (grounded && v.y <= 0) {
        this.state = 'ground';
      }
    }
  }

  _landed(vy) {
    if (this.state === 'wall') return;
    const impact = -vy;
    if (impact > 14) this.landT = clamp((impact - 10) / 30, 0.25, 1);
    this.ev.onLand?.(this, impact);
  }
}

const _prevPos = new THREE.Vector3();
