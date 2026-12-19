// Построение геометрии фрагмента (чанка) кубосферы. Двойная точность, выполняется в воркере.
import { Terrain } from './terrain.js';

export const DETAIL_PERIOD = 8192; // период детальной текстуры (м)
const Q = Math.PI / 4;

// грань куба + (u,v) в [-1,1] -> направление (ненормированное)
export function cubeDir(face, u, v, out) {
  const a = Math.tan(u * Q), b = Math.tan(v * Q);
  switch (face) {
    case 0: out[0] = 1; out[1] = b; out[2] = -a; break;
    case 1: out[0] = -1; out[1] = b; out[2] = a; break;
    case 2: out[0] = a; out[1] = 1; out[2] = -b; break;
    case 3: out[0] = a; out[1] = -1; out[2] = b; break;
    case 4: out[0] = a; out[1] = b; out[2] = 1; break;
    default: out[0] = -a; out[1] = b; out[2] = -1; break;
  }
  const l = Math.hypot(out[0], out[1], out[2]);
  out[0] /= l; out[1] /= l; out[2] /= l;
  return out;
}
// направление -> грань и (u,v)
export function dirToFace(x, y, z, out) {
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
  let f, a, b;
  if (ax >= ay && ax >= az) {
    if (x > 0) { f = 0; a = -z / x; b = y / x; } else { f = 1; a = z / -x; b = y / -x; }
  } else if (ay >= az) {
    if (y > 0) { f = 2; a = x / y; b = -z / y; } else { f = 3; a = x / -y; b = z / -y; }
  } else {
    if (z > 0) { f = 4; a = x / z; b = y / z; } else { f = 5; a = -x / -z; b = y / -z; }
  }
  out.face = f; out.u = Math.atan(a) / Q; out.v = Math.atan(b) / Q;
  return out;
}

const terrCache = new Map();
export function getTerrain(params) {
  const key = params.key;
  let t = terrCache.get(key);
  if (!t) { t = new Terrain(params); terrCache.set(key, t); if (terrCache.size > 24) terrCache.delete(terrCache.keys().next().value); }
  return t;
}

