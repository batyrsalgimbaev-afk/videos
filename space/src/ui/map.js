// Карта галактики: вид сверху на диск, звёзды каталога при приближении, выбор цели и автополёт
import { starName, starInfo } from '../universe/catalog.js';
import { RNG, hashOf } from '../core/rng.js';
import { NBANDS } from '../universe/starphys.js';
import { fmtDist } from '../core/format.js';
import { LY } from '../core/const.js';

const $ = (id) => document.getElementById(id);

export class GalaxyMap {
  constructor(game) {
    this.g = game;
    this.panel = $('mapPanel');
    this.canvas = $('mapCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.open = false;
    this.cx = 0; this.cz = 0;          // центр карты (локальные св. годы)
    this.scale = 120;                  // св. лет на CSS-пиксель
    this.img = null; this.imgL = 1;
    this.stars = []; this.starsKey = '';
    this.sel = null;                   // выбранная звезда или точка
    this.cellCache = new Map();
    this.dirty = true;
    this._t = 0;
    $('mapZoomIn').onclick = () => this.zoom(1 / 2.5);
    $('mapZoomOut').onclick = () => this.zoom(2.5);
    $('mapCenter').onclick = () => { this._center(); this.dirty = true; };
    this.mode = 'galaxy';
    this.uScale = 20000; // св. лет на пиксель в режиме «Вселенная»
    $('mapMode').onclick = () => { this.setMode(this.mode === 'galaxy' ? 'universe' : 'galaxy'); };
    this._bind();
  }
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.dpr = dpr;
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * dpr); this.canvas.height = Math.round(this.h * dpr);
    this.canvas.style.width = this.w + 'px'; this.canvas.style.height = this.h + 'px';
    this.dirty = true;
  }
  show() {
    this.g.ui.close();
    this.panel.classList.remove('hidden');
    this.open = true;
    if (!this._shownOnce) { this.scale = 120; this._shownOnce = true; }
    this.setMode(this.g.galModel ? this.mode : 'universe');
    this.resize();
  }
  setMode(m) {
    if (m === 'galaxy' && !this.g.galModel) { this.g.ui.toast('Вы вне галактик — доступна только карта Вселенной'); m = 'universe'; }
    if (m !== this.mode) {
      // масштабы режимов хранятся отдельно
      if (m === 'universe') { this.gScale = this.scale; this.scale = this.uScale; } else { this.uScale = this.scale; this.scale = this.gScale || 120; }
    }
    this.mode = m;
    this.sel = null;
    $('mapMode').textContent = m === 'galaxy' ? 'Вселенная' : 'Галактика';
    this._center();
    this.dirty = true;
    this._info();
  }
  _center() {
    if (this.mode === 'universe') { const c = this.g.camLY; this.cx = c.x; this.cz = c.z; }
    else { const l = this.g.camLocal; this.cx = l.x; this.cz = l.z; }
  }
  hide() { this.panel.classList.add('hidden'); this.open = false; }
  zoom(f, px, py) {
    const ns = this.mode === 'universe' ? Math.min(2e5, Math.max(300, this.scale * f)) : Math.min(400, Math.max(0.02, this.scale * f));
    if (px != null) {
      // сохранить точку под пальцем
      const wx = this.cx + (px - this.w / 2) * this.scale, wz = this.cz + (py - this.h / 2) * this.scale;
      this.cx = wx - (px - this.w / 2) * ns; this.cz = wz - (py - this.h / 2) * ns;
    }
    this.scale = ns;
    this.dirty = true;
  }
  // изображение диска галактики из частиц
  setGalaxyData(gal, d) {
    this.imgGal = gal;
    if (d.img && d.imgN) return this._setAnalytic(gal, d);
    const N = 768;
    const L = gal.radius * 1.3;
    const acc = new Float32Array(N * N * 3), dust = new Float32Array(N * N);
    const px = (2 * L) / N;
    const splat = (arr, mode) => {
      for (let i = 0; i < arr.length; i += 8) {
        const x = arr[i], z = arr[i + 2];
        const fx = (x + L) / px, fz = (z + L) / px;
        if (fx < 0 || fz < 0 || fx >= N || fz >= N) continue;
        const r = Math.max(0.7, Math.min(10, arr[i + 3] / px * (mode === 0 ? 0.5 : 0.8)));
        const lum = arr[i + 7];
        const ri = Math.ceil(r * 1.5);
        const x0 = Math.floor(fx), z0 = Math.floor(fz);
        let wsum = 0;
        const ws = [];
        for (let dz = -ri; dz <= ri; dz++) for (let dx = -ri; dx <= ri; dx++) { const w = Math.exp(-(dx * dx + dz * dz) / (r * r)); ws.push(w); wsum += w; }
        let k = 0;
        for (let dz = -ri; dz <= ri; dz++) for (let dx = -ri; dx <= ri; dx++) {
          const w = ws[k++] / wsum;
          const X = x0 + dx, Z = z0 + dz;
          if (X < 0 || Z < 0 || X >= N || Z >= N) continue;
          const o = Z * N + X;
          if (mode === 2) dust[o] += w * lum * 1.6;
          else { acc[o * 3] += arr[i + 4] * lum * w; acc[o * 3 + 1] += arr[i + 5] * lum * w; acc[o * 3 + 2] += arr[i + 6] * lum * w; }
        }
      }
    };
    splat(d.glow, 1); splat(d.stars, 0); splat(d.dust, 2);
    // нормировка по яркости
    let mx = 0;
    const tmp = [];
    for (let i = 0; i < N * N; i += 7) { const v = acc[i * 3] + acc[i * 3 + 1] + acc[i * 3 + 2]; if (v > 0) tmp.push(v); }
    tmp.sort((a, b) => a - b);
    mx = tmp.length ? tmp[Math.floor(tmp.length * 0.995)] : 1;
    const c = document.createElement('canvas');
    c.width = N; c.height = N;
    const cx = c.getContext('2d');
    const im = cx.createImageData(N, N);
    const k = 3.0 / Math.max(mx, 1e-9);
    for (let o = 0; o < N * N; o++) {
      const t = Math.exp(-dust[o] * 0.9);
      for (let j = 0; j < 3; j++) {
        const v = 1 - Math.exp(-acc[o * 3 + j] * k * t);
        im.data[o * 4 + j] = Math.round(255 * Math.pow(v, 0.65));
      }
      im.data[o * 4 + 3] = 255;
    }
    cx.putImageData(im, 0, 0);
    this.img = c; this.imgL = L;
    this.dirty = true;
  }
  // гладкое изображение из аналитической модели + россыпь звёзд из частиц
  _setAnalytic(gal, d) {
    const N = d.imgN, L = gal.radius * 1.3, px = (2 * L) / N;
    const acc = d.img.slice();
    const st = d.stars;
    // для зернистости: частицы звёзд по одному пикселю
    let mean = 0;
    for (let i = 0; i < N * N * 3; i += 3) mean += acc[i] + acc[i + 1] + acc[i + 2];
    mean /= N * N;
    const w = mean * N * N / Math.max(1, st.length / 8) * 0.1;
    for (let i = 0; i < st.length; i += 8) {
      const fx = Math.floor((st[i] + L) / px), fz = Math.floor((st[i + 2] + L) / px);
      if (fx < 0 || fz < 0 || fx >= N || fz >= N) continue;
      const o = (fz * N + fx) * 3;
      const loc = d.img[o] + d.img[o + 1] + d.img[o + 2];
      const l = Math.min(st[i + 7] * w, loc * 0.6);
      acc[o] += st[i + 4] * l; acc[o + 1] += st[i + 5] * l; acc[o + 2] += st[i + 6] * l;
    }
    const tmp = [];
    for (let i = 0; i < N * N; i += 5) { const v = acc[i * 3] + acc[i * 3 + 1] + acc[i * 3 + 2]; if (v > 0) tmp.push(v); }
    tmp.sort((a, b) => a - b);
    const mx = tmp.length ? tmp[Math.floor(tmp.length * 0.997)] : 1;
    const c = document.createElement('canvas');
    c.width = N; c.height = N;
    const cx = c.getContext('2d');
    const im = cx.createImageData(N, N);
    const k = 2.2 / Math.max(mx, 1e-12);
    for (let o = 0; o < N * N; o++) {
      for (let j = 0; j < 3; j++) {
        const v = 1 - Math.exp(-acc[o * 3 + j] * k * 3);
        im.data[o * 4 + j] = Math.round(255 * Math.pow(v, 0.8));
      }
      // прозрачность там, где темно, — без «квадрата» вокруг галактики
      im.data[o * 4 + 3] = Math.min(255, Math.max(im.data[o * 4], im.data[o * 4 + 1], im.data[o * 4 + 2]) * 4);
    }
    cx.putImageData(im, 0, 0);
    this.img = c; this.imgL = L;
    this.dirty = true;
  }
  _bind() {
    const c = this.canvas;
    const touches = new Map();
    let pinch = null, moved = 0, t0 = 0;
    c.addEventListener('touchstart', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) touches.set(t.identifier, { x: t.clientX, y: t.clientY });
      if (touches.size === 1) { moved = 0; t0 = performance.now(); }
      if (touches.size === 2) { const [a, b] = [...touches.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; moved = 999; }
    }, { passive: false });
    c.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const s = touches.get(t.identifier);
        if (!s) continue;
        const dx = t.clientX - s.x, dy = t.clientY - s.y;
        s.x = t.clientX; s.y = t.clientY;
        if (touches.size === 1) { this.cx -= dx * this.scale; this.cz -= dy * this.scale; moved += Math.abs(dx) + Math.abs(dy); this.dirty = true; }
      }
      if (touches.size === 2 && pinch) {
        const [a, b] = [...touches.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch.d > 10) this.zoom(pinch.d / d, (a.x + b.x) / 2, (a.y + b.y) / 2);
        pinch.d = d;
      }
    }, { passive: false });
    const end = (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        if (touches.size === 1 && moved < 10 && performance.now() - t0 < 450) this._tap(t.clientX, t.clientY);
        touches.delete(t.identifier);
      }
      if (touches.size < 2) pinch = null;
    };
    c.addEventListener('touchend', end, { passive: false });
    c.addEventListener('touchcancel', end, { passive: false });
    let md = null;
    c.addEventListener('mousedown', (e) => { md = { x: e.clientX, y: e.clientY, m: 0 }; });
    window.addEventListener('mousemove', (e) => {
      if (!md || !this.open) return;
      const dx = e.clientX - md.x, dy = e.clientY - md.y;
      md.x = e.clientX; md.y = e.clientY; md.m += Math.abs(dx) + Math.abs(dy);
      this.cx -= dx * this.scale; this.cz -= dy * this.scale; this.dirty = true;
    });
    window.addEventListener('mouseup', (e) => { if (md && md.m < 5 && this.open) this._tap(e.clientX, e.clientY); md = null; });
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(e.deltaY > 0 ? 1.25 : 0.8, e.clientX, e.clientY); }, { passive: false });
  }
  // звёзды каталога в видимой области (ограниченное число ячеек на полосу)
  _collectStars() {
    const cat = this.g.catalog;
    const gal = this.g.galModel;
    const W = this.w * this.scale, H = this.h * this.scale;
    const key = `${Math.round(this.cx / (W / 8))}|${Math.round(this.cz / (H / 8))}|${Math.round(Math.log2(this.scale) * 2)}`;
    if (key === this.starsKey) return;
    this.starsKey = key;
    const y0 = this.g.camLocal.y;
    const slab = Math.max(20, Math.min(W, H) * 0.12);
    // ожидаемое число звёзд по полосам: берём яркие полосы, пока звёзд не больше ~2000
    const n0 = gal.density(this.cx, y0, this.cz);
    const pop = gal.pop, P = cat.pools;
    const vol = W * 1.2 * H * 1.2 * 2 * slab;
    const out = [];
    let total = 0, cells = 0;
    for (let k = NBANDS - 1; k >= 0; k--) {
      // невидимые остатки (нейтронные звёзды, чёрные дыры) — только при сильном приближении
      if (k === NBANDS - 1 && this.scale > 0.25) continue;
      const frac = P.young.frac[k] * pop.y + P.disk.frac[k] * pop.d + P.old.frac[k] * pop.o;
      const exp = n0 * frac * vol;
      if (total + exp > 2200 && (total > 50 || exp > 20000)) break;
      const s = cat.cellSize[k];
      const x0 = Math.floor((this.cx - W * 0.6) / s), x1 = Math.floor((this.cx + W * 0.6) / s);
      const z0 = Math.floor((this.cz - H * 0.6) / s), z1 = Math.floor((this.cz + H * 0.6) / s);
      const ya = Math.floor((y0 - slab) / s), yb = Math.floor((y0 + slab) / s);
      const n = (x1 - x0 + 1) * (z1 - z0 + 1) * (yb - ya + 1);
      if (cells + n > 6000) break;
      cells += n;
      total += exp;
      for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) for (let y = ya; y <= yb; y++) {
        const ck = k + '|' + x + '|' + y + '|' + z;
        let cell = this.cellCache.get(ck);
        if (!cell) {
          cell = cat.cache.get(ck) || cat.genCell(k, x, y, z);
          this.cellCache.set(ck, cell);
        }
        for (const st of cell) if (Math.abs(st.ly - y0) <= slab) out.push(st);
      }
    }
    if (this.cellCache.size > 30000) this.cellCache.clear();
    for (const r of cat.extra) out.push(r);
    this.stars = out;
  }
  _w2s(x, z) { return [this.w / 2 + (x - this.cx) / this.scale, this.h / 2 + (z - this.cz) / this.scale]; }
  tick(dt) {
    this._t += dt;
    if (this._t > 0.5) { this._t = 0; this.dirty = true; }
    if (this.dirty) { this.dirty = false; this.draw(); }
  }
  draw() {
    const c = this.ctx;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.fillStyle = '#02030a';
    c.fillRect(0, 0, this.w, this.h);
    if (this.mode === 'universe') { this._drawUniverse(c); return; }
    const gal = this.g.galModel;
    const isMW = gal === this.g.mw;
    if (this.img && this.imgGal === gal) {
      const L = this.imgL;
      const [x0, y0] = this._w2s(-L, -L);
      const sz = 2 * L / this.scale;
      c.globalAlpha = this.scale < 1 ? Math.max(0.15, this.scale) : 1;
      c.imageSmoothingEnabled = true;
      c.drawImage(this.img, x0, y0, sz, sz);
      c.globalAlpha = 1;
    }
    // сетка расстояний
    const W = this.w * this.scale;
    const step = Math.pow(10, Math.floor(Math.log10(W / 3)));
    c.strokeStyle = 'rgba(120,150,220,0.10)'; c.lineWidth = 1;
    c.beginPath();
    const gx0 = Math.floor((this.cx - W / 2) / step) * step;
    for (let x = gx0; x < this.cx + W / 2 + step; x += step) { const [sx] = this._w2s(x, 0); c.moveTo(sx, 0); c.lineTo(sx, this.h); }
    const H = this.h * this.scale;
    const gz0 = Math.floor((this.cz - H / 2) / step) * step;
    for (let z = gz0; z < this.cz + H / 2 + step; z += step) { const [, sy] = this._w2s(0, z); c.moveTo(0, sy); c.lineTo(this.w, sy); }
    c.stroke();
    // звёзды
    const showStars = this.scale < 6;
    this.drawn = [];
    if (showStars) {
      this._collectStars();
      const named = [];
      for (const s of this.stars) {
        const [sx, sy] = this._w2s(s.lx, s.lz);
        if (sx < -10 || sy < -10 || sx > this.w + 10 || sy > this.h + 10) continue;
        const L = Math.max(s.phys.lum, 1e-5);
        const isBH = s.phys.kind === 'blackhole';
        const r = isBH ? 3 : Math.max(0.6, Math.min(4.5, 1.2 + 0.45 * Math.log10(L)));
        const col = isBH ? [0.7, 0.4, 1] : s.col;
        c.fillStyle = `rgb(${Math.round(255 * Math.min(1, col[0]))},${Math.round(255 * Math.min(1, col[1]))},${Math.round(255 * Math.min(1, col[2]))})`;
        c.beginPath(); c.arc(sx, sy, r, 0, Math.PI * 2); c.fill();
        if (isBH) { c.strokeStyle = '#b08cff'; c.beginPath(); c.arc(sx, sy, 6, 0, Math.PI * 2); c.stroke(); }
        this.drawn.push([sx, sy, s, L]);
        named.push([L * (s.real ? 1e4 : 1), sx, sy, s]);
      }
      named.sort((a, b) => b[0] - a[0]);
      c.font = '11px system-ui, sans-serif';
      const rects = [];
      for (const [, sx, sy, s] of named.slice(0, 40)) {
        const t = starName(s);
        const tw = c.measureText(t).width;
        const r = [sx + 6, sy - 10, sx + 8 + tw, sy + 3];
        if (rects.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) continue;
        rects.push(r);
        c.fillStyle = 'rgba(220,230,255,0.75)';
        c.fillText(t, sx + 6, sy - 1);
      }
    } else {
      // подписи крупных структур
      c.font = '12px system-ui, sans-serif'; c.fillStyle = 'rgba(200,215,255,0.55)';
      const [gx, gy] = this._w2s(0, 0);
      c.fillText(isMW ? 'Центр Галактики (Стрелец A*)' : 'Центр галактики', gx + 8, gy - 8);
    }
    // Солнце
    const sun = this.g.sunRec;
    if (isMW) {
      const [sx, sy] = this._w2s(sun.lx, sun.lz);
      c.strokeStyle = '#ffd27a'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(sx, sy, 5, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#ffd27a'; c.font = '12px system-ui, sans-serif'; c.fillText('Солнце', sx + 8, sy + 14);
    }
    // наблюдатель
    const l = this.g.camLocal;
    {
      const [sx, sy] = this._w2s(l.x, l.z);
      c.strokeStyle = '#6fd0ff'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(sx - 9, sy); c.lineTo(sx + 9, sy); c.moveTo(sx, sy - 9); c.lineTo(sx, sy + 9); c.stroke();
      c.beginPath(); c.arc(sx, sy, 4, 0, Math.PI * 2); c.stroke();
    }
    // выбор
    if (this.sel) {
      const p = this.sel.star ? [this.sel.star.lx, this.sel.star.lz] : [this.sel.x, this.sel.z];
      const [sx, sy] = this._w2s(p[0], p[1]);
      c.strokeStyle = '#ffb86b'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(sx, sy, 10, 0, Math.PI * 2); c.stroke();
      const [ox, oy] = this._w2s(l.x, l.z);
      c.setLineDash([4, 4]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(sx, sy); c.stroke(); c.setLineDash([]);
    }
    // масштабная линейка
    const barLY = step;
    const bw = barLY / this.scale;
    c.strokeStyle = '#9fb3e6'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(16, this.h - 80); c.lineTo(16 + bw, this.h - 80); c.stroke();
    c.fillStyle = '#9fb3e6'; c.font = '11px system-ui, sans-serif';
    c.fillText(fmtDist(barLY * LY), 16, this.h - 86);
    $('mapTitle').textContent = showStars ? 'Карта: окрестности' : `Карта: ${this.g.galDesc ? this.g.galDesc.name : ''}`;
  }
  // режим «Вселенная»: галактики вид сверху (мировые оси x, z)
  _drawUniverse(c) {
    const W = this.w * this.scale, H = this.h * this.scale;
    const R = Math.min(40e6, Math.hypot(W, H) * 0.6);
    const ctr = { x: this.cx, y: this.g.camLY.y, z: this.cz };
    const key = `${Math.round(this.cx / (R / 4))}|${Math.round(this.cz / (R / 4))}|${Math.round(Math.log2(R))}`;
    if (key !== this.uKey) { this.uKey = key; this.uList = this.g.cosmos.around(ctr, R); for (const g of this.g.cosmos.real) if (!this.uList.includes(g)) this.uList.push(g); }
    // сетка
    const step = Math.pow(10, Math.floor(Math.log10(W / 3)));
    c.strokeStyle = 'rgba(120,150,220,0.10)'; c.lineWidth = 1; c.beginPath();
    const gx0 = Math.floor((this.cx - W / 2) / step) * step;
    for (let x = gx0; x < this.cx + W / 2 + step; x += step) { const [sx] = this._w2s(x, 0); c.moveTo(sx, 0); c.lineTo(sx, this.h); }
    const gz0 = Math.floor((this.cz - H / 2) / step) * step;
    for (let z = gz0; z < this.cz + H / 2 + step; z += step) { const [, sy] = this._w2s(0, z); c.moveTo(0, sy); c.lineTo(this.w, sy); }
    c.stroke();
    this.uDrawn = [];
    const lab = [];
    for (const g of this.uList) {
      const [sx, sy] = this._w2s(g.x, g.z);
      if (sx < -30 || sy < -30 || sx > this.w + 30 || sy > this.h + 30) continue;
      const rp = g.radius / this.scale;
      // проекция диска: малая ось по наклону нормали к вертикали карты
      const r = g.rot;
      const ny = Math.abs(r[4]);
      const rx = Math.max(1.5, rp * 1.3), ry = g.type === 'elliptical' ? rx * 0.85 : Math.max(1.2, rx * Math.max(0.15, ny));
      const ang = Math.atan2(r[6], r[0]);
      const col = g.col;
      const gr = c.createRadialGradient(sx, sy, 0, sx, sy, rx);
      const cs = `${Math.round(255 * col[0])},${Math.round(255 * col[1])},${Math.round(255 * col[2])}`;
      gr.addColorStop(0, `rgba(${cs},0.95)`); gr.addColorStop(0.35, `rgba(${cs},0.45)`); gr.addColorStop(1, `rgba(${cs},0)`);
      c.save(); c.translate(sx, sy); c.rotate(ang); c.scale(1, ry / rx); c.translate(-sx, -sy);
      c.fillStyle = gr; c.beginPath(); c.arc(sx, sy, rx, 0, Math.PI * 2); c.fill(); c.restore();
      this.uDrawn.push([sx, sy, g]);
      lab.push([(g.real ? 1e12 : 0) + g.lum, sx, sy, g, rx]);
    }
    // подписи
    lab.sort((a, b) => b[0] - a[0]);
    c.font = '11px system-ui, sans-serif';
    const rects = [];
    for (const [, sx, sy, g, rx] of lab.slice(0, 50)) {
      const t = g.name;
      const tw = c.measureText(t).width;
      const rr = [sx + rx + 3, sy - 10, sx + rx + 5 + tw, sy + 3];
      if (rects.some((q) => rr[0] < q[2] && rr[2] > q[0] && rr[1] < q[3] && rr[3] > q[1])) continue;
      rects.push(rr);
      c.fillStyle = g === this.g.galDesc ? '#ffd27a' : 'rgba(220,230,255,0.75)';
      c.fillText(t, rr[0], sy - 1);
    }
    // наблюдатель
    const cl = this.g.camLY;
    const [ox, oy] = this._w2s(cl.x, cl.z);
    c.strokeStyle = '#6fd0ff'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(ox - 9, oy); c.lineTo(ox + 9, oy); c.moveTo(ox, oy - 9); c.lineTo(ox, oy + 9); c.stroke();
    if (this.sel && this.sel.gal) {
      const [sx, sy] = this._w2s(this.sel.gal.x, this.sel.gal.z);
      c.strokeStyle = '#ffb86b'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(sx, sy, 12, 0, Math.PI * 2); c.stroke();
      c.setLineDash([4, 4]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(sx, sy); c.stroke(); c.setLineDash([]);
    }
    const bw = step / this.scale;
    c.strokeStyle = '#9fb3e6'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(16, this.h - 80); c.lineTo(16 + bw, this.h - 80); c.stroke();
    c.fillStyle = '#9fb3e6'; c.font = '11px system-ui, sans-serif';
    c.fillText(fmtDist(step * LY), 16, this.h - 86);
    $('mapTitle').textContent = 'Карта Вселенной';
  }
  _tap(x, y) {
    if (this.mode === 'universe') {
      let best = null, bd = 26;
      for (const [sx, sy, g] of this.uDrawn || []) { const d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; best = g; } }
      this.sel = best ? { gal: best } : null;
      this.dirty = true; this._info();
      return;
    }
    let best = null, bd = 22;
    if (this.drawn) for (const [sx, sy, s] of this.drawn) { const d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; best = s; } }
    if (best) this.sel = { star: best };
    else {
      const wx = this.cx + (x - this.w / 2) * this.scale, wz = this.cz + (y - this.h / 2) * this.scale;
      this.sel = { x: wx, z: wz };
    }
    this.dirty = true;
    this._info();
  }
  _info() {
    const el = $('mapInfo');
    const s = this.sel;
    if (this.mode === 'universe') {
      if (!s || !s.gal) { el.innerHTML = '<div class="note">Галактики вокруг вас. Тап — выбрать галактику, щипок — масштаб.</div>'; return; }
      const g = s.gal, c = this.g.camLY;
      const d = Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z);
      el.innerHTML = `<div><b>${g.name}</b> <span class="k">${g.cls}</span></div><div class="k">${fmtDist(d * LY)} от вас · диаметр ${fmtDist(g.radius * 2 * LY)}</div><div class="sheetBtns"><button id="mGo" class="primary">Лететь</button><button id="mInfo">Подробнее</button></div>`;
      $('mGo').onclick = () => { this.hide(); this.g.select({ type: 'galaxy', gal: g }); this.g.flyToSelected(); this.g.ui.close('panel'); };
      $('mInfo').onclick = () => { this.hide(); this.g.select({ type: 'galaxy', gal: g }); };
      return;
    }
    if (!s) { el.innerHTML = '<div class="note">Перетаскивайте карту, щипок — масштаб. Тап — выбрать звезду или точку.</div>'; return; }
    const l = this.g.camLocal;
    if (s.star) {
      const st = s.star;
      const d = Math.hypot(st.lx - l.x, st.ly - l.y, st.lz - l.z);
      el.innerHTML = `<div><b>${starName(st)}</b> <span class="k">${starInfo(st).cls}</span></div><div class="k">${fmtDist(d * LY)} от вас</div><div class="sheetBtns"><button id="mGo" class="primary">Лететь</button><button id="mInfo">Подробнее</button></div>`;
      $('mGo').onclick = () => { this.hide(); this.g.select({ type: 'star', rec: st }); this.g.flyToSelected(); this.g.ui.close('panel'); };
      $('mInfo').onclick = () => { this.hide(); this.g.select({ type: 'star', rec: st }); };
    } else {
      const d = Math.hypot(s.x - l.x, s.z - l.z);
      const r = Math.hypot(s.x, s.z);
      el.innerHTML = `<div><b>Точка в Галактике</b></div><div class="k">${fmtDist(r * LY)} от центра · ${fmtDist(d * LY)} от вас</div><div class="sheetBtns"><button id="mGo" class="primary">Лететь к ближайшей звезде</button></div>`;
      $('mGo').onclick = () => {
        const cat = this.g.catalog;
        const y = Math.max(-300, Math.min(300, l.y));
        const st = cat.findNearest({ x: s.x, y, z: s.z, wx: NaN, wy: NaN, wz: NaN }, (q) => q.phys.kind === 'star' && q.phys.lum > 0.3, 3000, 40000);
        if (!st) { this.g.ui.toast('Звёзд рядом с точкой не найдено'); return; }
        this.hide();
        this.g.select({ type: 'star', rec: st });
        this.g.flyToSelected();
        this.g.ui.close('panel');
      };
    }
  }
}
