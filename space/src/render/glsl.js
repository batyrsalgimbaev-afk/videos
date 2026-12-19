// Общие GLSL-фрагменты (собственная реализация шума и вспомогательных функций)
export const NOISE = /* glsl */`
uint _hash3(uvec3 p) {
  p = p * uvec3(1597334673u, 3812015801u, 2798796415u);
  uint n = (p.x ^ p.y ^ p.z) * 1597334673u;
  n ^= n >> 16u; n *= 2246822519u; n ^= n >> 13u; n *= 3266489917u; n ^= n >> 16u;
  return n;
}
vec3 _grad(ivec3 c) {
  uint h = _hash3(uvec3(c + ivec3(4096)));
  return vec3(float(h & 1023u), float((h >> 10u) & 1023u), float((h >> 20u) & 1023u)) * (2.0 / 1023.0) - 1.0;
}
float gnoise(vec3 p) {
  vec3 fi = floor(p);
  ivec3 i = ivec3(fi);
  vec3 f = p - fi;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(_grad(i), f);
  float b = dot(_grad(i + ivec3(1, 0, 0)), f - vec3(1, 0, 0));
  float c = dot(_grad(i + ivec3(0, 1, 0)), f - vec3(0, 1, 0));
  float d = dot(_grad(i + ivec3(1, 1, 0)), f - vec3(1, 1, 0));
  float e = dot(_grad(i + ivec3(0, 0, 1)), f - vec3(0, 0, 1));
  float g = dot(_grad(i + ivec3(1, 0, 1)), f - vec3(1, 0, 1));
  float h = dot(_grad(i + ivec3(0, 1, 1)), f - vec3(0, 1, 1));
  float k = dot(_grad(i + ivec3(1, 1, 1)), f - vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z) * 1.6;
}
float fbm3(vec3 p, int oct) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 8; i++) { if (i >= oct) break; s += a * gnoise(p); p = p * 2.03 + vec3(1.7, -3.1, 2.3); a *= 0.5; }
  return s;
}
float hash12(vec2 p) { return float(_hash3(uvec3(ivec2(p), 17))) / 4294967295.0; }
`;

// Цвет чёрного тела (аппроксимация для шейдеров), T в кельвинах
export const BLACKBODY = /* glsl */`
vec3 blackbody(float T) {
  T = clamp(T, 800.0, 60000.0);
  float t = log(T / 1000.0);
  vec3 c;
  c.r = T < 6600.0 ? 1.0 : clamp(1.29 * pow(T / 100.0 - 60.0, -0.1332), 0.0, 1.0);
  c.g = T < 6600.0 ? clamp(0.39 * log(T / 100.0) - 0.631, 0.0, 1.0) : clamp(1.13 * pow(T / 100.0 - 60.0, -0.0755), 0.0, 1.0);
  c.b = T >= 6600.0 ? 1.0 : (T < 1900.0 ? 0.0 : clamp(0.543 * log(T / 100.0 - 10.0) - 1.196, 0.0, 1.0));
  return pow(c, vec3(2.2));
}
`;

export const LOGDEPTH_V_PARS = `\n#include <common>\n#include <logdepthbuf_pars_vertex>\n`;
// глубину пишет фрагментный шейдер (логарифмически), поэтому z в клип-пространстве обнуляем:
// иначе при дальней плоскости 1e27 точность float32 даёт случайное отсечение далёких объектов
export const LOGDEPTH_V = `\n#include <logdepthbuf_vertex>\nif (gl_Position.w > 0.0) gl_Position.z = 0.0;\n`;
export const LOGDEPTH_F_PARS = `\n#include <logdepthbuf_pars_fragment>\n`;
export const LOGDEPTH_F = `\n#include <logdepthbuf_fragment>\n`;

// Вершина далёкого объекта: переносим её вдоль луча зрения на 30 000 км (экранное положение то же),
// а логарифмическую глубину считаем по настоящему расстоянию — так растеризатор не работает с гигантскими координатами.
export const FARSAFE_V = `
  float _trueW = -mv.z;
  float _L = length(mv.xyz);
  vec3 _ms = _L > 3e7 ? mv.xyz * (3e7 / _L) : mv.xyz;
  gl_Position = projectionMatrix * vec4(_ms, 1.0);
#include <logdepthbuf_vertex>
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  vFragDepth = 1.0 + max(_trueW, 0.0);
#endif
  if (gl_Position.w > 0.0) gl_Position.z = 0.0;
`;
