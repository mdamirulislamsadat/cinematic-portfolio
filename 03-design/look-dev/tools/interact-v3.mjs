// Real-input test for look-dev v3: no test mode; real wheel, mouse, keys and clicks, like a visitor.
// Checks the full loop both ways, hover everywhere, and that clicks only land on the featured building.
// usage: node interact3.mjs <outDir> [w] [h]
import { chromium } from 'playwright';
import fs from 'node:fs';
const [,, OUT = 'ix3', WIDTH = '1440', HEIGHT = '900'] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const Wd = +WIDTH, Hd = +HEIGHT;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: Wd, height: Hd } });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
const state = () => page.evaluate(() => window.__ld.state());
const wait = ms => page.waitForTimeout(ms);
const NAMES = ['lighthouse', 'clock', 'statues', 'pavilion', 'city', 'seacastle', 'room'];
const STOP_S = [0, 1, 2, 3, 4, 5, 7];

async function settle(timeout = 9000) {
  const t0 = Date.now();
  await wait(500);
  while (Date.now() - t0 < timeout) { const st = await state(); if (st.stop !== null) return st; await wait(150); }
  return state();
}
async function scroll(dir) { await page.mouse.move(Wd / 2, Hd / 2); await page.mouse.wheel(0, dir * 120); return settle(); }
async function findOn(i) {             // a screen point that hits the stop's featured building
  const p = await page.evaluate(k => window.__ld.clickPt(k), i);
  if (!p) return null;
  for (let r = 0; r <= 160; r += 16) for (let a = 0; a < (r ? 16 : 1); a++) {
    const x = p[0] + Math.cos(a / 16 * Math.PI * 2) * r, y = p[1] + Math.sin(a / 16 * Math.PI * 2) * r;
    if (x < 4 || y < 4 || x > Wd - 4 || y > Hd - 4) continue;
    if (await page.evaluate(([x, y]) => window.__ld.whatAt(x, y), [x, y]) === NAMES[i]) return [x, y];
  }
  return null;
}
async function findOff(i) {            // a screen point that does NOT hit the featured building
  for (const [fx, fy] of [[.08, .55], [.92, .55], [.5, .95], [.1, .9], [.9, .9], [.2, .3], [.8, .3]]) {
    const x = fx * Wd, y = fy * Hd;
    const w = await page.evaluate(([x, y]) => window.__ld.whatAt(x, y), [x, y]);
    if (w !== NAMES[i]) return [x, y, w];
  }
  return null;
}

const t0 = Date.now();
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v3-loop.html');
await page.waitForFunction(() => window.__ld && window.__ld.state && window.__ld.state().phase === 'loop', null, { timeout: 90000 });
check('opening plays through to Home', true, `${((Date.now() - t0) / 1000).toFixed(1)} s from page open`);
await wait(800);
await page.screenshot({ path: `${OUT}/00_home.png` });

// Home: hover, off-target click, on-target click
let on = await findOn(0), off = await findOff(0);
await page.mouse.move(on[0] - 30, on[1] + 20); await page.mouse.move(on[0], on[1], { steps: 8 }); await wait(400);
check('Home: hovering the lighthouse shows the ring cursor', (await state()).ring);
await page.screenshot({ path: `${OUT}/01_home_hover.png` });
await page.mouse.move(off[0], off[1], { steps: 6 }); await wait(300);
check('Home: hovering elsewhere hides the ring', !(await state()).ring, `over ${off[2]}`);
await page.mouse.click(off[0], off[1]); await wait(200);
check('Home: clicking off the lighthouse does nothing', !(await state()).jump && !(await state()).panel);
await page.mouse.click(on[0], on[1]); await wait(150);
check('Home: clicking the lighthouse makes its blocks jump', (await state()).jump);
await wait(900);

