// Screenshot checkpoints for look-dev v2.
// usage: node shoot2.mjs <outDir> [extraQuery|-] [headless:0|1] [only:comma list] [w] [h]
import { chromium } from 'playwright';
import fs from 'node:fs';

const [,, OUT = 'out', EXTRA_ = '-', HEADLESS = '1', ONLY = '', WIDTH = '1440', HEIGHT = '900'] = process.argv;
const EXTRA = EXTRA_ === '-' ? '' : EXTRA_;
const URL = 'file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v2-home.html?test' + EXTRA;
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

const shots = [
  ['01_load40', { phase: 'load', p: .4 }],
  ['02_load95', { phase: 'load', p: .95 }],
  ['03_ignite', { phase: 'intro', t: .6 }],
  ['04_grow', { phase: 'intro', t: 2.0 }],
  ['05_swoop', { phase: 'intro', t: 3.2 }],
  ['06_home', { phase: 'home', t: 0 }],
  ['07_hover', { phase: 'home', t: 0 }, 'tower'],
  ['08_mid', { phase: 'home', t: 0, scroll: .5 }],
  ['09_village', { phase: 'home', t: 0, scroll: 1 }],
  ['10_village_hover', { phase: 'home', t: 0, scroll: 1 }, 'village'],
  ['11_panel', { phase: 'home', t: 0, scroll: 1, panel: true }],
];
for (const [name, s, hover] of shots) {
  if (ONLY && !ONLY.split(',').includes(name)) continue;
  await page.evaluate(st => window.__ld.seek(st), s);
  if (hover) {
    const xy = await page.evaluate(h => h === 'tower' ? window.__ld.towerScreen(20) : window.__ld.villageScreen(), hover);
    await page.evaluate(st => window.__ld.seek(st), { ...s, hover: xy });
  }
  await page.evaluate(() => window.__ld.frames(4));
  await page.screenshot({ path: `${OUT}/${name}.png` });
}
if (!ONLY || ONLY.includes('fps')) {
  await page.evaluate(() => window.__ld.seek({ phase: 'home', t: 0 }));
  console.log('home fps', JSON.stringify(await page.evaluate(() => window.__ld.measure(3000))));
}
console.log('console errors/warnings:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
