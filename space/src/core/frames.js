// Переходы между системами координат. Мир: эклиптика J2000, ось y — северный полюс эклиптики.
import { DEG } from './const.js';
const EPS = 23.4392911 * DEG;

// экваториальный вектор -> мировой
export function eqToWorld(x, y, z, out = {}) {
  const xe = x;
  const ye = Math.cos(EPS) * y + Math.sin(EPS) * z;
  const ze = -Math.sin(EPS) * y + Math.cos(EPS) * z;
  out.x = xe; out.y = ze; out.z = -ye;
  return out;
}
export function radecToWorld(raDeg, decDeg, out = {}) {
  const a = raDeg * DEG, d = decDeg * DEG;
  return eqToWorld(Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d), out);
}
// эклиптический вектор (X,Y,Z north) -> мировой
export function eclToWorld(x, y, z, out = {}) { out.x = x; out.y = z; out.z = -y; return out; }

// Матрица перехода из модели галактики Млечный Путь в мировые оси.
// Модель: диск в плоскости xz, +y — северный галактический полюс, Солнце в (-R0, z0, 0), центр в начале.
export function milkyWayMatrix() {
  // строки — галактические оси в экваториальных координатах J2000
  const T = [
    [-0.0548755604, -0.8734370902, -0.4838350155],
    [0.4941094279, -0.4448296300, 0.7469822445],
    [-0.8676661490, -0.1980763734, 0.4559837762],
  ];
  const gx = eqToWorld(T[0][0], T[0][1], T[0][2]); // к центру Галактики
  const gy = eqToWorld(T[1][0], T[1][1], T[1][2]); // l = 90°
  const gz = eqToWorld(T[2][0], T[2][1], T[2][2]); // NGP
  // модель: mx -> gx, my -> gz, mz -> -gy
  // world = M * model, M столбцы: (gx, gz, -gy), хранение по строкам
  return [
    gx.x, gz.x, -gy.x,
    gx.y, gz.y, -gy.y,
    gx.z, gz.z, -gy.z,
  ];
}
export function m3mul(m, x, y, z, out = {}) {
  out.x = m[0] * x + m[1] * y + m[2] * z;
  out.y = m[3] * x + m[4] * y + m[5] * z;
  out.z = m[6] * x + m[7] * y + m[8] * z;
  return out;
}
export function m3mulT(m, x, y, z, out = {}) {
  out.x = m[0] * x + m[3] * y + m[6] * z;
  out.y = m[1] * x + m[4] * y + m[7] * z;
  out.z = m[2] * x + m[5] * y + m[8] * z;
  return out;
}
// матрица поворота из углов Эйлера (детерминированная ориентация галактик)
export function eulerMatrix(a, b, c) {
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  // Rz(a) * Rx(b) * Ry(c)
  const Rz = [ca, -sa, 0, sa, ca, 0, 0, 0, 1];
  const Rx = [1, 0, 0, 0, cb, -sb, 0, sb, cb];
  const Ry = [cc, 0, sc, 0, 1, 0, -sc, 0, cc];
  return m3m3(m3m3(Rz, Rx), Ry);
}
export function m3m3(a, b) {
  const r = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  }
  return r;
}
export function m3T(m) { return [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]; }
// базис по полюсу: e1 — восходящий узел экватора на эклиптике
export function poleFrame(px, py, pz) {
  // e1 = up x pole = (0,1,0) x (px,py,pz) = (pz, 0, -px)
  let ex = pz, ey = 0, ez = -px;
  let l = Math.hypot(ex, ey, ez);
  if (l < 1e-9) { ex = 1; ey = 0; ez = 0; l = 1; }
  ex /= l; ey /= l; ez /= l;
  // e3 = e1 x pole
  const fx = ey * pz - ez * py, fy = ez * px - ex * pz, fz = ex * py - ey * px;
  return [ex, px, fx, ey, py, fy, ez, pz, fz];
}
