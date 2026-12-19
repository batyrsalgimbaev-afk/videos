// Воркер генерации рельефа и частиц галактик
import { buildChunk } from './chunk.js';
import { GalaxyModel } from '../../universe/galaxy.js';

self.onmessage = (e) => {
  const m = e.data;
  if (m.type === 'chunk') {
    const r = buildChunk(m.params, m.face, m.level, m.ix, m.iy, m.N);
    self.postMessage({ type: 'chunk', id: m.id, r }, [r.pos.buffer, r.nor.buffer, r.col.buffer, r.aux.buffer, r.dpos.buffer, r.hgrid.buffer]);
  } else if (m.type === 'galimg') {
    // изображение галактики для дальнего вида: RGBA8 с гамма-кодированием
    const g = new GalaxyModel(m.params);
    if (m.norm) g._norm = m.norm;
    const N = m.N;
    const img = g.faceOnImage(N, g.radius * 1.3);
    const tmp = [];
    for (let i = 0; i < N * N; i += 3) tmp.push(img[i * 3] + img[i * 3 + 1] + img[i * 3 + 2]);
    tmp.sort((a, b) => a - b);
    const mx = Math.max(1e-12, tmp[Math.floor(tmp.length * 0.995)] / 3);
    const out = new Uint8Array(N * N * 4);
    for (let o = 0; o < N * N; o++) {
      for (let j = 0; j < 3; j++) {
        const v = 1 - Math.exp(-img[o * 3 + j] / mx * 0.9);
        out[o * 4 + j] = Math.round(255 * Math.pow(v, 1 / 2.2));
      }
      out[o * 4 + 3] = 255;
    }
    self.postMessage({ type: 'galimg', id: m.id, rgba: out, N }, [out.buffer]);
  } else if (m.type === 'galaxy') {
    const g = new GalaxyModel(m.params);
    const s = g.sampleParticles(m.nStars, m.nGlow, m.nDust);
    const stars = s.stars.slice(), glow = s.glow.slice(), dust = s.dust.slice();
    const img = m.imgN ? g.faceOnImage(m.imgN, g.radius * 1.3) : null;
    const tr = [stars.buffer, glow.buffer, dust.buffer];
    if (img) tr.push(img.buffer);
    self.postMessage({ type: 'galaxy', id: m.id, stars, glow, dust, img, imgN: m.imgN || 0 }, tr);
  }
};
