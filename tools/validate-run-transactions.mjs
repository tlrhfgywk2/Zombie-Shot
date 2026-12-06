import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
const campaign = await server.ssrLoadModule('/src/run/campaign.ts');
const { measureFight } = await server.ssrLoadModule('/src/simulation/DemoMeasurement.ts');
const { RUN_SAVE_KEY } = await server.ssrLoadModule('/src/run/save.ts');
const { ammo } = await server.ssrLoadModule('/src/prototype/rules.ts');
const output = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-run-transactions');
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
async function stored(page, minimumRevision) {
  if (minimumRevision !== undefined) {
    await page.waitForFunction(({ key, rev }) => JSON.parse(localStorage.getItem(key))?.revision >= rev,
      { key: RUN_SAVE_KEY, rev: minimumRevision }, { timeout: 8000 });
  }
  return page.evaluate(key => JSON.parse(localStorage.getItem(key)), RUN_SAVE_KEY);
}
async function openCheckpoint(page, start, url, touch) {
  await page.addInitScript(({ key, saved }) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(saved));
  }, { key: RUN_SAVE_KEY, saved: start });
  await page.goto(url);
  const resume = page.locator('[data-continue]');
  if (touch) await resume.tap();
  else await resume.click();
}

async function inspectConcurrentSales(start, url) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  try {
    await context.addInitScript(({ key, saved }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(saved));
    }, { key: RUN_SAVE_KEY, saved: start });
    const pages = await Promise.all([context.newPage(), context.newPage()]);
    const ids = Object.keys(start.ownedAmmo).filter(id => start.ownedAmmo[id] >= 2).slice(0, 2);
    await Promise.all(pages.map(async (p, i) => {
      await p.goto(url);
      await p.locator('[data-continue]').click();
      await p.locator('[data-shop-tab="sell"]').click();
      await p.locator(`[data-open-sell="${ids[i]}"]`).click();
      await p.locator('dialog[open] input').fill(String(i + 1));
    }));
    // 두 실제 제출을 같은 판본에 대기시킨 후 브라우저 저장 잠금을 풀어 순서대로 정산한다.
    const [a, b] = pages;
    await a.evaluate(key => new Promise(ready => {
      void navigator.locks.request(key, () => new Promise(release => {
        globalThis.releaseTestSaleLock = release;
        ready();
      }));
    }), RUN_SAVE_KEY);
    await Promise.all(pages.map(p => p.locator('[data-confirm-ammo]').click()));
    await Promise.all(pages.map(p => p.locator('dialog[open]').waitFor({ state: 'hidden' })));
    await a.evaluate(() => globalThis.releaseTestSaleLock());
    await a.evaluate(key => navigator.locks.request(key, () => {}), RUN_SAVE_KEY);
    const sale = await stored(a, start.revision + 1);
    assert.equal(sale.revision, start.revision + 1);
    const record = sale.log.at(-1);
    assert.equal(record.type, 'sell');
    const winner = ids.indexOf(record.round);
    assert.ok(winner >= 0);
    assert.equal(record.quantity, winner + 1);
    const expected = { ...start.ownedAmmo, [record.round]: start.ownedAmmo[record.round] - record.quantity };
    if (!expected[record.round]) delete expected[record.round];
    assert.deepEqual(sale.ownedAmmo, expected);
    assert.equal(sale.credits, start.credits + record.quantity);
    assert.equal(sale.log.length, start.log.length + 1);
    assert.deepEqual((await stored(b)).ownedAmmo, expected);

    // 나머지 특수탄도 판본마다 정상 판매할 수 있고, 표준탄 하나만 남으면 판매 목록이 빈다.
    const active = pages[winner];
    let revision = sale.revision;
    for (const [id, count] of Object.entries(expected)) {
      await active.locator(`[data-open-sell="${id}"]`).click();
      await active.locator('dialog[open] input').fill(String(count));
      await active.locator('[data-confirm-ammo]').click();
      await stored(active, ++revision);
    }
    assert.match(await active.locator('.sale-empty').innerText(), /판매할 특수탄이 없습니다/);
    assert.equal(await active.locator('[data-open-sell]').count(), 0);
    const empty = await stored(active);
    assert.deepEqual(empty.ownedAmmo, {});
    assert.equal(empty.credits, start.credits + stockSize(start.ownedAmmo));
    return { 동시요청: 2, 커밋: 1, 확정탄종: ammo[record.round].name, 수량: record.quantity,
      보급권증가: sale.credits - start.credits, 전체판매후빈목록: true };
  } finally { await context.close(); }
}

