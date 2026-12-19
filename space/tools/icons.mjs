// Процедурная генерация иконок приложения (PNG без внешних библиотек)
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
function hash(x, y) { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }

function draw(N, pad) {
  const buf = Buffer.alloc(N * N * 4);
  const S = 4; // суперсэмплинг
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    let R = 0, G = 0, B = 0;
    for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
      const x = ((px + (sx + 0.5) / S) / N - 0.5) * 2 / (1 - pad), y = ((py + (sy + 0.5) / S) / N - 0.5) * 2 / (1 - pad);
      // фон
      const rr = Math.hypot(x, y);
      let r = 0.016 + 0.04 * Math.exp(-rr * rr * 1.5), g = 0.024 + 0.06 * Math.exp(-rr * rr * 1.5), b = 0.05 + 0.16 * Math.exp(-rr * rr * 1.2);
      // наклонённая спиральная галактика
      const ca = Math.cos(0.5), sa = Math.sin(0.5);
      const gx = x * ca - y * sa, gy = (x * sa + y * ca) / 0.62;
      const gr = Math.hypot(gx, gy), th = Math.atan2(gy, gx);
      const core = Math.exp(-gr * gr / 0.012) * 2.4 + Math.exp(-gr * gr / 0.06) * 0.7;
      let arms = 0;
      if (gr > 0.05 && gr < 1.0) {
        const pitch = 0.32;
        for (let k = 0; k < 2; k++) {
          const t0 = Math.log(gr / 0.08) / Math.tan(pitch) + k * Math.PI;
          let d = ((th - t0) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
          arms += Math.exp(-d * d / 0.18) * Math.exp(-gr * 2.2) * 1.6;
        }
      }
      const disk = Math.exp(-gr * 3.2) * 0.35;
      const I = core + arms + disk;
      r += I * 0.95 + arms * 0.0; g += I * 0.88 + arms * 0.1; b += I * 0.75 + arms * 0.45;
      // звёзды
      const hx = Math.floor((x + 2) * 60), hy = Math.floor((y + 2) * 60);
      const st = hash(hx, hy);
      if (st > 0.993) { const k = (st - 0.993) * 120; r += k; g += k; b += k * 1.1; }
      R += r; G += g; B += b;
    }
    const k = 1 / (S * S);
    const tm = (v) => Math.round(255 * Math.pow(1 - Math.exp(-v * k * 1.6), 1 / 2.2));
    const o = (py * N + px) * 4;
    buf[o] = tm(R); buf[o + 1] = tm(G); buf[o + 2] = tm(B); buf[o + 3] = 255;
  }
  return png(N, N, buf);
}
const out = process.argv[2] || 'public';
writeFileSync(`${out}/icon-192.png`, draw(192, 0));
writeFileSync(`${out}/icon-512.png`, draw(512, 0));
writeFileSync(`${out}/icon-maskable-512.png`, draw(512, 0.2));
console.log('icons ok');
