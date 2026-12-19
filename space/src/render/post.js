// Полноэкранные проходы: bloom, композиция с тонмаппингом
import * as THREE from 'three';

const triGeo = new THREE.BufferGeometry();
triGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
triGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export const FS_VERT = /* glsl */`
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export class FullscreenPass {
  constructor(fragmentShader, uniforms = {}, opts = {}) {
    this.material = new THREE.ShaderMaterial({
      vertexShader: FS_VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false,
      glslVersion: THREE.GLSL3, blending: opts.blending ?? THREE.NoBlending, transparent: !!opts.transparent,
      ...(opts.extra || {}),
    });
    this.mesh = new THREE.Mesh(triGeo, this.material);
    this.mesh.frustumCulled = false;
    this.scene = new THREE.Scene();
    this.scene.add(this.mesh);
  }
  get uniforms() { return this.material.uniforms; }
  render(renderer, target) {
    renderer.setRenderTarget(target);
    renderer.render(this.scene, orthoCam);
  }
}

const DOWN = /* glsl */`
precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; uniform int uPrefilter;
in vec2 vUv; out vec4 fragColor;
vec3 s(vec2 o) { vec3 c = texture(tSrc, vUv + o * uTexel).rgb; return uPrefilter == 1 ? clamp(c, vec3(0.0), vec3(6e4)) : c; }
void main() {
  vec3 a = s(vec2(-2, 2)), b = s(vec2(0, 2)), c = s(vec2(2, 2));
  vec3 d = s(vec2(-2, 0)), e = s(vec2(0, 0)), f = s(vec2(2, 0));
  vec3 g = s(vec2(-2, -2)), h = s(vec2(0, -2)), i = s(vec2(2, -2));
  vec3 j = s(vec2(-1, 1)), k = s(vec2(1, 1)), l = s(vec2(-1, -1)), m = s(vec2(1, -1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  if (uPrefilter == 1) {
    float br = max(col.r, max(col.g, col.b));
    float knee = uThreshold * 0.5;
    float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-6);
    float w = max(soft, br - uThreshold) / max(br, 1e-6);
    col *= w;
    col = min(col, vec3(uThreshold * 300.0));
  }
  fragColor = vec4(col, 1.0);
}`;
const UP = /* glsl */`
precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uRadius;
in vec2 vUv; out vec4 fragColor;
void main() {
  vec2 o = uTexel * uRadius;
  vec3 c = texture(tSrc, vUv).rgb * 4.0;
  c += (texture(tSrc, vUv + vec2(-o.x, 0)).rgb + texture(tSrc, vUv + vec2(o.x, 0)).rgb + texture(tSrc, vUv + vec2(0, -o.y)).rgb + texture(tSrc, vUv + vec2(0, o.y)).rgb) * 2.0;
  c += texture(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture(tSrc, vUv + vec2(o.x, o.y)).rgb;
  fragColor = vec4(c / 16.0, 1.0);
}`;
const COMPOSITE = /* glsl */`
precision highp float;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uExposure; uniform float uBloom; uniform int uUseBloom; uniform float uTime;
in vec2 vUv; out vec4 fragColor;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec3 c = clamp(texture(tScene, vUv).rgb, vec3(0.0), vec3(6e4));
  if (uUseBloom == 1) c += texture(tBloom, vUv).rgb * uBloom;
  c *= uExposure;
  c = aces(c);
  vec2 q = vUv - 0.5;
  c *= 1.0 - dot(q, q) * 0.35;
  c = srgb(c);
  // дизеринг против полос
  float n = fract(sin(dot(gl_FragCoord.xy + uTime, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) / 255.0;
  fragColor = vec4(c, 1.0);
}`;

export class Bloom {
  constructor(type) {
    this.type = type;
    this.levels = [];
    this.down = new FullscreenPass(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 1.0 }, uPrefilter: { value: 0 } });
    this.up = new FullscreenPass(UP, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uRadius: { value: 1.0 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.nLevels = 5;
  }
  setSize(w, h) {
    for (const l of this.levels) l.dispose();
    this.levels = [];
    let lw = Math.max(1, w >> 1), lh = Math.max(1, h >> 1);
    for (let i = 0; i < this.nLevels; i++) {
      this.levels.push(new THREE.WebGLRenderTarget(lw, lh, { type: this.type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }));
      lw = Math.max(1, lw >> 1); lh = Math.max(1, lh >> 1);
    }
  }
  render(renderer, src, threshold) {
    let prev = src;
    for (let i = 0; i < this.levels.length; i++) {
      const u = this.down.uniforms;
      u.tSrc.value = prev.texture;
      u.uTexel.value.set(1 / prev.width, 1 / prev.height);
      u.uPrefilter.value = i === 0 ? 1 : 0;
      u.uThreshold.value = threshold;
      this.down.render(renderer, this.levels[i]);
      prev = this.levels[i];
    }
    for (let i = this.levels.length - 1; i > 0; i--) {
      const u = this.up.uniforms;
      u.tSrc.value = this.levels[i].texture;
      u.uTexel.value.set(1 / this.levels[i].width, 1 / this.levels[i].height);
      renderer.autoClear = false;
      this.up.render(renderer, this.levels[i - 1]);
    }
    return this.levels[0];
  }
}

export class Composite extends FullscreenPass {
  constructor() {
    super(COMPOSITE, { tScene: { value: null }, tBloom: { value: null }, uExposure: { value: 1 }, uBloom: { value: 0.22 }, uUseBloom: { value: 1 }, uTime: { value: 0 } });
  }
}
