import { preview, createServer } from 'vite';
import { pathToFileURL } from 'node:url';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { loadGame } from './playtest-linear-run.mjs';

const checks = JSON.parse(readFileSync(new URL('../docs/validation/v16/checkpoints.json', import.meta.url)));
const ts = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
const g = await loadGame(ts);
for(const run of [checks.boss, checks.one, checks.defeat, checks.warning.active, checks.blast.active]) {
  assert.deepEqual(g.readRun({ getItem: () => JSON.stringify(run) }, true), run);
}
await ts.close();
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
const out = process.argv[2] ?? 'v16-browser.local';
mkdirSync(out, { recursive: true });
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'] });
async function inspect(width, height) {
  const mobile = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(20000);
  const loc = s => page.locator(s);
  const click = async s => mobile ? loc(s).tap() : loc(s).click();
  const phase = p => loc(`main[data-run-phase="${p}"]`).waitFor();
  async function top() { await loc('main').evaluate(e => e.scrollTop = 0); }
  async function snap(name, selector) {
    if(selector) await loc(selector).first().evaluate(e => e.scrollIntoView({block:'center'}));
    else await top();
    await page.waitForTimeout(350);
    const bounds = await loc('.operation-status,.target-card,.lab-slots button,.lab-slots button>b,.lab-planner,.slot-value,.run-panel,.fight-stats,.floor-payout,.damage-report')
      .evaluateAll(items => items.filter(e => e.offsetWidth && (e.scrollWidth > e.clientWidth + 2 || e.getBoundingClientRect().right > globalThis.innerWidth + 1)).map(e => [e.className,e.scrollWidth,e.clientWidth,e.innerText.slice(0,80)]));
    await page.screenshot({ path: `${out}/${width}-${name}.jpg`, quality: 90 });
    assert.deepEqual(bounds, [], `${width} ${name} overflow`);
    console.log(width, name);
  }
  async function restore(run) {
    await page.evaluate(({key,run}) => localStorage.setItem(key, JSON.stringify(run)), {key:g.RUN_SAVE_KEY,run});
    await page.reload();
    if(run.phase !== 'death') await click('[data-continue]');
    await phase(run.phase);
  }
  async function load(input) {
    await click(`[data-target="${input.targetId}"]`);
    for (const [i, round] of input.magazine.entries()) {
      await click(`[data-slot="${i}"]`);
      await click(`.lab-choices [data-round="${round}"]`);
    }
    assert.deepEqual(await loc('.lab-slots [data-round-id]').evaluateAll(items=>items.map(e=>e.dataset.roundId).filter(Boolean)),input.magazine);
  }
  async function fire() {
    const before = Number(await loc('[data-turns]').innerText());
    await click('[data-fire]');
    await loc('.run-content[data-phase="planning"] [data-fire]').waitFor();
    assert.equal(Number(await loc('[data-turns]').innerText()),before+1);
  }
  try {
    await page.goto(url+'?seed=v16-visual');
    await click('[data-new]'); await click('[data-confirm-new]'); await phase('entry'); await click('[data-enter]'); await phase('combat');
    assert.equal(await loc('[data-hp]').innerText(),'5');
    assert.equal(await loc('[data-hp-bar]').evaluate(e=>e.value/e.max),1);
    assert.equal(await loc('.build-id').innerText(),'BUILD LOCAL');
    await snap('hp5');
    await restore(checks.one);
    await click('[data-enter]'); await phase('combat');
    assert.equal(await loc('[data-hp]').innerText(),'1');
    assert.equal(await loc('[data-hp-bar]').evaluate(e=>e.value/e.max),.2);
    await snap('hp1');
    await restore(checks.warning.active);
    for(const i of checks.warning.inputs) {await load(i); await fire();}
    await loc('[data-rupture-warning]').waitFor({state:'visible'});
    assert.match(await loc('[data-rupture-warning]').innerText(),/사망 파열 · 1 피해/);
    await snap('rupture-warning','[data-rupture-warning]');
    await restore(checks.blast.active);
    await load(checks.blast.inputs[0]); await fire();
    await load(checks.blast.inputs[1]);
    if(!(await loc('.lab-preview').evaluate(e=>e.open))) await click('.lab-preview summary');
    assert.ok(await loc('[data-preview]').innerText().then(t=>t.includes('폭발')));
    await snap('blast-preview','.lab-preview > summary');
    await fire();
    if(!(await loc('.lab-record').evaluate(e=>e.open))) await click('.lab-record > summary');
    assert.ok(await loc('[data-blast-damage]').count() >= 2);
    await snap('blast-resolved','[data-blast-damage]');
    await restore(checks.boss);
    assert.match(await loc('.floor-payout').innerText(),/체력 \+2/);
    assert.equal(await loc('[data-hp]').innerText(),'3');
    await snap('boss-result');
    await restore(checks.defeat);
    assert.equal(await loc('[data-hp]').innerText(),'0');
    assert.ok(await loc('.death-cause').isVisible());
    await snap('defeat');
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}
try { await Promise.all([inspect(1440,900), inspect(390,844)]); }
finally { await browser.close(); await new Promise(resolve=>server.httpServer.close(resolve)); }
