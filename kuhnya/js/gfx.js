// Материалы, свет, отражения, кровь на полу, постобработка.
import * as T from 'three';
import { buildRoom, W, L, H, SUN } from './room.js';

export const AMB_RANGE = 2 * 3.4; // 2 — диапазон запекания, 3.4 — художественное усиление (на фото телефон тоже вытягивает тени)
const PG = { nx: 7, ny: 4, nz: 12, x: [.25, 3.55], y: [.25, 2.2], z: [.3, 6.6] };
export const time = { value: 0 };

function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; }
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

export class Gfx {
  constructor(canvas, low) {
    this.low = low; const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NoToneMapping; r.info.autoReset = false; r.shadowMap.autoUpdate = true;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(68, 1, .03, 80); this.scene.add(this.cam); this.env = { value: null }; this.lights();
  }
  lights() { const s = this.sun = new T.DirectionalLight(0xffffff, 1); s.color.setRGB(15, 10.6, 6.2).multiplyScalar(1 / 15); s.intensity = 15; s.position.copy(SUN).multiplyScalar(9).add(new T.Vector3(1.9, 1.3, 3.45)); s.target.position.set(1.9, 1.3, 3.45); s.castShadow = true; const c = s.shadow.camera; c.left = -4.2; c.right = 4.2; c.top = 1.9; c.bottom = -1.9; c.near = 2; c.far = 14; s.shadow.mapSize.set(this.low ? 1024 : 2048, this.low ? 512 : 1024); s.shadow.bias = -.0006; s.shadow.normalBias = .012; s.shadow.radius = 2.2; this.scene.add(s, s.target); this.flash = new T.PointLight(0xffc070, 0, 7, 1.6); this.scene.add(this.flash); }

