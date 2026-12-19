// Воркер генерации рельефа и частиц галактик
import { buildChunk } from './chunk.js';
import { GalaxyModel } from '../../universe/galaxy.js';

self.onmessage = (e) => {
  const m = e.data;
  if (m.type === 'chunk') {
    const r = buildChunk(m.params, m.face, m.level, m.ix, m.iy, m.N);
    self.postMessage({ type: 'chunk', id: m.id, r }, [r.pos.buffer, r.nor.buffer, r.col.buffer, r.aux.buffer, r.dpos.buffer, r.hgrid.buffer]);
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
