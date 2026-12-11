// Load and render numbers for perf-budget.md. usage: node measure.mjs [extraQuery|-]
import { chromium } from 'playwright';

const EXTRA = (process.argv[2] || '-') === '-' ? '' : process.argv[2];
const URL = 'file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v2-home.html?test' + EXTRA;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const cdp = await page.context().newCDPSession(page);
await cdp.send('Network.enable');
let bytes = 0; const files = [];
cdp.on('Network.responseReceived', e => files.push(e.response.url.split('/').slice(-2).join('/')));
cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; });
await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
await page.goto(URL);
await page.waitForFunction(() => window.__ld && window.__ld.ready, null, { timeout: 240000 });
const r = await page.evaluate(async () => {
  window.__ld.seek({ phase: 'home', t: 0 });
  await window.__ld.frames(3);
  return { gpu: window.__ld.gpu, firstFrameMs: window.__ld.firstFrameMs, home: window.__ld.stats(), fps: await window.__ld.measure(4000) };
});
console.log(JSON.stringify({ ...r, downloadKB: Math.round(bytes / 1024), requests: files.length }, null, 1));
await browser.close();
