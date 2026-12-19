// Слой подписей поверх 3D: имена тел и звёзд, маркер выбора и цели автополёта
export class Overlay {
  constructor(canvas) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.w = 1; this.h = 1; this.dpr = 1; this.f = 1;
    this.rects = [];
    this.resize();
  }
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.dpr = dpr;
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.c.width = Math.round(this.w * dpr); this.c.height = Math.round(this.h * dpr);
  }
  begin(fovYdeg) {
    const x = this.ctx;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.clearRect(0, 0, this.w, this.h);
    this.f = (this.h / 2) / Math.tan(fovYdeg * Math.PI / 360);
    this.rects.length = 0;
  }
  // координаты вида (камера смотрит вдоль −z) → экран (CSS-пиксели)
  project(vx, vy, vz, out) {
    if (vz >= 0) return null;
    const k = this.f / -vz;
    out.x = this.w / 2 + vx * k;
    out.y = this.h / 2 - vy * k;
    return out;
  }
  onScreen(p, m = 0) { return p.x > -m && p.x < this.w + m && p.y > -m && p.y < this.h + m; }
  _free(x0, y0, x1, y1) {
    for (const r of this.rects) if (x0 < r[2] && x1 > r[0] && y0 < r[3] && y1 > r[1]) return false;
    this.rects.push([x0, y0, x1, y1]);
    return true;
  }
  // подпись объекта: кольцо-маркер и текст
  label(x, y, text, opt = {}) {
    const c = this.ctx;
    const r = Math.max(opt.r || 0, 0);
    c.font = `${opt.bold ? '600 ' : ''}${opt.size || 12}px system-ui, sans-serif`;
    const tw = c.measureText(text).width;
    const big = r > 22;
    const tx = big ? x - tw / 2 : x + Math.max(r, 4) + 6, ty = big ? y - r - 8 : y + 4;
    if (!opt.force && !this._free(tx - 2, ty - 12, tx + tw + 2, ty + 4)) return false;
    c.globalAlpha = opt.alpha ?? 0.9;
    if (opt.ring !== false && !big) {
      c.strokeStyle = opt.color || 'rgba(160,200,255,0.8)';
      c.lineWidth = 1;
      c.beginPath(); c.arc(x, y, Math.max(r + 3, 5), 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = 'rgba(0,0,0,0.55)';
    c.fillText(text, tx + 1, ty + 1);
    c.fillStyle = opt.color || '#cfe0ff';
    c.fillText(text, tx, ty);
    if (opt.sub) {
      c.font = '10px system-ui, sans-serif';
      c.fillStyle = 'rgba(170,185,220,0.85)';
      c.fillText(opt.sub, tx, ty + 12);
    }
    c.globalAlpha = 1;
    return true;
  }
  // уголки вокруг выбранного объекта
  brackets(x, y, r, color = '#ffb86b') {
    const c = this.ctx;
    const s = Math.max(r + 8, 14), l = Math.min(10, s * 0.6);
    c.strokeStyle = color; c.lineWidth = 1.5; c.globalAlpha = 0.95;
    c.beginPath();
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const cx = x + dx * s, cy = y + dy * s;
      c.moveTo(cx, cy - dy * l); c.lineTo(cx, cy); c.lineTo(cx - dx * l, cy);
    }
    c.stroke();
    c.globalAlpha = 1;
  }
  // стрелка на краю экрана к объекту вне поля зрения
  edgeArrow(vx, vy, vz, text, color = '#ffb86b') {
    const c = this.ctx;
    let dx = vx, dy = -vy;
    if (vz > 0 && Math.abs(dx) + Math.abs(dy) < 1e-9) dx = 1;
    const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const m = 34;
    const hw = this.w / 2 - m, hh = this.h / 2 - m;
    const k = Math.min(hw / Math.max(Math.abs(dx), 1e-6), hh / Math.max(Math.abs(dy), 1e-6));
    const x = this.w / 2 + dx * k, y = this.h / 2 + dy * k;
    c.save();
    c.translate(x, y); c.rotate(Math.atan2(dy, dx));
    c.fillStyle = color; c.globalAlpha = 0.85;
    c.beginPath(); c.moveTo(12, 0); c.lineTo(-6, -8); c.lineTo(-6, 8); c.closePath(); c.fill();
    c.restore();
    c.font = '11px system-ui, sans-serif'; c.fillStyle = color;
    const tw = c.measureText(text).width;
    c.fillText(text, Math.min(this.w - tw - 6, Math.max(6, x - tw / 2)), y + (dy > 0 ? -16 : 22));
    c.globalAlpha = 1;
  }
  diamond(x, y, color = '#7fd0ff') {
    const c = this.ctx;
    c.strokeStyle = color; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + 9, y); c.lineTo(x, y + 9); c.lineTo(x - 9, y); c.closePath(); c.stroke();
  }
}
