import { preview, createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import { loadGame } from './playtest-linear-run.mjs';
import { playStep } from './playtest-endless.mjs';

const output = process.argv[2] ?? 'endless.local';
mkdirSync(output, { recursive: true });
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');

// 프로덕션 빌드 밖에서 정상적인 거래·승리·사망 원장을 만든다. 브라우저에서 이어할 때 다시 검증된다.
async function checkpoints() {
  const ts = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
  try {
    const g = await loadGame(ts);
    // 16전 경로는 기존 v14 작전으로 복원하고 새 작전의 강화와 처치 연쇄는 별도로 확인한다.
    let current = g.createRun('무한-46');
    for (let i = 0; i < 2; i++) current = playStep(g, current).next;
    const currentShop = playStep(g, current).before;
    const trace = [];
    let entry = g.createRun('무한-46', undefined, undefined, undefined, 14);
    for (let i = 0; i < 16; i++) {
      const turn = playStep(g, entry);
      trace.push({ ...turn, entry });
      entry = turn.next;
    }
    const shop = trace[7].before;
    const purchased = g.takeOffer(shop, shop.offers[2].id, shop.revision);
    const withStorage = playStep(g, g.advanceRun(purchased, purchased.revision)).shop;
    assert.ok(withStorage.ownedAttachments.includes('matchBarrel'));
    const encounter = g.currentEncounter(entry);
    const weak = g.enterEncounter(entry, encounter.id, 0, entry.revision);
    const kit = g.combatLoadout(weak);
    const inputs = [];
    let state = g.startLabEncounter(encounter.stage, weak.ownedAmmo, undefined, weak.hp, [], g.runEra(weak), kit);
    while (state.phase === 'planning') {
      const magazine = ['standard'];
      inputs.push({ targetId: state.targetId, magazine });
      state = [...g.resolveLabVolley(state, magazine, kit, g.runEra(weak))].at(-1).state;
    }
    const death = g.finishFight(weak, encounter.id, inputs, weak.revision);
    assert.equal(death.phase, 'death');
    // 대량 보유·긴 지명·큰 단계는 화면만 확인한다. 실제 진행 원장이나 저장소에 쓰지 않는다.
    const { ATTACHMENT_ORDER, canUpgrade } = await ts.ssrLoadModule('/src/data/attachmentDefinitions.ts');
    const { statusStrip, offersScreen, kit: showKit } = await ts.ssrLoadModule('/src/run/RunScreens.ts');
    const fixture = { ...shop, depth: 8_000_000, credits: 123456, schedule: g.generateFloor('화면', 1_000_000),
      ownedAttachments: ATTACHMENT_ORDER, attachmentLevels: Object.fromEntries(ATTACHMENT_ORDER.filter(canUpgrade).map(id => [id, 1234])),
      attachments: { ...shop.attachments, muzzle: 'linearCompensator', optic: 'pistolScope', rail: 'highPowerLaserSight', grip: 'lastRoundGrip' } };
    const deep = { hud: statusStrip(fixture), shop: offersScreen(fixture, 'upgrade', 'highPowerLaserSight'), kit: showKit(fixture) };
    return { trace, currentShop, withStorage, death, key: g.RUN_SAVE_KEY, deep };
  } finally { await ts.close(); }
}

const { trace, currentShop, withStorage, death, key, deep } = await checkpoints();
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });

