/* global document, innerWidth */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadGame, playFight } from '../playtest-linear-run.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.argv[2] ?? 'audit.local/progression-browser';
await mkdir(dir, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  await server.listen();
  const g = await loadGame(server);
  const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
  // 조우마다 무료 1발과 진열 첫 상품 1발을 얻는다. 실제 12발 한도와 3장 잔액으로 위험 보상을 연다.
  let run = g.createRun('동굴-11');
  let first;
  for (let depth = 1; depth <= 6; depth++) {
    const id = g.currentEncounter(run).id;
    run = g.enterEncounter(run,id,0,run.revision);
    run = g.finishFight(run,id,playFight(g,run).volleys,run.revision);
    if (depth === 1) first = run;
    run = g.acknowledgeResults(run,run.revision);
    assert.equal(run.phase,'reward');
    if (depth === 6) break;
    run = g.takeOffer(run,g.ammoOptions(run)[0].id,run.revision);
    run = g.takeOffer(run,run.offers[0].id,run.revision);
    run = g.advanceRun(run,run.revision);
  }
  assert.equal(g.stockSize(run.ownedAmmo),12);
  assert.equal(run.credits,3);
  await raceTabs(g, url, first);
  first = g.acknowledgeResults(first,first.revision);
  for (const width of [390,1440]) {
    const touch = width === 390;
    const page = await browser.newPage({ viewport:{ width, height:touch ? 844 : 900 }, hasTouch:touch });
    page.setDefaultTimeout(45000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const loc = s => page.locator(s);
    const press = s => touch ? loc(s).tap() : loc(s).click();
    const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),g.RUN_SAVE_KEY);
    const restore = async state => {
      if (state) await page.evaluate(([k,v]) => localStorage.setItem(k,JSON.stringify(v)),[g.RUN_SAVE_KEY,state]);
      await page.reload();
      await press('[data-continue]');
    };
    const capture = async (name, focus) => {
      if (focus) await loc(focus).evaluate(e => e.scrollIntoView({block:'center'}));
      await page.evaluate(() => document.fonts.ready);
      const bad = await page.evaluate(() => [...document.querySelectorAll('.offer-card,.offer-control,.reward-panel,.shop-toolbar,.duplication-panel,select,button,.ammo-stat,.trade-navigation')]
        .filter(e => e.clientWidth && (e.scrollWidth > e.clientWidth+2 || e.getBoundingClientRect().right > innerWidth+1))
        .map(e => e.outerHTML.slice(0,120)));
      assert.deepEqual(bad,[],name);
      await page.screenshot({ path:dir+'/'+width+'-'+name+'.jpg',quality:90 });
      console.log(width,name);
    };
    const duplicate = '[data-shop-tab="duplicate"]';
    const confirm = '.duplication-panel [data-offer]';
    const firstReward = '[data-offer="' + g.ammoOptions(run)[0].id + '"]';
    const cancel = '[data-cancel-exchange]';
    const exchange = '[data-exchange]';
    const double = s => loc(s).evaluate(b => { b.click(); b.click(); });
    await page.goto(url);
    await restore(first);
    await capture('reward');
    assert.equal(await loc('[data-offer]').count(),3);
    await press('[data-home]');
    await press('[data-continue]');
    assert.deepEqual((await saved()).progression,first.progression);
    await press('[data-advance]');
    await press(duplicate);
    assert.ok(await loc(confirm).isDisabled());
    await press('[data-close-duplicate]');
    await press('[data-reroll]');
    await loc('[data-reroll]').filter({hasText:'2장'}).waitFor();
    await restore();
    await press('[data-reroll]');
    await loc('[data-reroll]').filter({hasText:'3장'}).waitFor();
    assert.equal((await saved()).credits,0);
    await restore(run);
    await capture('danger');
    await press(firstReward);
    await loc(exchange).waitFor();
    await restore();
    await capture('overflow', exchange);
    assert.ok(await loc(firstReward).isDisabled());
    await press(cancel);
    await loc(exchange).waitFor({ state:'detached' });
    assert.deepEqual((await saved()).progression,run.progression);
    await press(firstReward);
    await loc(exchange).selectOption('reinforced');
    await double(firstReward);
    await loc(duplicate).waitFor();
    const shop = await saved();
    assert.equal(shop.ownedAmmo.vulnerability,2);
    assert.equal(shop.credits,3);
    assert.equal(shop.revision,run.revision+4);
    await capture('shop');
    await press(duplicate);
    await loc('[data-duplicate-choice]').selectOption('6/duplicate/preserve_round');
    assert.equal(await loc(confirm).getAttribute('data-offer'),'6/duplicate/preserve_round');
    await capture('duplicate');
    await press(confirm);
    await loc(exchange).waitFor();
    await restore();
    await capture('confirm', exchange);
    await press(cancel);
    await loc(exchange).waitFor({ state:'detached' });
    assert.deepEqual((await saved()).ownedAmmo,shop.ownedAmmo);
    assert.equal((await saved()).credits,3);
    await press(confirm);
    await loc(exchange).selectOption('vulnerability');
    await double(confirm);
    await loc('.duplication-panel [role="status"]').waitFor();
    const bought = await saved();
    assert.equal(bought.ownedAmmo.preserve_round,2);
    assert.equal(bought.credits,0);
    assert.equal(g.stockSize(bought.ownedAmmo),12);
    assert.equal(bought.progression.duplications,1);
    await restore();
    await press('[data-reroll]');
    await loc('[data-reroll]').filter({hasText:'2장'}).waitFor();
    assert.ok(await loc('[data-reroll]').isDisabled());
    await press(duplicate);
    assert.ok(await loc(confirm).isDisabled());
    assert.equal(await loc('[data-duplicate-choice]').inputValue(),'6/duplicate/preserve_round');
    assert.match(await loc('.duplication-panel .offer-card').innerText(),/조우당 보유량 2발/);
    await capture('used');
    await press('[data-advance]');
    await loc('[data-enter]').waitFor();
    assert.equal((await saved()).depth,7);
    const skipped = g.advanceRun(first, first.revision);
    await restore(g.removeOwnedAmmo(skipped,skipped.revision,'sell','reinforced',2));
    await press(duplicate);
    assert.equal(await loc(confirm).count(),0);
    await capture('empty');
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}

