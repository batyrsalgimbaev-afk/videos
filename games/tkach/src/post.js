import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// "Painted comic" look: Kuwahara brush filter, ink outlines from depth,
// split-tone grading (violet shadows / pink-gold highlights), faint halftone,
// radial speed blur + chromatic offset when flying fast.
const frag = /* glsl */`
#include <packing>
uniform sampler2D tDiffuse; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uSpeed, uTime, uKuw, uNear, uFar, uInk, uNight;
varying vec2 vUv;
float lin(vec2 uv){ float d = texture2D(tDepth, uv).x; return -perspectiveDepthToViewZ(d, uNear, uFar); }
vec3 kuwahara(vec2 uv){
  vec2 px = 1.0 / uRes * 1.4;
  vec3 m[4]; vec3 s[4];
  for (int k = 0; k < 4; k++) { m[k] = vec3(0.0); s[k] = vec3(0.0); }
  for (int j = 0; j <= 2; j++) for (int i = 0; i <= 2; i++) {
    vec3 c;
    c = texture2D(tDiffuse, uv + vec2(-i, -j) * px).rgb; m[0] += c; s[0] += c * c;
    c = texture2D(tDiffuse, uv + vec2( i, -j) * px).rgb; m[1] += c; s[1] += c * c;
    c = texture2D(tDiffuse, uv + vec2(-i,  j) * px).rgb; m[2] += c; s[2] += c * c;
    c = texture2D(tDiffuse, uv + vec2( i,  j) * px).rgb; m[3] += c; s[3] += c * c;
  }
  float best = 1e9; vec3 col = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    vec3 mu = m[k] / 9.0; vec3 v = abs(s[k] / 9.0 - mu * mu);
    float sv = v.r + v.g + v.b;
    if (sv < best) { best = sv; col = mu; }
  }
  return col;
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 uv = vUv;
  vec2 dc = uv - 0.5;
  float r = length(dc * vec2(uRes.x / uRes.y, 1.0));
  // speed: radial blur + chromatic split toward the edges
  float sb = uSpeed * smoothstep(0.15, 0.75, r);
  vec3 col = uKuw > 0.5 ? kuwahara(uv) : texture2D(tDiffuse, uv).rgb;
  if (sb > 0.01) {
    vec3 acc = col;
    for (int i = 1; i <= 6; i++) {
      float t = float(i) / 6.0 * sb * 0.06;
      acc += texture2D(tDiffuse, uv - dc * t).rgb;
    }
    col = acc / 7.0;
  }
  float ca = 0.0012 + sb * 0.006;
  col.r = mix(col.r, texture2D(tDiffuse, uv + dc * ca).r, 0.6);
  col.b = mix(col.b, texture2D(tDiffuse, uv - dc * ca).b, 0.6);
  // ink outlines from depth discontinuities
  if (uInk > 0.0) {
    vec2 px = 1.0 / uRes;
    float d0 = lin(uv);
    float dl = lin(uv - vec2(px.x, 0.0)), dr = lin(uv + vec2(px.x, 0.0));
    float du = lin(uv + vec2(0.0, px.y)), dd = lin(uv - vec2(0.0, px.y));
    float e = (abs(dl + dr - 2.0 * d0) + abs(du + dd - 2.0 * d0)) / max(d0, 1.0);
    float ink = smoothstep(0.04, 0.14, e) * (1.0 - smoothstep(250.0, 900.0, d0));
    col = mix(col, col * vec3(0.18, 0.12, 0.32), ink * uInk);
  }
  // grade: saturation, split toning
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(l), col, 1.3);
  col = (col - 0.5) * 1.12 + 0.5;
  vec3 sh = mix(vec3(0.30, 0.24, 0.62), vec3(0.14, 0.18, 0.5), uNight);
  vec3 hi = mix(vec3(1.06, 0.86, 0.82), vec3(0.85, 0.95, 1.1), uNight);
  col = mix(col * mix(sh * 2.0, vec3(1.0), smoothstep(0.0, 0.45, l)), col * hi, smoothstep(0.45, 1.0, l));
  col = max(col, vec3(0.0));
  // soft lift of blacks into violet, like printed ink on paper
  col = col * 0.94 + vec3(0.035, 0.025, 0.07);
  // halftone in the shadows
  vec2 g = gl_FragCoord.xy / 4.0;
  vec2 gr = mat2(0.707, -0.707, 0.707, 0.707) * g;
  float dots = smoothstep(0.32, 0.18, length(fract(gr) - 0.5));
  col *= 1.0 - dots * 0.12 * (1.0 - smoothstep(0.05, 0.35, l));
  // grain + vignette
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.025;
  col *= 1.0 - smoothstep(0.55, 1.15, r) * 0.35;
  gl_FragColor = vec4(col, 1.0);
}`;

export class StylePass extends Pass {
  constructor(camera) {
    super();
    this.camera = camera;
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null }, tDepth: { value: null }, uRes: { value: new THREE.Vector2(1, 1) },
        uSpeed: { value: 0 }, uTime: { value: 0 }, uKuw: { value: 1 }, uNear: { value: 0.2 }, uFar: { value: 7000 }, uInk: { value: 0.55 }, uNight: { value: 0 },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: frag,
      depthTest: false, depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.mat);
    this.depth = null;
    this.ink = 0.55;
  }
  setSize(w, h) { this.mat.uniforms.uRes.value.set(w, h); }
  render(renderer, writeBuffer, readBuffer) {
    const u = this.mat.uniforms;
    u.tDiffuse.value = readBuffer.texture;
    u.tDepth.value = this.depth;
    u.uInk.value = this.depth ? this.ink : 0;
    u.uNear.value = this.camera.near; u.uFar.value = this.camera.far;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.quad.render(renderer);
  }
}
