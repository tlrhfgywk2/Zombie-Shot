/* global document */
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { preview } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const output = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-demo-run');
await mkdir(output, { recursive: true });
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: process.env.BROWSER_CHANNEL || 'msedge' }), args: ['--enable-unsafe-swiftshader'] });
const seed = '탈출검사398';
const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/?seed=${encodeURIComponent(seed)}`;
const key = 'zombie-shot.extraction.v1';
const errors = [];
const report = { seed, operator: '브라우저 자동 조작', build: '', desktop: {}, portrait: {} };
const phase = p => p.locator('main').getAttribute('data-run-phase');
const checkpoint = p => p.evaluate(key => JSON.parse(localStorage.getItem(key)), key);

async function screen(touch) {
  const page = await browser.newPage({ viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: touch });
  page.setDefaultTimeout(20000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url);
  const click = async locator => {
    const saves = await locator.evaluate(el => el.matches('[data-confirm-new],[data-enter],[data-map],[data-offer],[data-leave]'));
    const previous = saves ? (await checkpoint(page))?.revision ?? null : null;
    if (touch) await locator.tap();
    else await locator.click();
    if (saves) await page.waitForFunction(({ key, previous }) =>
      (JSON.parse(localStorage.getItem(key))?.revision ?? null) !== previous, { key, previous });
  };
  const press = selector => click(page.locator(selector).first());
  const capture = async (name, element) => {
    if (element) await page.locator(element).scrollIntoViewIfNeeded();
    else await page.locator('main').evaluate(el => { el.scrollTop = 0; });
    assert.equal(await page.locator('main').evaluate(el => el.scrollWidth > el.clientWidth + 1), false);
    await page.screenshot({ type: 'jpeg', quality: 80, path: join(output, (touch ? 'portrait-' : 'desktop-') + name + '.jpg') });
  };
  assert.equal(await page.locator('.presentation-debug').count(), 0);
  return { page, press, click, capture };
}

async function fire(page, press) {
  await press('[data-fire]');
  await page.waitForFunction(() => document.querySelector('main').dataset.runPhase !== 'combat' ||
    document.querySelector('.run-content').dataset.phase === 'planning');
}

async function manualMagazine(page, press) {
  const slots = page.locator('[data-slot]');
  const reinforced = page.locator('[data-round=reinforced] [data-stock]');
  const available = await reinforced.count() ? Number(await reinforced.textContent()) : 0;
  for (let i = 0; i < await slots.count(); i++) {
    const desired = i < available ? 'reinforced' : 'standard';
    if (await slots.nth(i).getAttribute('data-round-id') === desired) continue;
    await press(`[data-slot="${i}"]`);
    await press(`[data-round="${desired}"]`);
  }
}

async function success() {
  const { page, press, click, capture } = await screen(false);
  await capture('title');
  report.build = await page.locator('.build-id').textContent();
  const start = performance.now();
  await press('[data-new]');
  await press('[data-confirm-new]');
  let bossEntry;
  let sawPhase = false;
  let rangedDamage = false;
  let previousHp;
  let sawRewardResume = false;
  const captures = new Set();
  const once = async (name, target) => {
    if (captures.has(name)) return;
    captures.add(name);
    await capture(name, target);
  };
  for (let i = 0; i < 230; i++) {
    const stage = await phase(page);
    if (stage === 'victory') break;
    assert.notEqual(stage, 'death', '데스크톱 완주 정책이 사망했습니다.');
    if (stage === 'route') {
      const depth = (await checkpoint(page)).depth;
      if (depth === 0) {
        await press('[data-map]');
        await once('route');
      }
      await press('[data-enter]');
      previousHp = undefined;
    } else if (stage === 'combat') {
      const run = await checkpoint(page);
      const targets = page.locator('[data-target]');
      const hp = Number(await page.locator('[data-hp]').textContent());
      if (previousHp !== undefined && hp > 0 && previousHp > hp) rangedDamage = true;
      previousHp = hp;
      if (await targets.count() > 4) throw new Error('생존 감염체 수 초과');
      if (await page.locator('[data-turns]').textContent() === '0') {
        assert.ok(await page.locator('[data-fire]').isDisabled());
        assert.equal(await page.locator('[data-slot]:not([data-round-id=""])').count(), 0);
        assert.equal(await page.getByRole('button', { name: '추천 탄창' }).count(), 0);
      }
      if (run.depth === 1 && !captures.has('combat')) {
        await page.keyboard.press('r');
        assert.equal(await page.locator('[data-turns]').textContent(), '0');
        await once('entry');
        await manualMagazine(page, press);
        const slotOrder = () => page.locator('[data-slot]').evaluateAll(nodes => nodes.map(el => el.dataset.roundId));
        const beforeMove = await slotOrder();
        const from = beforeMove.findIndex((round, index) => index + 1 < beforeMove.length && round !== beforeMove[index + 1]);
        assert.ok(from >= 0);
        await press(`[data-slot="${from}"]`);
        await press('[data-shift="1"]');
        const afterMove = [...beforeMove];
        [afterMove[from], afterMove[from + 1]] = [afterMove[from + 1], afterMove[from]];
        assert.deepEqual(await slotOrder(), afterMove);
        await press('[data-shift="-1"]');
        assert.deepEqual(await slotOrder(), beforeMove);
        await once('combat');
        await fire(page, press);
        assert.equal(await phase(page), 'combat');
        await page.reload();
        await press('[data-continue]');
        assert.equal(await page.locator('[data-turns]').textContent(), '0');
        assert.ok(await page.locator('[data-fire]').isDisabled());
      }
      if (run.depth === run.route.length && !bossEntry) bossEntry = run;
      if (run.depth === run.route.length && await targets.filter({ hasText: '2단계' }).count()) {
        sawPhase = true;
        await once('boss');
      }
      const artillery = targets.filter({ hasText: '포격체' });
      if (run.depth === run.route.length && await artillery.count()) await click(artillery.first());
      await manualMagazine(page, press);
      await fire(page, press);
    } else if (['reward', 'event', 'shop', 'lockedCache', 'supply', 'medical', 'workshop'].includes(stage)) {
      if (stage === 'reward' && !sawRewardResume) {
        const offers = await page.locator('.offer-grid').innerText();
        await page.reload();
        await press('[data-continue]');
        assert.equal(await page.locator('.offer-grid').innerText(), offers);
        sawRewardResume = true;
        await once('reward');
      }
      const item = page.locator('[data-offer-kind=attachment] [data-offer]:enabled').first();
      const heal = page.locator('[data-offer-kind=heal] [data-offer]:enabled').first();
      if (stage === 'shop') {
        await once('shop');
        if (await item.count()) await click(item);
        if (await heal.count()) await click(heal);
        await press('[data-leave]');
      } else if (stage === 'event') await press('[data-leave]');
      else if (stage === 'medical' && await heal.count()) await click(heal);
      else if (await item.count()) await click(item);
      else {
        const preferred = page.locator('[data-reward-round="reinforced"] [data-offer]:enabled');
        const offered = await preferred.count() ? preferred : page.locator('[data-offer]:enabled').first();
        await click(await offered.count() ? offered : page.locator('[data-leave]'));
      }
    } else throw new Error('예상하지 못한 진행 화면 ' + stage);
  }
  assert.equal(await phase(page), 'victory');
  assert.ok(bossEntry && sawPhase && sawRewardResume && rangedDamage);
  const final = await checkpoint(page);
  report.desktop = { elapsedMs: Math.round(performance.now() - start), activeMs: final.activeMs, encounters: final.encounters, hp: final.hp,
    turns: final.log.filter(r => r.type === 'fight').reduce((n,r) => n + r.result.turns, 0), bossSecondPhase: sawPhase, rangedDamage };
  await once('victory');
  await page.reload();
  assert.equal(await page.locator('[data-continue]').count(), 0);
  await page.close();
  return bossEntry;
}

async function portrait(bossEntry) {
  const { page, press, click, capture } = await screen(true);
  await press('[data-new]');
  await press('[data-confirm-new]');
  await press('[data-map]');
  await capture('route');
  await press('[data-enter]');
  const slots = page.locator('[data-slot]');
  assert.equal(await page.locator('[data-slot]:not([data-round-id=""])').count(), 0);
  assert.equal(await page.locator('[data-fire]').isDisabled(), true);
  await capture('empty', '.lab-planner');
  await manualMagazine(page, press);
  await capture('combat', '.lab-planner');
  await fire(page, press);
  while (await phase(page) === 'combat') { await manualMagazine(page, press); await fire(page, press); }
  await capture('reward');
  const beforeSkip = await checkpoint(page);
  await press('[data-leave]');
  const afterSkip = await checkpoint(page);
  assert.deepEqual(afterSkip.ownedAmmo, beforeSkip.ownedAmmo);
  assert.equal(afterSkip.credits, beforeSkip.credits);
  assert.equal(afterSkip.capacity, beforeSkip.capacity);
  // 데스크톱이 실제 플레이로 도달한 보스 입구를 세로 화면에서 그대로 재개한다.
  await page.goto('about:blank');
  await page.addInitScript(({ key, bossEntry }) => {
    if (!localStorage.getItem('demo-validation-imported')) {
      localStorage.setItem(key, JSON.stringify(bossEntry));
      localStorage.setItem('demo-validation-imported', '1');
    }
  }, { key, bossEntry });
  await page.goto(url);
  await press('[data-continue]');
  const start = performance.now();
  assert.ok(await page.locator('[data-fire]').isDisabled());
  await click(slots.first());
  await press('[data-round=standard]');
  let sawContact = false;
  for (let i = 0; i < 60 && (await phase(page)) === 'combat'; i++) {
    if (await page.locator('.fatal-intent').filter({ hasText: '접촉 즉사' }).count()) {
      sawContact = true;
      await capture('lethal-intent');
    }
    await fire(page, press);
  }
  assert.equal(await phase(page), 'death');
  const dead = await checkpoint(page);
  assert.match(await page.locator('.death-cause').innerText(), /접촉.*즉사/);
  assert.ok(sawContact);
  await capture('death');
  await page.reload();
  assert.equal(await page.locator('[data-continue]').count(), 0);
  await press('[data-new]');
  await press('[data-confirm-new]');
  const fresh = await checkpoint(page);
  assert.equal(fresh.depth, 0);
  assert.equal(fresh.hp, fresh.maxHp);
  report.portrait = { elapsedFromBossToRestartMs: Math.round(performance.now() - start), deathDepth: dead.depth,
    hp: dead.hp, restartDepth: fresh.depth, touch: true, deathCause: 'contact', skipPreservedInventory: true };
  await page.close();
}
try {
  const boss = await success();
  await portrait(boss);
  assert.deepEqual(errors, []);
  await writeFile(join(output, 'browser.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(report);
} finally {
  await browser.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
