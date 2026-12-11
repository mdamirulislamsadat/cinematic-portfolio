// What each feature costs at one viewpoint: fps (normal mode, camera parked by seek) and triangles, with features toggled by query flags.
// usage: node cost4.mjs [s] [flags comma list, e.g. "-,norays,noplants"]
import { chromium } from 'playwright';
const [,, SV = '0', FLAGS = '-,norays,noplants,noshadow,nobloom'] = process.argv;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
for (const f of FLAGS.split(',')) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v4-world.html' + (f === '-' ? '' : '?' + f));
  await page.waitForFunction(() => window.__ld && window.__ld.state && window.__ld.state().phase === 'loop', null, { timeout: 120000 });
  await page.evaluate(v => window.__ld.seek({ s: v }), +SV);
  await page.waitForTimeout(1500);
  const st = await page.evaluate(() => window.__ld.stats());
  const m = await page.evaluate(() => window.__ld.measure(3000));
  console.log(`${f.padEnd(12)} fps=${m.fps}  calls=${st.calls}  tris=${(st.triangles / 1e6).toFixed(2)}M`);
  await page.close();
}
await browser.close();
