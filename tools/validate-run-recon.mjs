/* global document */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const output = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-route');
await mkdir(output, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const c = await server.ssrLoadModule('/src/run/campaign.ts');
const { RUN_SAVE_KEY: key } = await server.ssrLoadModule('/src/run/save.ts');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
const seed = '경로화면13';
function checkpoints() {
  const cases = {};
  for (let i = 0; i < 100 && Object.keys(cases).length < 8; i++) {
    let run = c.createRun('화면거래' + i, 'LOCAL', 5);
    for (let depth = 0; depth < 17; depth++) {
      const row = run.route[depth];
      for (const n of row) {
        const entry = c.enterNode(run, n.id);
        if (entry.phase === 'lockedCache' && !entry.credits) cases.poor ??= entry;
        if (entry.phase === 'workshop' && !entry.ownedAttachments.length) cases.empty ??= entry;
        if (entry.activeEvent === 'nest' && entry.offers.some(o => o.id === 'enter-nest')) cases.nest ??= entry;
        if (entry.activeEvent === 'merchant') cases.trade ??= entry;
        if (entry.activeEvent === 'medkit' && entry.hp < entry.maxHp) {
          const onward = c.takeOffer(entry, n.id, 'injector');
          const service = onward.route[onward.depth].find(n => ['medical', 'supply', 'workshop', 'lockedCache'].includes(n.kind));
          if (service) cases.injector ??= c.enterNode(onward, service.id);
        }
        if (entry.activeEvent === 'baggage') cases.pack ??= c.takeOffer(entry, n.id, 'pack');
        if (entry.activeEvent === 'sealed' && entry.credits) {
          const paid = c.takeOffer(entry, n.id, 'pay-seal');
          cases[paid.pending.offers.length ? 'prize' : 'loss'] ??= paid;
        }
      }
      const n = row.find(n => n.kind === 'normal') ?? row[0];
      run = c.enterNode(run, n.id);
      if (run.phase === 'combat') run = c.finishFight(run, n.id, { hp: Math.max(1, run.hp - 5), turns: 2, shots: 8, hits: 8 });
      run = c.leaveNode(run, n.id);
    }
  }
  assert.deepEqual(Object.keys(cases).sort(), ['empty', 'injector', 'loss', 'nest', 'pack', 'poor', 'prize', 'trade']);
  return cases;
}
try {
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  const cases = checkpoints();
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const touch = viewport.width === 390;
    const page = await browser.newPage({ viewport, hasTouch: touch });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const loc = s => page.locator(s);
    const press = s => touch ? loc(s).tap() : loc(s).click();
    const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    const capture = async name => {
      const overflow = await page.evaluate(() => [...document.querySelectorAll('main,.fork-card,.offer-card,.material-picker,.route-tools')]
        .some(el => el.scrollWidth > el.clientWidth + 1));
      assert.equal(overflow, false, name);
      await page.screenshot({ path: join(output, viewport.width + '-' + name + '.png') });
    };
    const restore = async run => {
      await page.evaluate(({ key, run }) => localStorage.setItem(key, JSON.stringify(run)), { key, run });
      await page.reload();
      await press('[data-continue]');
    };

    await page.goto(url + '?seed=' + encodeURIComponent(seed));
    await press('[data-new]');
    await press('[data-confirm-new]');
    await loc('.fork-card').first().waitFor();
    const known = '.fork-card:not([data-kind=unknown])';
    const initial = await saved();
    assert.equal(await loc('.fork-card').count(), 3);
    assert.equal(await loc(known).count(), 1);
    await capture('free');
    await press('[data-target-rope]');
    assert.equal(await loc('[data-enter]').count(), 0);
    await capture('rope-target');
    await press('[data-target-rope]');
    assert.equal((await saved()).revision, initial.revision);
    await press('[data-target-rope]');
    await press(known + ' [data-rope]');
    await loc('.fork-card[data-kind=unknown]').nth(2).waitFor();
    assert.equal(await loc(known).count(), 0);
    const hidden = await loc('.fork-card').evaluateAll(els => els.map(el => el.querySelector('h2').outerHTML + el.querySelector('.fork-glyph').outerHTML));
    assert.equal(new Set(hidden).size, 1);
    await capture('unknown');
    await page.reload();
    await press('[data-continue]');
    assert.equal(await loc(known).count(), 0);
    await press('[data-map]');
    await loc(known).nth(2).waitFor();
    await press('[data-target-rope]');
    await press('[data-rope="1-2"]');
    await loc('[data-enter="1-2-r2"]').waitFor();
    assert.equal(await loc(known).count(), 3);
    assert.ok(await loc('[data-map]').isDisabled() && await loc('[data-target-rope]').isDisabled());
    assert.deepEqual((await saved()).fork, { revealed: [], mapUsed: true, replacements: 2 });
    await capture('mapped-replacement');
    await press('[data-enter="1-3"]');
    await press('[data-round="standard"]');
    const before = await loc('[data-slot="0"]').elementHandle();
    await press('.run-kit summary');
    assert.ok(await loc('[data-manage]').isDisabled());
    assert.ok(await before.evaluate(el => el.isConnected && el.dataset.roundId === 'standard'));
    await capture('combat-lock');

    await restore(cases.empty);
    assert.equal(await loc('[data-material-item] option').count(), 1);
    assert.ok(await loc('[data-offer=unavailable]').isDisabled());
    await capture('no-material');
    await restore(cases.poor);
    assert.ok(await loc('[data-offer=cache-credits]').isDisabled());
    await capture('insufficient');
    await restore(cases.trade);
    await press('[data-material-round=reinforced]');
    await press('[data-material-round=follow_up]');
    await loc('.offer-card').nth(2).waitFor();
    const trade = await saved();
    await page.reload();
    await press('[data-continue]');
    assert.deepEqual((await saved()).materials, trade.materials);
    await capture('trade');
    await press('.offer-card:first-child [data-offer]');
    await loc('main[data-run-phase=route]').waitFor();
    await restore(cases.pack);
    await press('.run-kit summary');
    await press('[data-prepare-pack]');
    await press('[data-cancel-pack]');
    assert.equal((await saved()).packs, cases.pack.packs);
    await press('[data-prepare-pack]');
    await press('[data-open-pack]');
    await loc('[data-decline]').waitFor();
    const pending = (await saved()).pending;
    await page.reload();
    await press('[data-continue]');
    assert.deepEqual((await saved()).pending, pending);
    await capture('pack');
    await press('.offer-card:nth-child(2) [data-offer]');
    await loc('[data-enter]').first().waitFor();
    for (const name of ['prize', 'loss']) {
      await restore(cases[name]);
      assert.equal(await loc('[data-offer]').count(), name === 'loss' ? 0 : 1);
      await capture(name);
      await press('[data-decline]');
      await loc('[data-enter]').first().waitFor();
    }

    await restore(cases.injector);
    await press('.run-kit summary');
    await press('[data-inject]');
    await loc('[data-inject]:disabled').waitFor();
    const healed = await saved();
    assert.equal(healed.hp, Math.min(cases.injector.maxHp, cases.injector.hp + 20));
    assert.equal(healed.injectors, 0);
    assert.equal(healed.depth, cases.injector.depth);
    await page.reload();
    await press('[data-continue]');
    assert.equal(await loc('[data-hp]').innerText(), String(healed.hp));

    await restore(cases.nest);
    await press('[data-offer="enter-nest"]');
    await loc('main[data-run-phase=combat] [data-fire]').waitFor();
    const battle = await saved();
    assert.equal(battle.depth, cases.nest.depth);
    assert.equal(battle.currentId, cases.nest.currentId);
    await page.reload();
    await press('[data-continue]');
    assert.equal(await loc('.field-head h2').innerText(), battle.eventFight.stage.name);
    assert.equal(await loc('[data-turns]').innerText(), '0');
    assert.deepEqual((await saved()).eventFight, battle.eventFight);

    // 장비 슬롯을 모두 채운 화면은 검증 브라우저에서만 구성한다.
    await page.goto(url);
    await page.evaluate(async () => {
      const { createRun } = await import('./src/run/campaign.ts');
      const { mountEquipment } = await import('./src/run/RunEquipment.ts');
      const { ATTACHMENT_ORDER: ids, ATTACHMENT_DEFINITIONS: defs } = await import('./src/data/attachmentDefinitions.ts');
      const run = createRun('장비검증');
      run.ownedAttachments = [...ids];
      for (const id of ids) run.attachments[defs[id].slot] = id;
      mountEquipment(document.querySelector('main'), () => {}).show(run);
    });
    await press('[data-equipment-slot="rail"]');
    assert.equal(await loc('dialog[open] [data-item]').count(), 4);
    await capture('full-equipment');
    assert.deepEqual(errors, []);
    await page.close();
    console.log(viewport.width + '×' + viewport.height + ' 경로·거래·재개·장비 화면 통과');
  }
  const context = await browser.newContext();
  const left = await context.newPage();
  await left.goto(url + '?seed=' + encodeURIComponent(seed));
  await left.locator('[data-new]').click();
  await left.locator('[data-confirm-new]').click();
  await left.locator('[data-target-rope]').click();
  const right = await context.newPage();
  await right.goto(url);
  await right.locator('[data-continue]').click();
  await right.locator('[data-target-rope]').click();
  await left.evaluate(key => new Promise(ready => {
    void navigator.locks.request(key, () => new Promise(release => { globalThis.releaseRopeLock = release; ready(); }));
  }), key);
  await Promise.all([left.locator('[data-rope="1-1"]').click(), right.locator('[data-rope="1-2"]').click()]);
  await left.evaluate(() => globalThis.releaseRopeLock());
  await left.evaluate(key => navigator.locks.request(key, () => {}), key);
  const committed = await right.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  assert.equal(committed.fork.replacements, 1);
  assert.equal(committed.ropes, 1);
  assert.equal(committed.revision, 1);
  await context.close();
  console.log('두 탭의 동시 우회 요청 2건 중 1건 커밋 확인');
} finally {
  await browser.close();
  await server.close();
}
