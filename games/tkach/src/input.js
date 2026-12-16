import * as THREE from 'three';

// Unified input: keyboard+mouse, touch (virtual stick + buttons + drag-look), gamepad.
export class Input {
  constructor(canvas, touchUI) {
    this.keys = {};
    this.mouseDX = 0; this.mouseDY = 0;
    this.mouseBtn = [false, false, false];
    this.pressed = new Set();
    this.locked = false;
    this.canvas = canvas;
    this.touch = { stick: null, look: null, sx: 0, sy: 0, btn: {} };
    this.lastLook = 0;
    this.sens = 1;
    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys[e.code] = true; this.pressed.add(e.code);
      if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault();
    });
    addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    addEventListener('blur', () => { this.keys = {}; this.mouseBtn = [false, false, false]; });
    canvas.addEventListener('mousedown', (e) => {
      this.mouseBtn[e.button] = true; this.pressed.add('M' + e.button);
      if (!this.locked && !this.isTouch) { try { const p = canvas.requestPointerLock?.(); p?.catch?.(() => {}); } catch {} }
    });
    addEventListener('mouseup', (e) => { this.mouseBtn[e.button] = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === canvas; });
    addEventListener('mousemove', (e) => {
      if (this.locked || this.mouseBtn[2] || this.mouseBtn[0] && !this.locked && false) { this.mouseDX += e.movementX; this.mouseDY += e.movementY; this.lastLook = performance.now(); }
      else if (!this.locked && !this.isTouch && e.buttons) { this.mouseDX += e.movementX; this.mouseDY += e.movementY; this.lastLook = performance.now(); }
    });
    this.isTouch = false;
    if (touchUI) this._touch(touchUI);
  }

  _touch(ui) {
    const T = this.touch;
    const stickEl = ui.stick, knob = ui.knob;
    const zone = ui.zone;
    const onStart = (e) => {
      this.isTouch = true;
      for (const t of e.changedTouches) {
        const el = document.elementFromPoint(t.clientX, t.clientY);
        const btn = el?.closest?.('[data-btn]');
        if (btn) { const k = btn.dataset.btn; T.btn[k] = t.identifier; this.pressed.add('T' + k); btn.classList.add('on'); continue; }
        if (t.clientX < innerWidth * 0.45 && !T.stick) {
          T.stick = { id: t.identifier, x0: t.clientX, y0: t.clientY, x: 0, y: 0 };
          stickEl.style.left = t.clientX + 'px'; stickEl.style.top = t.clientY + 'px'; stickEl.classList.add('on');
        } else if (!T.look) {
          T.look = { id: t.identifier, x: t.clientX, y: t.clientY };
        }
      }
      e.preventDefault();
    };
    const onMove = (e) => {
      for (const t of e.changedTouches) {
        if (T.stick && t.identifier === T.stick.id) {
          let dx = t.clientX - T.stick.x0, dy = t.clientY - T.stick.y0;
          const l = Math.hypot(dx, dy), R = 55;
          if (l > R) { dx *= R / l; dy *= R / l; }
          T.stick.x = dx / R; T.stick.y = dy / R;
          knob.style.transform = `translate(${dx}px,${dy}px)`;
        } else if (T.look && t.identifier === T.look.id) {
          this.mouseDX += (t.clientX - T.look.x) * 1.6; this.mouseDY += (t.clientY - T.look.y) * 1.6;
          T.look.x = t.clientX; T.look.y = t.clientY;
          this.lastLook = performance.now();
        }
      }
      e.preventDefault();
    };
    const onEnd = (e) => {
      for (const t of e.changedTouches) {
        if (T.stick && t.identifier === T.stick.id) { T.stick = null; stickEl.classList.remove('on'); knob.style.transform = ''; }
        if (T.look && t.identifier === T.look.id) T.look = null;
        for (const k in T.btn) if (T.btn[k] === t.identifier) { delete T.btn[k]; ui.root.querySelector(`[data-btn="${k}"]`)?.classList.remove('on'); }
      }
    };
    zone.addEventListener('touchstart', onStart, { passive: false });
    zone.addEventListener('touchmove', onMove, { passive: false });
    zone.addEventListener('touchend', onEnd);
    zone.addEventListener('touchcancel', onEnd);
  }

  // read and clear per-frame state; returns logical controls
  poll(camYaw) {
    const k = this.keys, T = this.touch;
    let mx = 0, my = 0;
    if (k.KeyW || k.ArrowUp) my += 1;
    if (k.KeyS || k.ArrowDown) my -= 1;
    if (k.KeyA || k.ArrowLeft) mx -= 1;
    if (k.KeyD || k.ArrowRight) mx += 1;
    if (T.stick) { mx += T.stick.x; my -= T.stick.y; }
    let lookX = this.mouseDX * 0.0026 * this.sens, lookY = this.mouseDY * 0.0022 * this.sens;
    this.mouseDX = this.mouseDY = 0;
    const P = this.pressed;
    let swing = !!(this.mouseBtn[0] || k.ShiftLeft || k.ShiftRight || T.btn.web !== undefined);
    let jump = P.has('Space') || P.has('Tweb_jump') || P.has('Tjump');
    let jumpHeld = !!(k.Space || T.btn.jump !== undefined);
    let zip = P.has('KeyE') || P.has('M2') || P.has('Tzip');
    let strike = P.has('KeyF') || P.has('Tstrike');
    let dive = !!(k.KeyC || k.ControlLeft || T.btn.dive !== undefined);
    let sprint = false;
    const menu = P.has('Escape') || P.has('KeyP');
    const tod = P.has('KeyT');
    const mute = P.has('KeyM');
    // gamepad
    const gp = navigator.getGamepads ? [...navigator.getGamepads()].find((g) => g && g.connected) : null;
    if (gp) {
      const dz = (v) => (Math.abs(v) < 0.15 ? 0 : v);
      mx += dz(gp.axes[0]); my -= dz(gp.axes[1]);
      const rx = dz(gp.axes[2] || 0), ry = dz(gp.axes[3] || 0);
      if (rx || ry) { lookX += rx * 0.05; lookY += ry * 0.04; this.lastLook = performance.now(); }
      const b = (i) => gp.buttons[i]?.pressed;
      const prev = this._gp || [];
      const edge = (i) => b(i) && !prev[i];
      swing = swing || b(7) || b(5);
      jump = jump || edge(0); jumpHeld = jumpHeld || b(0);
      zip = zip || edge(2) || edge(4);
      strike = strike || edge(3);
      dive = dive || b(1) || b(6);
      this._gp = gp.buttons.map((x) => x.pressed);
    }
    P.clear();
    const len = Math.min(1, Math.hypot(mx, my));
    const cy = Math.cos(camYaw), sy = Math.sin(camYaw);
    // camera forward (flat) = (sin yaw, 0, cos yaw)... we use yaw where fwd = (-sin, 0, -cos)
    const fx = -sy, fz = -cy, rx = cy, rz = -sy;
    const dir = new THREE.Vector3(fx * my + rx * mx, 0, fz * my + rz * mx);
    if (dir.lengthSq() > 1e-6) dir.normalize();
    return { moveDir: dir, moveLen: len, lookX, lookY, swing, jump, jumpHeld, zip, strike, dive, sprint, menu, tod, mute, camFwdFlat: new THREE.Vector3(fx, 0, fz) };
  }
}
