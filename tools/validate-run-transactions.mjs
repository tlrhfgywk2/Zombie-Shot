import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
const campaign = await server.ssrLoadModule('/src/run/campaign.ts');
const { measureFight } = await server.ssrLoadModule('/src/simulation/DemoMeasurement.ts');
const { RUN_SAVE_KEY } = await server.ssrLoadModule('/src/run/save.ts');
const { ammo } = await server.ssrLoadModule('/src/prototype/rules.ts');
const output = process.env.RUN_CAPTURE_DIR || 'docs/validation/demo-run';
const stockSize = campaign.stockSize;
const seed = '창고-검증-78';

// 평상시의 전이와 실제 전투 결과로 상점 입구까지 이동한다. 시드·장비·재고를 도중에 변경하지 않는다.
function shopCheckpoint(seed) {
  let run = campaign.createRun(seed, 'LOCAL');
  while (run.phase === 'route' && run.depth < 13) {
    const branches = campaign.routeChoices(run).map(c => campaign.enterNode(run, c.id));
    const wanted = run.depth + 1 === 13 ? 'lightweightMagazine' : 'extendedMagazine';
    run = branches.find(b => b.offers.some(o => o.id === wanted))
      ?? branches.find(b => campaign.currentNode(b).kind === 'danger')
      ?? branches.find(b => b.phase === 'event' && b.offers.some(o => o.effect.kind === 'ammo'))
      ?? branches[0];
    if (run.phase === 'combat') {
      const node = campaign.currentNode(run);
      const { hp, turns, shots, hits } = measureFight(node.stage, run.ownedAmmo, run.attachments, run.hp, 'wound');
      run = campaign.finishFight(run, node.id, { hp, turns, shots, hits });
      if (run.phase === 'death') return null;
    }
    if (run.depth === 13) {
      const enoughFunds = run.credits >= campaign.RUN_TUNING.prices.ammo + campaign.RUN_TUNING.prices.attachment;
      const swapOffered = run.attachments.magazine === 'extendedMagazine' && run.offers.some(o => o.id === 'lightweightMagazine');
      return run.phase === 'shop' && swapOffered && enoughFunds && stockSize(run.ownedAmmo) === run.capacity ? run : null;
    }
    const take = o => {
      const p = campaign.offerPreview(run, o);
      if (!p.disabled && !p.discardOptions.length) run = campaign.takeOffer(run, run.currentId, o.id);
    };
    const extended = run.offers.find(o => o.id === 'extendedMagazine');
    if (extended) take(extended);
    if (run.phase === 'shop') {
      for (const o of run.offers.filter(o => o.effect.kind === 'ammo')) take(o);
    } else if (run.phase === 'event' || run.phase === 'reward') {
      const growth = run.offers.find(o => o.effect.kind === 'ammo');
      if (growth) take(growth);
    }
    if (run.phase !== 'route') run = campaign.leaveNode(run, run.currentId);
  }
  return null;
}

