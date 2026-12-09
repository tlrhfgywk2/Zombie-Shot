/* global innerWidth, document */
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createServer } from 'vite';
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright'
);
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
});
const dir = process.env.AMMO_CAPTURE_DIR || fileURLToPath(new URL('../docs/validation/ammo-support/', import.meta.url));
await mkdir(dir, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [360, 800],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const loc = (s) => page.locator(s);
    const click = (s) => (width < 500 ? loc(s).tap() : loc(s).click());
    const capture = async (name) => {
      if (width >= 500) await page.mouse.move(1, 1);
      if (width < 500) await loc('.lab-planner').evaluate((e) => e.scrollIntoView({ block: 'start' }));
      await page.waitForTimeout(250);
      await page.screenshot({ path: dir + '/' + width + '-' + name + '.jpg', type: 'jpeg', quality: 85 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    };
    await page.goto(url + '?lab=1');
    await click('[data-start-recommended]');
    await capture('ordinary');
    await click('[data-nav="scenarios"]');
    await click('[data-stage="T01"]');
    await click('[data-alt="B13"]');
    await click('[data-slot="1"]');
    assert.equal(await loc('[data-recipient]').getAttribute('data-slot'), '2');
    await capture('mixed');
    const filter = loc('[aria-label="탄약 분류"]');
    await filter.selectOption('support');
    assert.equal(await loc('.lab-choices [data-round]').count(), 2);
    const card = loc('[data-round="bank_round"]');
    await card.scrollIntoViewIfNeeded();
    if (width < 500) {
      const box = await card.boundingBox();
      const session = await page.context().newCDPSession(page);
      const before = await loc('.lab-slots').innerText();
      const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
      await page.waitForTimeout(680);
      await loc('#ammo-stat-tooltip:visible').waitFor();
      const tip = await loc('#ammo-stat-tooltip').boundingBox();
      assert(tip.x >= 0 && tip.x + tip.width <= width && tip.y >= 0 && tip.y + tip.height <= height);
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      assert.equal(await loc('.lab-slots').innerText(), before);
    }
    await click('[data-slot="0"]');
    await click('[data-round="bank_round"]');
    await click('[data-slot="0"]');
    await click('[data-shift="1"]');
    await click('[data-slot="2"]');
    await click('[data-clear]');
    await click('[data-slot="3"]');
    await click('[data-clear]');
    await click('[data-slot="0"]');
    assert.match(await loc('.volley-effects').innerText(), /지원탄만/);
    await capture('support-only');
    await click('[data-fire]');
    await loc('main[data-phase="planning"]').waitFor();
    assert.equal(await loc('[data-turns]').textContent(), '1');
    await click('[data-retry]');
    await click('[data-fire]');
    await loc('main[data-phase="planning"]').waitFor();
    assert.match(await loc('.volley-effects').innerText(), /첫 공격 \+12/);
    await capture('bank');
    await click('[data-nav="editor"]');
    const setup = await page.evaluate(async () => {
      const { labTestSetup } = await import('/Zombie-Shot/src/prototype/labTestSetup.ts');
      return labTestSetup({
        hp: 10,
        ownedAmmo: { reinforced: 12, heat_charge_round: 12, preserve_round: 12 },
        magazine: ['heat_charge_round', 'reinforced', 'preserve_round', 'standard', 'standard'],
        attachments: { magazine: 'extendedMagazine' },
      });
    });
    await loc('[data-import]').setInputFiles({
      name: 'setup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(setup)),
    });
    await loc('.editor-message').filter({ hasText: '가져왔습니다' }).waitFor();
    await click('[data-start-custom]');
    await filter.selectOption('');
    assert.equal(await loc('[data-round="reinforced"] [data-stock]').textContent(), '12');
    assert.equal(await loc('[data-slot]').filter({ hasText: '미발사 예상' }).count(), 3);
    for (const child of ['.round-mark', ':scope > b', ':scope > span']) {
      const tops = await loc('[data-slot]').evaluateAll((slots, selector) =>
        slots.map(slot => slot.querySelector(selector).getBoundingClientRect().top), child);
      assert(Math.max(...tops) - Math.min(...tops) <= 1, '슬롯 그림·이름·수치의 기준선');
    }
    await capture('victory-preview');
    await click('[data-fire]');
    await loc('main[data-phase="victory"]').waitFor();
    assert.equal(await loc('[data-slot]').filter({ hasText: '미발사' }).count(), 3);
    await page.evaluate(async () => {
      const { createRun, currentEncounter, finishFight, advanceRun } = await import('/Zombie-Shot/src/run/campaign.ts');
      const { writeRun } = await import('/Zombie-Shot/src/run/save.ts');
      let run = createRun('지원탄 보급');
      for (let depth = 1; depth <= 2; depth++) {
        const encounter = currentEncounter(run);
        const mission = encounter.mission && { id: encounter.mission.id, status: 'skipped' };
        run = finishFight(run, encounter.id, { hp: run.hp, turns: 2, shots: 6, hits: 6, ...(mission && { mission }) }, run.revision);
        if (depth === 1) {
          run = advanceRun(run, run.revision);
          run = advanceRun(run, run.revision);
        }
      }
      writeRun(run);
    });
    await page.goto(url);
    await click('[data-continue]');
    await loc('[data-run-phase="reward"]').waitFor();
    assert.equal(await loc('.ammo-stats-row [data-ammo-stat="support"]').count(), 1);
    await page.screenshot({ path: dir + '/' + width + '-reward.jpg' });
    const option = loc('.offer-card').filter({ has: loc('[data-ammo-stat="support"]') });
    await option.locator('[data-offer]').click();
    assert.deepEqual(errors, []);
    await page.close();
    console.log(width + ' 완료');
  }
} finally {
  await browser.close();
  await server.close();
}
