// Управление: тач (взгляд, джойстик, щипок — скорость, тап — выбор), мышь и клавиатура
export class Input {
  constructor(canvas, joyEl, opts) {
    this.canvas = canvas;
    this.joy = { x: 0, y: 0, active: false, id: null };
    this.vert = 0;
    this.lookDX = 0; this.lookDY = 0;
    this.speedMul = 1;
    this.taps = [];
    this.keys = new Set();
    this.touches = new Map();
    this.pinch = null;
    this.opts = opts || {};
    this.sens = 0.0042;
    this._bindTouch();
    this._bindMouse();
    this._bindKeys();
    this._bindJoystick(joyEl);
  }
  _bindTouch() {
    const c = this.canvas;
    c.addEventListener('touchstart', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) this.touches.set(t.identifier, { x: t.clientX, y: t.clientY, x0: t.clientX, y0: t.clientY, t0: performance.now(), moved: 0 });
      if (this.touches.size === 2) {
        const [a, b] = [...this.touches.values()];
        this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) };
        for (const t of this.touches.values()) t.moved = 999; // не тап
      }
    }, { passive: false });
    c.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const s = this.touches.get(t.identifier);
        if (!s) continue;
        const dx = t.clientX - s.x, dy = t.clientY - s.y;
        s.moved += Math.abs(dx) + Math.abs(dy);
        s.x = t.clientX; s.y = t.clientY;
        if (this.touches.size === 1) { this.lookDX += dx * this.sens; this.lookDY += dy * this.sens; }
      }
      if (this.touches.size === 2 && this.pinch) {
        const [a, b] = [...this.touches.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.pinch.d > 10) this.speedMul *= Math.pow(d / this.pinch.d, 2.2);
        this.pinch.d = d;
      }
    }, { passive: false });
    const end = (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const s = this.touches.get(t.identifier);
        if (s && s.moved < 12 && performance.now() - s.t0 < 450 && this.touches.size === 1) this.taps.push({ x: t.clientX, y: t.clientY });
        this.touches.delete(t.identifier);
      }
      if (this.touches.size < 2) this.pinch = null;
    };
    c.addEventListener('touchend', end, { passive: false });
    c.addEventListener('touchcancel', end, { passive: false });
  }
  _bindMouse() {
    const c = this.canvas;
    let down = null;
    c.addEventListener('mousedown', (e) => { down = { x: e.clientX, y: e.clientY, moved: 0, t0: performance.now(), b: e.button }; });
    window.addEventListener('mousemove', (e) => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      down.moved += Math.abs(dx) + Math.abs(dy);
      down.x = e.clientX; down.y = e.clientY;
      this.lookDX += dx * this.sens * 0.8; this.lookDY += dy * this.sens * 0.8;
    });
    window.addEventListener('mouseup', (e) => {
      if (down && down.moved < 5 && performance.now() - down.t0 < 400) this.taps.push({ x: e.clientX, y: e.clientY });
      down = null;
    });
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.speedMul *= Math.pow(1.25, -Math.sign(e.deltaY)); }, { passive: false });
    c.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  _bindKeys() {
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      this.keys.add(e.code);
      if (e.code === 'Equal' || e.code === 'NumpadAdd') this.speedMul *= 3;
      if (e.code === 'Minus' || e.code === 'NumpadSubtract') this.speedMul /= 3;
      if (this.opts.onKey) this.opts.onKey(e);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }
  _bindJoystick(el) {
    if (!el) return;
    const knob = el.querySelector('.knob');
    const R = () => el.clientWidth / 2;
    const set = (cx, cy) => {
      const r = el.getBoundingClientRect();
      let x = (cx - (r.left + r.width / 2)) / R(), y = (cy - (r.top + r.height / 2)) / R();
      const l = Math.hypot(x, y);
      if (l > 1) { x /= l; y /= l; }
      this.joy.x = x; this.joy.y = -y;
      knob.style.transform = `translate(${x * R() * 0.6}px, ${y * R() * 0.6}px)`;
    };
    const reset = () => { this.joy.x = 0; this.joy.y = 0; this.joy.active = false; this.joy.id = null; knob.style.transform = ''; };
    el.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); const t = e.changedTouches[0]; this.joy.id = t.identifier; this.joy.active = true; set(t.clientX, t.clientY); }, { passive: false });
    el.addEventListener('touchmove', (e) => { e.preventDefault(); e.stopPropagation(); for (const t of e.changedTouches) if (t.identifier === this.joy.id) set(t.clientX, t.clientY); }, { passive: false });
    el.addEventListener('touchend', (e) => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === this.joy.id) reset(); }, { passive: false });
    el.addEventListener('touchcancel', reset);
    let md = false;
    el.addEventListener('mousedown', (e) => { md = true; e.stopPropagation(); set(e.clientX, e.clientY); });
    window.addEventListener('mousemove', (e) => { if (md) set(e.clientX, e.clientY); });
    window.addEventListener('mouseup', () => { if (md) { md = false; reset(); } });
  }
  bindHold(el, fn) {
    const on = (e) => { e.preventDefault(); fn(true); el.classList.add('on'); };
    const off = (e) => { e.preventDefault(); fn(false); el.classList.remove('on'); };
    el.addEventListener('touchstart', on, { passive: false }); el.addEventListener('touchend', off); el.addEventListener('touchcancel', off);
    el.addEventListener('mousedown', on); el.addEventListener('mouseup', off); el.addEventListener('mouseleave', off);
  }
  // забрать накопленные значения за кадр
  consume() {
    const k = this.keys;
    let mx = this.joy.x, mz = this.joy.y, my = this.vert;
    if (k.has('KeyW') || k.has('ArrowUp')) mz += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) mz -= 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    if (k.has('KeyR') || k.has('Space')) my += 1;
    if (k.has('KeyF') || k.has('KeyC')) my -= 1;
    let roll = 0;
    if (k.has('KeyQ')) roll += 1;
    if (k.has('KeyE')) roll -= 1;
    const r = { mx, my, mz, roll, lookDX: this.lookDX, lookDY: this.lookDY, speedMul: this.speedMul, taps: this.taps };
    this.lookDX = 0; this.lookDY = 0; this.speedMul = 1; this.taps = [];
    return r;
  }
}