let browser;
async function inspect(viewport, start, url) {
  const touch = viewport.width === 390;
  const page = await browser.newPage({ viewport, hasTouch: touch });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const press = locator => touch ? locator.tap() : locator.click();
  const click = selector => press(page.locator(selector));
  const checkpoint = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), RUN_SAVE_KEY);
  try {
    await page.addInitScript(({ key, saved }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(saved));
    }, { key: RUN_SAVE_KEY, saved: start });
    await page.goto(url);
    await click('[data-continue]');
    const selected = start.offers.find(o => o.effect.kind === 'ammo');
    const round = selected.effect.round;
    const roundName = ammo[round].name;
    const discarded = campaign.offerPreview(start, selected).discardOptions[0];
    const oldName = ammo[discarded].name;
    const buyRound = page.locator(`[data-offer="${selected.id}"]`);
    const stockCard = page.locator('.offer-card').filter({ has: buyRound });
    const select = stockCard.locator('select');
    const buyAttachment = page.locator('[data-offer="lightweightMagazine"]');
    const gearCard = page.locator('.offer-card').filter({ has: buyAttachment });
    const gearCost = start.offers.find(o => o.id === 'lightweightMagazine').price;
    assert.match(await gearCard.innerText(), /확장 탄창 교체 · 탄창 5 → 3칸/);
    assert.ok((await gearCard.innerText()).includes('보급권 ' + gearCost + '장'));
    assert.ok((await stockCard.innerText()).includes('보급권 ' + selected.price + '장'));
    assert.match(await stockCard.innerText(), /교환할 보유 탄약 1발/);
    assert.ok(await buyRound.isDisabled());
    await select.selectOption(discarded);
    assert.equal(await select.locator('option:checked').innerText(), oldName + ' −1발');
    assert.ok(await buyRound.isEnabled());
    assert.equal((await checkpoint()).revision, start.revision);
    await gearCard.scrollIntoViewIfNeeded();
    const overflow = await page.locator('.offer-card').evaluateAll(cards => cards.some(card =>
      card.scrollWidth > card.clientWidth + 1 || [...card.querySelectorAll('select,button')].some(el =>
        el.getBoundingClientRect().right > card.getBoundingClientRect().right + 1)));
    assert.equal(overflow, false);
    const screenshot = touch ? join(tmpdir(), 'zombie-shot-portrait-transaction.jpg') : join(output, 'desktop-transactions.jpg');
    await page.screenshot({ type: 'jpeg', quality: 84, path: screenshot });

    await press(buyAttachment);
    const equipped = await checkpoint();
    assert.equal(equipped.credits, start.credits - gearCost);
    assert.equal(equipped.revision, start.revision + 1);
    assert.equal(equipped.attachments.magazine, 'lightweightMagazine');
    assert.equal(equipped.log.at(-1).replaced, 'extendedMagazine');
    assert.deepEqual(equipped.ownedAmmo, start.ownedAmmo);
    assert.ok(await buyAttachment.isDisabled());
    assert.match(await page.locator('.run-kit summary').innerText(), /P220 · 3칸/);
    await select.selectOption(discarded);
    assert.ok(await buyRound.isEnabled());
    await press(buyRound);
    await page.waitForFunction(({ key, id }) => JSON.parse(localStorage.getItem(key)).purchased.includes(id),
      { key: RUN_SAVE_KEY, id: selected.id }, { timeout: 5000 });
    const bought = await checkpoint();
    const expected = { ...start.ownedAmmo, [round]: (start.ownedAmmo[round] ?? 0) + 1, [discarded]: start.ownedAmmo[discarded] - 1 };
    if (!expected[discarded]) delete expected[discarded];
    assert.deepEqual(bought.ownedAmmo, expected);
    assert.equal(stockSize(bought.ownedAmmo), bought.capacity);
    assert.equal(bought.credits, equipped.credits - selected.price);
    assert.equal(bought.revision, equipped.revision + 1);
    assert.ok(await buyRound.isDisabled());
    await page.reload();
    await click('[data-continue]');
    assert.ok(await buyAttachment.isDisabled() && await buyRound.isDisabled());
    assert.deepEqual((await checkpoint()).ownedAmmo, expected);
    await click('.run-kit summary');
    assert.match(await page.locator('.run-kit').innerText(), /경량 탄창/);
    assert.equal(await page.locator('.run-kit li').filter({ hasText: roundName }).locator('b').innerText(), expected[round] + '발');
    // 실제 다음 조우에서 줄어든 정원과 전량 재충전을 재확인한다.
    await click('[data-leave]');
    await press(page.locator('[data-enter]').first());
    assert.equal(await page.locator('[data-slot]').count(), 3);
    for (const [id, count] of Object.entries(expected)) {
      assert.equal(await page.locator(`[data-round="${id}"] [data-stock]`).textContent(), count + '/' + count);
    }
    assert.deepEqual(errors, []);
    return { 화면: viewport.width + '×' + viewport.height, 조작: touch ? '터치' : '마우스',
      보급권: [start.credits, equipped.credits, bought.credits], 교체장비: ['확장 탄창', '경량 탄창'], 정원: [5, 3],
      교환: { 차감: oldName, 차감전후: [start.ownedAmmo[discarded], expected[discarded] ?? 0], 획득: roundName, 획득전후: [start.ownedAmmo[round] ?? 0, expected[round]] },
      보유량: stockSize(expected), 조우별재충전확인탄종수: Object.keys(expected).length, 구매저장후재개: true, 콘솔오류: errors.length };
  } finally { await page.close(); }
}

try {
  const start = shopCheckpoint(seed);
  assert.ok(start, '탄창 교체 및 휴대 한도 교환을 함께 제공하는 체크포인트가 필요합니다.');
  await mkdir(output, { recursive: true });
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', args: ['--enable-unsafe-swiftshader'] });
  const checks = [];
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    checks.push(await inspect(viewport, start, url));
  }
  await writeFile(join(output, 'transactions.json'), JSON.stringify({
    시드: seed, 지점: start.depth, 준비: '실제 캠페인 전이와 전투 판정으로 도달한 두 번째 상점', 조우승리: start.encounters,
    검증: checks,
  }, null, 2) + '\n');
  console.log('탄창 5칸 → 3칸 교체, 휴대 한도 교환, 저장·재개와 다음 조우 재충전 통과', checks.map(r => r.화면));
} finally {
  await browser?.close();
  await server.close();
}
