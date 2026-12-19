// Детерминированные хэши и генераторы случайных чисел
export function hash32(a) {
  a = (a ^ 61) ^ (a >>> 16);
  a = Math.imul(a, 9);
  a = a ^ (a >>> 4);
  a = Math.imul(a, 0x27d4eb2d);
  a = a ^ (a >>> 15);
  return a >>> 0;
}
// хэш произвольного набора чисел/строк -> uint32
export function hashOf(...parts) {
  let h = 0x811c9dc5 >>> 0;
  for (const p of parts) {
    if (typeof p === 'string') {
      for (let i = 0; i < p.length; i++) { h ^= p.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    } else {
      // числа: целая часть (с поддержкой больших) и дробная
      let v = Math.floor(p);
      const lo = v | 0, hi = Math.floor(v / 4294967296) | 0;
      h ^= lo; h = Math.imul(h, 0x01000193) >>> 0; h = hash32(h);
      h ^= hi; h = Math.imul(h, 0x01000193) >>> 0;
      const fr = Math.floor((p - v) * 1e6) | 0;
      if (fr) { h ^= fr; h = Math.imul(h, 0x01000193) >>> 0; }
    }
    h = hash32(h ^ 0x9e3779b9);
  }
  return h >>> 0;
}

export class RNG {
  constructor(seed) {
    // sfc32
    this.a = 0x9e3779b9 ^ seed; this.b = 0x243f6a88 ^ hash32(seed + 1);
    this.c = 0xb7e15162 ^ hash32(seed + 2); this.d = seed ^ 0x6a09e667;
    for (let i = 0; i < 12; i++) this.u32();
  }
  u32() {
    let a = this.a >>> 0, b = this.b >>> 0, c = this.c >>> 0, d = this.d >>> 0;
    const t = (((a + b) >>> 0) + d) >>> 0;
    d = (d + 1) >>> 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) >>> 0;
    c = ((c << 21) | (c >>> 11)) >>> 0;
    c = (c + t) >>> 0;
    this.a = a; this.b = b; this.c = c; this.d = d;
    return t;
  }
  next() { return this.u32() / 4294967296; }
  range(a, b) { return a + (b - a) * this.next(); }
  int(a, b) { return a + Math.floor((b - a + 1) * this.next()); }
  chance(p) { return this.next() < p; }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  normal() {
    let u = 0; while (u === 0) u = this.next();
    const v = this.next();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  logUniform(a, b) { return Math.exp(this.range(Math.log(a), Math.log(b))); }
  poisson(lambda) {
    if (lambda <= 0) return 0;
    if (lambda > 40) return Math.max(0, Math.round(lambda + Math.sqrt(lambda) * this.normal()));
    const L = Math.exp(-lambda); let k = 0, p = 1;
    do { k++; p *= this.next(); } while (p > L);
    return k - 1;
  }
  // равномерно на единичной сфере
  sphere(out) {
    const z = this.range(-1, 1), t = this.range(0, Math.PI * 2), r = Math.sqrt(1 - z * z);
    out.x = r * Math.cos(t); out.y = r * Math.sin(t); out.z = z; return out;
  }
}
