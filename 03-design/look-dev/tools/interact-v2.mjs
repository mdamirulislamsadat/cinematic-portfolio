// Real-input test for look-dev v2: no test mode, real mouse wheel / hover / clicks, like a visitor.
// usage: node interact.mjs <outDir> [w] [h]
import { chromium } from 'playwright';
import fs from 'node:fs';
const [,, OUT = 'ix', WIDTH = '1440', HEIGHT = '900'] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11', '--autoplay-policy=user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: +WIDTH, height: +HEIGHT } });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
const results = [];
const check = (name, ok, detail = '') => { results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`); };
const state = () => page.evaluate(() => window.__ld.state());
const wait = ms => page.waitForTimeout(ms);

const t0 = Date.now();
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v2-home.html');
await page.waitForFunction(() => window.__ld && window.__ld.state && window.__ld.state().phase === 'home', null, { timeout: 60000 });
const openingMs = Date.now() - t0;
check('opening plays through to Home', true, `${(openingMs / 1000).toFixed(1)} s from page open`);
await wait(900);
await page.screenshot({ path: `${OUT}/a_home.png` });

// hover the lighthouse
const [tx, ty] = await page.evaluate(() => window.__ld.towerScreen(18));
await page.mouse.move(tx - 40, ty + 30); await page.mouse.move(tx, ty, { steps: 6 }); await wait(500);
check('hover on the lighthouse shows the ring cursor', await page.evaluate(() => document.getElementById('ring').classList.contains('on')));
await page.screenshot({ path: `${OUT}/b_hover_tower.png` });

// click the lighthouse: blocks jump
await page.mouse.click(tx, ty); await wait(150);
check('click on the lighthouse makes its blocks jump', (await state()).jump);

// sound toggle
await page.click('#snd'); await wait(700);
let s = await state();
check('sound toggle turns sound on', s.sound && s.audio === 'running', `audio context: ${s.audio}`);
check('toggle label reads "Sound: On"', (await page.textContent('#sndt')).trim() === 'Sound: On');

// scroll down one notch: camera glides to the village stop
await page.mouse.move(700, 450);
await page.mouse.wheel(0, 120); await wait(3200);
s = await state();
check('one wheel notch glides to the village stop', s.scroll > .97, `scroll ${s.scroll}`);
check('the stop annotations appear', s.notes);
await page.screenshot({ path: `${OUT}/c_village.png` });

// hover the village
const [vx, vy] = await page.evaluate(() => window.__ld.villageScreen());
await page.mouse.move(vx + 30, vy + 20); await page.mouse.move(vx, vy, { steps: 6 }); await wait(500);
check('hover on the village shows the ring cursor', await page.evaluate(() => document.getElementById('ring').classList.contains('on')));
await page.screenshot({ path: `${OUT}/d_hover_village.png` });

// click the village: burst + summary panel
await page.mouse.click(vx, vy); await wait(350);
await page.screenshot({ path: `${OUT}/e_burst.png` });
await wait(1100);
s = await state();
check('click on the village bursts it and opens the Summary panel', s.panel && s.burst > .99 && await page.evaluate(() => document.getElementById('panel').classList.contains('on')));
await page.screenshot({ path: `${OUT}/f_panel.png` });

// close: panel goes, village rebuilds, annotations return
await page.click('#close'); await wait(1400);
s = await state();
check('Close rebuilds the village and brings the annotations back', !s.panel && s.burst === 0 && s.notes);
await page.screenshot({ path: `${OUT}/g_closed.png` });

// scroll back up: return to Home
await page.mouse.wheel(0, -120); await wait(3200);
s = await state();
check('scrolling up glides back to Home', s.scroll < .03, `scroll ${s.scroll}`);

// keyboard
await page.keyboard.press('ArrowDown'); await wait(3200);
check('arrow down also goes to the stop', (await state()).scroll > .97);
await page.keyboard.press('ArrowUp'); await wait(3200);

// sound off again, remembered for next visit
await page.click('#snd'); await wait(300);
check('sound toggles back off', !(await state()).sound);

console.log(results.join('\n'));
console.log('console errors/warnings:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