// forward through the five project stops
for (let i = 1; i <= 5; i++) {
  const st = await scroll(1);
  check(`scroll ↓ reaches stop ${i} (${NAMES[i]})`, st.stop === i, `s ${st.s}`);
  check(`stop ${i}: annotations show`, st.notes);
  await page.screenshot({ path: `${OUT}/1${i}_${NAMES[i]}.png` });
  off = await findOff(i); on = await findOn(i);
  if (!on) { check(`stop ${i}: featured building found on screen`, false); continue; }
  await page.mouse.move(off[0], off[1], { steps: 6 }); await wait(350);
  check(`stop ${i}: hover off the building: no ring`, !(await state()).ring, `over ${off[2]}`);
  await page.mouse.click(off[0], off[1]); await wait(500);
  check(`stop ${i}: click off the building does nothing`, !(await state()).panel);
  await page.mouse.move(on[0] + 25, on[1] + 15); await page.mouse.move(on[0], on[1], { steps: 8 }); await wait(400);
  check(`stop ${i}: hover on the building shows the ring`, (await state()).ring);
  if (i === 2) await page.screenshot({ path: `${OUT}/2${i}_hover.png` });
  await page.mouse.click(on[0], on[1]); await wait(380);
  if (i === 1) await page.screenshot({ path: `${OUT}/2${i}_burst.png` });
  await wait(1100);
  const sp = await state();
  check(`stop ${i}: click on the building bursts it and opens the panel`, sp.panel && sp.burst > .99);
  if (i === 1) await page.screenshot({ path: `${OUT}/2${i}_panel.png` });
  await page.click('#close'); await wait(1500);
  const sc = await state();
  check(`stop ${i}: Close rebuilds it and brings the annotations back`, !sc.panel && sc.burst === 0 && sc.notes);
}

// on through the sea cave and up the lighthouse to the links
let st = await scroll(1);
check('scroll ↓ from stop 5 goes through the cave to the links', st.stop === 6 && st.links, `s ${st.s}`);
await wait(900);
await page.screenshot({ path: `${OUT}/30_links.png` });
await page.keyboard.press('ArrowRight'); await wait(1300);
check('links: → switches to LinkedIn', (await state()).link === 1);
await page.screenshot({ path: `${OUT}/31_links_switched.png` });
await page.click('#prev'); await wait(1300);
check('links: ← arrow button switches back to GitHub', (await state()).link === 0);
await page.click('#cCur'); await wait(300);
check('links: clicking the link name responds (URL still to be added)', await page.evaluate(() => document.getElementById('toast').classList.contains('on')));

// the loop closes: down from the links → Home
st = await scroll(1);
check('scroll ↓ from the links loops back to Home at dawn → morning', st.stop === 0, `s ${st.s}`);
// up from Home climbs the lighthouse to the links
st = await scroll(-1);
check('scroll ↑ from Home climbs the lighthouse to the links', st.stop === 6, `s ${st.s}`);
st = await scroll(-1);
check('scroll ↑ from the links goes back down through the cave to stop 5', st.stop === 5, `s ${st.s}`);
st = await scroll(1); st = await scroll(1);
check('and ↓ ↓ returns Home again', st.stop === 0, `s ${st.s}`);

// keyboard and sound
await page.keyboard.press('ArrowDown'); st = await settle();
check('keyboard ↓ goes to the next stop', st.stop === 1);
await page.keyboard.press('Enter'); await wait(1500);
check('keyboard Enter opens the panel at a stop', (await state()).panel);
await page.keyboard.press('Escape'); await wait(1400);
check('keyboard Esc closes it', !(await state()).panel);
await page.click('#snd'); await wait(600);
st = await state();
check('sound toggle turns sound on', st.sound && st.audio === 'running', `audio: ${st.audio}`);
await page.click('#snd'); await wait(300);
check('sound toggles back off', !(await state()).sound);

// frame rate in normal (non-test) mode
const fpsVillage = await page.evaluate(() => window.__ld.measure(3000));
await page.keyboard.press('ArrowUp'); await settle();
const fpsHome = await page.evaluate(() => window.__ld.measure(3000));
console.log(results.join('\n'));
console.log('fps home', fpsHome.fps, '| fps village', fpsVillage.fps);
console.log('passed', results.filter(r => r.startsWith('PASS')).length, 'of', results.length);
console.log('console errors/warnings:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
