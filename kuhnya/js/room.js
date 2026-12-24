// Геометрия кухни-столовой по фотографиям. Файл работает и в браузере, и в node (для запекания света).
// Оси: x — от стены с балконным окном (0) к кирпичной стене (W); z — от окна с решёткой (0) к плите (L); y — вверх. Метры.
import * as T from 'three';
import { RoundedBoxGeometry } from 'rounded';

export const W = 3.8, L = 6.9, H = 2.72;
export const SUN = new T.Vector3(-3, 0.44, 1.95).normalize();
export const WIN1 = { a: 1.15, b: 2.72, y0: 0.9, y1: 2.3 };   // стена z=0
export const WIN2 = { a: 1.2, b: 2.72, y0: 0.9, y1: 2.3 };    // стена x=0
export const TABLE = { x: 1.93, z: 1.6, a: 0.86, b: 0.5, y: 0.765 };

// средний цвет материала — для отражённого света при запекании
export const ALB = {
  wall: [.50, .46, .42], ceil: [.8, .79, .76], brick: [.76, .74, .70], floor: [.30, .20, .13], tile: [.45, .46, .47], white: [.78, .76, .71], pvc: [.85, .85, .85],
  cloth: [.62, .60, .62], dark: [.035, .03, .035], cream: [.66, .63, .55], steel: [.5, .5, .5], black: [.02, .02, .02], leaf: [.05, .10, .03], pot: [.2, .13, .1], soil: [.04, .03, .02],
  cush: [.38, .37, .37], seat: [.42, .36, .31], base: [.13, .06, .045], iron: [.03, .03, .035], medal: [.2, .13, .11], glass: [.2, .14, .08], teal: [.05, .4, .42], green: [.3, .5, .12], fence: [.12, .22, .08], snow: [.85, .88, .95], house: [.5, .45, .4], blanket: [.35, .25, .16], splash: [.62, .57, .5],
};

const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), S1 = new T.Vector3(1, 1, 1);
export const mat = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(s, s, s));

