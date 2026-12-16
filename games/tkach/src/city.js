import * as THREE from 'three';
import { rng, canvasTex, clamp } from './util.js';

export const N = 18, PITCH = 80, ROAD = 20, HALF = (N * PITCH) / 2; // 720
export const WATER_X0 = HALF + 10, FAR_X0 = 1720;
export const BRIDGE = { z: 0, x0: HALF + 6, x1: FAR_X0, deckY: 26, w: 22, towers: [960, 1480], towerH: 172 };
export const BOUNDS = { x0: -HALF - 40, x1: FAR_X0 + 40, z0: -HALF - 40, z1: HALF + 40 };

const PALETTE = [
  // [colour, style]  style 0 = glass curtain, 1 = punched windows, 2 = ribbon windows
  [0x3f6fc0, 0], [0x3fb0b8, 0], [0x2c3f86, 0], [0x8fb8e0, 0], [0x5a4fb0, 0],
  [0xc0453a, 1], [0x9a3448, 1], [0xf0dcb0, 1], [0xe8964f, 1], [0xd0607a, 1], [0xb85a3a, 1],
  [0xf2c74e, 2], [0xe6e0f2, 2], [0x7a6ac8, 2], [0x50b8a0, 2], [0xf0a0a8, 2],
]

function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function makeBuildingMaterial(shared) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0.0, envMapIntensity: 1.0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = shared.uNight;
    sh.uniforms.uTime = shared.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aColor; attribute vec2 aParams;
        varying vec3 vWPos; varying vec3 vWNrm; varying vec3 vBCol; varying vec2 vBPar; varying float vTop;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 bwp = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        vWPos = bwp.xyz;
        vWNrm = mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal;
        vBCol = aColor; vBPar = aParams;
        vTop = (modelMatrix * instanceMatrix * vec4(0.0, 1.0, 0.0, 1.0)).y;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uNight; uniform float uTime;
        varying vec3 vWPos; varying vec3 vWNrm; varying vec3 vBCol; varying vec2 vBPar; varying float vTop;
        float bh(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 bN = normalize(vWNrm);
        float bWall = 1.0 - step(0.6, abs(bN.y));
        float bu = abs(bN.x) > 0.5 ? vWPos.z : vWPos.x;
        float bStyle = vBPar.x, bSeed = vBPar.y;
        float bGlass = 0.0; vec3 bEmit = vec3(0.0); float bRough = 0.85;
        if (bWall > 0.5) {
          float fh = 3.7;
          float cw = bStyle < 0.5 ? 1.7 : (bStyle < 1.5 ? 2.9 : 3.6);
          vec2 c = vec2(bu / cw, vWPos.y / fh);
          vec2 id = floor(c), f = fract(c);
          vec2 fw = max(fwidth(c), vec2(1e-4));
          vec2 m = bStyle < 0.5 ? vec2(0.05, 0.07) : (bStyle < 1.5 ? vec2(0.25, 0.24) : vec2(0.04, 0.3));
          float wx = smoothstep(m.x - fw.x, m.x + fw.x, f.x) * smoothstep(m.x - fw.x, m.x + fw.x, 1.0 - f.x);
          float wy = smoothstep(m.y - fw.y, m.y + fw.y, f.y) * smoothstep(m.y - fw.y, m.y + fw.y, 1.0 - f.y);
          float far = smoothstep(0.07, 0.28, max(fw.x, fw.y));
          float cov = (1.0 - 2.0 * m.x) * (1.0 - 2.0 * m.y);
          float w = mix(wx * wy, cov, far);
          vec2 gid = vec2(floor(id.x / (bStyle < 0.5 ? 6.0 : 3.0)), id.y);
          float r = bh(gid + bSeed * 17.0), r2 = bh(vec2(floor(id.x / 2.0), id.y) * 1.37 + bSeed * 3.1 + 7.0);
          r2 = mix(r2, 0.5, far);
          float street = 1.0 - step(4.6, vWPos.y);
          if (street > 0.5) {
            float sf = fract(bu / 6.0);
            w = mix(smoothstep(0.06, 0.1, sf) * smoothstep(0.06, 0.1, 1.0 - sf) * step(0.5, vWPos.y) * step(vWPos.y, 3.9), 0.55, far);
          }
          vec3 glassC = bStyle < 0.5 ? vBCol * mix(0.55 + 0.5 * r2, 0.8, far) : vec3(0.05, 0.06, 0.08);
          vec3 frameC = bStyle < 0.5 ? vec3(0.2, 0.21, 0.24) : vBCol;
          diffuseColor.rgb = mix(frameC, glassC, w);
          float lc = mix(0.06, 0.45, uNight);
          if (street > 0.5) lc = mix(0.6, 1.0, uNight);
          float lit = step(1.0 - lc, fract(r * 13.7));
          vec3 lcol = mix(vec3(1.0, 0.68, 0.36), vec3(0.78, 0.88, 1.0), step(0.72, r2));
          if (street > 0.5) lcol = vec3(1.0, 0.8, 0.55);
          // interior mapping: a fake room behind every window (near only)
          vec3 room = vec3(0.0);
          float near = 1.0 - smoothstep(0.015, 0.07, max(fw.x, fw.y));
          if (near > 0.01 && w > 0.01) {
            vec3 vd = normalize(vWPos - cameraPosition);
            vec3 tg = abs(bN.x) > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
            float du = dot(vd, tg), dv = vd.y, dd = max(1e-3, -dot(vd, bN));
            vec2 cs = vec2(cw, fh);
            if (street > 0.5) { cs = vec2(6.0, 4.6); }
            vec2 o = (street > 0.5 ? vec2(fract(bu / 6.0), vWPos.y / 4.6) : f) * cs;
            float D = 4.5;
            float tx = ((du > 0.0 ? cs.x : 0.0) - o.x) / (abs(du) < 1e-4 ? 1e-4 : du);
            float ty = ((dv > 0.0 ? cs.y : 0.0) - o.y) / (abs(dv) < 1e-4 ? 1e-4 : dv);
            float tz = D / dd;
            float tt = min(min(tx, ty), tz);
            vec3 hp = vec3(o + vec2(du, dv) * tt, dd * tt);
            float rr = bh(id * 2.71 + bSeed);
            vec3 rc = mix(vec3(0.78, 0.7, 0.58), vec3(0.58, 0.64, 0.72), step(0.5, rr));
            rc = mix(rc, vec3(0.7, 0.55, 0.5), step(0.82, rr));
            if (tt == tz) {
              room = rc;
              float desk = step(hp.y, 1.0) * step(0.25, fract(hp.x / cs.x + rr)) * step(fract(hp.x / cs.x + rr), 0.75);
              float pic = step(1.6, hp.y) * step(hp.y, 2.4) * step(0.35, fract(hp.x / cs.x * 1.0 + rr * 3.0)) * step(fract(hp.x / cs.x + rr * 3.0), 0.6);
              room *= 1.0 - 0.55 * desk;
              room = mix(room, vec3(0.25, 0.35, 0.5) * (0.6 + rr), pic * 0.8);
            } else if (tt == ty) {
              room = dv > 0.0 ? rc * 1.05 + vec3(0.3) * step(0.92, fract(hp.z / 2.0)) : vec3(0.28, 0.2, 0.14);
            } else {
              room = rc * 0.7;
            }
            room *= mix(1.0, 0.45, smoothstep(0.0, D, hp.z));
            // blinds on some windows
            float blind = step(0.7, bh(id + 3.3)) * step(1.0 - bh(id * 0.7 + 1.0) * 0.8, f.y);
            room = mix(room, vec3(0.7, 0.66, 0.6) * (0.8 + 0.2 * step(0.5, fract(vWPos.y * 9.0))), blind);
          }
          float roomLight = lit > 0.5 ? (0.35 + 0.9 * uNight) : (0.07 * (1.0 - uNight) + 0.01);
          vec3 nearE = room * (lit > 0.5 ? lcol : vec3(0.85, 0.9, 1.0)) * roomLight;
          vec3 farE = lcol * lc * (0.1 + 0.75 * uNight) * 0.8;
          bEmit = w * mix(farE, nearE * (bStyle < 0.5 ? 0.45 : 1.0), near);
          // painted trims: light window frames on masonry, cornice band at the top
          if (bStyle > 0.5 && bStyle < 1.5) {
            float tx = smoothstep(m.x - 0.08 - fw.x, m.x - 0.08, f.x) * smoothstep(m.x - 0.08 - fw.x, m.x - 0.08, 1.0 - f.x);
            float ty = smoothstep(m.y - 0.07 - fw.y, m.y - 0.07, f.y) * smoothstep(m.y - 0.07 - fw.y, m.y - 0.07, 1.0 - f.y);
            float trim = tx * ty * (1.0 - w) * (1.0 - far);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.88, 0.82), trim);
          }
          float corn = smoothstep(1.6, 1.4, vTop - vWPos.y) - smoothstep(0.5, 0.3, vTop - vWPos.y) * 0.4;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.86, 0.8) * 0.9, clamp(corn, 0.0, 1.0) * 0.85);
          bEmit *= 1.0 - clamp(corn, 0.0, 1.0);
          float fl = mix(bh(vec2(id.y, bSeed)), 0.5, far);
          diffuseColor.rgb *= 0.85 + 0.3 * fl;
          bGlass = w;
          bRough = mix(0.85, bStyle < 0.5 ? 0.03 + 0.1 * r2 : 0.06, w);
        } else {
          vec2 rp = vWPos.xz;
          float n = bh(floor(rp * 0.5)) * 0.12 + bh(floor(rp * 2.0)) * 0.06;
          float edge = 0.0;
          diffuseColor.rgb = vec3(0.34, 0.33, 0.32) * (0.85 + n);
          bRough = 0.95;
        }
        diffuseColor.rgb *= mix(0.5, 1.0, smoothstep(0.0, 24.0, vWPos.y)) * mix(1.0, 1.12, smoothstep(0.0, 160.0, vWPos.y));`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = bRough;`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = bGlass * (bStyle < 0.5 ? 0.8 : 0.0);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += bEmit;`);
  };
  return mat;
}

function makeGroundMaterial(shared) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = shared.uNight;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uNight; varying vec3 vWPos;
        float gh(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
        float gn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(gh(i),gh(i+vec2(1,0)),f.x), mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float mx = mod(vWPos.x + ${HALF.toFixed(1)}, ${PITCH.toFixed(1)});
        float mz = mod(vWPos.z + ${HALF.toFixed(1)}, ${PITCH.toFixed(1)});
        float dx = min(mx, ${PITCH.toFixed(1)} - mx);
        float dz = min(mz, ${PITCH.toFixed(1)} - mz);
        float nz = gn(vWPos.xz * 0.35) * 0.5 + gn(vWPos.xz * 2.1) * 0.3;
        vec3 asphalt = vec3(0.085, 0.085, 0.095) * (0.8 + nz * 0.5);
        vec3 col = asphalt;
        float aa = fwidth(vWPos.x) + fwidth(vWPos.z);
        float paint = 0.0; vec3 pc = vec3(0.85);
        bool rz = dx < 10.0, rx = dz < 10.0;
        if (rz && !rx) {
          float yel = smoothstep(0.1 + aa, 0.1, abs(dx - 0.25)) ;
          if (yel > 0.0) { paint = yel; pc = vec3(0.85, 0.62, 0.1); }
          float dash = step(fract(vWPos.z / 7.0), 0.45);
          paint = max(paint, smoothstep(0.08 + aa, 0.08, abs(dx - 3.6)) * dash);
          paint = max(paint, smoothstep(0.08 + aa, 0.08, abs(dx - 9.2)));
          col *= 1.0 - 0.25 * smoothstep(1.5, 0.0, abs(dx - 1.9)) - 0.25 * smoothstep(1.5, 0.0, abs(dx - 5.6));
        } else if (rx && !rz) {
          float yel = smoothstep(0.1 + aa, 0.1, abs(dz - 0.25));
          if (yel > 0.0) { paint = yel; pc = vec3(0.85, 0.62, 0.1); }
          float dash = step(fract(vWPos.x / 7.0), 0.45);
          paint = max(paint, smoothstep(0.08 + aa, 0.08, abs(dz - 3.6)) * dash);
          paint = max(paint, smoothstep(0.08 + aa, 0.08, abs(dz - 9.2)));
          col *= 1.0 - 0.25 * smoothstep(1.5, 0.0, abs(dz - 1.9)) - 0.25 * smoothstep(1.5, 0.0, abs(dz - 5.6));
        } else if (rx && rz) {
          if (dz > 6.5 && dz < 9.5) paint = step(0.5, fract(vWPos.x * 0.7));
          if (dx > 6.5 && dx < 9.5) paint = step(0.5, fract(vWPos.z * 0.7));
        }
        paint *= 0.85 + 0.15 * nz;
        col = mix(col, pc, paint * 0.8);
        float puddle = smoothstep(0.7, 0.74, gn(vWPos.xz * 0.06 + 3.0));
        diffuseColor.rgb = col * (1.0 - puddle * 0.5);
        float gRough = mix(0.92, 0.22, puddle);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = gRough;`);
  };
  return mat;
}

