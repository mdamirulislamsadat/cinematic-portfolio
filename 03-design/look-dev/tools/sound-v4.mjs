// Sound levels for look-dev v4 (I can't listen, so measure): ambience alone by day and by night, hover plucks, click crunch.
import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v4-world.html');
await page.waitForFunction(() => window.__ld && window.__ld.state && window.__ld.state().phase === 'loop', null, { timeout: 120000 });
await page.click('#snd'); await page.waitForTimeout(2500);
const lv = ms => page.evaluate(m => window.__ld.audioLevel(m), ms);
console.log('state', JSON.stringify(await page.evaluate(() => { const s = window.__ld.state(); return { sound: s.sound, audio: s.audio }; })));
console.log('ambience, day (Home), 6 s       ', JSON.stringify(await lv(6000)));
// hover sweep over the lighthouse and the land
const p = await page.evaluate(() => window.__ld.clickPt(0));
const sweep = (async () => { for (let k = 0; k < 3; k++) { await page.mouse.move(p[0] - 120, p[1] + 40); await page.mouse.move(p[0] + 60, p[1] - 20, { steps: 25 }); } })();
console.log('hover sweep (plucks), 2.5 s     ', JSON.stringify(await lv(2500)));
await sweep;
await page.mouse.click(p[0], p[1]);
console.log('click lighthouse (jump), 1 s    ', JSON.stringify(await lv(1000)));
await page.mouse.move(20, 450); await page.waitForTimeout(800);
// night: park at the lantern room (birds should fall silent)
await page.keyboard.press('ArrowUp'); await page.waitForTimeout(6500);
console.log('ambience, night (links), 6 s    ', JSON.stringify(await lv(6000)));
console.log('errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
