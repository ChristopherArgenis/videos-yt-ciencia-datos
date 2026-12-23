// Render cuadro a cuadro con Chromium + SwiftShader (headless).
// Uso: node experimentos/isla-flotante/render.mjs <salida_dir> <desde> <hasta> [ancho] [alto]   (cuadros a 30 fps)
//      node experimentos/isla-flotante/render.mjs <salida_dir> t=3.5,t=12 [ancho] [alto]          (fotogramas sueltos)
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const aqui = path.dirname(new URL(import.meta.url).pathname);
const raiz = path.resolve(aqui, '../..');
const [out, a, b, c, d] = process.argv.slice(2);
const sueltos = a.startsWith('t=');
const W = +(sueltos ? b : c) || 1920, H = +(sueltos ? c : d) || 1080;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[' + m.type() + ']', m.text().slice(0, 400)); });
const tipos = { '.html': 'text/html', '.js': 'text/javascript' };
await page.route('http://isla.local/**', (r) => {
  const u = new URL(r.request().url()).pathname;
  const f = u.startsWith('/three/') ? path.join(raiz, 'node_modules', u) : path.join(aqui, u === '/' ? 'index.html' : u);
  r.fulfill({ contentType: tipos[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
});
await page.goto(`http://isla.local/?step=1&w=${W}&h=${H}`);
await page.waitForFunction('window.__ready', null, { timeout: 600000 });
const lista = sueltos ? a.split(',').map((s) => ({ t: +s.slice(2), f: path.join(out, `t${s.slice(2)}.png`) }))
  : Array.from({ length: +b - +a + 1 }, (_, k) => { const n = +a + k; return { t: n / 30, f: path.join(out, `f${String(n).padStart(4, '0')}.png`) }; });
const t0 = Date.now();
for (const { t, f } of lista) {
  if (!sueltos && fs.existsSync(f) && fs.statSync(f).size > 0) continue; // se puede relanzar
  await page.evaluate((tt) => window.__frame(tt), t);
  await page.screenshot({ path: f + '.tmp.png', timeout: 300000 });
  fs.renameSync(f + '.tmp.png', f);
  if (!sueltos) console.log('cuadro', path.basename(f), ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
console.log('listo en', ((Date.now() - t0) / 1000).toFixed(1), 's');
await browser.close();
