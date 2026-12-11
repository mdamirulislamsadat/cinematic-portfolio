// Checkpoint screenshots for look-dev v4 (test mode, frozen time).
// usage: node shoot4.mjs <outDir> [extraQuery|-] [only:comma list] [w] [h]
import { chromium } from 'playwright';
import fs from 'node:fs';
const [,, OUT = 'out', EXTRA_ = '-', ONLY = '', WIDTH = '1440', HEIGHT = '900'] = process.argv;
const EXTRA = EXTRA_ === '-' ? '' : EXTRA_;
const URL = 'file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v4-world.html?test' + EXTRA;
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: +WIDTH, height: +HEIGHT } });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
const t0 = Date.now();
await page.goto(URL);
try { await page.waitForFunction(() => window.__ld && window.__ld.ready, null, { timeout: 240000 }); }
catch (e) { console.log('NOT READY', errors.join('\n')); await browser.close(); process.exit(1); }
console.log('ready after', Date.now() - t0, 'ms', JSON.stringify(await page.evaluate(() => window.__ld.stats())));
const shots = [
  ['01_load60', { phase: 'load', p: .6 }],
  ['02_ignite', { phase: 'intro', t: .6 }],
  ['03_grow', { phase: 'intro', t: 2.4 }],
  ['10_home', { s: 0 }],
  ['11_home_hover', { s: 0 }, 0],
  ['12_bay', { s: .5 }],
  ['20_village', { s: 1 }],
  ['21_village_hover', { s: 1 }, 1],
  ['22_village_panel', { s: 1, panel: true }],
  ['25_river', { s: 1.5 }],
  ['30_gorge', { s: 2 }],
  ['31_gorge_hover', { s: 2 }, 2],
  ['35_through', { s: 2.5 }],
  ['40_lake', { s: 3 }],
  ['41_lake_hover', { s: 3 }, 3],
  ['45_across', { s: 3.5 }],
  ['50_castle', { s: 4 }],
  ['51_castle_hover', { s: 4 }, 4],
  ['53_grove_in', { s: 4.35 }],
  ['55_grove', { s: 4.5 }],
  ['57_grove_out', { s: 4.7 }],
  ['60_harbor', { s: 5 }],
  ['61_harbor_hover', { s: 5 }, 5],
  ['65_skim', { s: 5.5 }],
  ['66_cave', { s: 5.85 }],
  ['67_seal', { s: 6.2 }],
  ['68_shaft', { s: 6.5 }],
  ['69_tower', { s: 6.78 }],
  ['70_links', { s: 7, link: 0 }],
  ['71_links_in', { s: 7, link: 1 }],
  ['75_exit', { s: 7.3 }],
  ['76_dawn', { s: 7.65 }],
];
for (const [name, st, hoverStop] of shots) {
  if (ONLY && !ONLY.split(',').some(k => name.startsWith(k))) continue;
  await page.evaluate(o => window.__ld.seek(o), st);
  if (hoverStop !== undefined) {
    const xy = await page.evaluate(i => window.__ld.clickPt(i), hoverStop);
    if (xy) await page.evaluate(o => window.__ld.seek(o), { ...st, hover: xy });
  }
  await page.evaluate(() => window.__ld.frames(3));
  await page.screenshot({ path: `${OUT}/${name}.png` });
}
if (!ONLY || ONLY.includes('fps')) {
  for (const sv of [0, 1, 4, 7]) {
    await page.evaluate(v => window.__ld.seek({ s: v }), sv);
    console.log('fps at s=' + sv, JSON.stringify(await page.evaluate(() => window.__ld.measure(2500))));
  }
}
console.log('console errors/warnings:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