async function inspectSkip(viewport, url) {
  const begin = campaign.createRun('보급-건너뛰기');
  const active = campaign.enterNode(begin, campaign.routeChoices(begin)[0].id);
  const node = campaign.currentNode(active);
  const { hp, turns, shots, hits } = measureFight(node.stage, active.ownedAmmo, active.attachments, active.hp, 'wound');
  const reward = campaign.finishFight(active, node.id, { hp, turns, shots, hits });
  assert.equal(reward.phase, 'reward');
  const touch = viewport.width === 390;
  const page = await browser.newPage({ viewport, hasTouch: touch });
  try {
    await openCheckpoint(page, reward, url, touch);
    const press = selector => touch ? page.locator(selector).tap() : page.locator(selector).click();
    assert.ok(stockSize(reward.ownedAmmo) < reward.capacity);
    await press('[data-leave]');
    const skipped = await stored(page, reward.revision + 1);
    assert.equal(skipped.phase, 'route');
    assert.deepEqual(skipped.ownedAmmo, reward.ownedAmmo);
    assert.equal(skipped.credits, reward.credits);
    assert.equal(skipped.capacity, reward.capacity);
    return { 휴대량: stockSize(skipped.ownedAmmo), 보급권: skipped.credits };
  } finally { await page.close(); }
}

async function inspectRewardExchange(viewport, shop, url) {
  const route = campaign.leaveNode(shop, shop.currentId);
  const active = campaign.enterNode(route, campaign.routeChoices(route)[0].id);
  const node = campaign.currentNode(active);
  const { hp, turns, shots, hits } = measureFight(node.stage, active.ownedAmmo, active.attachments, active.hp, 'wound');
  const reward = campaign.finishFight(active, node.id, { hp, turns, shots, hits });
  assert.equal(reward.phase, 'reward');
  assert.equal(stockSize(reward.ownedAmmo), reward.capacity);
  const touch = viewport.width === 390;
  const page = await browser.newPage({ viewport, hasTouch: touch });
  try {
    await openCheckpoint(page, reward, url, touch);
    const offer = reward.offers.find(o => o.effect.kind === 'ammo');
    const round = offer.effect.round;
    const discard = campaign.offerPreview(reward, offer).discardOptions[0];
    const button = page.locator(`[data-offer="${offer.id}"]`);
    assert.ok(await button.isDisabled());
    await page.locator('.offer-card').filter({ has: button }).locator('select').selectOption(discard);
    assert.equal((await stored(page)).revision, reward.revision);
    if (touch) await button.tap();
    else await button.click();
    const claimed = await stored(page, reward.revision + 1);
    assert.equal(claimed.phase, 'route');
    assert.equal(claimed.credits, reward.credits);
    const remaining = { ...reward.ownedAmmo, [discard]: reward.ownedAmmo[discard] - 1, [round]: (reward.ownedAmmo[round] ?? 0) + 1 };
    if (!remaining[discard]) delete remaining[discard];
    assert.deepEqual(claimed.ownedAmmo, remaining);
    assert.equal(stockSize(claimed.ownedAmmo), reward.capacity);
    return { 지점: reward.depth, 차감: ammo[discard].name, 획득: ammo[round].name, 휴대량: stockSize(claimed.ownedAmmo), 보급권: claimed.credits };
  } finally { await page.close(); }
}

