// Camera clearance along the loop: for each s, the camera position and the ground / tallest block under it and around it.
// usage: node probe4.mjs [from] [to] [step]
import { chromium } from 'playwright';
const [,, A = '0', Bv = '8', ST = '.02'] = process.argv;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v4-world.html?test');
await page.waitForFunction(() => window.__ld && window.__ld.ready, null, { timeout: 240000 });
const rows = await page.evaluate(([a, b, st]) => {
  const out = [];
  for (let s = a; s <= b + 1e-9; s += st) {
    const c = window.__ld.camAt(s);
    let worst = -1e9, g = window.__ld.ground(c[0], c[2]);
    for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) { const t = window.__ld.ground(c[0] + dx, c[2] + dz); if (t) worst = Math.max(worst, t[1]); }
    const hitR1 = window.__ld.solidNear(c[0], c[1], c[2], 1), hitR2 = window.__ld.solidNear(c[0], c[1], c[2], 2);
    out.push(`s=${s.toFixed(3)} cam=(${c.join(',')}) ground=${g ? g[0] : '-'} top=${g ? g[1] : '-'} maxTop±3=${worst > -1e9 ? worst : '-'} clearance=${worst > -1e9 ? (c[1] - worst - 1).toFixed(1) : '-'} blocksWithin1=${hitR1} within2=${hitR2}${hitR1 ? '  <-- CLIPS' : ''}`);
  }
  return out;
}, [+A, +Bv, +ST]);
console.log(rows.join('\n'));
await browser.close();
