/* global document, window, KeyboardEvent, innerWidth */
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadGame, playFight, playRun } from './playtest-linear-run.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-linear-run');
await mkdir(dir, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const g = await loadGame(server);
const key = g.RUN_SAVE_KEY;
const old = await readFile(new URL('../src/run/fixtures/v5-baggage-shop.json', import.meta.url), 'utf8');
const full = playRun(g, '동굴-4');
const cases = [
  { seed: 5, depth: 3, kind: 'rescue' }, { seed: 7, depth: 2, kind: 'cache' },
  { seed: 4, depth: 2, kind: 'specimen' }, { seed: 2, depth: 6, kind: 'device' },
].map(c => ({ ...c, run: playRun(g, '동굴-' + c.seed).entries[c.depth - 1].run }));

function fullInventoryShop() {
  let run = g.createRun('동굴-2');
  while (run.phase === 'combat') {
    run = g.finishFight(run, g.currentEncounter(run).id, playFight(g, run).result, run.revision);
    assert.equal(run.phase, 'reward');
    run = g.advanceRun(run, run.revision);
    if (g.stockSize(run.ownedAmmo) === run.capacity && run.credits >= 2) return run;
    for (const o of run.offers.filter(o => o.effect.kind === 'ammo')) {
      const p = g.offerPreview(run, o);
      if (!p.disabled && !p.overflow) run = g.takeOffer(run, o.id, run.revision);
    }
    if (g.stockSize(run.ownedAmmo) === run.capacity && run.credits >= 3) return g.rerollShop(run, run.revision);
    run = g.advanceRun(run, run.revision);
  }
  throw Error('가득 찬 주머니를 재현할 수 없습니다.');
}
const packed = fullInventoryShop();
const examples = [
  { seed: '동굴-4', depth: 1, total: 3, labels: ['일반 교전 승리', '무피해 승리'] },
  { seed: '동굴-7', depth: 2, mission: 'succeeded', total: 4, labels: ['일반 교전 승리', '무피해 승리', '미션 성공'] },
  { seed: '동굴-52', depth: 6, total: 4, labels: ['위험 교전 승리'] },
  { seed: '동굴-2', depth: 6, mission: 'succeeded', total: 6, labels: ['위험 교전 승리', '무피해 승리', '미션 성공'] },
].map(example => {
  const { run, fight, settlement } = playRun(g, example.seed, { mission: example.mission }).entries[example.depth - 1];
  assert.equal(settlement?.totalCredits, example.total, example.seed);
  return { ...example, run, fight };
});

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/?seed=${encodeURIComponent(full.run.seed)}`;
  for (const width of [1440, 390].filter(w => !process.env.LINEAR_WIDTH || w === Number(process.env.LINEAR_WIDTH))) {
    const touch = width === 390;
    const context = await browser.newContext({ viewport: { width, height: touch ? 844 : 900 }, hasTouch: touch });
    const page = await context.newPage();
    const errors = [];
    const checks = [];
    page.on('pageerror', e => errors.push(e.message));
    const loc = s => page.locator(s);
    const press = s => touch ? loc(s).tap() : loc(s).click();
    const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    const top = () => loc('main').evaluate(e => e.scrollTop = 0);
    const phase = p => loc(`main[data-run-phase="${p}"]`).waitFor();
    const capture = async name => {
      await page.evaluate(() => document.fonts.ready);
      const bad = await page.evaluate(() => [...document.querySelectorAll('.mission-info,.mission-forecast,.target-card,.lab-slots button,.lab-planner,.offer-card,.trade-navigation,.settlement-panel,.settlement-credits')]
        .filter(e => e.clientWidth && (e.scrollWidth > e.clientWidth + 2 || e.getBoundingClientRect().right > innerWidth + 1)).map(e => e.className));
      assert.deepEqual(bad, [], name);
      await page.screenshot({ path: join(dir, width + '-' + name + '.jpg'), quality: 84 });
    };
    const restore = async run => {
      await page.evaluate(({ key, run }) => localStorage.setItem(key, JSON.stringify(run)), { key, run });
      await page.reload();
      await press('[data-continue]');
      await phase(run.phase);
    };
    async function plan(target, rounds) {
      // 장시간 반복 구간도 실제 버튼·단축키를 통과한다. 전투 객체와 결과 콜백을 직접 호출하지 않는다.
      const arranged = await page.evaluate(({ target, rounds }) => {
        const click = selector => {
          const button = document.querySelector(selector);
          if (!button || button.disabled) throw Error('편집할 수 없는 조작 ' + selector);
          button.click();
        };
        click(`[data-target="${target}"]`);
        click('[data-slot="0"]');
        window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true }));
        for (const r of rounds) click(`.lab-choices [data-round="${r}"]`);
        return [...document.querySelectorAll('[data-slot]')].map(b => b.dataset.roundId).filter(Boolean);
      }, { target, rounds });
      assert.deepEqual(arranged, rounds);
    }
    async function fire(turn, viaKey = false) {
      if (viaKey) await page.keyboard.press('r');
      else await loc('[data-fire]').evaluate(b => b.click());
      await page.waitForFunction(turn => document.querySelector('main').dataset.runPhase !== 'combat' ||
        document.querySelector('.run-content').dataset.phase === 'planning' && Number(document.querySelector('[data-turns]').textContent) === turn,
      turn, { polling: 100 });
    }
    async function pickProp(id) {
      const canvas = loc('.run-scene-dock canvas');
      const box = await canvas.boundingBox();
      for (const height of [.56, .60, .53, .63]) {
        const position = { x: Math.round(box.width * .323), y: Math.round(box.height * height) };
        if (touch) await canvas.tap({ position }); else await canvas.click({ position });
        if (await loc(`[data-target="${id}"]`).getAttribute('aria-pressed') === 'true') return;
      }
      throw Error('3D 임무 표적 선택 실패 ' + id);
    }

    await page.goto(url);
    for (const example of examples) {
      if (example.depth === 1) {
        const previous = { key: g.PREVIOUS_LINEAR_SAVE_KEY, raw: JSON.stringify({ version: 7, phase: 'reward', credits: 2 }) };
        await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), previous);
        await page.reload();
        assert.match(await loc('.save-alert').innerText(), /보급 규칙이 달라 이어할 수 없습니다/);
        assert.equal(await loc('[data-continue]').count(), 0);
        await press('[data-new]');
        await phase('combat');
        assert.equal(await page.evaluate(k => localStorage.getItem(k), previous.key), previous.raw);
        await page.evaluate(k => localStorage.removeItem(k), previous.key);
      } else await restore(example.run);
      if (example.mission) await press('[data-participate]');
      for (const [i, turn] of example.fight.turns.entries()) {
        await plan(turn.target, turn.rounds);
        await fire(i + 1);
      }
      await phase('reward');
      const before = await saved();
      assert.deepEqual(before.log.at(-1).result, example.fight.result);
      assert.equal(before.credits - example.run.credits, example.total);
      assert.deepEqual(await loc('.settlement-credits dt').allTextContents(), [...example.labels, '합계']);
      assert.equal(await loc('.settlement-total dd').textContent(), '+' + example.total);
      assert.equal(await loc('.settlement-total [data-combat-icon="credits"]').count(), 1);
      assert.equal(await loc('.settlement-panel button').count(), 1);
      assert.equal(await loc('[data-offer], [data-exchange], .offer-card').count(), 0);
      await top();
      await capture('정산-' + example.depth + '-' + example.total);
      await page.reload();
      await press('[data-continue]');
      await phase('reward');
      assert.equal((await saved()).credits, before.credits);
      assert.equal((await saved()).revision, before.revision);
      await loc('[data-advance]').evaluate(b => { b.click(); b.click(); });
      await phase('shop');
      assert.equal((await saved()).revision, before.revision + 1);
      assert.equal((await saved()).credits, before.credits);
      assert.equal(await loc('.offer-card').count(), 3);
      if (example.depth === 1) await capture('정산-상점');
      await page.reload();
      await press('[data-continue]');
      await phase('shop');
      assert.equal((await saved()).credits, before.credits);
      await press('[data-advance]');
      await phase('combat');
      assert.equal((await saved()).depth, example.depth + 1);
      console.log(width + ' · ' + example.depth + '전 보급권 +' + example.total + '·상점·재접속');
    }
    assert.deepEqual(errors, []);
    if (process.argv.includes('--settlement')) { await context.close(); continue; }
    // 실제 전투 보급권으로 특수탄을 구매해 채운 12발 가방에서 예약, 취소, 재접속, 중복 입력을 확인한다.
    await restore(packed);
    const offer = packed.offers.find(o => o.effect.kind === 'ammo');
    const offerButton = '[data-offer="' + offer.id + '"]';
    await press(offerButton);
    await loc('[data-cancel-exchange]').waitFor();
    assert.equal(await loc('[data-advance]').isDisabled(), true);
    assert.equal(await loc('[data-reroll]').isDisabled(), true);
    assert.equal(await loc('[data-shop-tab="sell"]').isDisabled(), true);
    const pending = await saved();
    assert.equal(pending.credits, packed.credits);
    await page.reload(); await press('[data-continue]');
    assert.deepEqual((await saved()).pending, pending.pending);
    await capture('교환대기');
    await press('[data-cancel-exchange]');
    await loc('[data-cancel-exchange]').waitFor({ state: 'detached' });
    assert.deepEqual((await saved()).ownedAmmo, packed.ownedAmmo);
    await press(offerButton);
    const exchange = loc('[data-exchange]');
    await exchange.selectOption({ index: 1 });
    const discarded = await exchange.inputValue();
    const beforePurchase = await saved();
    await loc(offerButton).evaluate(b => { b.click(); b.click(); });
    await loc('[data-cancel-exchange]').waitFor({ state: 'detached' });
    const purchased = await saved();
    assert.equal(purchased.revision, beforePurchase.revision + 1);
    assert.equal(purchased.credits, packed.credits - offer.price);
    assert.equal(purchased.ownedAmmo[offer.effect.round], (packed.ownedAmmo[offer.effect.round] ?? 0) + 1);
    assert.equal(purchased.ownedAmmo[discarded] ?? 0, packed.ownedAmmo[discarded] - 1);
    assert.equal(g.stockSize(purchased.ownedAmmo), packed.capacity);
    assert.equal(await loc('[data-reroll]').isDisabled(), purchased.credits < g.rerollCost(purchased.rerolls));
    assert.match(await loc(offerButton).innerText(), /구매 완료/);
    await page.reload(); await press('[data-continue]');
    assert.equal((await saved()).revision, purchased.revision);

    const entrance = cases.find(c => c.kind === 'rescue').run;
    await restore(entrance);
    const objective = g.currentEncounter(entrance).mission;
    await press('[data-participate]');
    await pickProp(objective.id);
    const rescue = playFight(g, entrance, 'succeeded').turns[0];
    await plan(rescue.target, rescue.rounds);
    await page.keyboard.press('Escape');
    if (touch) await loc('.mission-forecast').scrollIntoViewIfNeeded(); else await top();
    assert.match(await loc('.mission-forecast').innerText(), /거미줄 제거.*생존자 체력.*성공/);
    await capture('구조예상');
    await top();
    await capture('구조조준');
    await page.keyboard.press('r');
    await loc('.run-content[data-phase="firing"]').waitFor();
    await capture('자동사격');
    await page.reload(); await press('[data-continue]');
    assert.equal(await loc('[data-mission-status]').getAttribute('data-mission-status'), 'offered');
    assert.equal(await loc('[data-turns]').textContent(), '0');
    assert.equal(await loc('[data-slot][data-round-id=""]').count(), g.getMagazineCapacity(entrance.attachments));
    assert.equal(await loc('[data-round="reinforced"] [data-stock]').innerText(), String(entrance.ownedAmmo.reinforced));
    assert.equal((await saved()).revision, entrance.revision);
    assert.equal((await saved()).hp, entrance.hp);
    const deviceRun = cases.find(c => c.kind === 'device').run;
    await restore(deviceRun);
    await press('[data-participate]');
    const deviceTurns = playFight(g, deviceRun, 'succeeded').turns;
    for (const [i, turn] of deviceTurns.entries()) {
      await plan(turn.target, turn.rounds);
      if (turn.status === 'succeeded') break;
      await fire(i + 1);
    }
    await page.keyboard.press('Escape');
    assert.match(await loc('.mission-forecast').innerText(), /접촉 열 .*성공/);
    if (touch) await loc('.mission-forecast').scrollIntoViewIfNeeded(); else await top();
    await capture('장치예상');
    await restore(packed);
    await loc('[data-advance]').scrollIntoViewIfNeeded();
    await capture('다음조우');
    // 같은 체크포인트를 연 두 탭이 같은 가격으로 동시에 교체를 요청한다.
    if (!touch) {
      const other = await context.newPage();
      try {
        await other.goto(url);
        await other.locator('[data-continue]').click();
        await page.evaluate(key => new Promise(ready => {
          void navigator.locks.request(key, () => new Promise(release => {
            globalThis.releaseRerollLock = release;
            ready();
          }));
        }), key);
        await Promise.all([page, other].map(tab => tab.locator('[data-reroll]').evaluate(b => b.click())));
        await page.evaluate(() => globalThis.releaseRerollLock());
        await page.evaluate(key => navigator.locks.request(key, () => {}), key);
        const single = await saved();
        assert.deepEqual([single.credits, single.rerolls, single.revision], [packed.credits - g.rerollCost(packed.rerolls), packed.rerolls + 1, packed.revision + 1]);
        assert.deepEqual(single.offers, g.rerollShop(packed, packed.revision).offers);
      } finally { await other.close(); }
    }
    console.log(width + ' · 교환 대기·중복 입력·잔액 부족·사격 중 재접속');
    assert.deepEqual(errors, []);
    if (process.argv.includes('--edges')) { await context.close(); continue; }
    await page.goto('about:blank');
    await page.goto(url);
    await page.evaluate(k => localStorage.removeItem(k), key);
    await page.evaluate(({ k, old }) => localStorage.setItem(k, old), { k: g.BRANCHING_SAVE_KEY, old });
    await page.reload();
    assert.match(await loc('.save-alert').innerText(), /이전 갈래길/);
    await press('[data-new]');
    await phase('combat');
    assert.equal(await page.evaluate(k => localStorage.getItem(k), g.BRANCHING_SAVE_KEY), old);
    assert.equal(await loc('[data-enter],[data-map],[data-target-rope],[data-participate]').count(), 0);
    assert.match(await loc('.build-id').innerText(), /^BUILD /);
    for (const entry of full.entries) {
      const node = g.currentEncounter(entry.run);
      for (const [i, t] of entry.fight.turns.entries()) {
        await plan(t.target, t.rounds);
        if (entry.run.depth === 1 && i === 0) {
          await top();
          await capture('교습전');
        }
        await fire(i + 1);
      }
      if (node.kind === 'boss') break;
      await phase('reward');
      assert.deepEqual((await saved()).log.at(-1).result, entry.fight.result);
      await press('[data-advance]');
      await phase('shop');
      assert.deepEqual((await saved()).offers, entry.shop.offers);
      if (entry.purchaseId) {
        await press(`[data-offer="${entry.purchaseId}"]`);
        await page.waitForFunction(({ key, id }) => JSON.parse(localStorage.getItem(key)).purchased.includes(id), { key, id: entry.purchaseId });
      }
      await press('[data-advance]');
      await phase('combat');
    }
    await phase('victory');
    assert.equal((await saved()).hp, full.run.hp);
    await capture('탈출');
    checks.push({ run: full.run.seed, encounters: full.entries.length, hp: full.run.hp, result: '탈출' });
    console.log(width + ' · 메인 런 완주');

    for (const { run, kind } of cases) {
      for (const status of ['succeeded', 'failed', 'skipped']) {
        await restore(run);
        const def = g.currentEncounter(run).mission;
        assert.equal(def.kind, kind);
        assert.equal(await loc('[data-participate]').getAttribute('aria-pressed'), 'false');
        if (kind === 'specimen') assert.equal(await loc('.specimen-mark').count(), 1);
        else assert.equal(await loc(`[data-target="${def.id}"]`).count(), 0);
        if (status !== 'skipped') {
          await press('[data-participate]');
          if (kind !== 'specimen') await pickProp(def.id);
        }
        const trace = playFight(g, run, status, 'minor', status === 'failed');
        const steps = trace.turns;
        let confirmed;
        for (const [i, turn] of steps.entries()) {
          await plan(turn.target, turn.rounds);
          if (status !== 'skipped' && (kind !== 'device' || turn.target === def.id)) {
            if (touch) await loc('.lab-fire').scrollIntoViewIfNeeded(); else await top();
            await capture(kind + '-' + status + '-예상');
          }
          await fire(i + 1, status === 'succeeded' && i === 0);
          const running = (await saved()).phase === 'combat';
          const actual = running ? await loc('[data-mission-status]').getAttribute('data-mission-status') : (await saved()).log.at(-1).result.mission.status;
          if (actual === status) {
            await top();
            await capture(kind + '-' + status);
            confirmed = { kind, status, seed: run.seed, depth: run.depth, turn: i + 1, rounds: turn.rounds };
            if (running) {
              assert.equal(await loc('[data-participate]').count(), 0);
              assert.equal(await loc(`[data-target="${def.id}"]`).count(), 0);
            }
            break;
          }
          assert.equal(actual, 'active');
        }
        assert.ok(confirmed, kind + '/' + status);
        checks.push(confirmed);
      }
      console.log(width + ' · ' + g.MISSIONS[kind].name + ' 성공·실패·미참여');
    }

    const richShop = full.entries.find(e => e.shop?.credits >= 4).shop;
    await restore(richShop);
    await capture('상점');
    assert.equal(await loc('[data-offer-kind="ammo"]').count(), 2);
    assert.equal(await loc('[data-offer-kind="attachment"]').count(), 1);
    await press('[data-reroll]');
    await page.waitForFunction(k => JSON.parse(localStorage.getItem(k)).rerolls === 1, key);
    const rerolled = await saved();
    assert.equal(rerolled.credits, richShop.credits - 1);
    await capture('진열교체');
    await page.reload(); await press('[data-continue]');
    assert.deepEqual((await saved()).offers, rerolled.offers);
    assert.match(await loc('[data-reroll]').innerText(), /2장/);
    await press('[data-advance]'); await phase('combat');
    checks.push({ shop: '진열 교체·저장·다음 조우', depth: (await saved()).depth });
    assert.deepEqual(errors, []);
    await writeFile(join(dir, width + '-checks.json'), JSON.stringify(checks, null, 2));
    await context.close();
  }
} finally { await browser.close(); await server.close(); }