async function inspect(viewport, start, url) {
  const touch = viewport.width === 390;
  const page = await browser.newPage({ viewport, hasTouch: touch });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const press = locator => touch ? locator.tap() : locator.click();
  const click = selector => press(page.locator(selector));
  const checkpoint = revision => stored(page, revision);
  const capture = name => page.screenshot({ type: 'jpeg', quality: 84, path: join(output, (touch ? 'portrait-' : 'desktop-') + name + '.jpg') });
  try {
    await openCheckpoint(page, start, url, touch);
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
    assert.match(await gearCard.innerText(), /확장 탄창 유지 · 새 부착물 보관 · 장착 시 탄창 5 → 3칸/);
    assert.ok((await gearCard.innerText()).includes('보급권 ' + gearCost + '장'));
    assert.ok((await stockCard.innerText()).includes('보급권 ' + selected.price + '장'));
    assert.match(await stockCard.innerText(), /교환할 보유 탄약 1발/);
    const revision = (await checkpoint()).revision;
    await press(stockCard.locator('[data-ammo-info]'));
    await page.locator('#ammo-inspector:visible').waitFor();
    assert.equal(await page.locator('#ammo-inspector h3').innerText(), roundName);
    await click('.ammo-dismiss');
    assert.equal((await checkpoint()).revision, revision);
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
    await capture('transactions');

    await press(buyAttachment);
    const storedGear = await checkpoint(start.revision + 1);
    assert.equal(storedGear.attachments.magazine, 'extendedMagazine');
    assert.ok(storedGear.ownedAttachments.includes('lightweightMagazine'));
    await click('.gear-receipt [data-manage]');
    await click('[data-equipment-slot="magazine"]');
    await capture('magazine-comparison');
    await click('[data-item="lightweightMagazine"]');
    const equipped = await checkpoint(start.revision + 2);
    await click('[data-close]');
    assert.equal(equipped.credits, start.credits - gearCost);
    assert.equal(equipped.revision, start.revision + 2);
    assert.equal(equipped.attachments.magazine, 'lightweightMagazine');
    assert.ok(equipped.ownedAttachments.includes('extendedMagazine'));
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
    assert.equal(await page.locator('.run-kit li').filter({ has: page.locator(`[data-ammo-info="${round}"]`) }).locator('.kit-quantity b').innerText(), expected[round] + '발');

    const stacks = Object.keys(expected).filter(id => expected[id] >= 2);
    assert.ok(stacks.length >= 2, '서로 다른 두 탄종의 복수 수량이 필요합니다.');
    const [removeId, saleId] = stacks;
    const quantity = page.locator('dialog[open] input[type=number]');
    const preview = page.locator('dialog[open] .trade-preview');
    async function quantityDialog(mode, id, count) {
      await click(`[data-open-${mode}="${id}"]`);
      assert.equal(await page.locator('dialog[open] h2').innerText(), ammo[id].name);
      const max = Number(await quantity.getAttribute('max'));
      await quantity.fill(String(max + 1));
      assert.ok(await page.locator('[data-confirm-ammo]').isDisabled());
      await quantity.fill(String(count));
      assert.ok(await page.locator('[data-confirm-ammo]').isEnabled());
      assert.ok((await preview.innerText()).includes(max + ' → ' + (max - count) + '발'));
      return max;
    }
    await quantityDialog('discard', removeId, 2);
    await click('[data-cancel]');
    assert.equal((await checkpoint()).revision, bought.revision);
    assert.deepEqual((await checkpoint()).ownedAmmo, expected);
    await quantityDialog('discard', removeId, 2);
    assert.match(await preview.innerText(), /10 \/ 12발/);
    await capture('discard');
    await click('[data-confirm-ammo]');
    const afterDiscard = await checkpoint(bought.revision + 1);
    expected[removeId] -= 2;
    if (!expected[removeId]) delete expected[removeId];
    assert.deepEqual(afterDiscard.ownedAmmo, expected);
    assert.equal(afterDiscard.credits, bought.credits);
    assert.equal(afterDiscard.log.at(-1).type, 'discard');
    assert.equal(afterDiscard.revision, bought.revision + 1);
    assert.equal(await page.locator('.offer-card select').count(), 0);

    await click('[data-shop-tab="sell"]');
    assert.equal(await page.locator('[data-open-sell="standard"]').count(), 0);
    assert.equal(await page.locator('[data-open-sell]').count(), Object.keys(expected).length);
    await capture('sale-list');
    await quantityDialog('sell', saleId, 2);
    assert.ok((await page.locator('dialog[open]').innerText()).includes('1발당 보급권 1장'));
    assert.match(await preview.innerText(), /\+2장/);
    assert.match(await preview.innerText(), /8 \/ 12발/);
    await capture('sale');
    await click('[data-confirm-ammo]');
    const sold = await checkpoint(afterDiscard.revision + 1);
    expected[saleId] -= 2;
    if (!expected[saleId]) delete expected[saleId];
    assert.deepEqual(sold.ownedAmmo, expected);
    assert.equal(sold.credits, afterDiscard.credits + 2);
    assert.equal(sold.revision, afterDiscard.revision + 1);
    assert.equal(sold.log.at(-1).type, 'sell');
    assert.equal(await page.locator('[data-credits]').innerText(), sold.credits + '장');
    await click('[data-shop-tab="buy"]');
    const secondOrder = start.offers.find(o => o.effect.kind === 'ammo' && o.id !== selected.id);
    await click(`[data-offer="${secondOrder.id}"]`);
    await checkpoint(sold.revision + 1);
    expected[secondOrder.effect.round] = (expected[secondOrder.effect.round] ?? 0) + 1;
    // 자동 스크롤이 연속 구매 버튼들을 똑같은 화면 좌표에 놓아 연타 방지가
    // 작동할 수 있다. 다른 상품을 의도적으로 고르는 손동작을 재현한다.
    const capacity = page.locator('[data-offer="capacity"]');
    if (touch) await capacity.tap({ position: { x: 16, y: 12 } });
    else await capacity.click();
    const expanded = await checkpoint(sold.revision + 2);
    assert.deepEqual(expanded.ownedAmmo, expected);
    assert.equal(expanded.capacity, start.capacity + campaign.RUN_TUNING.capacityUpgrade);
    assert.equal(expanded.credits, sold.credits - secondOrder.price - campaign.RUN_TUNING.prices.capacity);
    await page.reload();
    await click('[data-continue]');
    assert.deepEqual((await checkpoint()).ownedAmmo, expected);
    assert.equal((await checkpoint()).credits, expanded.credits);
    assert.equal((await checkpoint()).capacity, expanded.capacity);
    // 실제 다음 조우에서 줄어든 정원과 전량 재충전을 재확인한다.
    await click('[data-leave]');
    await press(page.locator('[data-enter]').first());
    await page.locator('[data-slot]').first().waitFor();
    assert.equal(await page.locator('[data-slot]').count(), 3);
    assert.equal(await page.locator('[data-slot][data-round-id=""]').count(), 3);
    assert.ok(await page.locator('[data-fire]').isDisabled());
    assert.equal(await page.locator('[data-open-discard],[data-open-sell]').count(), 0);
    for (const id of new Set([...Object.keys(expected), removeId, saleId])) {
      const count = expected[id] ?? 0;
      const item = page.locator(`[data-round="${id}"] [data-stock]`);
      if (count) assert.equal(await item.textContent(), count + '/' + count);
      else assert.equal(await item.count(), 0);
    }
    const skipped = await inspectSkip(viewport, url);
    const rewardExchange = await inspectRewardExchange(viewport, start, url);
    assert.deepEqual(errors, []);
    return { 화면: viewport.width + '×' + viewport.height, 조작: touch ? '터치' : '마우스',
      보급권: [start.credits, equipped.credits, bought.credits, afterDiscard.credits, sold.credits, expanded.credits],
      교체장비: ['확장 탄창', '경량 탄창'], 정원: [5, 3],
      교환: { 차감: oldName, 차감전후: [start.ownedAmmo[discarded], bought.ownedAmmo[discarded] ?? 0], 획득: roundName, 획득전후: [start.ownedAmmo[round] ?? 0, bought.ownedAmmo[round]] },
      폐기: { 탄종: ammo[removeId].name, 수량: 2, 취소확인: true }, 판매: { 탄종: ammo[saleId].name, 수량: 2, 보급권증가: 2 },
      휴대량: [stockSize(bought.ownedAmmo), stockSize(afterDiscard.ownedAmmo), stockSize(sold.ownedAmmo), stockSize(expanded.ownedAmmo)],
      휴대한도: [start.capacity, expanded.capacity], 빈탄창시작: true, 거래후재개: true,
      보상교환: rewardExchange, 보상건너뛰기: skipped, 콘솔오류: errors.length };
  } finally { await page.close(); }
}

try {
  const start = shopCheckpoint(seed);
  assert.ok(start, '탄창 교체 및 휴대 한도 교환을 함께 제공하는 체크포인트가 필요합니다.');
  await mkdir(output, { recursive: true });
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
  browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: process.env.BROWSER_CHANNEL || 'msedge' }), args: ['--enable-unsafe-swiftshader'] });
  const checks = [];
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    checks.push(await inspect(viewport, start, url));
  }
  const concurrent = await inspectConcurrentSales(start, url);
  await writeFile(join(output, 'transactions.json'), JSON.stringify({
    시드: seed, 지점: start.depth, 준비: '실제 캠페인 전이와 전투 판정으로 도달한 두 번째 상점', 조우승리: start.encounters,
    검증: checks, 동시판매: concurrent,
  }, null, 2) + '\n');
  console.log('장비 교체·탄약 교환·폐기·판매·확장·보상 건너뛰기·빈 탄창·저장 재개 통과', checks.map(r => r.화면));
} finally {
  await browser?.close();
  await server.close();
}
