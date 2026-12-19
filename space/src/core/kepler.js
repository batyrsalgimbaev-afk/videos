// Кеплеровы орбиты. Все углы в радианах, расстояния в метрах, время в секундах.
const TAU = Math.PI * 2;

export function solveKepler(M, e) {
  M = M % TAU; if (M < -Math.PI) M += TAU; else if (M > Math.PI) M -= TAU;
  let E = e < 0.8 ? M : (M >= 0 ? Math.PI : -Math.PI);
  for (let i = 0; i < 30; i++) {
    const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= d;
    if (Math.abs(d) < 1e-12) break;
  }
  return E;
}

// Орбита: a, e, i, node (Ω), peri (ω), M0 (средняя аномалия в эпоху), epoch (сек), period (сек)
// Плоскость отсчёта: xz (y — север). Позиция относительно родителя.
export class Orbit {
  constructor(o) {
    this.a = o.a; this.e = o.e || 0; this.i = o.i || 0; this.node = o.node || 0; this.peri = o.peri || 0;
    this.M0 = o.M0 || 0; this.epoch = o.epoch || 0; this.period = o.period;
    // опорная система (матрица 3x3) — например, экватор планеты для спутников
    this.frame = o.frame || null;
    // скорости прецессии (рад/с), для планет Солнечной системы
    this.dNode = o.dNode || 0; this.dPeri = o.dPeri || 0; this.da = o.da || 0; this.de = o.de || 0; this.di = o.di || 0;
    this.retro = o.retro || false;
  }
  meanMotion() { return TAU / this.period; }
  // положение в момент t (сек от J2000) -> out {x,y,z}
  position(t, out) {
    const dt = t - this.epoch;
    const a = this.a + this.da * dt, e = Math.min(0.99, Math.max(0, this.e + this.de * dt));
    const inc = this.i + this.di * dt, node = this.node + this.dNode * dt, peri = this.peri + this.dPeri * dt;
    const M = this.M0 + TAU * dt / this.period;
    const E = solveKepler(M, e);
    const xv = a * (Math.cos(E) - e);
    const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    // в эклиптических координатах (X, Y в плоскости, Z — север)
    const cO = Math.cos(node), sO = Math.sin(node), cw = Math.cos(peri), sw = Math.sin(peri), ci = Math.cos(inc), si = Math.sin(inc);
    const X = (cO * cw - sO * sw * ci) * xv + (-cO * sw - sO * cw * ci) * yv;
    const Y = (sO * cw + cO * sw * ci) * xv + (-sO * sw + cO * cw * ci) * yv;
    const Z = (sw * si) * xv + (cw * si) * yv;
    // в мировые оси: (X, Z, -Y)
    let x = X, y = Z, z = -Y;
    if (this.frame) {
      const m = this.frame;
      const nx = m[0] * x + m[1] * y + m[2] * z;
      const ny = m[3] * x + m[4] * y + m[5] * z;
      const nz = m[6] * x + m[7] * y + m[8] * z;
      x = nx; y = ny; z = nz;
    }
    out.x = x; out.y = y; out.z = z;
    return out;
  }
  // точки орбиты для отрисовки (относительно родителя)
  samplePath(t, n) {
    const pts = new Float64Array(n * 3);
    const tmp = { x: 0, y: 0, z: 0 };
    for (let k = 0; k < n; k++) {
      this.position(t + this.period * k / n, tmp);
      pts[k * 3] = tmp.x; pts[k * 3 + 1] = tmp.y; pts[k * 3 + 2] = tmp.z;
    }
    return pts;
  }
}
