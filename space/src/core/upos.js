// Большая позиция: целочисленный сектор + локальное смещение (метры).
// Даёт точность ~0.1 мм на расстояниях до миллиардов световых лет.
export const SECTOR = 1e12;

export class UPos {
  constructor(sx = 0, sy = 0, sz = 0, x = 0, y = 0, z = 0) {
    this.sx = sx; this.sy = sy; this.sz = sz;
    this.x = x; this.y = y; this.z = z;
  }
  set(sx, sy, sz, x, y, z) {
    this.sx = sx; this.sy = sy; this.sz = sz; this.x = x; this.y = y; this.z = z;
    return this.norm();
  }
  copy(o) {
    this.sx = o.sx; this.sy = o.sy; this.sz = o.sz; this.x = o.x; this.y = o.y; this.z = o.z;
    return this;
  }
  clone() { return new UPos(this.sx, this.sy, this.sz, this.x, this.y, this.z); }
  norm() {
    if (this.x >= SECTOR || this.x < 0) { const k = Math.floor(this.x / SECTOR); this.sx += k; this.x -= k * SECTOR; }
    if (this.y >= SECTOR || this.y < 0) { const k = Math.floor(this.y / SECTOR); this.sy += k; this.y -= k * SECTOR; }
    if (this.z >= SECTOR || this.z < 0) { const k = Math.floor(this.z / SECTOR); this.sz += k; this.z -= k * SECTOR; }
    return this;
  }
  // прибавить смещение в метрах (double)
  add(dx, dy, dz) {
    this.x += dx; this.y += dy; this.z += dz;
    return this.norm();
  }
  addV(v) { return this.add(v.x, v.y, v.z); }
  // прибавить большое смещение (метры), аккуратно разделяя на сектора
  addBig(dx, dy, dz) {
    const kx = Math.floor(dx / SECTOR), ky = Math.floor(dy / SECTOR), kz = Math.floor(dz / SECTOR);
    this.sx += kx; this.sy += ky; this.sz += kz;
    this.x += dx - kx * SECTOR; this.y += dy - ky * SECTOR; this.z += dz - kz * SECTOR;
    return this.norm();
  }
  // вектор (this - o) в метрах -> out {x,y,z}
  sub(o, out) {
    out.x = (this.sx - o.sx) * SECTOR + (this.x - o.x);
    out.y = (this.sy - o.sy) * SECTOR + (this.y - o.y);
    out.z = (this.sz - o.sz) * SECTOR + (this.z - o.z);
    return out;
  }
  distTo(o) {
    const dx = (this.sx - o.sx) * SECTOR + (this.x - o.x);
    const dy = (this.sy - o.sy) * SECTOR + (this.y - o.y);
    const dz = (this.sz - o.sz) * SECTOR + (this.z - o.z);
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
  // в световых годах относительно начала координат (для генерации)
  toLY(out) {
    const LY = 9.4607304725808e15;
    out.x = (this.sx * SECTOR + this.x) / LY;
    out.y = (this.sy * SECTOR + this.y) / LY;
    out.z = (this.sz * SECTOR + this.z) / LY;
    return out;
  }
  static fromLY(x, y, z) {
    const LY = 9.4607304725808e15;
    return new UPos().addBig(x * LY, y * LY, z * LY);
  }
  key() { return `${this.sx},${this.sy},${this.sz},${this.x.toFixed(3)},${this.y.toFixed(3)},${this.z.toFixed(3)}`; }
  toJSON() { return [this.sx, this.sy, this.sz, this.x, this.y, this.z]; }
  static fromJSON(a) { return new UPos(a[0], a[1], a[2], a[3], a[4], a[5]); }
}
