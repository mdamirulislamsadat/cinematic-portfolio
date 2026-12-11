// Frame rate of look-dev v4 in normal mode (not test mode), at Home and at each stop (keyboard glides between stops).
// usage: node fps4.mjs [extraQuery|-]
import { chromium } from 'playwright';
const EXTRA = (process.argv[2] || '-') === '-' ? '' : '?' + process.argv[2].replace(/^&/, '');
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v4-world.html' + EXTRA);
await page.waitForFunction(() => window.__ld && window.__ld.state && window.__ld.state().phase === 'loop', null, { timeout: 120000 });
await page.waitForTimeout(1500);
const out = [];
for (let i = 0; i < 7; i++) {
  const a = await page.evaluate(() => window.__ld.state().shadowRenders);
  const f = await page.evaluate(() => window.__ld.measure(2500));
  const b = await page.evaluate(() => window.__ld.state());
  out.push(`stop ${b.stop} s=${b.s}: ${f.fps} fps (shadow re-renders during measure: ${b.shadowRenders - a})`);
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(6500);
}
console.log(out.join('\n'));
console.log('errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
