/* global document, window, KeyboardEvent, innerWidth */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadGame, playRun } from './playtest-linear-run.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-linear-run');
await mkdir(dir, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const g = await loadGame(server);
const key = g.RUN_SAVE_KEY;
const full = playRun(g, '동굴-27', { count: 6, stockUp: true, scheduleGeneration: 'linear-7' });
const first = full.entries[0];
const boss = full.entries.at(-1);
const rich = full.entries[5].shop;
const undying = playRun(g, '동굴-6', { count: 1 }).entries[1];
const long = playRun(g, '긴이름-12').entries[0].shop;
const fixed = '[data-offer-kind="catalyst"] [data-offer]';
const buy = (run, index) => g.takeOffer(run, run.offers[index].id, run.revision);
const packed = buy(buy({ ...rich, capacity: 2 }, 3), 1);
assert.equal(g.stockSize(packed.ownedAmmo), packed.capacity);
assert.equal(full.run.phase, 'victory');

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/?seed=${encodeURIComponent(full.run.seed)}`;
  for (const width of [1440, 390].filter(w => !process.env.LINEAR_WIDTH || w === Number(process.env.LINEAR_WIDTH))) {
    const touch = width === 390;
    const context = await browser.newContext({ viewport: { width, height: touch ? 844 : 900 }, hasTouch: touch });
    const page = await context.newPage();
    const errors = [];
    page.setDefaultTimeout(25000);
    page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });
    const loc = s => page.locator(s);
    const press = s => touch ? loc(s).tap() : loc(s).click();
    const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    const top = () => loc('main').evaluate(e => e.scrollTop = 0);
    const phase = p => loc(`main[data-run-phase="${p}"]`).waitFor();
    const capture = async name => {
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => new Promise(r => window.requestAnimationFrame(() => window.requestAnimationFrame(r))));
      const bad = await page.evaluate(() => [...document.querySelectorAll('.entry-controls,.mutation-strip,.target-card>span,.lab-targets,.target-card,.lab-slots button,.lab-planner,.offer-card,.trade-navigation,.settlement-panel,.settlement-credits')]
        .filter(e => e.clientWidth && (e.scrollWidth > e.clientWidth + 2 || e.getBoundingClientRect().right > innerWidth + 1)).map(e => e.className));
      assert.deepEqual(bad, [], name);
      await page.screenshot({ path: join(dir, width + '-' + name + '.png') });
      console.log(width, name);
    };
    const restore = async run => {
      await page.evaluate(({ key, run }) => localStorage.setItem(key, JSON.stringify(run)), { key, run });
      await page.reload();
      await loc('[data-new]').waitFor();
      assert.equal(await loc('.save-alert').innerText(), '', run.seed + '/' + run.phase);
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
    async function resume(p) {
      await page.reload();
      await press('[data-continue]');
      await phase(p);
    }
    async function step(entry, i) {
      const turn = entry.fight.volleys[i];
      await plan(turn.targetId, turn.magazine);
      await fire(i + 1);
    }
    async function revision(n) {
      await page.waitForFunction(({ key, n }) => JSON.parse(localStorage.getItem(key)).revision === n, { key, n });
    }

    await page.goto(url);
    const old = { oldKey: g.PREVIOUS_LINEAR_SAVE_KEY, raw: JSON.stringify({ version: 8, phase: 'combat', credits: 5 }) };
    await page.evaluate(({ oldKey, raw }) => localStorage.setItem(oldKey, raw), old);
    await page.reload();
    assert.match(await loc('.save-alert').innerText(), /보급 규칙이 달라 이어할 수 없습니다/);
    await press('[data-new]');
    await press('[data-confirm-new]');
    await phase('entry');
    assert.match(await loc('.build-id').innerText(), /^BUILD /);
    assert.equal(await loc('[data-count]').isDisabled(), true);
    assert.equal(await page.evaluate(k => localStorage.getItem(k), old.oldKey), old.raw);
    await capture('첫진입');
    await press('[data-enter]');
    await phase('combat');
    assert.equal(await loc('.mutation-strip').count(), 0);
    await capture('빈탄창');
    await plan('e1', ['standard', 'standard', 'reinforced', 'reinforced']);
    await fire(1);
    await plan('e1', ['standard', 'standard', 'standard', 'standard']);
    assert.ok(await loc('[data-slot][data-unfired]').count());
    await loc('.lab-slots').scrollIntoViewIfNeeded();
    await capture('미발사');
    await fire(2);
    await phase('results');
    await press('[data-results]');
    await phase('reward');
    assert.equal((await saved()).credits, 2);
    assert.equal(await loc('.settlement-total dd').textContent(), '+2');
    await capture('일반정산');
    await resume('reward');
    await loc('[data-advance]').evaluate(b => { b.click(); b.click(); });
    await phase('shop');
    assert.equal(await loc('.offer-card').count(), 4);
    assert.equal(await loc(fixed).isDisabled(), true);
    await capture('잔액부족');
    await press('[data-shop-tab="sell"]');
    await press('[data-open-sell="reinforced"]');
    await press('[data-confirm-ammo]');
    await revision(first.shop.revision + 1);
    await press('[data-shop-tab="buy"]');
    await press(fixed);
    await revision(first.shop.revision + 2);
    assert.equal((await saved()).catalysts, 1);
    await press('[data-advance]');
    await phase('entry');
    await loc('[data-count]').selectOption('1');
    assert.match(await loc('[data-bonus]').innerText(), /변이 1/);
    assert.equal(await loc('.mutation-strip').count(), 0);
    await press('[data-enter]');
    await phase('combat');
    assert.match(await loc('.mutation-strip').innerText(), /저온 지대/);
    await plan('e1', ['reinforced', 'standard']);
    await press('[data-slot="1"]');
    await press('[data-shift="-1"]');
    assert.equal(await loc('[data-slot="0"]').getAttribute('data-round-id'), 'standard');
    await resume('combat');
    assert.match(await loc('.mutation-strip').innerText(), /저온 지대/);
    assert.equal(await loc('[data-count]').count(), 0);
    assert.equal((await saved()).catalysts, 1);

    await restore(long);
    await capture('긴이름');
    await restore(rich);
    await page.evaluate(() => { window.Storage.prototype.setItem = () => { throw Error('결제 저장 실패 시험'); }; });
    await press(fixed);
    await loc('[data-reload]').waitFor();
    const failed = await saved();
    for (const k of ['revision', 'credits', 'catalysts', 'catalystVisit', 'log']) assert.deepEqual(failed[k], rich[k]);
    await press('[data-reload]');
    await press('[data-continue]');
    await phase('shop');
    if (!touch) {
      const other = await context.newPage();
      await other.goto(url);
      await other.locator('[data-continue]').click();
      await page.evaluate(key => new Promise(ready => {
        void navigator.locks.request(key, () => new Promise(release => {
          globalThis.releaseShopLock = release;
          ready();
        }));
      }), key);
      await Promise.all([page, other].map(tab => tab.locator(fixed).evaluate(b => { b.click(); b.click(); })));
      await page.evaluate(() => globalThis.releaseShopLock());
      await page.evaluate(key => navigator.locks.request(key, () => {}), key);
      await other.close();
    } else await loc(fixed).evaluate(b => { b.click(); b.click(); });
    await revision(rich.revision + 1);
    assert.equal((await saved()).credits, rich.credits - 3);
    await resume('shop');
    await press('[data-reroll]');
    await revision(rich.revision + 2);
    await press('[data-shop-tab="sell"]');
    await press('[data-shop-tab="buy"]');
    await resume('shop');
    assert.match(await loc(fixed).innerText(), /구매 완료/);
    assert.equal((await saved()).catalysts, 6);
    await loc(fixed).scrollIntoViewIfNeeded();
    await capture('촉진제품절');

    // 진입 저장이 실패하면 화면을 잠그고 확정 전 원장을 보존한다.
    await restore(boss.entry);
    await loc('[data-count]').selectOption('6');
    await capture('여섯개선택');
    await press('.kit-dock [data-manage]');
    await press('[data-equipment-slot="optic"]');
    await capture('진입전장비');
    for (let i = 1; i <= 2; i++) {
      await press('[data-item="reflexSight"]');
      await revision(boss.entry.revision + i);
      assert.equal(await loc('[data-count]').inputValue(), '6');
      assert.match(await loc('[data-bonus]').textContent(), /변이 6/);
    }
    await press('.run-equipment [data-close]');
    await page.evaluate(() => { window.Storage.prototype.setItem = () => { throw Error('저장 실패 시험'); }; });
    await press('[data-enter]');
    await loc('[data-reload]').waitFor();
    assert.equal((await saved()).phase, 'entry');
    assert.equal(await loc('.mutation-strip').count(), 0);
    await press('[data-reload]');
    await press('[data-continue]');
    await phase('entry');
    await loc('[data-count]').selectOption('6');
    await press('[data-enter]');
    await phase('combat');
    assert.deepEqual((await saved()).schedule, boss.run.schedule);
    await capture('보스변이');
    await press('.mutation-strip summary');
    await capture('변이설명');
    await press('.mutation-strip summary');
    const opening = boss.fight.volleys[0];
    await plan(opening.targetId, opening.magazine);
    await press('.lab-preview summary');
    assert.match(await loc('[data-preview]').innerText(), /분담/);
    await loc('[data-preview]').scrollIntoViewIfNeeded();
    await capture('분담미리보기');
    await resume('combat');
    assert.deepEqual((await saved()).schedule, boss.run.schedule);
    assert.equal(await loc('[data-slot][data-round-id=""]').count(), 4);

    await restore(undying.run);
    for (const [i, turn] of undying.fight.volleys.entries()) {
      await plan(turn.targetId, turn.magazine);
      if (i === undying.fight.turns - 2) {
        await top();
        // 소프트웨어 렌더러에서도 한 프레임의 대기 표시를 실제로 찍도록 다음 프레임만 잠시 보류한다.
        await page.evaluate(() => {
          const schedule = window.setTimeout;
          window.setTimeout = (callback, ms, ...args) => {
            if (ms === 650 && document.querySelector('.target-card')?.textContent.includes('부활 대기')) {
              window.setTimeout = schedule;
              window.resumeRevival = () => callback(...args);
              return;
            }
            return schedule(callback, ms, ...args);
          };
        });
        await loc('[data-fire]').evaluate(b => b.click());
        await page.waitForFunction(() => !!window.resumeRevival);
        await capture('부활대기');
        await page.evaluate(() => window.resumeRevival());
        await loc('.run-content[data-phase="planning"]').waitFor();
        assert.match(await loc('.target-card').innerText(), /1 \/ 145/);
        await capture('부활');
      } else await fire(i + 1);
    }
    await phase('results');
    await press('[data-results]');
    await phase('reward');
    assert.equal(await loc('.settlement-total dd').textContent(), '+3');
    await capture('변이정산');

    if (!process.argv.includes('--edges')) {
      for (const entry of full.entries.slice(1)) {
        await restore(entry.entry);
        await loc('[data-count]').selectOption(String(entry.entry.catalysts));
        await press('[data-enter]');
        await phase('combat');
        for (let i = 0; i < entry.fight.turns; i++) {
          await step(entry, i);
          if (entry.run.depth === 6 && i === 3) { await top(); await capture('위험교전'); }
        }
        await phase(entry.settled.phase);
        assert.deepEqual((await saved()).log.at(-1), entry.settled.log.at(-1));
        assert.equal((await saved()).credits, entry.settled.credits);
        if (entry.run.depth >= 6) await capture(entry === boss ? '탈출' : '위험정산');
      }
      await page.reload();
      await phase('victory');
      assert.equal(await loc('.settlement-total dd').textContent(), '+10');
      assert.equal(await loc('[data-advance]').count(), 0);
    }
    // 교환 대기 검증에서만 로컬 Vite 응답의 휴대 한도를 2발로 줄인다.
    const config = '**/src/run/content.ts*';
    await page.route(config, async route => {
      const response = await route.fetch();
      const body = (await response.text()).replace('capacity: 12', 'capacity: 2');
      assert.ok(body.includes('capacity: 2'));
      await route.fulfill({ response, body });
    });
    await restore(packed);
    const offer = packed.offers[0];
    const offerButton = '[data-offer="' + offer.id + '"]';
    await press(offerButton);
    await loc('[data-cancel-exchange]').waitFor();
    for (const s of ['[data-advance]', '[data-reroll]', '[data-shop-tab="sell"]', fixed]) assert.ok(await loc(s).isDisabled());
    const pending = await saved();
    assert.equal(pending.credits, packed.credits);
    await resume('shop');
    assert.deepEqual((await saved()).pending, pending.pending);
    await capture('교환대기');
    await press('[data-cancel-exchange]');
    await revision(pending.revision + 1);
    assert.deepEqual((await saved()).ownedAmmo, packed.ownedAmmo);
    assert.match(await loc(fixed).innerText(), /구매 완료/);
    await press(offerButton);
    await loc('[data-exchange]').selectOption({ index: 1 });
    const beforePurchase = await saved();
    await loc(offerButton).evaluate(b => { b.click(); b.click(); });
    await revision(beforePurchase.revision + 1);
    const purchased = await saved();
    assert.equal(purchased.credits, packed.credits - offer.price);
    assert.equal(g.stockSize(purchased.ownedAmmo), packed.capacity);
    await resume('shop');
    assert.equal((await saved()).revision, purchased.revision);
    await page.unroute(config);

    assert.deepEqual(errors, []);
    await context.close();
  }
} finally {
  await browser.close();
  await server.close();
}