// 두 탭이 같은 판본을 읽은 뒤 쓰기 잠금을 풀어 서로 다른 선택과 연타를 동시에 처리한다.
async function raceTabs(g, url, results) {
  const key = g.RUN_SAVE_KEY;
  const context = await browser.newContext({ viewport:{ width:390, height:844 } });
  const pages = [await context.newPage(), await context.newPage()];
  const [a,b] = pages;
  async function race(snapshot, selectors, expected) {
    await a.evaluate(([key,item]) => localStorage.setItem(key, JSON.stringify(item)), [key,snapshot]);
    await Promise.all(pages.map(async t => {
      await t.reload();
      await t.locator('[data-continue]').click();
      if (expected === 'duplicate') await t.locator('[data-shop-tab="duplicate"]').click();
    }));
    await a.evaluate(key => new Promise(ready => {
      void navigator.locks.request(key, () => new Promise(unlock => { globalThis.releaseLock = unlock; ready(); }));
    }), key);
    await Promise.all(pages.map((p,i) => p.locator(selectors[i]).evaluate(button => { button.click(); button.click(); })));
    await a.evaluate(() => globalThis.releaseLock());
    await b.evaluate(key => navigator.locks.request(key, () => {}), key);
    const result = await b.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    assert.equal(result.revision, snapshot.revision + 1);
    assert.equal(result.log.at(-1).type, expected);
    assert.deepEqual(g.readRun({ getItem:() => JSON.stringify(result) }), result);
    console.log('동시 입력', expected);
    return result;
  }
  await Promise.all(pages.map(p => p.goto(url)));
  const reward = await race(results,Array(2).fill('[data-results]'),'acknowledgeResults');
  assert.deepEqual(reward.progression,results.progression);
  assert.equal(reward.credits,results.credits);
  const shop = await race(reward, g.ammoOptions(reward).map(o => '[data-offer="' + o.id + '"]'), 'claimReward');
  const sold = g.removeOwnedAmmo(shop, shop.revision, 'sell', 'reinforced', 1);
  const dup = await race(sold, Array(2).fill('.duplication-panel [data-offer]'), 'duplicate');
  assert.equal(dup.credits, 0);
  assert.equal(dup.progression.duplications, 1);
  const free = await race(dup, Array(2).fill('[data-reroll]'), 'reroll');
  assert.equal(free.rerolls, 1);
  assert.equal(free.credits, 0);
  await context.close();
}
