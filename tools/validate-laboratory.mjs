/* global document */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { preview } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.COMBAT_VALIDATION_DIR || fileURLToPath(new URL('../docs/validation/combat-lab/', import.meta.url));
await mkdir(dir, { recursive: true });
const server = process.env.LAB_URL ? null : await preview({ preview: { host: '127.0.0.1', port: 0 } });
const url = process.env.LAB_URL || `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', args: ['--enable-unsafe-swiftshader'] });

const recipe = ['reinforced', 'follow_up', 'finisher'];
const equipment = ['extendedBarrel', 'linearCompensator', 'lightweightMagazine', 'adjustableIronSight', '', 'ergonomicGrip'];
const enemy = (order, archetype, hp, x, z, overrides) => ({ id: 'e' + order, order, archetype, hp, position: { x, z }, overrides });
function fixture(enemies) {
  return { version: 1, stage: { version: 1, id: 'qa', name: '사용자 비교 · 대형 표적과 혼성 무리', purpose: '', seed: 17,
    arena: { halfWidth: 8, depth: 16, neighborRadius: 3 }, enemies },
    build: { version: 1, id: 'compact', name: '유한 탄약 시험', purpose: '', weapon: 'p220', ownedAmmo: { reinforced: 1, follow_up: 1, finisher: 1 },
      attachments: { magazine: 'lightweightMagazine' }, magazine: recipe } };
}

async function validate(name, width, height) {
  const touch = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.setDefaultTimeout(9000);
  const loc = s => page.locator(s);
  const click = s => touch ? loc(s).tap() : loc(s).click();
  const wait = phase => loc(`main[data-phase="${phase}"]`).waitFor();
  const read = s => loc(s).textContent();
  const mag = () => loc('[data-slot]').evaluateAll(slots => slots.map(e => e.dataset.roundId));
  const visibleChoices = () => loc('.lab-choices [data-round]:visible').evaluateAll(cards => cards.map(c => c.dataset.round));
  const checkSorts = async (rounds, groups) => {
    for (const key of ['category', 'base', 'base', 'heat', 'heat']) {
      await click(`#ammo-sort-${key}`);
      assert.deepEqual((await visibleChoices()).sort(), [...rounds].sort());
      assert.deepEqual(await loc('.lab-choices h4:visible').allTextContents(), key === 'category' ? groups : []);
      if (key !== 'category') {
        const values = await loc('.lab-choices [data-round]:visible').evaluateAll((cards, sort) =>
          cards.map(c => Number.parseFloat(c.querySelector(sort === 'base' ? '[data-ammo-stat=damage] b' : '[data-ammo-stat=heat] b').textContent)), key);
        const ascending = (await read(`#ammo-sort-${key}`)).includes('↑');
        assert.deepEqual(values, [...values].sort((a, b) => ascending ? a - b : b - a));
      }
    }
  };
  const capture = async (state, planner = false) => {
    if (planner && touch) await loc('.lab-planner').evaluate(el => el.scrollIntoView({ block: 'start' }));
    else await loc('main').evaluate(el => { el.scrollTop = 0; });
    await page.waitForTimeout(550);
    await page.screenshot({ type: 'jpeg', quality: 85, path: join(dir, `${name}-${state}.jpg`) });
  };
  const play = async id => {
    await click('[data-nav="scenarios"]');
    await click(`[data-stage="${id}"]`);
    await click('[data-start-recommended]');
    await wait('planning');
  };
  const custom = async enemies => {
    await click('[data-nav="editor"]');
    await loc('[data-import]').setInputFiles({ name: 'setup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture(enemies))) });
    await loc('.editor-message').filter({ hasText: '가져왔습니다' }).waitFor();
    await click('[data-start-custom]');
    await wait('planning');
  };
  const result = async () => {
    const pending = page.waitForEvent('download');
    await click('[data-result-json]');
    const file = await pending;
    return JSON.parse(await readFile(await file.path(), 'utf8'));
  };
  try {
    await page.goto(url + (url.includes('?') ? '&' : '?') + 'lab=1');
    await play('T02');
    assert.match(await read('[data-run-id]'), /T02/);
    assert.deepEqual(await mag(), recipe);
    assert.deepEqual(await loc('[data-equipment]').evaluateAll(s => s.map(e => e.value)), equipment);
    assert.equal(await read('[data-round="reinforced"] [data-stock]'), '4');
    assert.equal(await read('[data-round="reinforced"] [data-ammo-stat=damage] b'), '18');
    assert.equal(await read('[data-round="reinforced"] [data-ammo-stat=heat] b'), '+3');
    await checkSorts(['standard', ...recipe], ['일반 피해', '추가 피해']);
    // The second remnant stands on the centre line. Probe its torso on the actual canvas.
    const canvas = loc('.run-scene-dock canvas');
    await canvas.scrollIntoViewIfNeeded();
    const bounds = await canvas.boundingBox();
    for (const fraction of [.48, .53, .57, .61, .65, .69]) {
      const x = bounds.x + bounds.width * .5;
      const y = bounds.y + bounds.height * fraction;
      if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
      if (await loc('[data-target="e2"]').getAttribute('aria-pressed') === 'true') break;
    }
    assert.equal(await loc('[data-target="e2"]').getAttribute('aria-pressed'), 'true');
    await click('[data-target="e1"]');
    await click('[data-fire]');
    await wait('firing');
    await click('[data-retry]');
    await page.waitForTimeout(650);
    assert.equal(await loc('[data-target]').count(), 3);
    assert.equal(await read('[data-weapon-heat]'), '0');
    assert.equal(await read('[data-round="reinforced"] [data-stock]'), '4');
    await click('[data-fire]');
    await wait('planning');
    assert.equal(await loc('[data-target]').count(), 2);
    assert.equal(await loc('[data-target="e2"]').getAttribute('aria-pressed'), 'true');
    assert.match(await read('[data-log]'), /잔존자 1[\s\S]*잔존자 2/);

    await play('T01');
    assert.equal((await mag()).length, 4);
    await checkSorts(['standard'], ['일반 피해']);
    await click('.compare-build summary');
    await loc('[data-run-build]').selectOption('B4');
    await click('[data-apply-build]');
    assert.deepEqual((await visibleChoices()).sort(), ['explosive', 'split_round', 'standard']);
    await play('T08');
    assert.equal((await mag()).length, 5);
    await click('[data-fire]');
    await wait('approach');
    assert.equal(await loc('[data-target]').count(), 2);
    await click('[data-retry]');
    await page.waitForTimeout(650);
    assert.equal(await loc('[data-target]').count(), 1);
    assert.match(await read('[data-target]'), /350 \/ 350/);
    for (let turn = 0; turn < 8; turn++) {
      await click('[data-fire]');
      await page.waitForFunction(() => ['planning', 'victory', 'defeat'].includes(document.querySelector('main').dataset.phase));
      if (await loc('main').getAttribute('data-phase') !== 'planning') break;
      if (turn === 0) await capture('summon');
      if (await loc('[data-fire]').isDisabled()) await loc('.lab-recipes button').filter({ hasText: '표준탄 채우기' }).click();
    }
    await wait('victory');
    const mother = await result();
    assert.ok(mother.summons > 0 && mother.summons === mother.collapses);
    await click('[data-retry]');
    assert.equal(await loc('[data-target]').count(), 1);

    await custom([enemy(1, 'colossus', 2000, -2, 12), enemy(2, 'artillery', 400, 3.7, 9, { preparation: 1 }),
      enemy(3, 'remnant', 50, -4.8, 6), enemy(4, 'pouncer', 60, 1, 4)]);
    await capture('mixed');
    assert.equal(await loc('[data-target]').count(), 4);
    assert.equal(await loc('.presentation-debug').count(), 0);
    await click('[data-fire]');
    await wait('planning');
    assert.deepEqual(await mag(), ['', '', '']);
    assert.equal(await read('[data-round="reinforced"] [data-stock]'), '0');
    assert.ok(await loc('[data-round="reinforced"]').isDisabled());
    await checkSorts(['standard', ...recipe], ['일반 피해', '추가 피해']);
    await click('[data-recipe="0"]');
    assert.match(await read('.recipe-error'), /부족/);
    await capture('empty', true);
    await loc('.lab-recipes button').filter({ hasText: '표준탄 채우기' }).click();
    await click('[data-fire]');
    await wait('defeat');
    assert.match(await read('.combat-result'), /포격/);
    const defeat = await result();
    assert.equal(defeat.restoredStock.reinforced, 1);
    assert.equal(defeat.remainingBeforeRestore.reinforced ?? 0, 0);
    await click('[data-retry]');
    assert.deepEqual(await mag(), recipe);
    assert.equal(await read('[data-round="reinforced"] [data-stock]'), '1');

    await custom([enemy(1, 'remnant', 1, 0, 8)]);
    assert.equal(await loc('[data-slot]').filter({ hasText: '미발사 예상' }).count(), 2);
    await click('[data-fire]');
    await wait('victory');
    assert.equal(await loc('[data-slot]').filter({ hasText: '미발사' }).count(), 2);
    await capture('early-stop', true);
    const stop = await result();
    assert.equal(stop.cartridges, 1);
    assert.equal(stop.remainingBeforeRestore.follow_up, 1);
    assert.equal(await loc('main').evaluate(el => el.scrollWidth > el.clientWidth + 1), false);
    assert.deepEqual(errors, []);
    console.log(`${name} ${width}x${height}: normal, early-stop, defeat, reset, summons ${mother.summons}/collapse ${mother.collapses}; no console errors`);
  } catch (error) {
    console.error(name, await loc('main').getAttribute('data-phase'), errors);
    throw error;
  } finally { await page.close(); }
}
try {
  await validate('desktop', 1440, 900);
  await validate('portrait', 390, 844);
} finally {
  await browser.close();
  if (server) await new Promise(resolve => server.httpServer.close(resolve));
}
