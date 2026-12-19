// Рендерер: HDR-буфер с логарифмической глубиной, проходы атмосферы, чёрной дыры, bloom и тонмаппинг
import * as THREE from 'three';
import { Bloom, Composite } from './post.js';
import { AtmospherePass } from './atmosphere.js';
import { SkyCube } from './galaxyview.js';
import { Starfield } from './starfield.js';

const SKY_V = /* glsl */`
uniform mat4 uInvProj; uniform mat3 uCamRot;
out vec3 vDir;
void main() {
  vec4 vp = uInvProj * vec4(position.xy, -1.0, 1.0);
  vDir = uCamRot * (vp.xyz / vp.w);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;
const SKY_F = /* glsl */`
precision highp float;
uniform samplerCube tSky; uniform float uI; uniform float uOn;
in vec3 vDir; out vec4 fragColor;
void main() {
  vec3 c = uOn > 0.5 ? texture(tSky, normalize(vDir)).rgb * uI : vec3(0.0);
  fragColor = vec4(c, 1.0);
}`;

export const PRESETS = {
  low: { name: 'Низкое', dprCap: 1.0, scale: 0.8, terrainN: 16, lodFactor: 0.7, maxChunks: 300, atmoSteps: 8, bloom: true, bloomLevels: 4, cube: 256, stars: 0.55, galStars: 14000, galGlow: 1500, galDust: 1500, detail: 0.6, rays: 0.0, bhSteps: 60, nebSteps: 24, nebOct: 3, clouds: true },
  medium: { name: 'Среднее', dprCap: 1.5, scale: 1.0, terrainN: 24, lodFactor: 0.9, maxChunks: 450, atmoSteps: 12, bloom: true, bloomLevels: 5, cube: 512, stars: 0.8, galStars: 26000, galGlow: 2500, galDust: 2500, detail: 1, rays: 0.6, bhSteps: 90, nebSteps: 40, nebOct: 4, clouds: true },
  high: { name: 'Высокое', dprCap: 2.0, scale: 1.0, terrainN: 32, lodFactor: 1.1, maxChunks: 700, atmoSteps: 16, bloom: true, bloomLevels: 6, cube: 768, stars: 1.0, galStars: 45000, galGlow: 4000, galDust: 4000, detail: 1, rays: 1.0, bhSteps: 140, nebSteps: 60, nebOct: 5, clouds: true },
};

export class Engine {
  constructor(canvas, presetName) {
    this.canvas = canvas;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, logarithmicDepthBuffer: true, powerPreference: 'high-performance', stencil: false, alpha: false, depth: true, preserveDrawingBuffer: false });
    renderer.autoClear = false;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.setPixelRatio(1);
    this.renderer = renderer;
    const gl = renderer.getContext();
    this.isWebGL2 = renderer.capabilities.isWebGL2 !== false;
    const ext = renderer.extensions;
    this.hdrType = (ext.has('EXT_color_buffer_half_float') || ext.has('EXT_color_buffer_float')) ? THREE.HalfFloatType : THREE.UnsignedByteType;
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.5, 1e27);
    this.camera.position.set(0, 0, 0);
    this.bgScene = new THREE.Scene();
    this.scene = new THREE.Scene();
    this.quality = { ...PRESETS[presetName] || PRESETS.medium };
    this.presetName = presetName;
    this.renderScale = this.quality.scale;
    // фон
    const triGeo = new THREE.BufferGeometry();
    triGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.skyMat = new THREE.ShaderMaterial({ vertexShader: SKY_V, fragmentShader: SKY_F, glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false,
      uniforms: { tSky: { value: null }, uI: { value: 1 }, uOn: { value: 0 }, uInvProj: { value: new THREE.Matrix4() }, uCamRot: { value: new THREE.Matrix3() } } });
    this.skyMesh = new THREE.Mesh(triGeo, this.skyMat);
    this.skyMesh.frustumCulled = false;
    this.skyMesh.renderOrder = -100;
    this.bgScene.add(this.skyMesh);
    this.sky = new SkyCube(this.quality.cube, this.hdrType);
    this.starfield = new Starfield();
    this.bgScene.add(this.starfield.points);
    // проходы
    this.atmo = new AtmospherePass();
    this.bloom = new Bloom(this.hdrType);
    this.bloom.nLevels = this.quality.bloomLevels;
    this.composite = new Composite();
    this.extraPasses = []; // например, чёрная дыра
    this.w = 0; this.h = 0;
    this.exposure = 1;
    this.time = 0;
    this.resize();
  }
  setPreset(name) {
    const q = PRESETS[name];
    if (!q) return;
    const cubeChanged = q.cube !== this.quality.cube;
    Object.assign(this.quality, q);
    this.presetName = name;
    this.renderScale = q.scale;
    this.bloom.nLevels = q.bloomLevels;
    if (cubeChanged) {
      const content = this.sky.content;
      this.sky = new SkyCube(q.cube, this.hdrType);
      this.sky.setContent(content);
      if (this.skyExtra) this.sky.scene.add(this.skyExtra);
      this.sky.request();
    }
    this.resize(true);
  }
  resize(force) {
    const cw = this.canvas.clientWidth || window.innerWidth, ch = this.canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, this.quality.dprCap);
    const w = Math.max(64, Math.round(cw * dpr * this.renderScale)), h = Math.max(64, Math.round(ch * dpr * this.renderScale));
    if (!force && w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.rtScene) { this.rtScene.dispose(); this.rtA.dispose(); this.rtB.dispose(); }
    const opts = { type: this.hdrType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    this.rtScene = new THREE.WebGLRenderTarget(w, h, { ...opts, depthBuffer: true, depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType) });
    this.rtA = new THREE.WebGLRenderTarget(w, h, { ...opts, depthBuffer: false });
    this.rtB = new THREE.WebGLRenderTarget(w, h, { ...opts, depthBuffer: false });
    this.bloom.setSize(w, h);
  }
  // пикселей на радиан по вертикали
  get pxPerRad() { return this.h / (2 * Math.tan(this.camera.fov * Math.PI / 360)); }
  setRenderScale(s) {
    s = Math.max(0.45, Math.min(1, s));
    if (Math.abs(s - this.renderScale) < 0.02) return;
    this.renderScale = s;
    this.resize(true);
  }
  render(frame) {
    const r = this.renderer;
    const cam = this.camera;
    cam.updateMatrixWorld(true);
    // фон из кубической карты
    this.skyMat.uniforms.uInvProj.value.copy(cam.projectionMatrixInverse);
    this.skyMat.uniforms.uCamRot.value.setFromMatrix4(cam.matrixWorld);
    this.skyMat.uniforms.tSky.value = this.sky.texture;
    this.skyMat.uniforms.uOn.value = this.sky.ready ? 1 : 0;
    // 1. сцена в HDR
    r.setRenderTarget(this.rtScene);
    r.setClearColor(0x000000, 1);
    r.clear(true, true, false);
    r.render(this.bgScene, cam);
    r.clearDepth();
    r.render(this.scene, cam);
    let src = this.rtScene;
    // 2. атмосфера
    if (frame.atmo) {
      const a = this.atmo;
      a.uniforms.tScene.value = src.texture;
      a.uniforms.tDepth.value = this.rtScene.depthTexture;
      a.uniforms.uInvProj.value.copy(cam.projectionMatrixInverse);
      a.uniforms.uLogFar.value = Math.log2(cam.far + 1);
      a.render(r, this.rtA);
      src = this.rtA;
    }
    // 3. дополнительные проходы (чёрная дыра и т.п.)
    for (const p of this.extraPasses) {
      if (!p.active) continue;
      const dst = src === this.rtA ? this.rtB : this.rtA;
      p.render(r, src, dst, this.rtScene.depthTexture, cam);
      src = dst;
    }
    // 4. bloom
    let bloomTex = null;
    if (this.quality.bloom) bloomTex = this.bloom.render(r, src, 1.2 / Math.max(this.exposure, 1e-6)).texture;
    // 5. композиция
    const c = this.composite.uniforms;
    c.tScene.value = src.texture;
    c.tBloom.value = bloomTex;
    c.uUseBloom.value = bloomTex ? 1 : 0;
    c.uExposure.value = this.exposure;
    c.uTime.value = (this.time * 60) % 1000;
    this.composite.render(r, null);
  }
}
