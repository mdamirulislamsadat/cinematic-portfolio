// Screenshot checkpoints for the look-dev page.
// usage: node shoot.mjs <outDir> [extraQuery] [headless:0|1] [only:comma list] [w] [h]
import { chromium } from 'playwright';
import fs from 'node:fs';

// pass '-' for "no extra query" (PowerShell 5.1 drops empty-string arguments)
const [,, OUT = 'out', EXTRA_ = '-', HEADLESS = '1', ONLY = '', WIDTH = '1440', HEIGHT = '900'] = process.argv;
const EXTRA = EXTRA_ === '-' ? '' : EXTRA_;
const URL = 'file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v1-home.html?test' + EXTRA;
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: HEADLESS === '1', args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: +WIDTH, height: +HEIGHT } });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));

const t0 = Date.now();
await page.goto(URL);
await page.waitForFunction(() => window.__ld && window.__ld.ready, null, { timeout: 240000 });
console.log('ready after', Date.now() - t0, 'ms');
console.log(JSON.stringify(await page.evaluate(() => ({ gpu: window.__ld.gpu, stats: window.__ld.stats() }))));

const shots = [
  ['01_load40', { phase: 'load', p: .4 }],
  ['02_load95', { phase: 'load', p: .95 }],
  ['03_ignite', { phase: 'intro', t: 1.0 }],
  ['04_grow', { phase: 'intro', t: 3.4 }],
  ['05_swoop', { phase: 'intro', t: 5.4 }],
  ['06_home', { phase: 'home', t: 0 }],
  ['07_hover', { phase: 'home', t: 0, hover: true }],
];
for (const [name, s] of shots) {
  if (ONLY && !ONLY.split(',').includes(name)) continue;
  if (s.hover) {
    await page.evaluate(() => window.__ld.seek({ phase: 'home', t: 0 }));
    s.hover = await page.evaluate(() => window.__ld.towerScreen(20));
  }
  await page.evaluate(st => window.__ld.seek(st), s);
  await page.evaluate(() => window.__ld.frames(4));
  await page.screenshot({ path: `${OUT}/${name}.png` });
}
if (!ONLY || ONLY.includes('fps')) {
  await page.evaluate(() => window.__ld.seek({ phase: 'home', t: 0 }));
  console.log('home fps', JSON.stringify(await page.evaluate(() => window.__ld.measure(3000))));
}
console.log('console errors/warnings:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