  async load(base, onp) {
    const tl = new T.TextureLoader(), tex = async (n, srgb = true) => { const t = await tl.loadAsync(`${base}assets/tex/${n}.jpg`); if (srgb) t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = this.low ? 4 : 12; onp?.(); return t; };
    const [brick, brickN, wall, cloth, cush, medal, tile, floor, floorN, lb] = await Promise.all([tex('brick'), tex('brick_n', false), tex('wall'), tex('cloth'), tex('cush'), tex('medal'), tex('tile'), tex('floor'), tex('floor_n', false), fetch(base + 'assets/light.bin').then(r => r.arrayBuffer())]);
    brick.wrapS = brick.wrapT = brickN.wrapS = brickN.wrapT = T.RepeatWrapping;
    const lt = new Uint8Array(lb); const room = this.room = buildRoom(); let off = 0;
    this.initFloorMaps();
    const M = this.mats = {}, std = (o, k) => this.inject(new T.MeshStandardMaterial({ roughness: .7, ...o }), k);
    const C = (r, g, b) => new T.Color(r, g, b), R = rng(5);
    const strings = canvasTex(1024, 1024, (g, w, h) => { g.clearRect(0, 0, w, h); const n = 200; for (let i = 0; i < n; i++) { const x = (i + .5) * w / n + (R() - .5) * 2.2, v = R(), c = v < .3 ? [92, 88, 92] : v < .62 ? [150, 143, 143] : [206, 200, 196], a = R() < .1 ? 0 : .95; g.fillStyle = `rgba(${c},${a})`; g.fillRect(x, 0, 1.5 + R() * .9, h); }
      const gw = 17; for (let col = 0; col < w / gw; col++) { const cl = Math.floor(col / 5), ph = [0, .16, .06, .24, .1, .3, .02, .2][cl % 8]; for (let b = 0; b < 3; b++) { const y0 = ((ph + b / 3 + (col % 5) * .006) % 1) * h, dark = (cl + b) % 2; for (let q = 0; q < 8; q++) for (let s = 0; s < 4; s++) { if ((s + (dark ? 0 : 1)) % 2 && R() < .25) continue; g.fillStyle = dark ? `rgba(${38 + R() * 16 | 0},36,42,1)` : `rgba(${214 + R() * 20 | 0},210,206,1)`; g.fillRect(col * gw + s * 4 + 1, (y0 + q * 6.2) % h, 3.2, 4.6); } } } });
    const shade = canvasTex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; for (let x = 0; x < w;) { const b = 2 + R() * 9; if (R() < .5) g.fillRect(x, 0, b, h); x += b + 3 + R() * 9; } for (let i = 0; i < 26; i++) { const x = R() * w, y = R() * h; for (let q = 0; q < 8; q++) g.fillRect(x, (y + q * 6) % h, 34, 3.4); } }); shade.generateMipmaps = false; shade.minFilter = T.LinearFilter;
    M.floor = std({ map: floor, normalMap: floorN, roughness: .36, color: C(1.05, .80, .60) }, 'floor'); M.ceil = std({ color: C(.8, .79, .76), roughness: .9 }); M.wall = std({ map: wall, roughness: .82, color: C(.93, .9, .86) }); M.brick = std({ map: brick, normalMap: brickN, normalScale: new T.Vector2(.9, .9), roughness: .6 });
    M.white = std({ color: C(.78, .745, .68), roughness: .38 }); M.pvc = std({ color: C(.83, .83, .82), roughness: .35 }); M.cloth = std({ map: cloth, roughness: .13, side: T.DoubleSide }, 'gloss'); M.dark = std({ color: C(.036, .028, .031), roughness: .2 }); M.steel = std({ color: C(.62, .62, .62), metalness: 1, roughness: .26 });
    M.base = std({ color: C(.12, .055, .04), roughness: .4 }); M.screen = std({ color: C(.006, .006, .008), roughness: .12 }); M.iron = std({ color: C(.03, .03, .036), roughness: .6 }); M.black = std({ color: C(.014, .014, .016), roughness: .22 }); M.blanket = std({ color: C(.32, .23, .15), roughness: .95 }); M.teal = std({ color: C(.05, .36, .40), roughness: .4 }); M.green = std({ color: C(.3, .48, .13), roughness: .5 });
    M.medal = std({ map: medal, roughness: .4 }); M.glass = std({ color: C(.22, .13, .07), roughness: .08, transparent: true, opacity: .8 }); M.seat = std({ color: C(.42, .35, .30), roughness: .9 }); M.cush = std({ map: cush, roughness: .95 }); M.pot = std({ color: C(.2, .12, .09), roughness: .6 }); M.soil = std({ color: C(.05, .035, .022), roughness: 1 }); M.leaf = std({ color: C(.045, .115, .03), roughness: .38, side: T.DoubleSide });
    M.top = std({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e6e1d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${R() < .5 ? '150,135,115' : '255,252,246'},${.25 + R() * .4})`; g.fillRect(R() * w, R() * h, 1 + R() * 1.6, 1 + R() * 1.6); } }), roughness: .3 }); M.cream = std({ color: C(.63, .60, .52), roughness: .14 }, 'gloss'); M.splash = std({ color: C(.6, .55, .48), roughness: .4 });
    M.fence = std({ color: C(.035, .075, .025), roughness: .6 }); M.snow = std({ color: C(.85, .88, .95), roughness: 1 }); M.house = std({ color: C(.48, .43, .38), roughness: .9 });
    M.pane = new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .06, roughness: .02, depthWrite: false });
    M.curtain = std({ map: strings, transparent: true, side: T.DoubleSide, depthWrite: false, roughness: .55 }, 'curtain');
    for (const k of Object.keys(room.parts)) {
      const list = room.parts[k]; let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0;
      for (const g of list) { const c = g.attributes.position.count; P.set(g.attributes.position.array, a * 3); N.set(g.attributes.normal.array, a * 3); U.set(g.attributes.uv.array, a * 2); if (g.index) { const s = g.index.array; for (let i = 0; i < s.length; i++) I[b + i] = s[i] + a; b += s.length; } else { for (let i = 0; i < c; i++) I[b + i] = i + a; b += c; } a += c; g.dispose(); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setAttribute('irr', new T.BufferAttribute(lt.slice(off, off + nv * 3), 3, true)); off += nv * 3; g.setIndex(new T.BufferAttribute(I, 1));
      const m = new T.Mesh(g, M[k]); m.name = k; const out = ['fence', 'snow', 'house', 'pane'].includes(k); m.receiveShadow = !out; m.castShadow = !out && k !== 'floor'; if (M[k]) M[k].shadowSide = T.DoubleSide; if (k === 'curtain') { m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: shade, alphaTest: .5, side: T.DoubleSide }); /* three подменяет map и alphaTest у материала тени — закрепляем свои */ Object.defineProperty(m.customDepthMaterial, 'map', { get: () => shade, set() { } }); Object.defineProperty(m.customDepthMaterial, 'alphaTest', { get: () => .5, set() { } }); m.renderOrder = 5; } if (k === 'glass') m.renderOrder = 4; if (k === 'pane') m.renderOrder = 2;
      this.scene.add(m); room.parts[k] = null; (this.static ||= []).push(m);
    }
    { const sm = new T.MeshBasicMaterial({ color: 0x1b1713 }); for (const [a, b, c, d, e, f] of room.shell) { const m = new T.Mesh(new T.BoxGeometry(d - a, e - b, f - c), sm); m.position.set((a + d) / 2, (b + e) / 2, (c + f) / 2); m.castShadow = true; this.scene.add(m); (this.shell ||= []).push(m); } }
    this.probes = lt.slice(off); if (off + PG.nx * PG.ny * PG.nz * 18 !== lt.length) console.warn('light.bin не совпадает с геометрией — перезапустите tools/bake.mjs', off, lt.length);
    // небо
    const sky = new T.Mesh(new T.SphereGeometry(60, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { sun: { value: SUN } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;uniform vec3 sun;void main(){vec3 n=normalize(d);float h=max(0.,n.y),k=pow(1.-h,4.),s=max(0.,dot(n,sun));vec3 c=(vec3(.42,.72,1.25)+k*vec3(.75,.5,.05))*.62+pow(s,14.)*vec3(1.6,1.1,.4)+pow(s,2600.)*vec3(60.,42.,22.);gl_FragColor=vec4(c,1.);}' })); sky.renderOrder = -1; this.scene.add(sky);
    this.initDecals(); this.initPost();
    // отражения: снимок комнаты из центра
    const crt = new T.WebGLCubeRenderTarget(this.low ? 256 : 512, { type: T.HalfFloatType, generateMipmaps: false }), cc = new T.CubeCamera(.05, 80, crt); cc.position.set(1.95, 1.35, 2.3); this.scene.add(cc); cc.update(this.r, this.scene); this.scene.remove(cc); const pm = new T.PMREMGenerator(this.r); const env = pm.fromCubemap(crt.texture).texture; this.envTex = env; for (const k in M) if (k !== 'pane') { M[k].envMap = env; M[k].needsUpdate = true; } crt.dispose();
  }

  // Встраиваем запечённый свет, отражения с поправкой на стены, тени-пятна и кровь
  inject(m, kind) {
    m.userData.kind = kind; m.customProgramCacheKey = () => 'room' + (kind || ''); m.onBeforeCompile = s => {
      s.uniforms.uTime = time; s.uniforms.uAO = this.uAO; s.uniforms.uBlood = this.uBlood;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 irr;varying vec3 vIrr;varying vec3 vWP;uniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvIrr=irr*irr*${AMB_RANGE.toFixed(1)};` + (kind === 'curtain' ? 'float sw=(2.6-position.y)*.006;transformed.x+=sin(uTime*.7+position.z*2.+position.x*1.5)*sw;transformed.z+=cos(uTime*.6+position.x*2.)*sw;' : '') + 'vWP=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vIrr;varying vec3 vWP;uniform float uTime;uniform sampler2D uAO;uniform sampler2D uBlood;float gBlood=0.;float gThick=0.;').replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nirradiance+=vIrr;' + (kind === 'floor' ? `{float ao=texture2D(uAO,vec2(vWP.x/${W.toFixed(2)},vWP.z/${L.toFixed(2)})).r;irradiance*=ao;}` : '') + (kind === 'curtain' ? 'irradiance*=1.6;' : '') + '\n#if defined(USE_ENVMAP)\niblIrradiance=vec3(0.);radiance*=clamp(dot(vIrr,vec3(.5))*1.6+.35,.35,1.);\n#endif');
      s.fragmentShader = s.fragmentShader.replace('#include <envmap_physical_pars_fragment>', T.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );', `reflectVec = inverseTransformDirection( reflectVec, viewMatrix ); { vec3 bmx=(vec3(${W.toFixed(2)},${H.toFixed(2)},${L.toFixed(2)})-vWP)/reflectVec, bmn=(vec3(0.)-vWP)/reflectVec; vec3 ff=max(bmx,bmn); float fa=min(min(ff.x,ff.y),ff.z); reflectVec=vWP+reflectVec*max(fa,0.)-vec3(1.95,1.35,2.3); }`));
      if (kind === 'gloss') s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor=vec3(.075);');
      if (kind === 'floor') s.fragmentShader = s.fragmentShader
        .replace('#include <map_fragment>', `vec2 fu=vec2(vWP.x,vWP.z);bool tl=vWP.z>4.55&&vWP.x<2.9;
          vec4 fc=tl?vec4(0.):texture2D(map,vec2(fu.x*.62+.1,fu.y*.62));
          if(tl){vec2 q=fu/vec2(.3,.15);q.x+=floor(q.y)*.25;vec2 f=fract(q),w2=fwidth(q)*1.2;float gr=min(smoothstep(0.,w2.x+.012,f.x)*smoothstep(0.,w2.x+.012,1.-f.x),smoothstep(0.,w2.y+.02,f.y)*smoothstep(0.,w2.y+.02,1.-f.y));vec2 id=floor(q);float rn=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);vec3 c=vec3(.50,.52,.53)*(.92+rn*.12);if(f.x<.2&&f.y<.42&&mod(id.x+id.y,2.)<1.)c=vec3(.10,.09,.09);fc=vec4(mix(vec3(.3),c,gr)/diffuse,1.);}
          diffuseColor*=fc;
          float bh=texture2D(uBlood,vec2(vWP.x/${W.toFixed(2)},vWP.z/${L.toFixed(2)})).r;gBlood=smoothstep(.30,.42,bh);gThick=smoothstep(.35,1.6,bh);
          diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.23,.008,.006),vec3(.055,.0015,.002),gThick),gBlood*.97);`)
        .replace('#include <normal_fragment_maps>', `vec3 fN=vWP.z>4.55&&vWP.x<2.9?vec3(0.,0.,1.):texture2D(normalMap,vec2(vWP.x*.62+.1,vWP.z*.62)).xyz*2.-1.;vec3 wn=normalize(vec3(fN.x*.5,1.,-fN.y*.5));
          if(gBlood>.0){vec2 bu=vec2(vWP.x/${W.toFixed(2)},vWP.z/${L.toFixed(2)});float e=.0022;float bx=texture2D(uBlood,bu+vec2(e,0.)).r-texture2D(uBlood,bu-vec2(e,0.)).r,bz=texture2D(uBlood,bu+vec2(0.,e*.55)).r-texture2D(uBlood,bu-vec2(0.,e*.55)).r;float ed=1.-smoothstep(.4,.95,bhv());wn=normalize(mix(wn,vec3(-bx*1.1*ed,1.,-bz*1.1*ed),gBlood));}normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(vWP.z>4.55&&vWP.x<2.9?.22:roughness,.07,gBlood);').replace('float gThick=0.;', `float gThick=0.;float bhv(){return texture2D(uBlood,vec2(vWP.x/${W.toFixed(2)},vWP.z/${L.toFixed(2)})).r;}`);
    }; return m;
  }

  initFloorMaps() {
    const rt = (w, h, t) => new T.WebGLRenderTarget(w, h, { type: t, format: T.RGBAFormat, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter });
    this.aoRT = rt(152, 276, T.UnsignedByteType); this.bloodRT = rt(this.low ? 836 : 1216, this.low ? 1518 : 2208, T.HalfFloatType); this.uAO = { value: this.aoRT.texture }; this.uBlood = { value: this.bloodRT.texture };
    this.sph = Array.from({ length: 64 }, () => new T.Vector4(0, -9, 0, 0)); this.fsCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.aoMat = new T.ShaderMaterial({ uniforms: { s: { value: this.sph }, n: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u;uniform vec4 s[64];uniform int n;void main(){vec3 p=vec3(u.x*${W.toFixed(2)},0.,u.y*${L.toFixed(2)});float a=1.;for(int i=0;i<64;i++){if(i>=n)break;vec3 d=s[i].xyz-p;float l=length(d),r=s[i].w;a*=1.-clamp(max(0.,d.y+r*.3)/l*min(1.,r*r/(l*l)),0.,1.)*.85;}gl_FragColor=vec4(max(a,.12));}` });
    this.aoQ = new T.Mesh(new T.PlaneGeometry(2, 2), this.aoMat); this.aoScene = new T.Scene(); this.aoScene.add(this.aoQ); this.aoQ.frustumCulled = false;
    // штампы крови
    const N = 256, g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.stA = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.stB = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4); g.setAttribute('a', this.stA); g.setAttribute('b', this.stB); g.instanceCount = 0;
    const sm = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, vertexShader: `attribute vec4 a,b;varying vec2 q;varying vec2 k;void main(){q=position.xy;k=b.zw;float c=cos(b.y),s=sin(b.y);vec2 p=vec2(position.x*a.z*b.x,position.y*a.z);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+a.xy;gl_Position=vec4(p.x/${W.toFixed(2)}*2.-1.,p.y/${L.toFixed(2)}*2.-1.,0.,1.);}`,
      fragmentShader: `varying vec2 q;varying vec2 k;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float l=length(q),a=atan(q.y,q.x);float w=.72+.22*ns(vec2(cos(a),sin(a))*1.7+k.y)+.1*ns(vec2(cos(a),sin(a))*5.+k.y*2.);float v=1.-smoothstep(w*.72,w,l);if(v<=0.)discard;gl_FragColor=vec4(v*k.x);}` });
    this.stM = new T.Mesh(g, sm); this.stM.frustumCulled = false; this.stScene = new T.Scene(); this.stScene.add(this.stM); this.stamps = []; this.clearBlood();
  }
  clearBlood() { const r = this.r, c = r.getClearColor(new T.Color()), a = r.getClearAlpha(); r.setRenderTarget(this.bloodRT); r.setClearColor(0, 0); r.clear(); r.setRenderTarget(null); r.setClearColor(c, a); this.stamps.length = 0; if (this.dec) { this.dec.count = 0; this.decI = 0; this.decN = 0; } }
  // x,z — место; r — радиус; k — сколько крови; stretch, ang — вытянутость и поворот
  stamp(x, z, r, k = .6, stretch = 1, ang = 0) { if (this.stamps.length < 2000) this.stamps.push([x, z, r, stretch, ang, k, Math.random() * 90]); }
  floorPass() {
    const r = this.r; r.autoClear = true; r.setRenderTarget(this.aoRT); r.render(this.aoScene, this.fsCam);
    if (this.stamps.length) { const n = Math.min(256, this.stamps.length), s = this.stamps.splice(0, n); s.forEach((q, i) => { this.stA.setXYZW(i, q[0], q[1], q[2], 0); this.stB.setXYZW(i, q[3], q[4], q[5], q[6]); }); this.stA.needsUpdate = this.stB.needsUpdate = true; this.stM.geometry.instanceCount = n; r.autoClear = false; r.setRenderTarget(this.bloodRT); r.render(this.stScene, this.fsCam); r.autoClear = true; }
    r.setRenderTarget(null);
  }

  // Наклейки: брызги и дырки на стенах и мебели (атлас 4x2)
  initDecals() {
    const R = rng(21), cell = 256, at = canvasTex(1024, 512, g => { g.clearRect(0, 0, 1024, 512);
      const blob = (cx, cy, r, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, q = r * (.82 + R() * .3); g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } g.fill(); };
      for (let k = 0; k < 6; k++) { const ox = (k % 4) * cell + 128, oy = (k >> 2) * cell + 128, c = () => `rgba(${96 + R() * 34 | 0},${4 + R() * 6 | 0},6,${.86 + R() * .14})`; g.save(); g.beginPath(); g.rect(ox - 126, oy - 126, 252, 252); g.clip();
        if (k < 3) { blob(ox, oy, 18 + k * 8, c()); for (let i = 0; i < 80; i++) { const a = R() * 6.283, d = Math.pow(R(), .6) * 116, r = Math.max(.8, (1 - d / 125) * 9 * R() + 1); g.save(); g.translate(ox + Math.cos(a) * d, oy + Math.sin(a) * d); g.rotate(a); g.scale(1 + R() * 2.2, 1); blob(0, 0, r, c()); g.restore(); } }
        else if (k < 5) { for (let i = 0; i < 46; i++) { const a = R() * 6.283, d = Math.pow(R(), .8) * 112; blob(ox + Math.cos(a) * d, oy + Math.sin(a) * d, .8 + R() * R() * 6, c()); } }
        else { for (let i = 0; i < 3; i++) blob(ox + (R() - .5) * 10, oy + (R() - .5) * 10, 44 + R() * 8, c()); } g.restore(); }
      for (let k = 6; k < 8; k++) { const ox = (k % 4) * cell + 128, oy = 256 + 128; for (let i = 0; i < 70; i++) { const a = R() * 6.283, d = R() * (k === 6 ? 60 : 84); g.fillStyle = `rgba(${200 + R() * 40 | 0},${195 + R() * 40 | 0},188,${.5 * (1 - d / 100)})`; g.beginPath(); g.arc(ox + Math.cos(a) * d, oy + Math.sin(a) * d, 3 + R() * 9, 0, 7); g.fill(); } g.strokeStyle = 'rgba(60,54,50,.6)'; for (let i = 0; i < 9; i++) { let a = R() * 6.283, x = ox, y = oy; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 6; q++) { a += (R() - .5); x += Math.cos(a) * 12; y += Math.sin(a) * 12; g.lineTo(x, y); } g.stroke(); } blob(ox, oy, 30, 'rgba(92,84,78,.95)'); blob(ox, oy, 19, 'rgba(14,12,12,1)'); }
    });
    at.wrapS = at.wrapT = T.ClampToEdgeWrapping; const N = this.decMax = 260, g = new T.PlaneGeometry(1, 1); this.decUV = new T.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('cell', this.decUV);
    const m = new T.MeshStandardMaterial({ map: at, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, roughness: .25, side: T.DoubleSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 cell;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=(uv+cell)*vec2(.25,.5);'); s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nirradiance+=vec3(.38,.36,.35);'); };
    this.dec = new T.InstancedMesh(g, m, N); this.dec.count = 0; this.dec.frustumCulled = false; this.dec.receiveShadow = true; this.dec.renderOrder = 3; this.decI = 0; this.decN = 0; this.scene.add(this.dec);
  }
  decal(p, n, size, cell, ang = Math.random() * 6.28, stretch = 1) { const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), n).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), ang)), i = this.decI; this.decI = (this.decI + 1) % this.decMax; this.decN = Math.min(this.decMax, this.decN + 1); this.dec.setMatrixAt(i, new T.Matrix4().compose(p.clone().addScaledVector(n, .0015 + i * .000004), q, new T.Vector3(size, size * stretch, 1))); this.decUV.setXY(i, cell % 4, 1 - (cell >> 2)); this.decUV.needsUpdate = true; this.dec.instanceMatrix.needsUpdate = true; this.dec.count = this.decN; }

  // Рассеянный свет в точке — куб из шести направлений
  ambientAt(x, y, z, out) {
    const f = (v, a, n) => Math.min(n - 1.001, Math.max(0, (v - a[0]) / (a[1] - a[0]) * (n - 1))), fx = f(x, PG.x, PG.nx), fy = f(y, PG.y, PG.ny), fz = f(z, PG.z, PG.nz), ix = fx | 0, iy = fy | 0, iz = fz | 0, a = fx - ix, b = fy - iy, c = fz - iz; for (let k = 0; k < 18; k++) { let s = 0; for (let q = 0; q < 8; q++) { const w = (q & 1 ? a : 1 - a) * (q & 2 ? b : 1 - b) * (q & 4 ? c : 1 - c); if (w < 1e-4) continue; const v = this.probes[(ix + (q & 1) + PG.nx * (iy + (q >> 1 & 1) + PG.ny * (iz + (q >> 2)))) * 18 + k] / 255; s += w * v * v * AMB_RANGE; } out[k] = s; }
  }

  initPost() {
    const o = { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter }; this.main = new T.WebGLRenderTarget(4, 4, { ...o, samples: this.low ? 2 : 4 }); this.b1 = new T.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }); this.b2 = this.b1.clone(); this.b3 = this.b1.clone(); this.b4 = this.b1.clone();
    const V = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'; this.blur = new T.ShaderMaterial({ depthTest: false, uniforms: { t: { value: null }, d: { value: new T.Vector2() }, th: { value: 0 } }, vertexShader: V, fragmentShader: 'varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/16.);vec3 s=min(texture2D(t,u+d*float(i)).rgb,vec3(14.));if(th>0.)s*=smoothstep(th,th*2.5,max(s.r,max(s.g,s.b)));c+=s*g;w+=g;}gl_FragColor=vec4(c/w,1.);}' });
    this.fin = new T.ShaderMaterial({ depthTest: false, uniforms: { t: { value: this.main.texture }, a: { value: this.b2.texture }, b: { value: this.b4.texture }, ex: { value: 1.65 }, tm: time, slow: { value: 0 } }, vertexShader: V, fragmentShader: `varying vec2 u;uniform sampler2D t,a,b;uniform float ex,tm,slow;vec3 aces(vec3 x){const mat3 m=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),n=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=m*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(n*x,0.,1.);}void main(){vec2 c=u-.5;float r=dot(c,c);vec3 x=texture2D(t,u).rgb;x+=texture2D(a,u).rgb*.10+texture2D(b,u).rgb*.13;x*=ex*(1.-r*.75);x=aces(x*1.25);float g=dot(x,vec3(.3,.6,.1));x=mix(x,vec3(g),slow*.45);x=pow(x,vec3(1./2.2));x+=(fract(sin(dot(gl_FragCoord.xy+fract(tm)*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.022;gl_FragColor=vec4(x,1.);}` });
    this.pq = new T.Mesh(new T.PlaneGeometry(2, 2), this.fin); this.pq.frustumCulled = false; this.ps = new T.Scene(); this.ps.add(this.pq);
  }
  size(w, h, dpr) { this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); const W2 = Math.round(w * dpr), H2 = Math.round(h * dpr); this.main.setSize(W2, H2); this.b1.setSize(W2 >> 2, H2 >> 2); this.b2.setSize(W2 >> 2, H2 >> 2); this.b3.setSize(W2 >> 4, H2 >> 4); this.b4.setSize(W2 >> 4, H2 >> 4); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  render() {
    const r = this.r; r.info.reset(); this.floorPass(); r.setRenderTarget(this.main); r.render(this.scene, this.cam); const p = (m, t) => { this.pq.material = m; r.setRenderTarget(t); r.render(this.ps, this.fsCam); }, B = this.blur.uniforms, b = (src, dst, x, y, th = 0) => { B.t.value = src.texture; B.d.value.set(x / src.width, y / src.height); B.th.value = th; p(this.blur, dst); };
    b(this.main, this.b1, 3, 0, 1.1); b(this.b1, this.b2, 0, 1.2); b(this.b2, this.b3, 3, 0); b(this.b3, this.b4, 0, 1.3); this.fin.uniforms.t.value = this.main.texture; p(this.fin, null);
  }
}
