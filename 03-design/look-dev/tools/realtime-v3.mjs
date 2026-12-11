// Plays v3 in real time (no test mode) and grabs frames through the opening.
import { chromium } from 'playwright';
import fs from 'node:fs';
const OUT = 'rt3'; fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
const t0 = Date.now();
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v3-loop.html');
for (const at of [1500, 3000, 4200, 5200, 6400, 7600, 9500]) {
  await page.waitForTimeout(Math.max(0, at - (Date.now() - t0)));
  await page.screenshot({ path: `${OUT}/t${String(at).padStart(5, '0')}.png` });
}
console.log('state at the end:', JSON.stringify(await page.evaluate(() => window.__ld.state())));
console.log('errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
