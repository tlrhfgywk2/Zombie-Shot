/* global document */
// 개발 서버의 분리된 연습 저장소에서 실제 조작·새로고침·렌더링을 대조한다.
// BROWSER_PATH=/usr/bin/chromium PLAYWRIGHT_MODULE=/경로/playwright/index.mjs node tools/validate-descent.mjs
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.COMBAT_VALIDATION_DIR || 'node_modules/.cache/descent';
await mkdir(dir, { recursive: true });
const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, open: false } });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch({
  executablePath: process.env.BROWSER_PATH || process.env.CHROMIUM_PATH,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
});

async function check(width, height) {
  const touch = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const loc = selector => page.locator(selector);
  const choose = async selector => {
    const button = loc(selector).first();
    if (touch) await button.tap();
    else await button.click();
  };
  const photo = async (label, align) => {
    if (align) await loc(align).evaluate(e => e.scrollIntoView({ block: 'start' }));
    else await loc('main').evaluate(e => { e.scrollTop = 0; });
    // 느린 소프트웨어 GPU에서도 빈 캔버스를 성공으로 기록하지 않는다.
    let png, rendered = false;
    for (let attempt = 0; attempt < 5 && !rendered; attempt++) {
      await page.waitForTimeout(450);
      png = await page.screenshot();
      rendered = !!align || await loc('.run-scene-dock').evaluate(async (e, bytes) => {
        const picture = document.createElement('img');
        picture.src = 'data:image/png;base64,' + bytes;
        await picture.decode();
        const { x, y, width, height } = e.getBoundingClientRect();
        const context = document.createElement('canvas').getContext('2d');
        context.drawImage(picture, x, y, width, height, 0, 0, 32, 16);
        return new Set(new Uint32Array(context.getImageData(0, 0, 32, 16).data.buffer)).size > 30;
      }, png.toString('base64'));
    }
    assert.ok(rendered, '전투 장면 렌더링 누락 · ' + label);
    await writeFile(`${dir}/${width}-${label}.png`, png);
    const clipped = await loc('main,[data-copy],[data-slot],[data-target],.grid-forecast').evaluateAll(nodes =>
      nodes.filter(e => e.scrollWidth > e.clientWidth + 2).map(e => e.innerText.slice(0, 48)));
    assert.deepEqual(clipped, [], label);
    assert.equal(await loc('.presentation-debug').count(), 0);
    assert.match(await loc('.build-id').innerText(), /BUILD/);
    assert.deepEqual(errors, []);
    console.log(width, label);
  };
  const forecast = () => loc('.grid-forecast').innerText();
  const load = async () => {
    // 여러 장전 버튼을 DOM 순서대로 선택한다. 명령 객체, 실탄 ID, 손패는 조작하지 않는다.
    await page.evaluate(() => {
      const cells = document.querySelectorAll('[data-slot][data-round-id=""]');
      for (let i = 0; i < cells.length; i++) document.querySelector('[data-copy][aria-pressed=false]')?.click();
    });
    assert.equal(await loc('[data-slot][data-round-id=""]').count(), 0);
  };
  const waitTurn = turn => page.waitForFunction(n =>
    document.querySelector('[data-phase=planning] [data-turns]')?.textContent === String(n), turn);
  const enter = async (encounter, build, capacity, seed = '훈련-1') => {
    const params = new URLSearchParams({ runDebug: '1', operation: 'd', encounter, build, capacity, seed });
    await page.goto(base + '?' + params);
    await choose('[data-enter]');
    await waitTurn(0);
  };
  const fire = async (turn, keyboard = false) => {
    if (keyboard && !touch) await page.keyboard.press('r');
    else await choose('[data-fire]');
    await waitTurn(turn);
  };
  const resume = async turn => {
    const before = await forecast();
    const ids = () => loc('[data-copy]').evaluateAll(nodes => nodes.map(e => e.dataset.copy));
    const hand = await ids();
    await page.reload();
    await waitTurn(turn);
    assert.equal(await forecast(), before);
    assert.deepEqual(await ids(), hand);
  };
  const enabled = n => !process.env.CHECK_ENCOUNTERS || process.env.CHECK_ENCOUNTERS.split(',').includes(String(n));
  if (enabled(11)) {
    await enter(11, 'wound', 4);
    assert.match(await forecast(), /잎 3\/3/);
    await photo('11-closed');
    await choose('[data-copy]');
    assert.match(await forecast(), /잎 2\/3/);
    await photo('11-partial');
    await load();
    assert.match(await forecast(), /만개.*×1\.5/);
    assert.match(await forecast(), /관통 차단/);
    await fire(1, true);
    await resume(1);
    await photo('11-open');
    await load();
    await fire(2, true);
    await load();
    await fire(3, true);
    await load();
    assert.match(await forecast(), /처치 예상/);
    assert.ok(await loc('[data-unfired]').count());
    await photo('11-unfired', '.lab-planner');
  }
  if (enabled(18)) {
    await enter(18, 'shock', 6, '훈련-2');
    assert.match(await forecast(), /누적 0\/9/);
    assert.equal(await loc('[data-fire]').innerText(), '사격 대기');
    assert.match(await loc('[data-preview]').textContent(), /사격 대기.*냉각/);
    await photo('18-wait');
    await load();
    await photo('18-full', '.lab-planner');
    await fire(1, true);
    await resume(1);
    assert.match(await forecast(), /누적 6\/9/);
    await photo('18-tracking');
    await load();
    assert.match(await forecast(), /초과.*강타 2/);
    await photo('18-over');
    if (!touch) await page.keyboard.press('Space');
    else for (let i = 0; i < 4; i++) await choose('[data-undo]');
    assert.equal(await loc('[data-fire]').innerText(), '사격 대기');
    await fire(2, true);
    assert.match(await forecast(), /누적 0\/6/);
    assert.equal(await loc('[data-hp]').innerText(), '5');
  }
  if (enabled(15)) {
    await enter(15, 'blast', 6);
    await photo('15-entry');
    await fire(1);
    await fire(2);
    assert.match(await forecast(), /당김.*행동 후/);
    await photo('15-pull');
    await fire(3);
    assert.equal(await loc('[data-in-blast-range]').count(), 3);
    await choose('[data-target$="-e2"]');
    assert.equal(await loc('[data-target][aria-pressed=true]').getAttribute('data-target'), 'encounter-15-e2');
    await photo('15-dense');
  }
  assert.deepEqual(errors, []);
  await page.close();
}
// 연습 입구에서 매 턴 화면에 있는 탄만 고른다. 마지막 발사 때만 연출 시계를 고정한다.
async function checkDeath(depth) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(120000);
  await page.clock.install();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const query = new URLSearchParams({ runDebug: '1', operation: 'd', encounter: depth,
    capacity: depth === 11 ? 4 : 6, build: 'wound', seed: '훈련-1' });
  await page.goto(base + '?' + query);
  const press = selector => page.locator(selector).first().evaluate(button => button.click());
  const photo = label => page.screenshot({ path: dir + '/1440-' + depth + '-' + label + '.png' });
  await press('[data-enter]');
  await page.locator('[data-phase=planning] [data-fire]').waitFor();
  for (let turn = 1; turn <= 15; turn++) {
    const lethal = await page.evaluate(() => {
      const text = () => document.querySelector('.grid-forecast').innerText;
      const capacity = document.querySelectorAll('[data-slot]').length;
      if (!document.querySelector('[data-cool]')) {
        for (let i = 0; i < capacity && !text().includes('처치 예상'); i++) {
          const next = document.querySelector('[data-copy][aria-pressed=false]:not(:disabled)');
          if (!next) break;
          next.click();
        }
      }
      for (let i = 0; i < capacity && text().includes('초과') && !text().includes('처치 예상'); i++)
        document.querySelector('[data-undo]').click();
      return text().includes('처치 예상');
    });
    if (!lethal) {
      await press('[data-fire]');
      await page.waitForFunction(i => document.querySelector('[data-phase=planning] [data-turns]')?.textContent === String(i)
        || !document.querySelector('[data-fire]'), turn);
      assert.ok(await page.locator('[data-fire]').count());
      continue;
    }
    await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 5000));
    await photo('before-kill');
    await press('[data-fire]');
    for (let i = 0; i < 8 && await page.locator('.target-card').count(); i++) await page.clock.fastForward(300);
    assert.equal(await page.locator('.target-card').count(), 0);
    assert.ok(await page.locator('[data-phase=firing]').count());
    for (let i = 1; i <= 22; i++) {
      await page.clock.fastForward(48);
      if ([6,14,22].includes(i)) await photo('dying-' + i * 48);
    }
    await page.clock.fastForward(250);
    await page.clock.resume();
    await page.locator('[data-results]').waitFor();
    assert.equal(await page.locator('[data-credits]').innerText(), '3장');
    assert.deepEqual(errors, []);
    console.log(depth + '교전 처치 및 정산 확인', turn + '턴');
    await page.close();
    return;
  }
  throw Error(depth + '교전 15턴 이내 처치 실패');
}

try {
  if (process.argv.includes('--death')) {
    for (const depth of [11,18]) await checkDeath(depth);
  } else {
    if (process.env.CHECK_WIDTH !== '390') await check(1440, 900);
    if (process.env.CHECK_WIDTH !== '1440') await check(390, 844);
  }
} finally {
  await browser.close();
  await server.close();
}