function makeWaterNormal() {
  const S = 256, h = new Float32Array(S * S);
  const r = rng(77);
  const waves = [];
  for (let i = 0; i < 24; i++) waves.push([Math.floor(r.range(1, 9)) * (r() < 0.5 ? -1 : 1), Math.floor(r.range(1, 9)) * (r() < 0.5 ? -1 : 1), r() * 6.28, r.range(0.3, 1) / (i * 0.3 + 1)]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0;
    for (const [a, b, p, amp] of waves) v += Math.sin(((a * x + b * y) / S) * Math.PI * 2 + p) * amp;
    h[y * S + x] = v;
  }
  return canvasTex(S, S, (g) => {
    const img = g.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const hx = h[y * S + ((x + 1) % S)] - h[y * S + ((x - 1 + S) % S)];
      const hy = h[((y + 1) % S) * S + x] - h[((y - 1 + S) % S) * S + x];
      let nx = -hx * 0.9, ny = -hy * 0.9, nz = 1;
      const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      const i = (y * S + x) * 4;
      img.data[i] = (nx * 0.5 + 0.5) * 255; img.data[i + 1] = (ny * 0.5 + 0.5) * 255; img.data[i + 2] = (nz * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, { linear: true, repeat: true });
}

function billboardTex(text, sub, bg, fg) {
  return canvasTex(512, 220, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, bg[0]); gr.addColorStop(1, bg[1]);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 92px Arial Black, Arial, sans-serif';
    g.fillText(text, w / 2, h * 0.43);
    g.font = '700 34px Arial, sans-serif';
    g.fillText(sub, w / 2, h * 0.78);
  });
}

