/* global document */
// 실전 원정 기록으로 상점부터 다음 교전까지 이어서 플레이한다. 전량 보유 화면만 별도 합성한다.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createServer } from 'vite';
import { engine, hash, out } from './phase1/engine.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { api, config } = await engine();
const dir = process.env.SHOP_VALIDATION_DIR || out + '/shop';
await mkdir(dir, { recursive: true });
const seed = '저배율-13';
const plan = { policy: 'search', route: 'safe', build: 'mixed', budget: 10, edition: 28, arm: 'C32' };
function fifthEncounter(seed, buyOptic) {
  let run = api.createOperation(seed);
  for (let i = 0; i < 60; i++) {
    if (run.phase === 'combat') run = api.fight(run, plan, true).next;
    else if (run.phase === 'shop') {
      if (run.depth === 5) return run;
      if (buyOptic && run.depth === 3) run = api.takeOffer(run, run.offers[3].id, run.revision);
      run = api.advanceRun(run, run.revision);
    } else if (run.phase === 'reward') run = api.advanceRun(run, run.revision);
    else if (run.phase === 'mod') run = api.resolveModification(run, run.revision, true);
    else run = api.decideCamp(run, plan);
  }
  throw new Error('5교전 상점에 도달하지 못했습니다.');
}
const initial = fifthEncounter(seed, true);
const threshold = fifthEncounter('제식-55', false);
assert.equal(threshold.offers[3].effect.item, 'standardBarrel');
assert.equal(initial.credits, 8);
assert.equal(initial.attachments.optic, 'openingSight');
assert.equal(initial.offers[3].effect.item, 'tacticalGrip');
const old = await readFile('src/run/fixtures/v27-heavyGrip.json', 'utf8');
const key = api.storageKeys('deck').save;
const oldKey = api.storageKeys('deck', 27).save;
const server = await createServer({ server: { host: '127.0.0.1', port: 5176, strictPort: true, hmr: false, watch: null } });
await server.listen();
const base = 'http://127.0.0.1:5176/Zombie-Shot/';
const errors = [];
const results = [];
let browser;
async function inspect(mobile) {
  const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const prefix = mobile ? 'm-' : 'd-';
  const page = await browser.newPage({ viewport, hasTouch: mobile, isMobile: mobile });
  page.setDefaultTimeout(60000);
  page.on('pageerror', e => { errors.push(String(e)); console.error(e); });
  const click = sel => page.locator(sel)[mobile ? 'tap' : 'click']();
  const saved = async () => api.parseRun(await page.evaluate(k => localStorage.getItem(k), key));
  const log = { viewport, snapshots: [], checkpoints: [] };
  const snapshot = async (name, center) => {
    if (center) await page.locator(center).evaluate(el => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(350);
    const overflow = await page.evaluate(() => {
      const areas = document.querySelectorAll('main, .run-content, .offer-card, .offer-card h2, .upgrade-panel, dialog.run-equipment[open], .equipment-slots button, .run-equipment li');
      return [...areas].filter(e => e.clientHeight && e.scrollWidth > e.clientWidth + 1)
        .map(e => [e.tagName, e.className, e.scrollWidth, e.clientWidth]);
    });
    const file = prefix + name + '.png';
    await page.screenshot({ path: dir + '/' + file });
    log.snapshots.push(file);
    console.log(file, overflow);
    assert.deepEqual(overflow, []);
  };
  const verify = async (name, expected) => {
    await page.waitForFunction(({ k, rev }) => JSON.parse(localStorage.getItem(k)).revision >= rev, { k: key, rev: expected.revision });
    const save = await saved();
    console.log(viewport.width, name, save.phase, save.revision);
    assert.deepEqual({ ...save, activeMs: 0 }, JSON.parse(api.serializeRun({ ...expected, activeMs: 0 })));
    const { revision, phase, credits, ownedAttachments, attachments, attachmentLevels, offers, attachmentBags, inFlight } = save;
    log.checkpoints.push({ name, seed: save.seed, standardCount: save.standardCount, revision, phase, credits, ownedAttachments, attachments, attachmentLevels, offer: offers[3]?.id, bagHash: hash(attachmentBags), inFlight });
  };
  const resume = async () => { await page.reload(); await click('[data-continue]'); };
  const gear = '[data-offer-kind=attachment]';
  try {
    await page.addInitScript(entries => {
      for (const [k, value] of entries) if (localStorage.getItem(k) === null) localStorage.setItem(k, value);
    }, [[key, api.serializeRun(initial)], [oldKey, old]]);
    await page.goto(base + '#continue');
    await page.locator(gear).waitFor();
    await verify('상점 입장', initial);
    await snapshot('shop', gear);

    // 정상 저장에 주입하지 않고 화면만 그린 뒤 원본에서 재개한다.
    const allOwned = { ...initial, ownedAttachments: api.ATTACHMENT_ORDER };
    const empty = api.shopTransition(seed, api.currentEncounter(initial).id, 0, allOwned);
    await page.evaluate(async run => {
      const { offersScreen } = await import('/Zombie-Shot/src/run/RunScreens.ts');
      document.querySelector('.run-content').innerHTML = offersScreen(run);
    }, { ...allOwned, ...empty });
    const unavailable = '[data-offer-kind=unavailable]';
    assert.match(await page.locator(unavailable).textContent(), /제공 가능한 부착물 없음/);
    assert.equal(await page.locator(unavailable + ' button').count(), 0);
    await snapshot('all-owned-fixture', unavailable);
    await resume();
    assert.equal(await page.locator(unavailable).count(), 0);
    await verify('최초 진열 복원', initial);

    let run = api.rerollShop(initial, initial.revision);
    await click('[data-reroll]');
    await verify('첫 무료 교체', run);
    assert.equal(run.offers[3].effect.item, 'pistolScope');
    await resume();
    await verify('교체 후 이어하기', run);
    assert.match(await page.locator(gear).textContent(), /저배율 권총 조준경/);
    assert.match(await page.locator(gear).textContent(), /장착 중 · 선제 조준기 \+0/);
    await snapshot('rerolled', gear);
    await click(gear + ' [data-offer]');
    run = api.takeOffer(run, run.offers[3].id, run.revision);
    await verify('구매 후 보관', run);
    assert.equal(run.attachments.optic, 'openingSight');
    assert.match(await page.locator('.gear-receipt').textContent(), /저배율 권총 조준경 보관/);
    await click('.gear-receipt [data-manage]');
    await click('[data-equipment-slot=optic]');
    await snapshot('stored');
    await click('[data-item=pistolScope]');
    run = api.setEquipment(run, run.revision, 'optic', 'pistolScope');
    await verify('조준경 교체', run);
    await click('[data-preview-upgrade=pistolScope]');
    await snapshot('upgrade', '.upgrade-panel');
    await click('[data-upgrade=pistolScope]');
    run = api.upgradeAttachment(run, 'pistolScope', run.revision);
    await verify('조준경 강화', run);
    assert.equal(run.credits, 1);
    assert.equal(run.attachmentLevels.pistolScope, 1);
    await click('[data-close-upgrade]');
    assert.match(await page.locator(gear).textContent(), /저배율 권총 조준경 \+1[\s\S]*추가 \+4 · 장착 중/);
    await snapshot('bought', gear);
    await click('.run-kit summary');
    await click('.kit-dock [data-manage]');
    assert.match(await page.locator('[data-equipment-slot=optic]').textContent(), /저배율 권총 조준경\s*\+1/);
    await snapshot('equipped');
    await click('.run-equipment [data-close]');
    await click('.run-kit summary');
    await click('[data-advance]');
    run = api.advanceRun(run, run.revision);
    const route = 'encounter-6-1';
    await click('[data-route="' + route + '"]');
    run = api.chooseRoute(run, route, run.revision);
    await click('[data-enter]');
    run = api.enterEncounter(run, route, api.mutationLimit(run), run.revision);
    await verify('다음 교전 진입', run);
    if (mobile) await click('[data-view=load]');
    const copy = page.locator('[data-copy][data-round=standard]').first();
    const id = Number(await copy.getAttribute('data-copy'));
    await copy[mobile ? 'tap' : 'click']();
    const preview = (await page.locator('[data-slot="0"][data-final-round] .slot-value').innerText()).trim();
    assert.match(preview, /9$/);
    await snapshot('loaded');
    await click('[data-fire]');
    await page.waitForFunction(k => JSON.parse(localStorage.getItem(k)).inFlight?.length === 1, key);
    const input = (await saved()).inFlight[0];
    assert.deepEqual(input.copyIds, [id]);
    run = api.commitVolley(run, route, input, run.revision);
    await verify('한 발 발사', run);
    await resume();
    await page.locator('[data-fire]').waitFor({ state: 'attached' });
    await verify('전투 이어하기', run);
    const replay = api.replayFight(run, route, run.inFlight, run.revision);
    const target = replay.state.enemies.find(e => e.id === input.targetId);
    assert.equal(target.maxHp - target.hp, 9);
    log.combat = { preview, targetId: target.id, maxHp: target.maxHp, hp: target.hp };
    const cards = await page.locator('[data-copy]').evaluateAll(nodes => nodes.map(el => Number(el.dataset.copy)));
    assert.deepEqual(cards, replay.state.deck.hand.map(c => c.id));
    if (!mobile) await page.mouse.move(0, 0);
    await snapshot('combat-resumed');

    await page.goto(base);
    assert.match(await page.locator('[data-resume-old=v27]').textContent(), /이전 심부 탐사/);
    await click('[data-resume-old=v27]');
    assert.match(await page.locator('.gear-receipt').textContent(), /중량 그립 장착/);
    assert.match(page.url(), /rules=v27/);
    await snapshot('v27-grip', '.gear-receipt');
    await verify('이전 판본 재개 후 v28 원본 유지', run);
    // 다른 실전 기록에서 영구 제거의 경계값을 확인한다.
    await page.evaluate(([k, raw]) => localStorage.setItem(k, raw), [key, api.serializeRun(threshold)]);
    await page.goto(base + '#continue');
    await click(gear + ' [data-offer]');
    run = api.takeOffer(threshold, threshold.offers[3].id, threshold.revision);
    await verify('제식 총열 구매', run);
    await click('[data-shop-tab=remove]');
    for (const copyId of [0, 1]) {
      await click('[data-open-remove=standard][data-physical="' + copyId + '"]');
      const text = await page.locator('.trade-preview').textContent();
      assert.match(text, copyId === 0 ? /제식 총열\+3 → \+3/ : /제식 총열\+3 → \+2/);
      if (copyId === 1) await snapshot('removal-threshold');
      await click('[data-confirm-ammo]');
      run = api.removeOwnedAmmo(run, run.revision, 'remove', 'standard', 1, undefined, copyId);
      await verify('표준탄 ' + run.standardCount + '발', run);
    }
    assert.equal(run.standardCount, 8);
    results.push(log);
  } catch (error) {
    console.error(viewport, await page.locator('main').innerText().catch(() => '화면 없음'));
    throw error;
  } finally {
    await page.close();
  }
}
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  for (const mobile of [false, true]) await inspect(mobile);
  assert.deepEqual(errors, []);
  await writeFile(dir + '/shop.json', JSON.stringify({ seed, plan, config: config.C32, results, errors }, null, 2) + '\n');
  console.log('두 화면의 원정 재현 확인 완료', dir);
} finally {
  await browser?.close();
  await server.close();
}
