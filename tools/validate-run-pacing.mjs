/* global document, localStorage */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const output = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-run-pacing');
await mkdir(output, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const c = await server.ssrLoadModule('/src/run/campaign.ts');
const { RUN_SAVE_KEY: key } = await server.ssrLoadModule('/src/run/save.ts');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });

const pass = (entry, hp) => c.leaveNode(entry.phase === 'combat'
  ? c.finishFight(entry, entry.currentId, { hp: Math.min(entry.hp, hp), turns: 2, shots: 7, hits: 6 }) : entry, entry.currentId);
const entries = run => run.route[run.depth].map(n => c.enterNode(run, n.id));
const preferred = options => options.find(s => c.currentNode(s).kind === 'normal') ?? options[0];

function findRecovered(initial) {
  let run = initial;
  while (run.depth < 17) {
    const options = entries(run);
    const followUp = options.find(s => s.activeEvent === 'recoveredSurvivor');
    if (followUp) return followUp;
    run = pass(preferred(options), run.hp);
  }
}

function checkpoints() {
  const cases = {};
  for (let i = 0; i < 150 && Object.keys(cases).length < 9; i++) {
    const hp = i % 2 ? 40 : 96;
    let run = c.createRun('화면진행-' + i);
    while (run.depth < 17) {
      const options = entries(run);
      for (const entry of options) {
        if (entry.phase === 'shop' && entry.credits >= 4) {
          assert.equal(entry.offers.length, 6);
          cases.shop ??= entry;
          cases.facility ??= run;
        }
        if (entry.phase === 'medical' && entry.credits > 0 && entry.hp === 96) cases.medical ??= entry;
        if (entry.phase === 'medical' && entry.credits === 0 && entry.hp < 100) cases.poorClinic ??= entry;
        if (entry.activeEvent === 'medkit') {
          cases.medkit ??= entry;
          const held = c.takeOffer(entry, entry.currentId, 'mysteriousInjector');
          const result = c.useMysteriousInjector(held);
          if (result.hp !== held.hp) cases.injector ??= held;
        }
        if (entry.activeEvent === 'collapse') {
          const searched = c.takeOffer(entry, entry.currentId, 'search-advanced');
          if (searched.phase === 'death') cases.lethalSearch ??= entry;
          if (searched.phase === 'route' && searched.log.at(-1).item && entry.hp > 45) cases.collapse ??= entry;
        }
        if (entry.activeEvent === 'survivor' && !cases.survivor) {
          const ammo = c.selectMaterials(entry, entry.currentId, { rounds: ['reinforced'], item: null });
          const helped = c.takeOffer(ammo, ammo.currentId, 'donate');
          if (findRecovered(helped)) cases.survivor = entry;
        }
      }
      if (i % 5 === 1) {
        const collapse = options.find(s => s.activeEvent === 'collapse');
        if (collapse && run.hp === 100) {
          run = c.takeOffer(collapse, collapse.currentId, 'search-common');
          continue;
        }
      }
      const option = i % 5 === 1 ? options.find(s => s.phase !== 'combat') ?? options[0] : preferred(options);
      run = pass(option, hp);
    }
  }
  assert.deepEqual(Object.keys(cases).sort(), ['collapse', 'facility', 'injector', 'lethalSearch', 'medical', 'medkit', 'poorClinic', 'shop', 'survivor']);
  return cases;
}