export class City {
  constructor(scene, shared, quality) {
    this.scene = scene;
    this.shared = shared;
    this.boxes = [];
    this.roofs = []; // spawn/collectible candidate points
    this.parks = [];
    this.crateSpots = [];
    const r = rng(1337);
    this.r = r;
    this._layout(r);
    this._buildGrid();
    this._buildMeshes(r, quality);
  }

  // ------------------------------------------------------------------ layout
  addBox(x0, y0, z0, x1, y1, z1, o = {}) {
    const b = { x0, y0, z0, x1, y1, z1, solid: o.solid !== false, anchor: o.anchor !== false, col: o.col, style: o.style ?? -1, seed: o.seed ?? 0, kind: o.kind || 'b', id: this.boxes.length };
    this.boxes.push(b);
    return b;
  }

  _layout(r) {
    const c1 = [180, -120], c2 = [-330, 260];
    this.blockInfo = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x0 = -HALF + i * PITCH + ROAD / 2, z0 = -HALF + j * PITCH + ROAD / 2;
      const cx = x0 + 30, cz = z0 + 30;
      const park = (i >= 3 && i <= 5 && j >= 11 && j <= 14) || (i === N - 1 && (j === 8 || j === 9 || j === 10)) || (r() < 0.035 && Math.hypot(cx - c1[0], cz - c1[1]) > 260);
      this.blockInfo.push({ i, j, x0, z0, park });
      if (park) { this.parks.push({ x0, z0, x1: x0 + 60, z1: z0 + 60 }); continue; }
      const d1 = Math.hypot(cx - c1[0], cz - c1[1]), d2 = Math.hypot(cx - c2[0], cz - c2[1]);
      const edge = Math.max(Math.abs(cx), Math.abs(cz)) / HALF;
      let hBase = 16 + r() * 22 + 250 * Math.exp(-(d1 * d1) / (2 * 190 * 190)) * (0.45 + r() * 0.75)
        + 170 * Math.exp(-(d2 * d2) / (2 * 160 * 160)) * (0.4 + r() * 0.8);
      hBase *= 1 - edge * 0.35;
      const bx0 = x0 + 4, bz0 = z0 + 4, S = 52;
      const t = r();
      if (t < 0.3) {
        // one large building / tower
        const ins = r.range(0, 8);
        this._tower(r, bx0 + ins, bz0 + r.range(0, 8), bx0 + S - r.range(0, 8), bz0 + S - ins, hBase * r.range(0.9, 1.3));
      } else if (t < 0.6) {
        // two buildings
        const split = r.range(20, 32), gap = r() < 0.5 ? 0 : r.range(3, 6);
        if (r() < 0.5) {
          this._tower(r, bx0, bz0, bx0 + split, bz0 + S, hBase * r.range(0.6, 1.2));
          this._tower(r, bx0 + split + gap, bz0, bx0 + S, bz0 + S, hBase * r.range(0.5, 1.1));
        } else {
          this._tower(r, bx0, bz0, bx0 + S, bz0 + split, hBase * r.range(0.6, 1.2));
          this._tower(r, bx0, bz0 + split + gap, bx0 + S, bz0 + S, hBase * r.range(0.5, 1.1));
        }
      } else {
        // four smaller buildings
        const sx = r.range(22, 30), sz = r.range(22, 30), g = r() < 0.5 ? 0 : 3;
        this._tower(r, bx0, bz0, bx0 + sx, bz0 + sz, hBase * r.range(0.35, 1.0));
        this._tower(r, bx0 + sx + g, bz0, bx0 + S, bz0 + sz, hBase * r.range(0.35, 1.0));
        this._tower(r, bx0, bz0 + sz + g, bx0 + sx, bz0 + S, hBase * r.range(0.35, 1.0));
        this._tower(r, bx0 + sx + g, bz0 + sz + g, bx0 + S, bz0 + S, hBase * r.range(0.35, 1.0));
      }
    }
    this._bridge();
  }

  _tower(r, x0, z0, x1, z1, h) {
    h = clamp(h, 12, 330);
    const [col, style] = r.pick(PALETTE);
    const seed = r() * 100;
    const o = { col, style, seed };
    let y = 0;
    const segs = h > 110 && r() < 0.75 ? r.int(2, 3) : h > 60 && r() < 0.4 ? 2 : 1;
    let bx0 = x0, bz0 = z0, bx1 = x1, bz1 = z1;
    for (let s = 0; s < segs; s++) {
      const top = s === segs - 1 ? h : y + (h - y) * r.range(0.35, 0.6);
      this.addBox(bx0, y, bz0, bx1, top, bz1, o);
      y = top;
      const w = bx1 - bx0, d = bz1 - bz0;
      const ix = Math.min(r.range(2, 6), w * 0.18), iz = Math.min(r.range(2, 6), d * 0.18);
      bx0 += ix; bx1 -= ix; bz0 += iz; bz1 -= iz;
    }
    const tb = this.boxes[this.boxes.length - 1];
    const cx = (tb.x0 + tb.x1) / 2, cz = (tb.z0 + tb.z1) / 2;
    const w = tb.x1 - tb.x0, d = tb.z1 - tb.z0;
    // roof details
    this.roofs.push({ x: cx, y: h, z: cz, w, d });
    if (h > 150 && r() < 0.45) {
      this.addBox(cx - 1, h, cz - 1, cx + 1, h + r.range(18, 45), cz + 1, { kind: 'spire', col: 0x555a63, style: 1, seed });
    }
    if (w > 14 && d > 14) {
      if (r() < 0.55) this.addBox(cx - 2.5 + r.range(-3, 3), h, cz - 2 + r.range(-3, 3), cx + 2.5, h + 3.2, cz + 2.5, { kind: 'hut', col: 0x8d8780, style: 1, seed: 0 });
      if (h < 120 && r() < 0.5) {
        const tx = tb.x0 + 4 + r() * (w - 8), tz = tb.z0 + 4 + r() * (d - 8);
        this.tanks = this.tanks || [];
        this.tanks.push([tx, h, tz]);
        this.addBox(tx - 2, h, tz - 2, tx + 2, h + 6.5, tz + 2, { kind: 'tank' });
      }
      const nac = r.int(0, 3);
      this.acs = this.acs || [];
      for (let k = 0; k < nac; k++) {
        const ax = tb.x0 + 3 + r() * (w - 6), az = tb.z0 + 3 + r() * (d - 6);
        this.acs.push([ax, h, az]);
        this.addBox(ax - 1, h, az - 1.5, ax + 1, h + 1.2, az + 1.5, { kind: 'ac' });
      }
      if (h > 30 && h < 140 && r() < 0.12) {
        this.signs = this.signs || [];
        const along = r() < 0.5;
        const sx = cx, sz = cz;
        this.signs.push([sx, h, sz, along, r.int(0, 4)]);
        if (along) this.addBox(sx - 7, h + 4, sz - 0.4, sx + 7, h + 10, sz + 0.4, { kind: 'sign' });
        else this.addBox(sx - 0.4, h + 4, sz - 7, sx + 0.4, h + 10, sz + 7, { kind: 'sign' });
      }
      if (r() < 0.4) this.crateSpots.push([tb.x0 + 3 + r() * (w - 6), h, tb.z0 + 3 + r() * (d - 6)]);
    }
    if (h > 110) {
      this.aviation = this.aviation || [];
      this.aviation.push([tb.x0 + 0.5, h + 0.5, tb.z0 + 0.5], [tb.x1 - 0.5, h + 0.5, tb.z1 - 0.5]);
    }
  }

  _bridge() {
    const B = BRIDGE;
    const hz = B.w / 2;
    this.addBox(B.x0, B.deckY - 2.2, -hz, B.x1, B.deckY, hz, { kind: 'deck' });
    // side rails (low, so we can run along them)
    for (const tx of B.towers) {
      for (const s of [-1, 1]) {
        this.addBox(tx - 3, -6, s * hz - 3 + (s > 0 ? 0 : 0), tx + 3, B.towerH, s * hz + 3, { kind: 'tower' });
      }
      for (const y of [B.deckY + 34, B.deckY + 92, B.towerH - 8]) this.addBox(tx - 2.5, y, -hz, tx + 2.5, y + 5, hz, { kind: 'beam' });
    }
    // main cables (raycast-only anchors)
    this.cablePts = [];
    const pts = [];
    const [t0, t1] = B.towers;
    const yT = B.towerH - 1;
    const seg = (xa, ya, xb, yb, sag) => {
      for (let k = 0; k <= 40; k++) {
        const u = k / 40;
        const x = xa + (xb - xa) * u;
        const y = ya + (yb - ya) * u - sag * 4 * u * (1 - u);
        pts.push([x, y]);
      }
    };
    seg(B.x0 + 4, B.deckY + 2, t0, yT, -10);
    seg(t0, yT, t1, yT, yT - B.deckY - 6);
    seg(t1, yT, B.x1 - 4, B.deckY + 2, -10);
    this.cablePts = pts;
    for (const s of [-1, 1]) {
      const z = s * (hz - 0.5);
      for (let k = 0; k < pts.length - 1; k += 2) {
        const [xa, ya] = pts[k], [xb, yb] = pts[Math.min(k + 2, pts.length - 1)];
        this.addBox(Math.min(xa, xb), Math.min(ya, yb) - 0.6, z - 0.6, Math.max(xa, xb), Math.max(ya, yb) + 0.6, z + 0.6, { kind: 'cable', solid: false });
      }
    }
  }

  // ------------------------------------------------------------------ spatial grid
  _buildGrid() {
    const C = 40;
    this.C = C;
    this.gx0 = BOUNDS.x0 - 40; this.gz0 = BOUNDS.z0 - 40;
    this.gw = Math.ceil((BOUNDS.x1 - this.gx0 + 40) / C);
    this.gd = Math.ceil((BOUNDS.z1 - this.gz0 + 40) / C);
    this.cells = Array.from({ length: this.gw * this.gd }, () => []);
    for (const b of this.boxes) {
      const i0 = Math.max(0, Math.floor((b.x0 - this.gx0) / C)), i1 = Math.min(this.gw - 1, Math.floor((b.x1 - this.gx0) / C));
      const j0 = Math.max(0, Math.floor((b.z0 - this.gz0) / C)), j1 = Math.min(this.gd - 1, Math.floor((b.z1 - this.gz0) / C));
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) this.cells[i + j * this.gw].push(b);
    }
    this._stamp = new Uint32Array(this.boxes.length);
    this._stampId = 1;
  }

  query(x0, z0, x1, z1, out) {
    out.length = 0;
    const C = this.C;
    const i0 = Math.max(0, Math.floor((x0 - this.gx0) / C)), i1 = Math.min(this.gw - 1, Math.floor((x1 - this.gx0) / C));
    const j0 = Math.max(0, Math.floor((z0 - this.gz0) / C)), j1 = Math.min(this.gd - 1, Math.floor((z1 - this.gz0) / C));
    const st = ++this._stampId;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      for (const b of this.cells[i + j * this.gw]) {
        if (this._stamp[b.id] === st) continue;
        this._stamp[b.id] = st;
        out.push(b);
      }
    }
    return out;
  }

  // ray vs AABB set with 2D DDA over the grid. Returns {t, p, n, box} or null.
  raycast(o, d, maxT, filter) {
    const C = this.C;
    let cx = Math.floor((o.x - this.gx0) / C), cz = Math.floor((o.z - this.gz0) / C);
    const sx = d.x > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1;
    const tdx = Math.abs(d.x) > 1e-9 ? C / Math.abs(d.x) : Infinity;
    const tdz = Math.abs(d.z) > 1e-9 ? C / Math.abs(d.z) : Infinity;
    let tmx = Math.abs(d.x) > 1e-9 ? ((d.x > 0 ? (cx + 1) * C : cx * C) + this.gx0 - o.x) / d.x : Infinity;
    let tmz = Math.abs(d.z) > 1e-9 ? ((d.z > 0 ? (cz + 1) * C : cz * C) + this.gz0 - o.z) / d.z : Infinity;
    let best = maxT, hit = null;
    const st = ++this._stampId;
    let tEnter = 0;
    for (let iter = 0; iter < 400; iter++) {
      if (cx >= 0 && cz >= 0 && cx < this.gw && cz < this.gd) {
        for (const b of this.cells[cx + cz * this.gw]) {
          if (this._stamp[b.id] === st) continue;
          this._stamp[b.id] = st;
          if (filter && !filter(b)) continue;
          const r = rayBox(o, d, b, best);
          if (r && r.t < best) { best = r.t; hit = r; hit.box = b; }
        }
      }
      const tExit = Math.min(tmx, tmz);
      if (hit && best <= tExit) break;
      if (tExit > maxT) break;
      tEnter = tExit;
      if (o.y + d.y * tEnter > 520 && d.y > 0) break;
      if (tmx < tmz) { cx += sx; tmx += tdx; } else { cz += sz; tmz += tdz; }
    }
    if (hit) { hit.p = new THREE.Vector3(o.x + d.x * hit.t, o.y + d.y * hit.t, o.z + d.z * hit.t); }
    return hit;
  }

  groundY(x, z) {
    if (x > WATER_X0 && x < FAR_X0) return -1e9;
    if (Math.abs(x) <= HALF && Math.abs(z) <= HALF) {
      const mx = ((x + HALF) % PITCH + PITCH) % PITCH, mz = ((z + HALF) % PITCH + PITCH) % PITCH;
      if (mx > ROAD / 2 && mx < PITCH - ROAD / 2 && mz > ROAD / 2 && mz < PITCH - ROAD / 2) return 0.25;
    }
    return 0;
  }

  // ------------------------------------------------------------------ meshes
  _buildMeshes(r, quality) {
    const scene = this.scene, shared = this.shared;
    this.buildingMat = makeBuildingMaterial(shared);
    const box = new THREE.BoxGeometry(1, 1, 1);
    box.translate(0, 0.5, 0);
    const list = this.boxes.filter((b) => b.kind === 'b' || b.kind === 'spire' || b.kind === 'hut');
    const bm = this._instancedBuildings(box, list, true);
    scene.add(bm);
    this.buildingMesh = bm;

    // distant skyline (decorative, unreachable)
    const decor = [];
    const dr = rng(99);
    for (let gx = -40; gx <= 40; gx++) for (let gz = -40; gz <= 40; gz++) {
      const x = gx * 70, z = gz * 70;
      const inCity = x > -HALF - 60 && x < HALF + 30 && z > -HALF - 60 && z < HALF + 60;
      const inBay = x > HALF && x < FAR_X0 + 40 && Math.abs(z) < 2600;
      const farShoreOk = x >= FAR_X0 + 40;
      if (inCity || (inBay && !farShoreOk)) continue;
      const d = Math.hypot(x, z);
      if (d > 2700 || dr() < 0.25) continue;
      if (x > HALF && x < FAR_X0 + 40) continue;
      const h = 12 + dr() * 50 + (farShoreOk ? 140 * Math.exp(-((z - 150) ** 2) / (2 * 300 ** 2)) * dr() : 60 * dr() * Math.max(0, 1 - (d - 800) / 1500));
      const w = 20 + dr() * 35, dd = 20 + dr() * 35;
      const [col, style] = dr.pick(PALETTE);
      decor.push({ x0: x - w / 2, z0: z - dd / 2, x1: x + w / 2, z1: z + dd / 2, y0: 0, y1: h, col, style, seed: dr() * 100 });
    }
    const dm = this._instancedBuildings(box, decor, false);
    scene.add(dm);

    // ground (city + far shore)
    const gmat = makeGroundMaterial(shared);
    const g1 = new THREE.Mesh(new THREE.PlaneGeometry(WATER_X0 + 3000, 6000).rotateX(-Math.PI / 2), gmat);
    g1.position.set((WATER_X0 - 3000) / 2, 0, 0);
    g1.receiveShadow = true;
    scene.add(g1);
    const g2 = new THREE.Mesh(new THREE.PlaneGeometry(2000, 6000).rotateX(-Math.PI / 2), gmat);
    g2.position.set(FAR_X0 + 1000, 0, 0);
    scene.add(g2);
    // sea walls
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x5a5550, roughness: 0.9 });
    const sw = new THREE.Mesh(new THREE.BoxGeometry(2, 8, 6000), wallMat);
    sw.position.set(WATER_X0 - 1, -4, 0); scene.add(sw);
    const sw2 = sw.clone(); sw2.position.x = FAR_X0 + 1; scene.add(sw2);

    // water
    const wn = makeWaterNormal();
    wn.repeat.set(500, 500);
    this.waterTex = wn;
    const wmat = new THREE.MeshStandardMaterial({ color: 0x163246, roughness: 0.42, metalness: 0.1, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35), envMapIntensity: 1.25 });
    wmat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = shared.uTime;
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', `
          vec3 n1 = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
          vec3 n2 = texture2D( normalMap, vNormalMapUv * 0.27 + vec2(uTime * 0.0021, -uTime * 0.0013) ).xyz * 2.0 - 1.0;
          vec3 n3 = texture2D( normalMap, vNormalMapUv * 0.061 + vec2(-uTime * 0.0007, uTime * 0.0009) ).xyz * 2.0 - 1.0;
          vec3 mapN = normalize(vec3(n1.xy * 0.6 + n2.xy * 0.8 + n3.xy * 0.9, 1.0));`);
    };
    const water = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), wmat);
    water.position.set(1200, -2, 0);
    water.receiveShadow = true;
    scene.add(water);

    // sidewalks + parks
    const swMat = new THREE.MeshStandardMaterial({ color: 0x8a8580, roughness: 0.85 });
    const parkMat = new THREE.MeshStandardMaterial({ color: 0x4a6b33, roughness: 1.0 });
    const blocks = this.blockInfo;
    const swMesh = new THREE.InstancedMesh(box, swMat, blocks.length);
    const m = new THREE.Matrix4();
    let n = 0;
    const parkList = blocks.filter((b) => b.park);
    const parkMesh = new THREE.InstancedMesh(box, parkMat, parkList.length);
    let pn = 0;
    for (const b of blocks) {
      m.makeScale(60, 0.25, 60).setPosition(b.x0 + 30, 0, b.z0 + 30);
      swMesh.setMatrixAt(n++, m);
      if (b.park) { m.makeScale(54, 0.28, 54).setPosition(b.x0 + 30, 0, b.z0 + 30); parkMesh.setMatrixAt(pn++, m); }
    }
    swMesh.receiveShadow = true; parkMesh.receiveShadow = true;
    scene.add(swMesh, parkMesh);

    // trees
    const trees = [];
    for (const p of this.parks) {
      for (let k = 0; k < 26; k++) trees.push([p.x0 + 5 + r() * 50, p.z0 + 5 + r() * 50, r.range(0.8, 1.4)]);
    }
    // waterfront promenade trees
    for (let z = -HALF + 15; z < HALF; z += 14) if (Math.abs(z) > 20) trees.push([HALF + 6.5, z, r.range(0.7, 1.0)]);
    const trunkG = new THREE.CylinderGeometry(0.18, 0.28, 1, 6).translate(0, 0.5, 0);
    const crownG = new THREE.IcosahedronGeometry(1, 1);
    const trunk = new THREE.InstancedMesh(trunkG, new THREE.MeshStandardMaterial({ color: 0x4a3426, roughness: 1 }), trees.length);
    const crown = new THREE.InstancedMesh(crownG, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true }), trees.length * 2);
    const q = new THREE.Quaternion(), s = new THREE.Vector3(), pv = new THREE.Vector3(), col = new THREE.Color();
    trees.forEach(([x, z, sc], i) => {
      m.compose(pv.set(x, 0.25, z), q.identity(), s.set(sc, 4 * sc, sc));
      trunk.setMatrixAt(i, m);
      for (let k = 0; k < 2; k++) {
        q.setFromEuler(new THREE.Euler(r() * 3, r() * 3, r() * 3));
        m.compose(pv.set(x + r.range(-0.6, 0.6), 4.2 * sc + k * 1.3 * sc, z + r.range(-0.6, 0.6)), q, s.set(2.6 * sc * (1 - k * 0.3), 2.2 * sc * (1 - k * 0.25), 2.6 * sc * (1 - k * 0.3)));
        crown.setMatrixAt(i * 2 + k, m);
        crown.setColorAt(i * 2 + k, col.setHSL(0.22 + r() * 0.08, 0.45, 0.22 + r() * 0.1));
      }
    });
    trunk.castShadow = crown.castShadow = true;
    crown.receiveShadow = true;
    scene.add(trunk, crown);
    // pond in the big park
    const pond = new THREE.Mesh(new THREE.CircleGeometry(30, 40).rotateX(-Math.PI / 2), wmat);
    const pb = blocks.find((b) => b.i === 4 && b.j === 12);
    pond.position.set(pb.x0 + 30, 0.32, pb.z0 + 70);
    scene.add(pond);

    // street lamps
    const lamps = [];
    for (const b of blocks) {
      for (let k = 0; k < 3; k++) {
        const t = 8 + k * 22;
        lamps.push([b.x0 + t, b.z0 + 0.8], [b.x0 + t, b.z0 + 59.2], [b.x0 + 0.8, b.z0 + t], [b.x0 + 59.2, b.z0 + t]);
      }
    }
    const poleG = new THREE.CylinderGeometry(0.08, 0.12, 1, 5).translate(0, 0.5, 0);
    const headG = new THREE.BoxGeometry(0.5, 0.18, 0.9);
    const poles = new THREE.InstancedMesh(poleG, new THREE.MeshStandardMaterial({ color: 0x2b2d31, roughness: 0.6, metalness: 0.5 }), lamps.length);
    this.lampMat = new THREE.MeshStandardMaterial({ color: 0x333333, emissive: 0xffc27a, emissiveIntensity: 0.2 });
    const heads = new THREE.InstancedMesh(headG, this.lampMat, lamps.length);
    lamps.forEach(([x, z], i) => {
      m.compose(pv.set(x, 0.25, z), q.identity(), s.set(1, 6.5, 1)); poles.setMatrixAt(i, m);
      m.compose(pv.set(x, 6.8, z), q.identity(), s.set(1, 1, 1)); heads.setMatrixAt(i, m);
    });
    scene.add(poles, heads);

    // roof props: tanks, AC units
    const tanks = this.tanks || [];
    const tankG = new THREE.CylinderGeometry(2, 2, 3.8, 14).translate(0, 1.9 + 2.2, 0);
    const tankRoofG = new THREE.ConeGeometry(2.15, 1.2, 14).translate(0, 4.2 + 2.2 + 0.6, 0);
    const legG = new THREE.BoxGeometry(3.4, 2.2, 3.4).translate(0, 1.1, 0);
    const wood = new THREE.MeshStandardMaterial({ color: 0x7a5236, roughness: 0.95 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 0.8, metalness: 0.3 });
    const tm = new THREE.InstancedMesh(tankG, wood, tanks.length), tr = new THREE.InstancedMesh(tankRoofG, dark, tanks.length), tl = new THREE.InstancedMesh(legG, dark, tanks.length);
    tanks.forEach(([x, y, z], i) => { m.makeTranslation(x, y, z); tm.setMatrixAt(i, m); tr.setMatrixAt(i, m); tl.setMatrixAt(i, m); });
    tm.castShadow = tr.castShadow = tl.castShadow = true;
    scene.add(tm, tr, tl);
    const acs = this.acs || [];
    const acG = new THREE.BoxGeometry(2, 1.2, 3).translate(0, 0.6, 0);
    const acM = new THREE.InstancedMesh(acG, new THREE.MeshStandardMaterial({ color: 0x9a9da0, roughness: 0.5, metalness: 0.6 }), acs.length);
    acs.forEach(([x, y, z], i) => { m.makeTranslation(x, y, z); acM.setMatrixAt(i, m); });
    acM.castShadow = true; acM.receiveShadow = true;
    scene.add(acM);

    // billboards
    const texs = [
      billboardTex('КОФЕ 24', 'горячо всю ночь', ['#3a1308', '#9a3412'], '#ffd9a0'),
      billboardTex('СИНТЕЗ', 'радио для полуночников', ['#06283d', '#1363df'], '#bff3ff'),
      billboardTex('МЕТРО', 'город не спит', ['#1b1b1f', '#3d3d46'], '#ff6b3d'),
      billboardTex('ТКАЧ', 'спасибо, сосед!', ['#2b0f3a', '#7a1fa2'], '#ffe066'),
      billboardTex('ПОРТ', 'паромы каждый час', ['#0f2e2a', '#127369'], '#e6fff7'),
    ];
    this.signMats = texs.map((t) => new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.6 }));
    const panelG = new THREE.BoxGeometry(14, 6, 0.4);
    const frameG = new THREE.BoxGeometry(0.4, 4, 0.4);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: 0.6, roughness: 0.5 });
    const signs = this.signs || [];
    const legs = new THREE.InstancedMesh(frameG, frameMat, signs.length * 2);
    const sm = new THREE.Matrix4(), sq = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), sp = new THREE.Vector3();
    let li = 0;
    for (let k = 0; k < this.signMats.length; k++) {
      const list = signs.filter((g) => g[4] === k);
      if (!list.length) continue;
      const im = new THREE.InstancedMesh(panelG, [frameMat, frameMat, frameMat, frameMat, this.signMats[k], this.signMats[k]], list.length);
      list.forEach(([x, y, z, along], i) => {
        sq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), along ? 0 : Math.PI / 2);
        sm.compose(sp.set(x, y + 7, z), sq, one); im.setMatrixAt(i, sm);
        for (const o of [-5, 5]) { sm.makeTranslation(x + (along ? o : 0), y + 2, z + (along ? 0 : o)); legs.setMatrixAt(li++, sm); }
      });
      im.castShadow = true;
      scene.add(im);
    }
    scene.add(legs);

    // aviation warning lights
    const av = this.aviation || [];
    this.aviationMat = new THREE.MeshBasicMaterial({ color: 0xff2a1a });
    const avM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.45, 8, 6), this.aviationMat, av.length);
    av.forEach(([x, y, z], i) => { m.makeTranslation(x, y, z); avM.setMatrixAt(i, m); });
    scene.add(avM);

    this._bridgeMeshes(scene, r);
  }

  _instancedBuildings(box, list, shadows) {
    const geo = box.clone();
    const n = list.length;
    const aColor = new Float32Array(n * 3), aParams = new Float32Array(n * 2);
    const mesh = new THREE.InstancedMesh(geo, this.buildingMat, n);
    const m = new THREE.Matrix4(), c = new THREE.Color();
    list.forEach((b, i) => {
      m.makeScale(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0).setPosition((b.x0 + b.x1) / 2, b.y0, (b.z0 + b.z1) / 2);
      mesh.setMatrixAt(i, m);
      c.set(b.col ?? 0x888888);
      aColor.set([c.r, c.g, c.b], i * 3);
      aParams.set([b.style < 0 ? 1 : b.style, b.seed || 0], i * 2);
    });
    geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(aColor, 3));
    geo.setAttribute('aParams', new THREE.InstancedBufferAttribute(aParams, 2));
    mesh.castShadow = shadows; mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    return mesh;
  }

  _bridgeMeshes(scene) {
    const B = BRIDGE, hz = B.w / 2;
    const steel = new THREE.MeshStandardMaterial({ color: 0x5d7286, roughness: 0.45, metalness: 0.7 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x3a3c40, roughness: 0.85 });
    for (const b of this.boxes) {
      if (b.kind !== 'deck' && b.kind !== 'tower' && b.kind !== 'beam') continue;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0), b.kind === 'deck' ? deckMat : steel);
      mesh.position.set((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2);
      mesh.castShadow = true; mesh.receiveShadow = true;
      scene.add(mesh);
    }
    // deck girder truss underneath
    const truss = new THREE.Mesh(new THREE.BoxGeometry(B.x1 - B.x0, 4, B.w - 2), steel);
    truss.position.set((B.x0 + B.x1) / 2, B.deckY - 4.2, 0);
    scene.add(truss);
    // main cables
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x9fb1c2, roughness: 0.35, metalness: 0.8 });
    const pts = this.cablePts.map(([x, y]) => new THREE.Vector3(x, y, 0));
    const curve = new THREE.CatmullRomCurve3(pts);
    const cg = new THREE.TubeGeometry(curve, 300, 0.7, 8, false);
    for (const s of [-1, 1]) {
      const c = new THREE.Mesh(cg, cableMat);
      c.position.z = s * (hz - 0.5);
      c.castShadow = true;
      scene.add(c);
    }
    // suspenders
    const sus = [];
    for (let x = B.x0 + 12; x < B.x1 - 8; x += 12) {
      let y = 0;
      for (let k = 0; k < this.cablePts.length - 1; k++) {
        const [xa, ya] = this.cablePts[k], [xb, yb] = this.cablePts[k + 1];
        if (x >= xa && x <= xb) { y = ya + (yb - ya) * ((x - xa) / (xb - xa)); break; }
      }
      if (y - B.deckY > 1.5) sus.push([x, y]);
    }
    const sg = new THREE.CylinderGeometry(0.12, 0.12, 1, 4).translate(0, 0.5, 0);
    const sm = new THREE.InstancedMesh(sg, cableMat, sus.length * 2);
    const m = new THREE.Matrix4();
    let i = 0;
    for (const [x, y] of sus) for (const s of [-1, 1]) {
      m.makeScale(1, y - B.deckY, 1).setPosition(x, B.deckY, s * (hz - 0.5));
      sm.setMatrixAt(i++, m);
    }
    scene.add(sm);
    // deck lights
    const lg = new THREE.SphereGeometry(0.35, 6, 4);
    const lm = new THREE.InstancedMesh(lg, this.lampMat, Math.ceil((B.x1 - B.x0) / 30) * 2);
    i = 0;
    for (let x = B.x0 + 10; x < B.x1 && i < lm.count; x += 30) for (const s of [-1, 1]) {
      m.makeTranslation(x, B.deckY + 1.2, s * (hz - 1.5)); lm.setMatrixAt(i++, m);
    }
    lm.count = i;
    scene.add(lm);
  }

  update(dt, t) {
    if (this.waterTex) { this.waterTex.offset.x = t * 0.004; this.waterTex.offset.y = t * 0.0025; }
    const blink = (Math.sin(t * 3.2) > 0.6) ? 1 : 0.08;
    this.aviationMat.color.setRGB(1.6 * blink, 0.18 * blink, 0.08 * blink);
  }

  setNight(nf) {
    this.lampMat.emissiveIntensity = 0.15 + nf * 3.5;
    for (const sm of this.signMats) sm.emissiveIntensity = 0.3 + nf * 1.6;
  }
}

export function rayBox(o, d, b, maxT) {
  let tmin = 0, tmax = maxT, axis = -1, sign = 0;
  // x
  if (Math.abs(d.x) < 1e-9) { if (o.x < b.x0 || o.x > b.x1) return null; }
  else {
    const inv = 1 / d.x;
    let t1 = (b.x0 - o.x) * inv, t2 = (b.x1 - o.x) * inv, s = -1;
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = 0; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (Math.abs(d.y) < 1e-9) { if (o.y < b.y0 || o.y > b.y1) return null; }
  else {
    const inv = 1 / d.y;
    let t1 = (b.y0 - o.y) * inv, t2 = (b.y1 - o.y) * inv, s = -1;
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = 1; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (Math.abs(d.z) < 1e-9) { if (o.z < b.z0 || o.z > b.z1) return null; }
  else {
    const inv = 1 / d.z;
    let t1 = (b.z0 - o.z) * inv, t2 = (b.z1 - o.z) * inv, s = -1;
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = 2; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (axis < 0) return null; // origin inside box
  const n = new THREE.Vector3();
  n.setComponent(axis, sign);
  return { t: tmin, n };
}
