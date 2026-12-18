import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
const { capacityWitness } = await server.ssrLoadModule('/src/run/fixtures/capacityWitness.ts');
const { RUN_SAVE_KEY, readRun } = await server.ssrLoadModule('/src/run/save.ts');
const { offersScreen, kit } = await server.ssrLoadModule('/src/run/RunScreens.ts');
const witness = capacityWitness();
const purchased = capacityWitness(true);
const output = process.env.CAPACITY_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-capacity');
const expectedBuild = process.env.CAPACITY_BUILD || 'BUILD LOCAL';
let browser;

async function inspect(viewport, url) {
  const touch = viewport.width < 500;
  const prefix = touch ? 'mobile' : 'desktop';
  const context = await browser.newContext({ viewport, isMobile: touch, hasTouch: touch, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const loc = selector => page.locator(selector);
  const press = selector => touch ? loc(selector).tap() : loc(selector).click();
  const screenshot = name => page.screenshot({ path: join(output, `${prefix}-${name}.png`) });
  async function stored(revision) {
    if (revision !== undefined) await page.waitForFunction(({ key, revision }) => JSON.parse(localStorage.getItem(key))?.revision === revision,
      { key: RUN_SAVE_KEY, revision });
    return page.evaluate(key => JSON.parse(localStorage.getItem(key)), RUN_SAVE_KEY);
  }
  async function resume(phase) {
    await press('[data-continue]');
    await loc(`main[data-run-phase="${phase}"]`).waitFor();
    assert.equal(await loc('.build-id').innerText(), expectedBuild);
  }
  async function restore(run) {
    assert.deepEqual(readRun({ getItem: () => JSON.stringify(run) }, true), run);
    await page.evaluate(({ key, run }) => localStorage.setItem(key, JSON.stringify(run)), { key: RUN_SAVE_KEY, run });
    await page.reload();
    await resume(run.phase);
  }
  async function bounds(selectors) {
    const clipped = await page.locator(selectors).evaluateAll(nodes => nodes.filter(node => {
      const rect = node.getBoundingClientRect();
      return rect.width > 0 && (node.scrollWidth > node.clientWidth + 2 || rect.left < -2 || rect.right > globalThis.innerWidth + 2);
    }).map(node => node.textContent.trim()));
    assert.deepEqual(clipped, [], '가로 영역 밖으로 넘친 텍스트');
  }
  async function openExpansion() {
    await press('[data-expand-capacity]');
    await loc('dialog[open] [data-confirm-capacity]').waitFor();
    assert.ok(await loc('dialog[open] input').isHidden());
    await bounds('dialog[open], dialog[open] dd');
  }
  async function confirm(previous, double = false) {
    if (double) {
      // 실제 터치/클릭으로 확정하고 닫힌 폼에 같은 제출을 한 번 더 보낸다.
      await press('[data-confirm-capacity]');
      await page.evaluate(() => globalThis.document.querySelector('.ammo-transaction form').requestSubmit());
    } else if (touch) await press('[data-confirm-capacity]');
    else { await loc('[data-confirm-capacity]').focus(); await page.keyboard.press('Enter'); }
    const next = await stored(previous.revision + 1);
    assert.equal(next.revision, previous.revision + 1);
    assert.equal(next.capacity, previous.capacity + 3);
    assert.equal(next.credits, previous.credits - 2);
    assert.deepEqual(next.ownedAmmo, previous.ownedAmmo);
    assert.deepEqual(next.offers, previous.offers);
    assert.equal(next.log.filter(a => a.type === 'expandCapacity').length, previous.log.filter(a => a.type === 'expandCapacity').length + 1);
    await loc('[data-carry-count]').filter({ hasText: `12/${next.capacity}발` }).waitFor();
    return next;
  }
  try {
    await page.goto(url);
    await restore(witness.firstShop);
    assert.equal(await loc('[data-expand-capacity]').count(), 1);
    await restore(witness.preBossShop);
    assert.equal(await loc('[data-carry-count]').innerText(), '12/12발');
    assert.equal(await loc('[data-capacity-preview]').innerText(), '한도 12 → 15발');
    assert.match(await loc('.capacity-service p').innerText(), /보급권 2장 · 구매 후 0장/);
    await bounds('.capacity-service, .capacity-service p, .shop-toolbar > span, .run-kit summary');
    await screenshot('full');
    await press('[data-offer-kind="ammo"] [data-offer]:enabled >> nth=0');
    const pending = await stored(witness.preBossShop.revision + 1);
    assert.ok(pending.pending);
    assert.ok(await loc('[data-expand-capacity]').isDisabled());
    assert.equal(await loc('[data-expand-capacity]').innerText(), '교환 진행 중');
    await press('[data-cancel-exchange]');
    const canceled = await stored(pending.revision + 1);
    assert.equal(canceled.pending, null);
    await openExpansion();
    await screenshot('confirmation');
    assert.match(await loc('dialog[open] .trade-preview').innerText(), /12\/12발 → 12\/15발/);
    await press('dialog[open] [data-cancel]');
    assert.equal((await stored()).revision, canceled.revision);
    await openExpansion();
    const expanded = await confirm(canceled, true);
    assert.ok(await loc('[data-expand-capacity]').isDisabled());
    assert.equal(await loc('[data-expand-capacity]').innerText(), '보급권 부족');
    await screenshot('expanded-low-balance');
    await page.reload();
    await resume('shop');
    assert.equal(await loc('[data-carry-count]').innerText(), '12/15발');
    assert.equal((await stored()).capacity, 15);
    await restore(purchased.result);
    assert.equal(await loc('[data-capacity-payout]').innerText(), '특수탄 소지 한도 +3 · 15 → 18발');
    await bounds('.capacity-payout, .run-kit summary');
    await screenshot('boss-result');
    await press('[data-results]');
    const bossShop = await stored(purchased.result.revision + 1);
    await openExpansion();
    const nextLimit = await confirm(bossShop);
    assert.equal(nextLimit.capacity, 21);
    assert.equal(nextLimit.credits, 2);
    await screenshot('boss-shop');
    await press('[data-advance]');
    const floorTwo = await stored(nextLimit.revision + 1);
    await loc('main[data-run-phase="entry"]').waitFor();
    assert.equal(floorTwo.depth, 9);
    assert.equal(floorTwo.capacity, 21);
    assert.match(await loc('.run-kit summary').innerText(), /12\/21발/);
    await loc('.run-kit summary').scrollIntoViewIfNeeded();
    await screenshot('floor-two');
    await page.reload();
    await resume('entry');
    assert.match(await loc('.run-kit summary').innerText(), /12\/21발/);
    await restore(witness.result);
    await press('[data-results]');
    const unexpandedShop = await stored(witness.result.revision + 1);
    await openExpansion();
    const once = await confirm(unexpandedShop);
    await press('[data-shop-tab="sell"]');
    await openExpansion();
    const twice = await confirm(once);
    assert.equal(twice.capacity, 21);
    assert.equal(twice.credits, 2);
    // 큰 값의 시각적 경계만 확인한다. 실제 저장된 원장은 위의 정상 거래 기록을 유지한다.
    const large = { ...twice, capacity: 12345 };
    await page.evaluate(({ content, inventory }) => {
      globalThis.document.querySelector('.run-content').innerHTML = content;
      globalThis.document.querySelector('.kit-dock').innerHTML = inventory;
    }, { content: offersScreen(large), inventory: kit(large) });
    await bounds('.capacity-service, .capacity-service p, .shop-toolbar > span, .run-kit summary');
    assert.equal(await loc('[data-carry-count]').innerText(), '12/12345발');
    await screenshot('large-layout');
    assert.equal((await stored()).capacity, 21);
    assert.deepEqual(errors, []);
    return { 화면: `${viewport.width}×${viewport.height}`, 조작: touch ? '터치' : '클릭·키보드',
      보스전한도: [12, expanded.capacity], 보스정산: purchased.result.capacity, 보스상점: nextLimit.capacity,
      보급권: [canceled.credits, expanded.credits, bossShop.credits, nextLimit.credits], 다음층: floorTwo.depth,
      취소: true, 교환대기: true, 중복제출: true, 이어하기: true, 반복구매: true, 큰수치렌더링: large.capacity, 화면오류: errors.length };
  } finally { await context.close(); }
}

try {
  await mkdir(output, { recursive: true });
  await server.listen();
  const url = process.env.CAPACITY_URL || `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
  const checks = [];
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) checks.push(await inspect(viewport, url));
  await writeFile(join(output, 'capacity.json'), JSON.stringify({ 빌드: expectedBuild, 시드: witness.result.seed, 확인: checks }, null, 2) + '\n');
  console.log(JSON.stringify(checks, null, 2));
} finally {
  await browser?.close();
  await server.close();
}