// Построить чанк: возвращает буферы для передачи
export function buildChunk(params, face, level, ix, iy, N) {
  const terr = getTerrain(params);
  const R = params.R;
  const n = 1 << level;
  const size = 2 / n;
  const u0 = -1 + ix * size, v0 = -1 + iy * size;
  const S = N + 3; // с рамкой
  const spacing = R * (Math.PI / 2) / n / N;
  const hx = new Float64Array(S * S), dx = new Float64Array(S * S), dy = new Float64Array(S * S), dz = new Float64Array(S * S);
  const am = new Float32Array(S * S), ac = new Float32Array(S * S), amo = new Float32Array(S * S), aco = new Float32Array(S * S), ah = new Float64Array(S * S);
  const d = [0, 0, 0];
  for (let j = 0; j < S; j++) {
    for (let i = 0; i < S; i++) {
      const u = u0 + (i - 1) / N * size, v = v0 + (j - 1) / N * size;
      cubeDir(face, u, v, d);
      const k = j * S + i;
      dx[k] = d[0]; dy[k] = d[1]; dz[k] = d[2];
      let h = terr.height(d[0], d[1], d[2], spacing);
      const o = terr.out;
      am[k] = o.m; ac[k] = o.c; amo[k] = o.mount; aco[k] = o.cont; ah[k] = h;
      if (terr.sea && h < 0) h = 0; // поверхность воды
      hx[k] = h;
    }
  }
  // центр чанка
  const c = cubeDir(face, u0 + size / 2, v0 + size / 2, [0, 0, 0]);
  const cx = c[0] * R, cy = c[1] * R, cz = c[2] * R;
  const nv = (N + 1) * (N + 1) + 4 * N;
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Uint8Array(nv * 4), aux = new Uint8Array(nv * 2), dpos = new Float32Array(nv * 3);
  const hgrid = new Float32Array((N + 1) * (N + 1));
  const ox = Math.floor(cx / DETAIL_PERIOD) * DETAIL_PERIOD, oy = Math.floor(cy / DETAIL_PERIOD) * DETAIL_PERIOD, oz = Math.floor(cz / DETAIL_PERIOD) * DETAIL_PERIOD;
  let hmin = Infinity, hmax = -Infinity, rmax = 0;
  const colr = [0, 0, 0, 0, 0];
  const P = (k, o) => { const r = R + hx[k]; o[0] = dx[k] * r; o[1] = dy[k] * r; o[2] = dz[k] * r; return o; };
  const pa = [0, 0, 0], pb = [0, 0, 0], pc = [0, 0, 0], pd = [0, 0, 0];
  // ориентация нормали: проверка по направлению наружу
  let vi = 0;
  for (let j = 0; j <= N; j++) {
    for (let i = 0; i <= N; i++) {
      const k = (j + 1) * S + (i + 1);
      const r = R + hx[k];
      const X = dx[k] * r, Y = dy[k] * r, Z = dz[k] * r;
      pos[vi * 3] = X - cx; pos[vi * 3 + 1] = Y - cy; pos[vi * 3 + 2] = Z - cz;
      dpos[vi * 3] = X - ox; dpos[vi * 3 + 1] = Y - oy; dpos[vi * 3 + 2] = Z - oz;
      // нормаль по соседям
      P(k + 1, pa); P(k - 1, pb); P(k + S, pc); P(k - S, pd);
      const ux = pa[0] - pb[0], uy = pa[1] - pb[1], uz = pa[2] - pb[2];
      const wx = pc[0] - pd[0], wy = pc[1] - pd[1], wz = pc[2] - pd[2];
      let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      let l = Math.hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      if (nx * dx[k] + ny * dy[k] + nz * dz[k] < 0) { nx = -nx; ny = -ny; nz = -nz; }
      nor[vi * 3] = nx; nor[vi * 3 + 1] = ny; nor[vi * 3 + 2] = nz;
      // цвет: пересчитать вспомогательные величины в точке
      const to = terr.out; to.m = am[k]; to.c = ac[k]; to.mount = amo[k]; to.cont = aco[k]; to.h = ah[k];
      const slope = 1 - (nx * dx[k] + ny * dy[k] + nz * dz[k]);
      const hTrue = ah[k];
      terr.color(colr, hTrue, slope, dy[k], dx[k], dy[k], dz[k]);
      col[vi * 4] = Math.min(255, colr[0] * 255); col[vi * 4 + 1] = Math.min(255, colr[1] * 255); col[vi * 4 + 2] = Math.min(255, colr[2] * 255);
      col[vi * 4 + 3] = colr[3] * 255;
      aux[vi * 2] = Math.min(255, colr[4] * 255);
      aux[vi * 2 + 1] = colr[3] > 0 ? Math.min(255, Math.max(0, -hTrue) / Math.max(1, terr.amp) * 4 * 255) : 0;
      hgrid[j * (N + 1) + i] = hx[k];
      if (hx[k] < hmin) hmin = hx[k];
      if (hx[k] > hmax) hmax = hx[k];
      const rr = Math.hypot(X - cx, Y - cy, Z - cz); if (rr > rmax) rmax = rr;
      vi++;
    }
  }
  // юбки
  const skirt = Math.max(spacing * 2, (hmax - hmin) * 0.25 + spacing);
  const edge = (i, j) => {
    const src = j * (N + 1) + i;
    const k = (j + 1) * S + (i + 1);
    pos[vi * 3] = pos[src * 3] - dx[k] * skirt; pos[vi * 3 + 1] = pos[src * 3 + 1] - dy[k] * skirt; pos[vi * 3 + 2] = pos[src * 3 + 2] - dz[k] * skirt;
    dpos[vi * 3] = dpos[src * 3]; dpos[vi * 3 + 1] = dpos[src * 3 + 1]; dpos[vi * 3 + 2] = dpos[src * 3 + 2];
    nor[vi * 3] = nor[src * 3]; nor[vi * 3 + 1] = nor[src * 3 + 1]; nor[vi * 3 + 2] = nor[src * 3 + 2];
    for (let q = 0; q < 4; q++) col[vi * 4 + q] = col[src * 4 + q];
    aux[vi * 2] = aux[src * 2]; aux[vi * 2 + 1] = aux[src * 2 + 1];
    vi++;
  };
  for (let i = 0; i < N; i++) edge(i, 0);
  for (let j = 0; j < N; j++) edge(N, j);
  for (let i = N; i > 0; i--) edge(i, N);
  for (let j = N; j > 0; j--) edge(0, j);
  // направление обхода треугольников: проверим знак
  cubeDir(face, u0, v0, pa); cubeDir(face, u0 + size, v0, pb); cubeDir(face, u0, v0 + size, pc);
  const e1 = [pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]], e2 = [pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]];
  const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  const flip = cr[0] * pa[0] + cr[1] * pa[1] + cr[2] * pa[2] < 0;
  return { pos, nor, col, aux, dpos, hgrid, center: [cx, cy, cz], hmin, hmax, radius: rmax + skirt, flip, spacing };
}

// общий индексный буфер для сетки N с юбками
export function buildIndices(N, flip) {
  const idx = [];
  const V = (i, j) => j * (N + 1) + i;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = V(i, j), b = V(i + 1, j), c = V(i, j + 1), d = V(i + 1, j + 1);
    // диагональ чередуется для симметрии
    if ((i + j) & 1) { idx.push(a, b, d, a, d, c); } else { idx.push(a, b, c, b, d, c); }
  }
  const base = (N + 1) * (N + 1);
  // кольцо краевых вершин по порядку обхода
  const ring = [];
  for (let i = 0; i < N; i++) ring.push(V(i, 0));
  for (let j = 0; j < N; j++) ring.push(V(N, j));
  for (let i = N; i > 0; i--) ring.push(V(i, N));
  for (let j = N; j > 0; j--) ring.push(V(0, j));
  const M = ring.length;
  for (let k = 0; k < M; k++) {
    const a = ring[k], b = ring[(k + 1) % M], a2 = base + k, b2 = base + (k + 1) % M;
    idx.push(a, a2, b, b, a2, b2);
  }
  if (flip) for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; }
  return new Uint32Array(idx);
}