async function inspect(width, height) {
  const mobile = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const el = s => page.locator(s);
  const click = s => mobile ? el(s).tap() : el(s).click();
  const phase = p => el('main[data-run-phase="' + p + '"]').waitFor();
  async function snap(name, selector) {
    if (selector) await el(selector).evaluate(e => e.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(240);
    const bounds = await el('main,.lab-slots button,.lab-slots button>b,.lab-planner,.slot-value,.ammo-stat-tooltip,.gear-receipt,' +
      '.upgrade-panel,.shop-tabs,.run-panel,.run-content,.operation-status,.lab-level,.equipment-slots,.offer-card,.kit-grid,.kit-grid li,.editor-stock label')
      .evaluateAll(items => items.filter(e => e.offsetWidth && (e.scrollWidth > e.clientWidth + 2 || e.getBoundingClientRect().right > globalThis.innerWidth + 1))
        .map(e => [e.className, e.scrollWidth, e.clientWidth, e.innerText.slice(0, 50)]));
    await page.screenshot({ path: output + '/' + width + '-' + name + '.jpg', quality: 92 });
    console.log(width, name);
    assert.deepEqual(bounds, []);
  }
  async function restore(run) {
    await page.evaluate(({ key, run }) => localStorage.setItem(key, JSON.stringify(run)), { key, run });
    await page.reload();
    if (run.phase !== 'death') await click('[data-continue]');
    await phase(run.phase);
  }
  async function lab(hp, chain = false) {
    await page.goto(url + '?lab=1');
    await click('[data-nav="editor"]');
    const setup = { version: 1, stage: { version: 1, id: 'test', name: '배치 시험', purpose: '', seed: 0,
      arena: { halfWidth: 8, depth: 16, neighborRadius: 3 },
      enemies: [{ id: 'e1', order: 1, archetype: 'remnant', hp, position: { x: 0, z: 9 } }] },
      build: { version: 1, id: 'test', name: '배치 시험', purpose: '', weapon: 'p220',
        ownedAmmo: { reinforced: 3, split_round: 4, lead_round: 2, finisher: 2, wounding_round: 2, transmute_round: 2,
          vulnerability: 2, serrated_round: 2, dispersal: 2, copy: 3, vent_round: 2 },
        magazine: ['wounding_round', 'transmute_round', 'split_round', 'reinforced', 'serrated_round', 'finisher'],
        attachments: { barrel: 'matchBarrel', muzzle: 'muzzleBrake', magazine: 'openingExtendedMagazine', optic: 'pistolScope',
          grip: 'heavyGrip', rail: 'highIntensityFlashlight', levels: { heavyGrip: 123, pistolScope: 11, matchBarrel: 5 } } } };
    if (chain) {
      setup.stage.enemies = [6, 12, 200].map((value, i) => ({ id: 'e' + i, order: i + 1,
        archetype: 'remnant', hp: value, position: { x: (i - 1) * 2, z: 8 } }));
      setup.build.attachments = { barrel: 'lightweightBarrel', grip: 'texturedGrip' };
      setup.build.ownedAmmo.insulate_round = 1;
      setup.build.magazine = ['standard', 'insulate_round', 'standard', 'standard'];
    }
    await el('[data-import]').setInputFiles({ name: 'test.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(setup)) });
    await el('.editor-message').filter({ hasText: '가져왔습니다' }).waitFor();
    await click('.editor-build summary');
    await snap('editor', '.editor-equipment');
    await click('[data-start-custom]');
    await el('main[data-phase="planning"]').waitFor();
  }
  try {
    await page.goto(url);
    await click('[data-new]');
    await click('[data-confirm-new]');
    await phase('entry');
    await snap('entry');
    await restore(currentShop);
    await click('[data-shop-tab="upgrade"]');
    assert.match(await el('.upgrade-panel').innerText(), /첫 타격 피해 \+6 → \+9/);
    await snap('chain-upgrade', '.upgrade-panel');
    await click('[data-upgrade]');
    await el('[data-upgrade]:disabled').waitFor();
    assert.match(await el('.upgrade-panel').innerText(), /첫 타격 피해 \+9/);
    await restore(trace[0].shop);
    await click('[data-shop-tab="upgrade"]');
    await snap('empty');
    await restore(trace[0].after);
    await click('[data-shop-tab="upgrade"]');
    await snap('poor');
    await restore(withStorage);
    await click('.kit-dock [data-manage]');
    await snap('management');
    await click('[data-preview-upgrade="matchBarrel"]');
    assert.equal(await el('[data-upgrade-choice]').inputValue(), 'matchBarrel');
    await snap('stored');
    await click('[data-upgrade]');
    await el('[data-upgrade]:disabled').waitFor();
    await click('.kit-dock [data-manage]');
    assert.equal(await el('[data-item="lightweightBarrel"]').innerText(), '해제');
    await snap('afterStore');
    await click('.run-equipment [data-close]');
    await page.evaluate(view => {
      const { document } = globalThis;
      document.querySelector('.run-hud').innerHTML = view.hud;
      document.querySelector('.run-content').innerHTML = view.shop;
      document.querySelector('.kit-dock').innerHTML = view.kit;
      document.querySelector('main').scrollTop = 0;
    }, deep);
    assert.equal(await el('[data-upgrade-choice] option').count(), 23);
    await snap('deep');
    await click('.run-kit summary');
    await snap('kit', '.kit-grid section:last-child');
    await restore(trace[7].entry);
    await snap('boss');
    await restore(trace[7].result);
    await snap('clear');
    await click('[data-results]');
    await phase('shop');
    await snap('shop');
    await click('[data-shop-tab="upgrade"]');
    await snap('upgrade');
    const before = await el('[data-credits]').innerText();
    await click('.trade-navigation [data-close-upgrade]');
    await click('[data-shop-tab="upgrade"]');
    assert.equal(await el('[data-credits]').innerText(), before);
    await click('[data-upgrade]');
    await el('[data-upgrade]:disabled').waitFor();
    await snap('used');
    await click('[data-shop-tab="buy"]');
    await click('[data-reroll]');
    await click('[data-shop-tab="upgrade"]');
    assert.ok(await el('[data-upgrade]').isDisabled());
    await click('[data-advance]');
    await phase('entry');
    await snap('second');
    await click('[data-enter]');
    await phase('combat');
    await snap('sixempty', '.lab-slots');
    await click('[data-recipe="0"]');
    await snap('six', '.lab-slots');
    await click('[data-fire]');
    await el('.run-content[data-phase="planning"] [data-slot="3"]').waitFor();
    assert.equal(await el('[data-slot]').count(), 4);
    await snap('four', '.lab-slots');
    await restore(trace[15].result);
    await click('[data-results]');
    await phase('shop');
    await click('[data-advance]');
    await phase('entry');
    await snap('third');
    await restore(death);
    await snap('death');
    await click('.mission-summary summary');
    await snap('record', '.mission-summary');
    await lab(6, true);
    const recipients = () => el('[data-slot]:has([data-chain="preview"])').evaluateAll(slots => slots.map(s => s.dataset.slot));
    assert.deepEqual(await recipients(), ['2', '3']);
    await snap('chain', '.lab-slots');
    if (mobile) await click('[data-slot="2"]');
    else await el('[data-slot="2"]').hover();
    await el('.ammo-stat-tooltip').filter({ hasText: '경량 총열' }).waitFor();
    await snap('chain-tip');
    await page.keyboard.press('Escape');
    await click('[data-slot="0"]');
    await page.keyboard.press('Escape');
    await click('[data-clear]');
    assert.deepEqual(await recipients(), ['3']);
    await click('[data-slot="2"]');
    await page.keyboard.press('Escape');
    await click('[data-clear]');
    assert.deepEqual(await recipients(), []);
    await snap('chain-none', '.lab-slots');
    await click('[data-retry]');
    assert.deepEqual(await recipients(), ['2', '3']);
    await click('[data-fire]');
    await el('main[data-phase="planning"]').waitFor();
    assert.deepEqual(await recipients(), []);
    assert.equal(await el('[data-log]').getByText('경량 총열 +6 적용', { exact: false }).count(), 2);
    await lab(3000);
    await snap('full', '.lab-slots');
    if (mobile) await click('[data-slot="3"]');
    else await el('[data-slot="3"]').hover();
    await el('.ammo-stat-tooltip').filter({ hasText: '중량 그립' }).waitFor();
    await snap('tip');
    await page.keyboard.press('Escape');
    await click('.lab-equipment summary');
    await snap('levels', '.lab-equipment');
    const grade = el('.lab-equipment [aria-label="손잡이 강화 단계"]');
    await grade.fill('5');
    await grade.press('Tab');
    await snap('five', '.lab-slots');
    await click('[data-slot="1"]');
    await click('[data-clear]');
    await snap('gap', '.lab-slots');
    await lab(2);
    await snap('skip', '.lab-slots');
    await click('[data-fire]');
    await el('main[data-phase="victory"]').waitFor();
    await snap('victory');
    assert.deepEqual(errors, []);
  } catch (error) {
    await page.screenshot({ path: output + '/' + width + '-error.jpg' });
    throw error;
  } finally { await page.close(); }
}
try {
  await inspect(1440, 900);
  await inspect(390, 844);
} finally { await browser.close(); server.httpServer.close(); }
