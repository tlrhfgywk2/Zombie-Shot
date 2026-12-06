/* global document */
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { preview } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const output = process.env.RUN_CAPTURE_DIR || 'docs/validation/demo-run';
await mkdir(output, { recursive: true });
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', args: ['--enable-unsafe-swiftshader'] });
const seed = '격리선-검증-17';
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
  const click = locator => touch ? locator.tap() : locator.click();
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

async function success() {
  const { page, press, click, capture } = await screen(false);
  await capture('title');
  report.build = await page.locator('.build-id').textContent();
  const start = performance.now();
  await press('[data-new]');
  let bossEntry;
  let sawPhase = false;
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
      if ([0, 5, 11].includes(depth) && await page.locator('[data-scan]').isEnabled()) await press('[data-scan]');
      if (depth === 0) {
        await press('[data-map]');
        await once('route');
      }
      const danger = page.locator('.fork-card[data-kind=danger] [data-enter]');
      await click(await danger.count() ? danger.first() : page.locator('[data-enter]').first());
    } else if (stage === 'combat') {
      const run = await checkpoint(page);
      const targets = page.locator('[data-target]');
      if (await targets.count() > 4) throw new Error('생존 감염체 수 초과');
      if (run.depth === 1 && !captures.has('combat')) {
        await fire(page, press);
        assert.equal(await phase(page), 'combat');
        await page.reload();
        await press('[data-continue]');
        assert.equal(await page.locator('[data-turns]').textContent(), '0');
        await once('combat');
      }
      if (run.depth === run.route.length && !bossEntry) bossEntry = run;
      if (run.depth === run.route.length && await targets.filter({ hasText: '2단계' }).count()) {
        sawPhase = true;
        await once('boss');
      }
      const artillery = targets.filter({ hasText: '포격체' });
      if (await artillery.count()) await click(artillery.first());
      if (await page.locator('[data-slot][data-round-id=""]').count())
        await click(page.getByRole('button', { name: '표준탄 채우기', exact: true }));
      await fire(page, press);
    } else if (stage === 'reward' || stage === 'event' || stage === 'shop') {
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
      } else if (stage === 'event' && await heal.count()) await click(heal);
      else if (await item.count()) await click(item);
      else {
        const offered = page.locator('[data-offer]:enabled').first();
        await click(await offered.count() ? offered : page.locator('[data-leave]'));
      }
    } else throw new Error('예상하지 못한 진행 화면 ' + stage);
  }
  assert.equal(await phase(page), 'victory');
  assert.ok(bossEntry && sawPhase && sawRewardResume);
  const final = await checkpoint(page);
  report.desktop = { elapsedMs: Math.round(performance.now() - start), activeMs: final.activeMs, encounters: final.encounters, hp: final.hp,
    turns: final.log.filter(r => r.type === 'fight').reduce((n,r) => n + r.result.turns, 0), bossSecondPhase: sawPhase };
  await once('victory');
  await page.reload();
  assert.equal(await page.locator('[data-continue]').count(), 0);
  await page.close();
  return bossEntry;
}

async function portrait(bossEntry) {
  const { page, press, click, capture } = await screen(true);
  await press('[data-new]');
  await press('[data-scan]');
  await capture('route');
  await press('[data-enter]');
  await capture('combat');
  const slots = page.locator('[data-slot]');
  for (let i = 0; i < await slots.count(); i++) { await click(slots.nth(i)); await press('[data-clear]'); }
  assert.equal(await page.locator('[data-fire]').isDisabled(), true);
  await capture('empty', '.lab-planner');
  await click(page.getByRole('button', { name: '표준탄 채우기', exact: true }));
  await fire(page, press);
  while (await phase(page) === 'combat') await fire(page, press);
  await capture('reward');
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
  for (let i = 1; i < await slots.count(); i++) { await click(slots.nth(i)); await press('[data-clear]'); }
  await click(slots.first());
  await press('[data-round=standard]');
  for (let i = 0; i < 60 && (await phase(page)) === 'combat'; i++) await fire(page, press);
  assert.equal(await phase(page), 'death');
  const dead = await checkpoint(page);
  await capture('death');
  await page.reload();
  assert.equal(await page.locator('[data-continue]').count(), 0);
  await press('[data-new]');
  const fresh = await checkpoint(page);
  assert.equal(fresh.depth, 0);
  assert.equal(fresh.hp, fresh.maxHp);
  report.portrait = { elapsedFromBossToRestartMs: Math.round(performance.now() - start), deathDepth: dead.depth,
    hp: dead.hp, restartDepth: fresh.depth, touch: true };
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
