/* global window, document, location */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { createServer } from 'vite';
import { loadGame } from './playtest-linear-run.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const out = process.argv[2] ?? 'docs/validation/eleven/screens';
mkdirSync(out, { recursive: true });
const server = await createServer({ server: { host: '127.0.0.1', port: 5192, hmr: false, ws: false } });
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  const g = await loadGame(server);
  const key = g.storageKeys('deck',24).save;
  let natural = g.createV24Operation('v004-0');
  while (!(natural.depth === 4 && natural.phase === 'results')) {
    const next = g.playFourStep(natural, [1,2]);
    assert.notEqual(natural, next);
    natural = next;
  }
  // 격리된 시험에서만 표준탄으로 마지막 층까지 통과한 원장을 만든다.
  const { ammo } = await server.ssrLoadModule('/src/prototype/ammoCatalog.ts');
  const base = ammo.standard.base;
  ammo.standard.base = 2000;
  let run = g.createV24Operation('v004-0');
  let route, gate;
  while (run.phase !== 'victory') {
    if (run.depth === 43 && run.phase === 'route') route = run;
    if (run.depth === 44 && run.phase === 'combat') gate = run;
    const next = ['shop','reward'].includes(run.phase) ? g.advanceRun(run,run.revision)
      : g.playFourStep(run,[1,run.depth >= 37 ? 2 : 1]);
    assert.notEqual(run, next);
    run = next;
  }
  ammo.standard.base = base;
  for (const [width,height] of [[1440,900],[390,844]]) {
    if (process.argv[3] && +process.argv[3] !== width) continue;
    const touch = width === 390;
    const page = await browser.newPage({ viewport: { width,height }, hasTouch: touch, isMobile: touch });
    page.setDefaultTimeout(45000);
    const errors = [];
    page.on('pageerror', error => { errors.push(error.message); console.error(error.message); });
    const loc = selector => page.locator(selector).first();
    const click = selector => touch ? loc(selector).tap() : loc(selector).click();
    async function capture(name) {
      await page.mouse.move(1,1);
      await page.waitForTimeout(450);
      const issues = await page.evaluate(() => [...document.querySelectorAll('main,.route-heading,.routes article,[data-target],[data-slot],[data-copy],.grid-forecast,#mutation-list:popover-open')]
        .filter(e => e.scrollWidth > e.clientWidth + 2).map(e => e.innerText.slice(0,90)));
      await page.screenshot({ path: out + '/' + width + '-' + name + '.jpg', quality: 88 });
      console.log(width, name, issues);
      assert.deepEqual(issues, []);
      assert.equal(await page.locator('[data-presentation-debug],.presentation-debug:not([hidden]),.debug-overlay:not([hidden]),.report-button').count(), 0);
    }
    async function restore(state) {
      await page.evaluate(([key,state]) => localStorage.setItem(key,JSON.stringify(state)),[key,state]);
      await page.reload();
      if (state.phase !== 'victory') await click('[data-continue]');
      await loc('main[data-run-phase="'+state.phase+'"]').waitFor();
    }
    await page.goto(url + '?seed=v004-0');
    await loc('[data-new]').waitFor();
    assert.equal(await loc('canvas').evaluate(el => !!el.getContext('webgl2')),true);
    await capture('start');
    await click('[data-new]');
    await click('[data-confirm-new]');
    await loc('[data-enter]').waitFor();
    await capture('entry');
    await loc('[data-enter]').evaluate(button => { button.click(); button.click(); });
    await loc('[data-copy]').waitFor();
    assert.equal(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).revision,g.storageKeys('deck').save),1);
    await capture('empty');
    for (const id of [11,12,2,3]) await click('[data-copy="'+id+'"]');
    await capture('full');
    await page.goto(url+'?rules=v24');
    await restore(natural);
    assert.match(await loc('.next-mutation').innerText(), /과잉 성장/);
    await capture('settlement');
    await click('[data-results]');
    await loc('[data-perk]').waitFor();
    await page.reload();
    await click('[data-continue]');
    await click('[data-perk]');
    await loc('[data-mod]').waitFor();
    await page.reload();
    await click('[data-continue]');
    await click('[data-mod-skip]');
    await loc('.floor-mutations').waitFor();
    assert.match(await loc('.floor-mutations').innerText(), /1개/);
    await capture('second');
    await page.evaluate(data => localStorage.setItem('zombie-shot.extraction.v20.deck-v2',data),
      readFileSync('src/run/fixtures/v20-grid-gate.json','utf8'));
    await page.reload();
    await click('[data-resume-old="v20"]');
    await loc('[data-copy]').waitFor();
    assert.match(await loc('[data-target]').innerText(), /552/);
    await capture('old');
    // 시험 페이지에만 재생용 수치를 주입하고 입구 복원 직후 본래 탄약으로 되돌린다.
    await page.route('**/src/main.ts*', async intercepted => {
      const response = await intercepted.fetch();
      const body = await response.text();
      await intercepted.fulfill({response,body: `import {ammo as testAmmo} from './prototype/ammoCatalog.ts';
        import {CombatController as TestController} from './prototype/CombatController.ts';
        const savedBase = testAmmo.standard.base;
        testAmmo.standard.base = 2000;
        const preview = TestController.prototype.preview;
        TestController.prototype.preview = function() { window.testGame=this; return preview.call(this); };
        ${body}
        testAmmo.standard.base = savedBase;`});
    });
    await page.goto(url+'?rules=v24');
    await restore(route);
    await capture('route');
    await click('[data-route="encounter-43-2"]');
    await loc('[data-enter]').waitFor();
    await capture('anomaly-entry');
    await click('[data-enter]');
    await loc('[data-conditions]').waitFor();
    await capture('anomaly');
    await click('.zone-strip summary');
    await capture('environment');
    if (touch) await click('.floor-mutations');
    else await loc('.floor-mutations').press('Enter');
    await loc('#mutation-list:popover-open').waitFor();
    assert.equal(await page.locator('#mutation-list li').count(),10);
    const panel = loc('#mutation-list');
    assert.ok(await panel.evaluate(el => el.scrollHeight <= el.clientHeight + 1));
    await capture('mutations');
    if (touch) await click('#mutation-list button');
    else await page.keyboard.press('Escape');
    await loc('#mutation-list').waitFor({ state: 'hidden' });
    await restore(gate);
    await loc('[data-copy]').waitFor();
    assert.match(await loc('[data-target]').innerText(), /974/);
    await page.evaluate(async () => {
      const game = window.testGame;
      const { resolveLabVolley } = await import(new URL('./src/prototype/labEncounter.ts',location.href).href);
      for (let i=0; i<8; i++) {
        const c = game.state.deck.hand[0];
        game.state.playerHp = 5;
        game.state = [...resolveLabVolley(game.state,[c.round],game.loadout,'current',{ copyIds:[c.id] })].at(-1).state;
      }
      game.state.playerHp = 5;
      game.selectTarget(game.state.targetId);
    });
    assert.equal(await page.locator('[data-target]').count(),7);
    assert.ok(await loc('.lab-heat').evaluate(el => el.getBoundingClientRect().bottom <= window.innerHeight));
    await capture('wave');
    await click('[data-target="escort-3-1"]');
    assert.equal(await loc('[data-target="escort-3-1"]').getAttribute('aria-pressed'),'true');
    await capture('target');
    await restore(run);
    await page.reload();
    await loc('main[data-run-phase="victory"]').waitFor();
    assert.match(await loc('.outcome').innerText(), /11층 클리어 · 교전 44회 완료/);
    await capture('victory');
    await click('[data-new]');
    assert.equal(await page.locator('[data-use-seed]').count(),1);
    await capture('history');
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
