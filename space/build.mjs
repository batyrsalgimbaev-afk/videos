// Сборка: esbuild собирает приложение и воркер, копирует статические файлы в dist/
import * as esbuild from 'esbuild';
import { mkdirSync, copyFileSync, readdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const serve = process.argv.includes('--serve');
mkdirSync(dist, { recursive: true });

const common = { bundle: true, minify: !serve, sourcemap: serve ? 'inline' : false, target: ['chrome100', 'safari16', 'firefox110'], format: 'iife', legalComments: 'none', logLevel: 'info' };
await esbuild.build({ ...common, entryPoints: [join(root, 'src/main.js')], outfile: join(dist, 'app.js') });
await esbuild.build({ ...common, entryPoints: [join(root, 'src/render/terrain/worker.js')], outfile: join(dist, 'worker.js') });

for (const f of ['index.html', 'style.css']) copyFileSync(join(root, f), join(dist, f));
// статические файлы (иконки, манифест, service worker)
const pub = join(root, 'public');
function copyDir(src, dst) {
  for (const f of readdirSync(src)) {
    const s = join(src, f), d = join(dst, f);
    if (statSync(s).isDirectory()) { mkdirSync(d, { recursive: true }); copyDir(s, d); } else copyFileSync(s, d);
  }
}
try { copyDir(pub, dist); } catch { /* нет public */ }
// версия сборки для кэша service worker
const ver = Date.now().toString(36);
try {
  const sw = join(dist, 'sw.js');
  writeFileSync(sw, readFileSync(sw, 'utf8').replace('__BUILD__', ver));
} catch { /* sw ещё нет */ }
writeFileSync(join(dist, 'version.txt'), ver + '\n');
console.log('build ok', ver);

if (serve) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };
  createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = join(dist, p);
    try {
      const data = readFileSync(f);
      const ext = p.slice(p.lastIndexOf('.'));
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(data);
    } catch { res.writeHead(404); res.end('not found'); }
  }).listen(8080, () => console.log('http://localhost:8080/'));
}
