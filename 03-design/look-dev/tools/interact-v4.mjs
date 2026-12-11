// Real-input test for look-dev v4: no test mode; real wheel notches, mouse, keys and clicks, like a visitor.
// Checks proportional scrolling (several notches per stop), cursor parallax (gradual, limited, subject centred),
// the full loop both ways, hover everywhere, clicks only on the featured building, links, keyboard and sound.
// usage: node interact4.mjs <outDir> [w] [h]
import { chromium } from 'playwright';
import fs from 'node:fs';
const [,, OUT = 'ix4', WIDTH = '1440', HEIGHT = '900'] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const Wd = +WIDTH, Hd = +HEIGHT, LOOP = 8;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: Wd, height: Hd } });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
const state = () => page.evaluate(() => window.__ld.state());
const wait = ms => page.waitForTimeout(ms);
const NAMES = ['lighthouse', 'clock', 'statues', 'isle', 'city', 'seacastle', 'room'];
const STOP_S = [0, 1, 2, 3, 4, 5, 7];
const cdist = (a, b) => { const d = Math.abs(((a - b) % LOOP + LOOP) % LOOP); return Math.min(d, LOOP - d); };

async function settle(timeout = 12000) {
  const t0 = Date.now();
  await wait(600);
  while (Date.now() - t0 < timeout) { const st = await state(); if (st.stop !== null) return st; await wait(150); }
  return state();
}
// scroll like a visitor: one wheel notch (100 px) at a time until the path's goal is next to the wanted stop, then let it settle
async function scrollTo(stopIdx, dir) {
  await page.mouse.move(Wd / 2, Hd / 2);
  const target = STOP_S[stopIdx];
  let notches = 0;
  for (; notches < 60; notches++) {
    const st = await state();
    if (cdist(st.goal, target) < .08) break;
    await page.mouse.wheel(0, dir * 100); await wait(70);
  }
  const st = await settle();
  return { st, notches };
}
async function findOn(i) {             // a screen point that hits the stop's featured building
  const p = await page.evaluate(k => window.__ld.clickPt(k), i);
  if (!p) return null;
  for (let r = 0; r <= 200; r += 16) for (let a = 0; a < (r ? 16 : 1); a++) {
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
const camDist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const t0 = Date.now();
await page.goto('file:///f:/Personal%20Project/Cinematic%20Portfolio/03-design/look-dev/v4-world.html');
await page.waitForFunction(() => window.__ld && window.__ld.state && window.__ld.state().phase === 'loop', null, { timeout: 120000 });
check('opening plays through to Home', true, `${((Date.now() - t0) / 1000).toFixed(1)} s from page open`);
await wait(900);
await page.screenshot({ path: `${OUT}/00_home.png` });

// scrolling is proportional: one notch only nudges the camera and settles back; a few notches leave it between stops
await page.mouse.move(Wd / 2, Hd / 2);
await page.mouse.wheel(0, 100); await wait(350);
let st = await state();
check('one wheel notch moves the camera only a little (no jump to the next stop)', st.goal > 0.05 && st.goal < 0.2, `goal ${st.goal}`);
st = await settle();
check('…and a lone notch settles back onto Home', st.stop === 0, `s ${st.s}`);
for (let k = 0; k < 4; k++) { await page.mouse.wheel(0, 100); await wait(70); }
await wait(1800);
st = await state();
check('four notches leave the camera part-way along the path, not at a stop', st.stop === null && st.s > .3 && st.s < .6, `s ${st.s}`);
for (let k = 0; k < 4; k++) { await page.mouse.wheel(0, -100); await wait(70); }
st = await settle();
check('scrolling back up returns to Home', st.stop === 0, `s ${st.s}`);

// cursor parallax: the scenery follows the cursor gradually, within a limit, with the subject still centred
await page.mouse.move(Wd / 2, Hd / 2, { steps: 4 }); await wait(2600);
const c0 = (await state()).cam;
await page.mouse.move(8, 8, { steps: 2 }); await wait(120);
const cQuick = (await state()).cam;
await wait(2600);
const s1 = await state(), c1 = s1.cam;
await wait(2600);
const c2 = (await state()).cam;
await page.mouse.move(Wd - 8, Hd - 8, { steps: 2 }); await wait(5000);
const c3 = (await state()).cam;
const dQuick = camDist(c0, cQuick), d1 = camDist(c0, c1), d2 = camDist(c0, c2), d3 = camDist(c0, c3);
const tg = s1.tgt, o0 = c0.map((v, k) => v - tg[k]), o2 = c2.map((v, k) => v - tg[k]);
const swing = Math.acos(Math.min(1, (o0[0] * o2[0] + o0[1] * o2[1] + o0[2] * o2[2]) / (Math.hypot(...o0) * Math.hypot(...o2)))) * 180 / Math.PI;
check('parallax: moving the cursor moves the scenery noticeably', d1 > 1, `${d1.toFixed(2)} blocks after 2.6 s`);
check('parallax: it eases in, not instantly', dQuick < d1 * .35, `${dQuick.toFixed(2)} blocks after 0.12 s vs ${d1.toFixed(2)}`);
check('parallax: it is limited (a few degrees round the subject, then it settles)', swing < 5 && Math.abs(d2 - d1) < d1 * .25, `${swing.toFixed(2)}° swing; ${d1.toFixed(2)} → ${d2.toFixed(2)} blocks`);
check('parallax: the opposite corner swings the other way', camDist(c2, c3) > d2 * 1.4, `corner to corner ${camDist(c2, c3).toFixed(2)} blocks`);
const aim = await page.evaluate(() => window.__ld.clickPt(0));
check('parallax: the lighthouse stays near the centre of the view', aim && Math.abs(aim[0] - Wd * .69) < Wd * .12, aim ? `lighthouse at x=${aim[0].toFixed(0)}` : 'no point');
await page.mouse.move(Wd / 2, Hd / 2, { steps: 4 }); await wait(1500);

// Home: hover, off-target click, on-target click
let on = await findOn(0), off = await findOff(0);
await page.mouse.move(on[0] - 30, on[1] + 20); await page.mouse.move(on[0], on[1], { steps: 8 }); await wait(500);
check('Home: hovering the lighthouse shows the ring cursor', (await state()).ring);
await page.screenshot({ path: `${OUT}/01_home_hover.png` });
await page.mouse.move(off[0], off[1], { steps: 6 }); await wait(400);
check('Home: hovering elsewhere hides the ring', !(await state()).ring, `over ${off[2]}`);
await page.mouse.click(off[0], off[1]); await wait(200);
check('Home: clicking off the lighthouse does nothing', !(await state()).jump && !(await state()).panel);
on = await findOn(0);
await page.mouse.click(on[0], on[1]); await wait(150);
check('Home: clicking the lighthouse makes its blocks jump', (await state()).jump);
await wait(900);

// forward through the five project stops, counting notches
const counts = [];
for (let i = 1; i <= 5; i++) {
  const { st: s2, notches } = await scrollTo(i, 1);
  counts.push(`${NAMES[i - 1]}→${NAMES[i]} ${notches}`);
  check(`scroll ↓ reaches stop ${i} (${NAMES[i]}) in several notches`, s2.stop === i && notches >= 5, `${notches} notches, s ${s2.s}`);
  check(`stop ${i}: annotations show`, s2.notes);
  await page.screenshot({ path: `${OUT}/1${i}_${NAMES[i]}.png` });
  off = await findOff(i); on = await findOn(i);
  if (!on) { check(`stop ${i}: featured building found on screen`, false); continue; }
  await page.mouse.move(off[0], off[1], { steps: 6 }); await wait(400);
  check(`stop ${i}: hover off the building: no ring`, !(await state()).ring, `over ${off[2]}`);
  await page.mouse.click(off[0], off[1]); await wait(500);
  check(`stop ${i}: click off the building does nothing`, !(await state()).panel);
  on = await findOn(i);
  await page.mouse.move(on[0] + 25, on[1] + 15); await page.mouse.move(on[0], on[1], { steps: 8 }); await wait(450);
  check(`stop ${i}: hover on the building shows the ring`, (await state()).ring);
  if (i === 2) await page.screenshot({ path: `${OUT}/2${i}_hover.png` });
  on = await findOn(i);
  await page.mouse.click(on[0], on[1]); await wait(380);
  if (i === 1) await page.screenshot({ path: `${OUT}/2${i}_burst.png` });
  await wait(1100);
  const sp = await state();
  check(`stop ${i}: click on the building bursts it and opens the panel`, sp.panel && sp.burst > .99);
  if (i === 1) await page.screenshot({ path: `${OUT}/2${i}_panel.png` });
  await page.click('#close'); await wait(1600);
  const sc = await state();
  check(`stop ${i}: Close rebuilds it and brings the annotations back`, !sc.panel && sc.burst === 0 && sc.notes);
  await page.mouse.move(Wd / 2, Hd / 2, { steps: 3 });
}

// on through the sea cave and up the lighthouse to the links
let r = await scrollTo(6, 1);
counts.push(`seacastle→links ${r.notches}`);
check('scroll ↓ from stop 5 goes through the cave to the links', r.st.stop === 6 && r.st.links, `${r.notches} notches, s ${r.st.s}`);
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
r = await scrollTo(0, 1);
counts.push(`links→home ${r.notches}`);
check('scroll ↓ from the links loops back to Home at dawn → morning', r.st.stop === 0, `${r.notches} notches, s ${r.st.s}`);
// up from Home climbs the lighthouse to the links
r = await scrollTo(6, -1);
check('scroll ↑ from Home climbs the lighthouse to the links', r.st.stop === 6, `${r.notches} notches, s ${r.st.s}`);
r = await scrollTo(5, -1);
check('scroll ↑ from the links goes back down through the cave to stop 5', r.st.stop === 5, `${r.notches} notches, s ${r.st.s}`);
r = await scrollTo(6, 1); r = await scrollTo(0, 1);
check('and ↓ ↓ returns Home again', r.st.stop === 0, `s ${r.st.s}`);

// keyboard and sound
await page.keyboard.press('ArrowDown'); st = await settle();
check('keyboard ↓ glides to the next stop', st.stop === 1);
await page.keyboard.press('Enter'); await wait(1500);
check('keyboard Enter opens the panel at a stop', (await state()).panel);
await page.keyboard.press('Escape'); await wait(1500);
check('keyboard Esc closes it', !(await state()).panel);
await page.click('#snd'); await wait(700);
st = await state();
check('sound toggle turns sound on', st.sound && st.audio === 'running', `audio: ${st.audio}`);
on = await findOn(1);
if (on) { await page.mouse.move(on[0] - 40, on[1]); await page.mouse.move(on[0] + 40, on[1], { steps: 12 }); await wait(300); }
check('hovering with sound on raises no errors', !errors.some(e => e.startsWith('pageerror')));
await page.click('#snd'); await wait(300);
check('sound toggles back off', !(await state()).sound);

// frame rate in normal (non-test) mode
const fpsVillage = await page.evaluate(() => window.__ld.measure(3000));
await page.keyboard.press('ArrowUp'); await settle();
const fpsHome = await page.evaluate(() => window.__ld.measure(3000));
console.log(results.join('\n'));
console.log('notches per leg:', counts.join(' | '));
console.log('fps home', fpsHome.fps, '| fps village', fpsVillage.fps);
console.log('passed', results.filter(q => q.startsWith('PASS')).length, 'of', results.length);
console.log('console errors/warnings:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