export function buildRoom() {
  const parts = {};           // материал -> список геометрий
  const col = [];             // коллайдеры: {x0,y0,z0,x1,y1,z1,nav}
  const add = (m, g, mx) => { if (mx) g.applyMatrix4(mx); if (g.index) g = g.toNonIndexed ? g : g; (parts[m] ||= []).push(g); return g; };
  const seg = d => Math.max(1, Math.min(24, Math.round(d / .13)));
  const box = (m, x0, y0, z0, x1, y1, z1, mx, uvs = 0) => {
    const a = x1 - x0, b = y1 - y0, c = z1 - z0, g = new T.BoxGeometry(a, b, c, seg(a), seg(b), seg(c));
    if (uvs) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)); u.setXY(i, (nx > .5 ? p.getZ(i) : p.getX(i)) / uvs, (ny > .5 ? p.getZ(i) : p.getY(i)) / uvs); } }
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(m, g, mx);
  };
  const rbox = (m, x0, y0, z0, x1, y1, z1, r = .008, mx) => {
    const g = new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, Math.min(r, (x1 - x0) * .49, (y1 - y0) * .49, (z1 - z0) * .49)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(m, g, mx);
  };
  const solid = (x0, y0, z0, x1, y1, z1, nav = 1) => col.push({ x0, y0, z0, x1, y1, z1, nav });
  // сетчатая плоскость: o + u*s + v*t, пропуск ячеек через skip
  const plane = (m, o, u, v, lu, lv, uvs, skip, step = .11) => {
    const nu = Math.ceil(lu / step), nv = Math.ceil(lv / step), pos = [], nor = [], uv = [], idx = [], n = new T.Vector3().crossVectors(u, v).normalize();
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const s = lu * i / nu, t = lv * j / nv; pos.push(o.x + u.x * s + v.x * t, o.y + u.y * s + v.y * t, o.z + u.z * s + v.z * t); nor.push(n.x, n.y, n.z); uv.push(s / uvs[0], t / uvs[1]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { if (skip && skip(lu * (i + .5) / nu, lv * (j + .5) / nv)) continue; const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, d, a, d, c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return add(m, g);
  };
  const V = (x, y, z) => new T.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
  const tube = (m, pts, r, segs = 16, rad = 6) => add(m, new T.TubeGeometry(new T.CatmullRomCurve3(pts), segs, r, rad, false));
  const cyl = (m, x, y0, y1, z, r0, r1 = r0, n = 20) => { const g = new T.CylinderGeometry(r1, r0, y1 - y0, n, Math.max(1, seg(y1 - y0) >> 1)); g.translate(x, (y0 + y1) / 2, z); return add(m, g); };
  const lathe = (m, x, y, z, pts, n = 24) => { const g = new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), n); g.translate(x, y, z); return add(m, g); };

  // ===== коробка комнаты
  const tileZ = 4.55;
  plane('floor', V(0, 0, L), X, Z.clone().negate(), W, L, [1, 1]);
  plane('ceil', V(0, H, 0), X, Z, W, L, [1, 1]);
  const bandAdd = (wallFn, w, len) => { // стена с окном из четырёх полос — края ровные
    wallFn(0, 0, len, w.y0); wallFn(0, w.y1, len, H - w.y1); wallFn(0, w.y0, w.a, w.y1 - w.y0); wallFn(w.b, w.y0, len - w.b, w.y1 - w.y0);
  };
  const wuv = [.95, 1.35];
  const shiftUV = (g, s, t) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) + s / wuv[0], u.getY(i) + t / wuv[1]); };
  bandAdd((a, y, l, h) => shiftUV(plane('wall', V(a, y, 0), X, Y, l, h, wuv), a, y), WIN1, W);
  bandAdd((a, y, l, h) => shiftUV(plane('wall', V(0, y, a + l), Z.clone().negate(), Y, l, h, wuv), a, y), WIN2, L);
  plane('wall', V(W, 0, 0), Z, Y, L, H, wuv); plane('wall', V(W, 0, L), X.clone().negate(), Y, W, H, wuv);
  // коллайдеры стен
  solid(-1, -1, -1, 0, 4, L + 1); solid(W, -1, -1, W + 1, 4, L + 1); solid(-1, -1, -1, W + 1, 4, 0); solid(-1, -1, L, W + 1, 4, L + 1);
  // плинтус и карниз
  const bb = (x0, z0, x1, z1) => box('base', x0, 0, z0, x1, .075, z1);
  bb(0, 0, W, .018); bb(0, 0, .018, 3.45); bb(W - .018, 0, W, 5.0); bb(W - .018, 5.95, W, L); bb(2.75, L - .018, W, L);
  for (const [k, d] of [[.02, .11], [.05, .07], [.085, .035]]) { box('ceil', 0, H - d, 0, W, H, k); box('ceil', 0, H - d, 0, k, H, L); box('ceil', W - k, H - d, 0, W, H, L); box('ceil', 0, H - d, L - k, W, H, L); }

  // ===== кирпичная панель в белой раме (фото 1)
  { const z0 = .14, z1 = 2.02, y0 = .1, y1 = H - .12, x = W - .012;
    const g = plane('brick', V(x, y0, z0), Z, Y, z1 - z0, y1 - y0, [1.62, 1.76]);
    const f = .055; for (const [a, b, c, d] of [[z0 - f, y0 - f, z1 + f, y0], [z0 - f, y1, z1 + f, y1 + f], [z0 - f, y0, z0, y1], [z1, y0, z1 + f, y1]]) { rbox('white', W - .032, b, a, W, d, c, .01); }
    for (const [a, b, c, d] of [[z0 - f * .7, y0 - f * .7, z1 + f * .7, y0 - f * .3], [z0 - f * .7, y1 + f * .3, z1 + f * .7, y1 + f * .7], [z0 - f * .7, y0, z0 - f * .3, y1], [z1 + f * .3, y0, z1 + f * .7, y1]]) rbox('white', W - .042, b, a, W - .03, d, c, .005); }
  // телевизор
  { const z0 = 2.42, z1 = 3.2, y0 = 1.42, y1 = 1.94; rbox('pvc', W - .075, y0, z0, W - .02, y1, z1, .012); box('screen', W - .079, y0 + .06, z0 + .035, W - .0745, y1 - .035, z1 - .035); box('dark', W - .03, y0 + .15, z0 + .2, W, y1 - .15, z1 - .2); solid(W - .08, y0, z0, W, y1, z1, 0); }
  // дверь в прихожую
  { const z0 = 5.05, z1 = 5.9; rbox('white', W - .03, 0, z0 - .07, W, 2.12, z0, .006); rbox('white', W - .03, 0, z1, W, 2.12, z1 + .07, .006); rbox('white', W - .03, 2.05, z0 - .07, W, 2.12, z1 + .07, .006); box('white', W - .012, 0, z0, W, 2.05, z1); for (const [a, b] of [[.18, .9], [1.05, 1.9]]) rbox('white', W - .022, a, z0 + .12, W - .008, b, z1 - .12, .008); cyl('steel', W - .05, .98, 1.0, z0 + .07, .02); rbox('steel', W - .06, .985, z0 + .06, W - .045, 1.0, z0 + .17, .004); }

  // ===== окна
  const windowUnit = (w, place) => { // локально: u вдоль стены, y вверх, d глубина наружу (отрицательная)
    const B = (m, u0, y0, u1, y1, d0, d1, r) => { const g = rbox(m, u0, y0, -d1, u1, y1, -d0, r || .008); g.applyMatrix4(place); };
    const rev = .17, f = .065, mid = (w.a + w.b) / 2;
    // откосы
    const sl = (u0, y0, u1, y1) => box('pvc', u0, y0, -rev, u1, y1, 0).applyMatrix4(place);
    sl(w.a - .012, w.y0, w.a, w.y1); sl(w.b, w.y0, w.b + .012, w.y1); sl(w.a, w.y1, w.b, w.y1 + .012);
    for (const [u0, y0, u1, y1] of [[w.a, w.y0, w.b, w.y0 + f], [w.a, w.y1 - f, w.b, w.y1], [w.a, w.y0, w.a + f, w.y1], [w.b - f, w.y0, w.b, w.y1], [mid - .045, w.y0, mid + .045, w.y1]]) B('pvc', u0, y0, u1, y1, rev - .05, rev + .02);
    const s0 = mid + .035, s1 = w.b - .04, sy0 = w.y0 + .04, sy1 = w.y1 - .04, sf = .06; // створка
    for (const [u0, y0, u1, y1] of [[s0, sy0, s1, sy0 + sf], [s0, sy1 - sf, s1, sy1], [s0, sy0, s0 + sf, sy1], [s1 - sf, sy0, s1, sy1]]) B('pvc', u0, y0, u1, y1, rev - .075, rev - .02, .012);
    B('pvc', s0 + .015, 1.5, s0 + .04, 1.62, rev - .105, rev - .07, .006);
    { const g = new T.PlaneGeometry(w.b - w.a, w.y1 - w.y0); g.translate((w.a + w.b) / 2, (w.y0 + w.y1) / 2, -rev); add('pane', g, place); }
    // подоконник
    B('pvc', w.a - .2, w.y0 - .035, w.b + .2, w.y0, -.17, rev, .014);
    // кованая решётка снаружи
    const d = -rev - .16, P = (u, y) => V(u, y, d).applyMatrix4(place), T1 = (pts, r = .005) => tube('iron', pts.map(p => P(p[0], p[1])), r, Math.max(8, pts.length * 2), 5);
    const spiral = (cx, cy, r, a0, turns, dir) => { const o = []; for (let i = 0; i <= 14; i++) { const k = i / 14, a = a0 + dir * turns * 6.283 * k, rr = r * (1 - .72 * k); o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return o; };
    for (const [h0, h1] of [[w.a, mid], [mid, w.b]]) {
      const n = 5, st = (h1 - h0) / n;
      for (let i = 0; i < n; i++) { const u = h0 + st * (i + .5); tube('iron', [P(u, w.y0 - .05), P(u, w.y1 + .05)], .0075, 1, 5); }
      for (let i = 0; i < n; i++) { const u = h0 + st * (i + .5); for (const [yy, sg] of [[w.y1 - .16, 1], [w.y0 + .26, 1]]) { T1(spiral(u - st * .23, yy, st * .24, 0, 1.15, 1)); T1(spiral(u + st * .23, yy, st * .24, Math.PI, 1.15, -1)); T1([[u - st * .47, yy], [u - st * .3, yy + st * .25 * sg], [u, yy + st * .06], [u + st * .3, yy + st * .25 * sg], [u + st * .47, yy]]); } }
      const c = (h0 + h1) / 2, cy = w.y0 + .74, q = .085; // розетка
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { T1(spiral(c + sx * q * 1.15, cy + sy * q * .75, q * .42, Math.PI / 2 * -sy, .95, -sx * sy), .006); T1(spiral(c + sx * q * .5, cy + sy * q * 1.5, q * .42, sx > 0 ? Math.PI : 0, .95, sx * sy), .006); T1([[c + sx * q * 1.15, cy + sy * q * .33], [c + sx * q * .45, cy + sy * q * .5], [c + sx * q * .1, cy + sy * q * 1.45]], .006); }
    }
    for (const y of [w.y0 + .02, w.y1 - .02]) tube('iron', [P(w.a - .05, y), P(w.b + .05, y)], .007, 1, 5);
    // радиатор
    for (let u = w.a + .28; u < w.b - .28; u += .078) { B('pvc', u, .16, u + .068, .74, -.1, -.03, .018); }
    B('pvc', w.a + .26, .2, w.b - .26, .23, -.08, -.045, .01); B('pvc', w.a + .26, .68, w.b - .26, .71, -.08, -.045, .01);
  };
  windowUnit(WIN1, mat(0, 0, 0)); windowUnit({ ...WIN2, a: -WIN2.b, b: -WIN2.a }, mat(0, 0, 0, 0, Math.PI / 2, 0));
  solid(WIN1.a, 0, 0, WIN1.b, .78, .1, 0); solid(0, 0, WIN2.a, .1, .78, WIN2.b, 0); solid(WIN1.a - .2, .86, 0, WIN1.b + .2, .9, .17, 0); solid(0, .86, WIN2.a - .2, .17, .9, WIN2.b + .2, 0);
  rbox('blanket', 1.5, .72, .025, 2.35, .79, .13, .03); // плед на батарее
  // на подоконнике: свеча-фонарик и коробка; голубая корзинка
  cyl('dark', 1.42, .9, .925, .06, .035); cyl('pvc', 1.42, .925, 1.03, .06, .028); cyl('blanket', 1.42, 1.03, 1.045, .06, .034); rbox('blanket', 1.52, .9, .02, 1.86, .965, .1, .01, null);
  rbox('teal', .02, .9, 1.35, .13, .975, 1.62, .012); rbox('dark', .0, .9, 2.2, .15, .925, 2.62, .008);
  // шторы-нити (материал с альфой), волной
  const curtain = (o, u, len, d) => { const nu = 60, g = new T.PlaneGeometry(1, 1, nu, 8), p = g.attributes.position, uv = g.attributes.uv, nn = new T.Vector3().crossVectors(u, Y); for (let i = 0; i < p.count; i++) { const s = (p.getX(i) + .5) * len, y = (p.getY(i) + .5) * (H - .1), k = Math.sin(s * 19 + Math.sin(s * 5) * 2) * .018 + Math.sin(s * 47) * .006; const q = o.clone().addScaledVector(u, s).addScaledVector(nn, k + d); p.setXYZ(i, q.x, y + .012, q.z); uv.setXY(i, s / 1.2, y / 2.62); } g.computeVertexNormals(); add('curtain', g); };
  curtain(V(.72, 0, .19), X, 2.5, 0); curtain(V(.74, 0, .225), X, 2.46, 0);
  curtain(V(.19, 0, 3.0), Z.clone().negate(), 2.12, 0); curtain(V(.225, 0, 2.98), Z.clone().negate(), 2.08, 0);
  rbox('white', .6, H - .13, .1, 3.35, H - .1, .26, .006); rbox('white', .1, H - .13, .75, .26, H - .1, 3.1, .006);

  // медальоны (фото 2, 3)
  for (let i = 0; i < 3; i++) { const g = new T.CircleGeometry(.068, 28), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, .5 + (uv.getX(k) - .5) * .92, (2 - i + .5 + (uv.getY(k) - .5) * .86 - .04) / 3); add('medal', g, mat(.36, 1.93 - i * .19, .022)); add('dark', new T.TorusGeometry(.068, .009, 8, 28), mat(.36, 1.93 - i * .19, .018)); add('dark', new T.TorusGeometry(.014, .005, 6, 12), mat(.36, 2.012 - i * .19, .015)); }

  // ===== стол с клеёнкой
  { const { x, z, a, b, y } = TABLE, N = 120, R = 6, D = 14, pos = [], uv = [], idx = [];
    const oval = t => { const c = Math.cos(t), s = Math.sin(t), n = 2.7; return 1 / Math.pow(Math.pow(Math.abs(c) / a, n) + Math.pow(Math.abs(s) / b, n), 1 / n); };
    const rect = t => { const c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)); return Math.min(1.13 / Math.max(c, 1e-4), .79 / Math.max(s, 1e-4)); };
    const put = (px, py, pz, u, v) => { pos.push(x + px, py, z + pz); uv.push(.5 + u / 2.3, .5 - v / 1.62); };
    const rings = [];
    for (let i = 0; i <= N; i++) { const t = i / N * 6.28318, c = Math.cos(t), s = Math.sin(t), r = oval(t), l = Math.min(.42, (rect(t) - r) * .95 + .06), fold = (Math.sin(t * 11 + 1) * .6 + Math.sin(t * 17) * .4), row = [];
      for (let k = 0; k <= R; k++) { const q = r * k / R; row.push([c * q, y, s * q, c * q, s * q]); }
      for (let k = 1; k <= D; k++) { const q = k / D, e = l * q, bend = Math.min(1, e / .03), out = .012 * Math.sin(bend * 1.57) + (fold * .034 + .02) * q * (.4 + q * .6), dn = e < .03 ? .012 * (1 - Math.cos(bend * 1.57)) : .012 + (e - .03); row.push([c * (r + out), y - dn, s * (r + out), c * (r + e), s * (r + e)]); }
      rings.push(row); }
    rings.forEach(r => r.forEach(p => put(...p))); const w = R + D + 1; for (let i = 0; i < N; i++) for (let k = 0; k < w - 1; k++) { const p = i * w + k; idx.push(p, p + w + 1, p + w, p, p + 1, p + w + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    if (g.attributes.normal.getX(R + D) < 0) { for (let i = 0; i < idx.length; i += 3) { const q = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = q; } g.setIndex(idx); g.computeVertexNormals(); }
    // шов по кругу и плоский верх
    const n = g.attributes.normal; for (let i = 0; i <= N; i++) for (let k = 0; k < R; k++) n.setXYZ(i * w + k, 0, 1, 0); for (let k = R; k < w; k++) { const A = V(n.getX(k), n.getY(k), n.getZ(k)).add(V(n.getX(N * w + k), n.getY(N * w + k), n.getZ(N * w + k))).normalize(); n.setXYZ(k, A.x, A.y, A.z); n.setXYZ(N * w + k, A.x, A.y, A.z); }
    add('cloth', g);
    const top = new T.CylinderGeometry(1, 1, .03, 48); top.scale(a - .02, 1, b - .02); top.translate(x, y - .02, z); add('white', top);
    for (const s of [-1, 1]) { const px = x + s * .4; lathe('white', px, .2, z, [[.0, 0], [.05, .0], [.075, .04], [.05, .1], [.045, .2], [.065, .3], [.05, .4], [.09, .53]]); for (const [dx, dz] of [[s * .34, .0], [0, .36], [0, -.36]]) tube('white', [V(px, .3, z), V(px + dx * .4, .3, z + dz * .4), V(px + dx * .72, .15, z + dz * .72), V(px + dx, .025, z + dz)], .028, 14, 8); }
    solid(x - a * .93, .70, z - b * .62, x + a * .93, y, z + b * .62); solid(x - a * .72, .70, z - b, x + a * .72, y, z + b); solid(x - .47, 0, z - .07, x + .47, .7, z + .07);
    // на столе: сахарница, солонки, баночка (фото 4)
    const tx = x + .38, tz = z + .02; lathe('glass', tx, y, tz + .07, [[0, .003], [.03, .003], [.045, .02], [.056, .05], [.058, .065], [.06, .067], [.045, .085], [.02, .1], [.008, .104], [.012, .113], [.0, .122]]);
    for (const [dx, dz] of [[-.02, -.05], [.05, -.045]]) { lathe('pvc', tx + dx - .06, y, tz + dz, [[0, .002], [.021, .002], [.019, .03], [.016, .06]]); lathe('steel', tx + dx - .06, y, tz + dz, [[.018, .06], [.019, .078], [.012, .086], [0, .088]]); }
    lathe('pvc', tx + .06, y, tz - .02, [[0, .002], [.024, .002], [.025, .06], [.02, .068], [.021, .07], [.021, .088], [0, .088]]);
    rbox('steel', tx + .075, y, tz - .1, tx + .125, y + .006, tz - .02, .002); }

  // ===== стулья с резной спинкой
  const chair = (x, z, ry) => { const m = mat(x, 0, z, 0, ry, 0), P = (...a) => V(...a); // сиденье смотрит в +z
    const leg = (pts, r) => add('white', new T.TubeGeometry(new T.CatmullRomCurve3(pts), 10, r, 7), m);
    for (const s of [-1, 1]) { leg([P(s * .17, .44, .19), P(s * .185, .25, .205), P(s * .17, .1, .195), P(s * .18, .0, .21)], .017); leg([P(s * .175, .0, -.235), P(s * .17, .2, -.2), P(s * .17, .45, -.19), P(s * .172, .7, -.215), P(s * .178, .985, -.27)], .016); }
    rbox('white', -.2, .39, -.2, .2, .445, .21, .014, m); { const g = new RoundedBoxGeometry(.4, .055, .4, 3, .024); add('seat', g, m.clone().multiply(mat(0, .465, .01))); }
    { const g = new T.CylinderGeometry(.19, .185, .03, 36, 2); const u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, .5 + p.getX(i) * 1.8, .5 + p.getZ(i) * 2); add('cush', g, m.clone().multiply(mat(0, .505, .02))); }
    const lean = -.2, bk = (y, d) => m.clone().multiply(mat(0, .72, -.215 + d, lean * .9, 0, 0)).multiply(mat(0, y, 0));
    const rail = new T.Shape(); rail.moveTo(-.19, 0); rail.lineTo(.19, 0); rail.lineTo(.205, .085); rail.quadraticCurveTo(0, .105, -.205, .085); rail.closePath(); add('white', new T.ExtrudeGeometry(rail, { depth: .018, bevelSize: .004, bevelThickness: .004, bevelSegments: 2, curveSegments: 10 }), bk(.19, 0));
    const pan = new T.Shape(); pan.moveTo(-.16, 0); pan.lineTo(.16, 0); pan.lineTo(.16, .15); pan.lineTo(-.16, .15); pan.closePath();
    const el = (cx, cy, rx, ry2) => { const h = new T.Path(); h.absellipse(cx, cy, rx, ry2, 0, Math.PI * 2, false); pan.holes.push(h); };
    for (let i = 0; i < 6; i++) { const cx = -.13 + i * .052; el(cx, .075, .0105, .03); } for (let i = 0; i < 5; i++) { const cx = -.104 + i * .052; el(cx, .038, .0125, .017); el(cx, .112, .0125, .017); el(cx, .0755, .007, .008); }
    add('white', new T.ExtrudeGeometry(pan, { depth: .01, bevelEnabled: false, curveSegments: 7 }), bk(.05, .003)); rbox('white', -.175, .02, -.004, .175, .052, .018, .006, bk(0, 0));
    const c = Math.cos(ry), s = Math.sin(ry), R = (lx0, lz0, lx1, lz1, y0, y1, nav) => { const xs = [], zs = []; for (const lx of [lx0, lx1]) for (const lz of [lz0, lz1]) { xs.push(x + lx * c + lz * s); zs.push(z - lx * s + lz * c); } solid(Math.min(...xs), y0, Math.min(...zs), Math.max(...xs), y1, Math.max(...zs), nav); };
    R(-.19, -.2, .19, .2, .3, .5, 1); R(-.19, -.27, .19, -.2, .3, .98, 1); };
  const chairs = []; const ch = (x, z, r) => { chair(x, z, r); chairs.push({ x, z, r }); };
  for (const z of [.42, .95, 1.5]) ch(W - .36, z, -Math.PI / 2); for (const z of [1.3, 1.8, 2.32]) ch(.55, z, Math.PI / 2);

  // ===== драцены в углу
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const [px, pz, hh] of [[.36, .36, 1.05], [.78, .33, .92]]) { lathe('pot', px, 0, pz, [[0, 0], [.1, 0], [.135, .22], [.145, .24], [.13, .24], [.125, .21]]); { const g = new T.CircleGeometry(.125, 20); add('soil', g, mat(px, .212, pz, -Math.PI / 2)); }
    tube('soil', [V(px, .2, pz), V(px + .02, hh * .6, pz), V(px, hh, pz + .01)], .016, 8, 6);
    for (let i = 0; i < 26; i++) { const a = i * 2.399 + rnd() * .4, y = hh * (.52 + .5 * i / 26), len = .34 + rnd() * .2, up = .16 + rnd() * .22, w = .03 + rnd() * .012, g = new T.PlaneGeometry(1, 1, 2, 9), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = p.getY(k) + .5, sx = p.getX(k), ww = w * Math.pow(Math.sin(Math.min(1, t * 1.02 + .06) * 3.02), .7); const rr = len * (t - .18 * t * t * t), yy = up * Math.sin(t * 2.0) * 1.1 - .34 * t * t * t * len / .4; p.setXYZ(k, sx * 2 * ww, yy + Math.abs(sx) * .02, rr); } g.computeVertexNormals(); add('leaf', g, mat(px, y, pz, 0, a, 0)); }
    solid(px - .13, 0, pz - .13, px + .13, .5, pz + .13); }

  // ===== кухня (фото 6)
  const cab = (x0, y0, z0, x1, y1, z1, m = 'dark') => rbox(m, x0, y0, z0, x1, y1, z1, .004);
  { // барная стойка: столешница с круглым краем и хромированная нога
    const z0 = 3.42, z1 = 4.0, y = .9, sh = new T.Shape(); sh.moveTo(0, -z1); sh.lineTo(1.75, -z1); sh.absarc(1.75, -(z0 + z1) / 2, (z1 - z0) / 2, -Math.PI / 2, Math.PI / 2, false); sh.lineTo(0, -z0); sh.closePath(); const g = new T.ExtrudeGeometry(sh, { depth: .03, bevelSize: .006, bevelThickness: .006, bevelSegments: 2, curveSegments: 24 }); add('top', g, mat(0, y - .036, 0, -Math.PI / 2));
    cab(.0, .1, z0 + .03, .98, y - .04, z1 - .02); cab(.0, 0, z0 + .06, .95, .1, z1 - .05, 'black'); cyl('steel', 1.72, 0, .87, 3.71, .032); cyl('steel', 1.72, 0, .012, 3.71, .06);
    for (const a of [.33, .66]) box('steel', a - .002, .12, z1 - .022, a + .002, .85, z1 - .017); solid(0, 0, z0 + .03, .98, .87, z1); solid(0, .86, z0, 2.03, .9, z1, 1);
    // на стойке: кухонная машина, миска, пакет с капустой, розетка
    rbox('pvc', .28, .9, 3.6, .52, .99, 3.86, .03); lathe('steel', .42, .99, 3.72, [[0, 0], [.07, .0], [.1, .09], [.1, .11], [0, .12]]); rbox('pvc', .25, .95, 3.66, .3, 1.2, 3.8, .02); rbox('pvc', .25, 1.16, 3.67, .5, 1.22, 3.79, .025); lathe('blanket', .78, .9, 3.6, [[0, .0], [.09, .0], [.13, .045], [.12, .045], [.08, .012]]); { const g = new T.IcosahedronGeometry(.085, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .08 * Math.sin(p.getX(i) * 60) * Math.sin(p.getY(i) * 50 + p.getZ(i) * 40); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * .9, p.getZ(i) * k); } g.computeVertexNormals(); add('green', g, mat(1.05, .975, 3.72)); } }
  // колонна с духовкой и микроволновкой у стены x=0
  cab(0, 0, 4.0, .6, 1.42, 4.62); rbox('black', .595, .62, 4.03, .612, 1.36, 4.59, .006); rbox('steel', .612, 1.2, 4.08, .635, 1.215, 4.54, .004); rbox('steel', .605, 1.25, 4.03, .616, 1.36, 4.59, .003); for (const z of [4.12, 4.5]) { const g = new T.CylinderGeometry(.016, .018, .02, 16); add('black', g, mat(.625, 1.305, z, 0, 0, Math.PI / 2)); }
  rbox('top', 0, 1.42, 4.0, .62, 1.45, 4.62, .004); rbox('steel', .06, 1.45, 4.08, .42, 1.72, 4.56, .008); rbox('black', .42, 1.47, 4.1, .425, 1.7, 4.44, .004); lathe('teal', .2, 1.45, 3.95, [[0, 0], [.065, 0], [.085, .25], [.08, .25], [.06, .01]]); solid(0, 0, 4.0, .6, 1.72, 4.62);
  // тёмные полки над стойкой
  for (const y of [1.45, 2.0]) { rbox('dark', 0, y, 3.28, .32, y + .035, 4.0, .004); for (const z of [3.5, 3.85]) tube('white', [V(.01, y - .11, z), V(.06, y - .1, z), V(.12, y - .05, z), V(.14, y, z)], .012, 8, 6); } solid(0, 1.45, 3.28, .32, 1.485, 4.0, 0); rbox('dark', 0, 2.42, 3.28, .36, 2.45, 4.62, .004);
  cyl('white', .16, 1.485, 1.6, 3.45, .035); for (let i = 0; i < 14; i++) { const g = new T.SphereGeometry(.016, 6, 5); add(i % 3 ? 'seat' : 'leaf', g, mat(.16 + Math.sin(i * 2.4) * .05, 1.63 + (i % 4) * .02, 3.45 + Math.cos(i * 2.4) * .05)); } rbox('dark', .06, 2.035, 3.45, .26, 2.1, 3.85, .01);
  // нижние шкафы и столешница буквой Г
  cab(0, .1, 4.62, .58, .86, L); cab(.58, .1, L - .58, 2.02, .86, L); cab(0, 0, 4.62, .53, .1, L, 'black'); cab(.5, 0, L - .53, 2.0, .1, L, 'black');
  rbox('top', 0, .86, 4.62, .62, .9, L, .006); rbox('top', .6, .86, L - .62, 2.04, .9, L, .006); solid(0, 0, 4.62, .62, .9, L); solid(.6, 0, L - .62, 2.04, .9, L);
  for (const z of [5.1, 5.6, 6.05]) { box('steel', .579, .12, z - .002, .584, .85, z + .002); rbox('steel', .585, .74, z + .1, .6, .752, z + .36, .004); }
  for (const x of [1.1, 1.62]) { box('steel', x - .002, .12, L - .584, x + .002, .85, L - .579); } rbox('steel', .85, .74, L - .6, 1.45, .752, L - .585, .004);
  // мойка и кран
  rbox('steel', .12, .895, 5.5, .5, .904, 6.0, .003); rbox('black', .15, .9, 5.53, .47, .906, 5.97, .003); tube('steel', [V(.09, .9, 5.75), V(.09, 1.15, 5.75), V(.13, 1.21, 5.75), V(.22, 1.2, 5.75), V(.25, 1.12, 5.75)], .009, 20, 8);
  // плита, кастрюли, вытяжка
  rbox('black', .82, .9, L - .56, 1.42, .912, L - .06, .004); for (const [x, z] of [[.98, -.42], [1.27, -.42], [.98, -.2], [1.27, -.2]]) { add('iron', new T.TorusGeometry(.07, .006, 6, 20), mat(x, .925, L + z, Math.PI / 2)); }
  lathe('black', .98, .93, L - .3, [[0, 0], [.09, 0], [.105, .1], [.11, .105], [.05, .135], [.012, .14], [.015, .16], [0, .165]]); lathe('steel', 1.27, .93, L - .3, [[0, 0], [.1, 0], [.1, .1], [.105, .104], [.05, .125], [.012, .13], [.015, .15], [0, .155]]);
  { const g = new T.CylinderGeometry(.11, .42, .22, 4, 1); g.rotateY(Math.PI / 4); g.scale(1, 1, .72); add('dark', g, mat(1.12, 1.66, L - .22)); rbox('steel', .82, 1.53, L - .44, 1.42, 1.555, L, .004); rbox('steel', 1.02, 1.76, L - .24, 1.22, 2.25, L, .006); } solid(.82, 1.5, L - .44, 1.42, 1.8, L, 0);
  // верхние шкафы
  const up = (x0, z0, x1, z1) => { cab(x0, 1.45, z0, x1, 2.2, z1, 'cream'); solid(x0, 1.45, z0, x1, 2.25, z1, 0); };
  up(.35, L - .34, .8, L); up(1.44, L - .34, 2.04, L); rbox('dark', .3, 2.2, L - .37, 2.08, 2.25, L, .004); up(0, 4.62, .34, L - .0); rbox('dark', 0, 2.2, 4.0, .37, 2.25, L, .004); cab(0, 1.74, 4.0, .34, 2.2, 4.62, 'cream');
  for (const z of [4.62, 5.1, 5.58, 6.06]) { box('dark', .339, 1.46, z - .0015, .343, 2.19, z + .0015); rbox('steel', .342, 1.5, z + .1, .356, 1.511, z + .34, .004); } for (const x of [.46, 1.62]) rbox('steel', x, 1.5, L - .356, x + .24, 1.511, L - .342, .004);
  // фартук
  plane('splash', V(.0, .9, L - .008).add(V(2.04, 0, 0)), X.clone().negate(), Y, 2.04, .56, [1, 1]); plane('splash', V(.008, .9, L), Z.clone().negate(), Y, L - 4.62, .56, [1, 1]);
  // бутылка масла, приборы
  lathe('glass', .7, .9, L - .2, [[0, 0], [.032, 0], [.034, .16], [.014, .22], [.014, .26], [0, .26]], 16); cyl('black', 1.62, .9, 1.06, L - .16, .045); for (let i = 0; i < 4; i++) tube('steel', [V(1.6 + i * .013, 1.0, L - .16), V(1.58 + i * .025, 1.24 + (i % 2) * .04, L - .15)], .006, 2, 5);
  // холодильник
  rbox('pvc', 2.12, .03, L - .64, 2.74, 1.88, L - .02, .02); box('black', 2.13, .78, L - .645, 2.73, .786, L - .6); rbox('steel', 2.16, .9, L - .675, 2.18, 1.3, L - .64, .006); solid(2.12, 0, L - .64, 2.74, 1.88, L);

  // ===== улица
  { const g = new T.PlaneGeometry(9, 2.6, 180, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 34) * .03); g.computeVertexNormals(); add('fence', g, mat(2, .35, -2.6)); for (const y of [1.1, .7]) box('fence', -2.5, y, -2.62, 6.5, y + .02, -2.56); box('snow', -2.6, 1.62, -3.1, 6.6, 1.8, -2.5); box('snow', -6, 1.7, -7, 9, 2.15, -5.5); }
  box('snow', -30, -.9, -8, -.6, -.7, 25);
  const roof = (x, z, w, d, h) => { box('house', x - w / 2, -.7, z - d / 2, x + w / 2, h, z + d / 2); const g = new T.CylinderGeometry(.01, 1, 1, 4, 1); g.rotateY(Math.PI / 4); g.scale(w * .78, h * .42, d * .78); add('snow', g, mat(x, h + h * .21, z)); };
  roof(-15, 1, 6, 5, 1.5); roof(-19, -4, 7, 6, 1.8); roof(-13, -7.5, 5, 4, 1.4); roof(-24, 6.5, 6, 6, 1.0); box('house', -5.2, -.7, -4, -5, .5, 12); box('snow', -5.3, .5, -4, -4.9, .6, 12);

  // толстая невидимая оболочка — чтобы солнце не просачивалось в углах
  const shell = []; const sh = (...b) => shell.push(b), t = .35, w2 = WIN2;
  const e = .012, w1 = WIN1; // чуть отступаем от видимых стен, чтобы плоскости не мерцали
  sh(-.06, -t, -t, -e, w2.y0 - e, L + t); sh(-.06, w2.y1 + e, -t, -e, H + t, L + t); sh(-.06, w2.y0 - e, -t, -e, w2.y1 + e, w2.a - e); sh(-.06, w2.y0 - e, w2.b + e, -e, w2.y1 + e, L + t);
  sh(-t, -t, -t, W + t, w1.y0 - e, -e); sh(-t, w1.y1 + e, -t, W + t, H + t, -e); sh(-t, w1.y0 - e, -t, w1.a - e, w1.y1 + e, -e); sh(w1.b + e, w1.y0 - e, -t, W + t, w1.y1 + e, -e);
  sh(-t, H + e, -t, W + t, H + t, L + t); sh(-t, -t, L + e, W + t, H + t, L + t); sh(W + e, -t, -t, W + t, H + t, L + t); sh(-t, -t, -t, W + t, -e, L + t);
  return { parts, col, chairs, tileZ, shell };
}