try {
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  const cases = checkpoints();
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const touch = viewport.width === 390;
    const page = await browser.newPage({ viewport, hasTouch: touch });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const loc = selector => page.locator(selector);
    const press = selector => touch ? loc(selector).tap() : loc(selector).click();
    const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    const settled = revision => page.waitForFunction(({ key, revision }) =>
      JSON.parse(localStorage.getItem(key)).revision >= revision, { key, revision });
    const restore = async run => {
      await page.evaluate(({ key, run }) => localStorage.setItem(key, JSON.stringify(run)), { key, run });
      await page.reload();
      await press('[data-continue]');
    };
    const capture = async name => {
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('main,.fork-card,.offer-card,.material-picker,dialog[open]')]
        .some(el => el.scrollWidth > el.clientWidth + 1)), false, name);
      await page.screenshot({ path: join(output, viewport.width + '-' + name + '.png') });
    };

    await page.goto(url);
    await restore(cases.facility);
    assert.equal(await loc('.fork-card:not([data-kind=unknown])').count(), 1);
    assert.equal(await loc('.fork-card[data-kind=shop] h2').innerText(), '상점');
    await capture('scheduled-shop');
    await press('.fork-card[data-kind=shop] [data-enter]');
    await settled(cases.facility.revision + 1);
    assert.equal(await loc('.offer-card').count(), 6);
    assert.match(await loc('[data-offer-kind=rope]').innerText(), /보급권 2장/);
    assert.doesNotMatch(await loc('.offer-grid').innerText(), /응급 처치|응급 주사기|탄약 주머니/);
    await capture('shop');
    if (touch) {
      await loc('[data-offer=pack]').scrollIntoViewIfNeeded();
      await capture('shop-supplies');
    }
    await press('[data-offer=map]');
    await settled(cases.facility.revision + 2);
    assert.ok(await loc('[data-offer=map]').isDisabled());

    await restore(cases.poorClinic);
    assert.ok(await loc('[data-offer=intensive-care]').isDisabled());
    assert.ok(await loc('[data-offer=basic-care]').isEnabled());
    await restore(cases.medical);
    assert.match(await loc('.offer-grid').innerText(), /체력 \+4 \(96 → 100\)/);
    await capture('medical');
    await press('[data-offer=intensive-care]');
    await settled(cases.medical.revision + 1);
    assert.equal((await saved()).credits, cases.medical.credits - 1);
    assert.equal((await saved()).hp, 100);

    await restore(cases.survivor);
    assert.equal(await loc('.material-picker [data-material-round=standard]').count(), 0);
    await press('[data-material-round=reinforced]');
    await settled(cases.survivor.revision + 1);
    await capture('injured-survivor');
    await press('[data-offer=donate]');
    await settled(cases.survivor.revision + 2);
    const helped = await saved();
    assert.deepEqual(helped.eventUnlocks, ['helpedSurvivor']);
    assert.equal(helped.ownedAmmo.reinforced, cases.survivor.ownedAmmo.reinforced - 1);
    await restore(findRecovered(helped));
    assert.equal(await loc('.panel-heading h1').innerText(), '건강한 생존자');
    await capture('recovered-survivor');
    await press('[data-offer=gift]');
    await loc('.gear-receipt').waitFor();

    await restore(cases.collapse);
    assert.match(await loc('.offer-card').last().innerText(), /80%.*20%.*사망할 수 있습니다/s);
    await capture('collapsed-building');
    await press('[data-offer=search-advanced]');
    await settled(cases.collapse.revision + 1);
    const searched = await saved();
    assert.match(await loc('.gear-receipt').innerText(), /발견.*체력.*감소/);
    await restore(searched);
    assert.match(await loc('.gear-receipt').innerText(), /발견.*체력.*감소/);

    await restore(cases.lethalSearch);
    await press('[data-offer=search-advanced]');
    await settled(cases.lethalSearch.revision + 1);
    await page.reload();
    assert.match(await loc('.death-cause').innerText(), /건물 수색 중 부상/);
    await capture('search-death');

    await restore(cases.medkit);
    assert.equal(await loc('.offer-card h2').innerText(), '의문의 주사기');
    await press('[data-offer=mysteriousInjector]');
    await settled(cases.medkit.revision + 1);
    assert.equal((await saved()).hp, cases.medkit.hp);
    await restore(cases.injector);
    await press('.run-kit summary');
    await press('[data-inject-mysterious]');
    assert.match(await loc('dialog[open]').innerText(), /30 감소.*사망/);
    await capture('mysterious-injector');
    await press('[data-cancel-injector]');
    assert.equal((await saved()).revision, cases.injector.revision);
    await press('[data-inject-mysterious]');
    await press('[data-confirm-injector]');
    await settled(cases.injector.revision + 1);
    const used = await saved();
    assert.equal(used.mysteriousInjectors, 0);
    assert.equal(used.log.at(-1).outcome.hpChange, used.hp - cases.injector.hp);
    const receipt = loc('.gear-receipt');
    const bounds = await receipt.boundingBox();
    assert.ok(bounds && bounds.y >= 0 && bounds.y + bounds.height <= viewport.height);
    await restore(used);
    assert.match(await receipt.innerText(), /의문의 주사기 사용.*체력.*(회복|감소)/);
    await capture('injector-result');

    assert.deepEqual(errors, []);
    await page.close();
    console.log(viewport.width + '×' + viewport.height + ' 화면·거래·사망 및 결과 재개 통과');
  }
} finally {
  await browser.close();
  await server.close();
}
