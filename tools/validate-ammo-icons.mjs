/* global document, innerWidth, innerHeight */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const output = process.env.AMMO_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-ammo-icons');
await mkdir(output, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const url = process.env.AMMO_VALIDATION_URL || `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
const campaign = await server.ssrLoadModule('/src/run/campaign.ts');
const { RUN_SAVE_KEY } = await server.ssrLoadModule('/src/run/save.ts');
const { ammo } = await server.ssrLoadModule('/src/prototype/rules.ts');
const { labTestSetup } = await server.ssrLoadModule('/src/prototype/labTestSetup.ts');

function checkpoints() {
  let run = campaign.createRun('창고-검증-78');

  let reward;
  let battle;
  while (run.phase === 'route') {
    const nodes = run.route[run.depth];
    const shop = nodes.find(node => node.kind === 'shop' && node.ammo.length && run.credits >= 4);
    if (shop && reward) return { reward, battle, shop: campaign.enterNode(run, shop.id) };
    run = campaign.enterNode(run, (nodes.find(node => node.kind === 'normal') ?? nodes[0]).id);
    if (run.phase === 'combat') {
      battle ??= run;
      run = campaign.finishFight(run, run.currentId, { hp: run.hp, turns: 2, shots: 8, hits: 8 });
      reward ??= run;
    }
    run = campaign.leaveNode(run, run.currentId);
  }
  throw new Error('상점 검증용 작전을 찾을 수 없습니다.');
}

async function openLab(page, magazine, hp = 500) {
  await page.goto(url + '?lab=1');
  await page.locator('[data-nav="editor"]').click();
  const fixture = labTestSetup({
    magazine: magazine.length ? magazine : Array(4).fill('standard'), hp, attachments: {},
    ownedAmmo: Object.fromEntries(Object.keys(ammo).filter(id => id !== 'standard').map(id => [id, 5])),
  });
  await page.locator('[data-import]').setInputFiles({
    name: 'setup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)),
  });
  await page.locator('.editor-message').filter({ hasText: '가져왔습니다' }).waitFor();
  await page.locator('[data-start-custom]').click();
  await page.locator('main[data-phase="planning"]').waitFor();
  if (!magazine.length) {
    for (const key of ['1', '2', '3', '4']) await page.keyboard.press(key);
    await page.locator('[data-slot="0"]').click();
  }
}

async function audit(page, selector) {
  const bad = await page.locator(selector).evaluateAll(elements => elements
    .filter(e => e.getClientRects().length && e.scrollWidth > e.clientWidth + 1)
    .map(e => e.textContent.trim()));
  assert.deepEqual(bad, []);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
}

async function shape(scope, id) {
  return scope.locator(`svg[data-combat-icon="${id}"]`).first().innerHTML();
}

async function hold(page, cdp, locator, verify, scroll = false) {
  await locator.scrollIntoViewIfNeeded();
  const { x, y, width, height } = await locator.boundingBox();
  const point = { x: x + width / 2, y: y + height / 2 };
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  if (scroll) {
    for (const dy of [18, 36, 54]) {
      await page.waitForTimeout(45);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x, y: point.y - dy }] });
    }
    await page.waitForTimeout(580);
  }
  try { await verify(); }
  finally { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
}

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}),
  args: ['--enable-unsafe-swiftshader'],
});
const tipSelector = '#ammo-stat-tooltip';
let damageShape;
try {
  for (const [name, width, height] of [['desktop', 1440, 900], ['portrait', 390, 844], ['narrow', 360, 640]]) {
    const touch = name !== 'desktop';
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
    page.setDefaultTimeout(9000);
    const cdp = touch ? await page.context().newCDPSession(page) : null;
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const loc = selector => page.locator(selector);
    const tip = loc(tipSelector);
    const tap = selector => touch ? loc(selector).tap() : loc(selector).click();
    const capture = state => page.screenshot({ timeout: 30000, path: join(output, `${name}-${state}.png`) });
    const slots = () => loc('[data-slot]').evaluateAll(elements => elements.map(e => e.dataset.roundId));
    await openLab(page, []);
    await loc('.lab-planner').evaluate(e => e.scrollIntoView({ block: 'start' }));
    assert.ok((await slots()).every(r => r === ''));
    await capture('empty');
    const cards = loc('.lab-choices [data-round]');
    assert.equal(await cards.count(), Object.keys(ammo).length);
    assert.equal(await loc('[data-round="standard"] [data-stock]').textContent(), '∞');
    assert.match(await loc('[data-round="standard"]').ariaSnapshot(), /현재 탄약 무제한/);
    assert.equal(await loc('[data-round="copy"] [data-ammo-stat="damage"]').count(), 0);
    assert.equal(await loc('[data-round="split_round"] [data-ammo-stat="damage"] b').textContent(), '3×3');
    assert.equal(await loc('[data-round="wedge_round"] [data-ammo-stat="damage"] b').textContent(), '2→8');
    assert.equal(await loc('[data-round="residual"] [data-ammo-stat="consumption"] b').textContent(), '25%');
    assert.equal(await loc('.lab-choices button button').count(), 0);
    const icons = await cards.locator('.combat-icon').evaluateAll(elements => elements.map(e => ({
      name: e.dataset.combatIcon, width: e.getBoundingClientRect().width, stroke: e.getAttribute('stroke'),
    })));
    assert.ok(icons.every(icon => icon.width === 17 && icon.stroke === 'currentColor'));
    assert.equal(new Set(icons.map(icon => icon.name)).size, 20);
    for (const key of ['base', 'heat', 'category']) {
      await tap('#ammo-sort-' + key);
      assert.equal(await cards.count(), Object.keys(ammo).length);
      await audit(page, '.lab-choices button, .ammo-stats-row, .lab-slots button, .lab-planner');
    }
    for (const [id, label] of [['standard', 'basic'], ['execution', 'conditions'], ['wounding_round', 'status-rounds'], ['dispersal', 'explosion']]) {
      await loc(`[data-round="${id}"]`).evaluate(e => {
        e.closest('.lab-choices').scrollTop = e.offsetTop - e.closest('.lab-choices').offsetTop - 8;
      });
      await capture('icons-' + label);
    }

    const execution = loc('[data-round="execution"]');
    const saved = await slots();
    if (touch) {
      await hold(page, cdp, execution, () => tip.getByText(/남은 체력이 30% 이하/).waitFor());
      assert.deepEqual(await slots(), saved);
      await tip.waitFor();
      await capture('tooltip');
      await tap('[data-clear]');
      await tip.waitFor({ state: 'hidden' });
      await hold(page, cdp, execution, () => tip.waitFor({ state: 'hidden' }), true);
      assert.deepEqual(await slots(), saved);
      await execution.tap();
      assert.equal((await slots())[0], 'execution');
      await tip.waitFor({ state: 'hidden' });
    } else {
      const stat = execution.locator('[data-ammo-stat=execution]');
      await stat.hover();
      await tip.getByText(/남은 체력이 30% 이하/).waitFor();
      assert.equal(await tip.locator(':scope > span').count(), 1);
      assert.equal(await tip.evaluate(e => {
        const r = e.getBoundingClientRect();
        return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
      }), true);
      await capture('tooltip');
      await tip.hover();
      await tip.waitFor();
      await page.keyboard.press('Escape');
      await tip.waitFor({ state: 'hidden' });
      await page.mouse.move(1, 1);
      await loc('#ammo-sort-category').focus();
      await page.keyboard.press('Tab');
      await tip.getByText('현재 탄약 무제한').waitFor();
      assert.equal(await loc('[data-round="standard"]').getAttribute('aria-describedby'), 'ammo-stat-tooltip');
      await page.keyboard.press('Tab');
      await tip.getByText('발열 +3').waitFor();
      await page.keyboard.press('Escape');
      await tip.waitFor({ state: 'hidden' });
      await execution.click();
      assert.equal((await slots())[0], 'execution');
    }

    const shared = Object.fromEntries(await Promise.all(['damage', 'heat', 'wound', 'vulnerability', 'explosive', 'stock'].map(async id =>
      [id, await shape(loc('.lab-choices'), id)])));
    assert.equal(await shape(loc('.lab-heat'), 'heat'), shared.heat);
    assert.equal(await shape(loc('.lab-slots'), 'damage'), shared.damage);
    damageShape = shared.damage;

    await openLab(page, ['vulnerability', 'wounding_round', 'dispersal', 'wedge_round']);
    await loc('.lab-slots').scrollIntoViewIfNeeded();
    await audit(page, '.lab-slots button, .lab-planner');
    await capture('loaded');
    await tap('[data-fire]');
    for (const id of ['wound', 'vulnerability', 'explosive']) {
      await loc(`.lab-targets [data-combat-icon="${id}"]`).waitFor();
      assert.equal(await shape(loc('.lab-targets'), id), shared[id]);
    }
    await loc('.lab-targets').scrollIntoViewIfNeeded();
    await audit(page, '.lab-targets .target-card, .lab-target-statuses');
    await capture('statuses');

    await openLab(page, ['reinforced', 'stickyCharge', 'wedge_round', 'convergence_round'], 10);
    await loc('.lab-slots').scrollIntoViewIfNeeded();
    assert.equal(await loc('.lab-slots button').filter({ hasText: '미발사 예상' }).count(), 3);
    await audit(page, '.lab-slots button, .lab-planner');
    await capture('unfired');
    await openLab(page, ['reinforced', 'overheat_round', 'follow_up', 'copy']);
    const followUp = loc('[data-round="follow_up"] [data-ammo-stat="followUp"]');
    const slot = loc('[data-slot="2"]');
    const grip = loc('[data-equipment="grip"]');
    assert.equal(await followUp.locator('b').textContent(), '50%');
    await tap('.lab-equipment summary');
    await grip.selectOption('ergonomicGrip');
    assert.equal(await followUp.locator('b').textContent(), '65%');
    if (touch) {
      await hold(page, cdp, slot, async () => {
        await tip.getByText(/보정 직접 피해 중 65% 추가/).waitFor();
        await tip.getByText(/발열 \+10/).waitFor();
      });
      await tip.waitFor();
    } else {
      await slot.hover();
      await tip.getByText(/보정 직접 피해 중 65% 추가/).waitFor();
      await tip.getByText(/발열 \+10/).waitFor();
    }
    await audit(page, '.lab-slots button, .lab-planner, #ammo-stat-tooltip');
    await capture('effective-tooltip');
    await grip.selectOption('');
    assert.equal(await followUp.locator('b').textContent(), '50%');

    assert.deepEqual(errors, []);
    console.log(`${name} ${width}×${height} · 탄약, 입력, 탄창, 표적 상태 통과`);
    await page.context().close();
  }

  const saves = checkpoints();
  for (const [screen, state] of Object.entries(saves)) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    page.setDefaultTimeout(9000);
    const cdp = await page.context().newCDPSession(page);
    const loc = selector => page.locator(selector);
    const tip = loc(tipSelector);
    await page.addInitScript(({ key, save }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
    }, { key: RUN_SAVE_KEY, save: state });
    await page.goto(url);
    await loc('[data-continue]').tap();
    const group = loc({ battle: '.lab-choices button', reward: '.offer-card[data-offer-kind="ammo"]',
      shop: '.offer-card[data-offer-kind="ammo"]' }[screen]);
    const card = group.filter({has:loc('[data-combat-icon="damage"]')}).first();
    await card.locator('[data-combat-icon="damage"]').waitFor();
    assert.equal(await shape(card, 'damage'), damageShape);
    await audit(page, '.offer-card, .lab-choices button, .ammo-stats-row');
    await card.scrollIntoViewIfNeeded();
    await page.screenshot({ timeout: 30000, path: join(output, `campaign-${screen}.png`) });
    if (screen === 'shop') {
      const buy = card.locator('[data-offer]');
      assert.equal(await buy.isEnabled(), true);
      await hold(page, cdp, buy, () => tip.getByText(/기본 피해/).waitFor());
      assert.equal(await loc('[data-inventory-revision]').first().getAttribute('data-inventory-revision'), String(state.revision));
      await loc('[data-shop-tab="sell"]').tap();
      const sell = loc('[data-open-sell]').first();
      const saleCard = sell.locator('xpath=ancestor::li');
      const saleDamage = await shape(saleCard, 'damage');
      await hold(page, cdp, sell, () => tip.waitFor());
      const dialog = loc('[aria-labelledby="ammo-transaction-title"]');
      assert.equal(await dialog.isVisible(), false);
      await sell.tap();
      await dialog.waitFor();
      assert.equal(await shape(dialog, 'damage'), saleDamage);
      assert.equal(await dialog.locator('.trade-preview svg[data-combat-icon="stock"]').count(), 1);
      await hold(page, cdp, dialog.locator('[data-confirm-ammo]'), () => dialog.locator(tipSelector).waitFor());
      assert.equal(await dialog.isVisible(), true);
      await page.screenshot({ timeout: 30000, path: join(output, 'campaign-transaction.png') });
      await dialog.locator('[data-cancel]').tap();
      await loc('.run-kit summary').tap();
      const discard = loc('[data-open-discard]').first();
      await hold(page, cdp, discard, () => tip.waitFor());
      assert.equal(await dialog.isVisible(), false);
      await discard.tap();
      await dialog.waitFor();
      assert.equal(await shape(dialog, 'damage'), saleDamage);
    }
    console.log(`탈출 작전 · ${screen} 통과`);
    await page.context().close();
  }
  console.log(`탄약 SVG와 입력·반응형 화면 검증 완료 · ${output}`);
} finally {
  await browser.close();
  await server.close();
}
