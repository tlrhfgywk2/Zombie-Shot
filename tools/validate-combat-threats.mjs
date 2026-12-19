/* global document */
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const output = process.env.RUN_CAPTURE_DIR || 'docs/validation/demo-run';
const seed = '동굴-18'; // 두 번째 교전이 포격체가 있는 검문 승강장이다.
const springSeed = '동굴-4';
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
let browser;

async function inspect(viewport, base) {
  const touch = viewport.width === 390;
  const page = await browser.newPage({ viewport, hasTouch: touch });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const loc = s => page.locator(s);
  const click = s => touch ? loc(s).tap() : loc(s).click();
  const phase = () => loc('main').getAttribute('data-run-phase');
  const slots = () => loc('[data-slot]').evaluateAll(elements => elements.map(el => el.dataset.roundId));
  async function checkEmpty() {
    await loc('main[data-run-phase="combat"] [data-slot]').first().waitFor();
    assert.deepEqual(await slots(), ['', '', '', '']);
    assert.ok(await loc('[data-fire]').isDisabled());
    assert.equal(await page.getByRole('button', { name: '추천 탄창', exact: true }).count(), 0);
    assert.deepEqual(await loc('.lab-choices button[data-round]:visible').evaluateAll(cards => cards.map(card => card.dataset.round)),
      ['standard', 'reinforced']);
    assert.equal(await loc('[data-round="standard"] [data-stock]').textContent(), '∞');
    assert.equal(await loc('[data-round="reinforced"] [data-stock]').textContent(), '2');
    for (const [id, base] of [['standard', '6'], ['reinforced', '16']])
      assert.equal(await loc(`[data-round="${id}"] [data-ammo-stat="damage"] b`).textContent(), base);
    await page.keyboard.press('r');
    assert.equal(await loc('[data-turns]').textContent(), '0');
  }
  async function fire() {
    await click('[data-fire]');
    await page.waitForFunction(() => document.querySelector('main').dataset.runPhase !== 'combat'
      || document.querySelector('.run-content').dataset.phase === 'planning');
  }
  async function newRun(key) {
    await page.goto(base + '?seed=' + encodeURIComponent(key));
    await click('[data-new]');
    await click('[data-confirm-new]');
    await click('[data-enter]');
    await checkEmpty();
  }
  try {
    await newRun(springSeed);
    await click('[data-round=standard]');
    await click('[data-round=reinforced]');
    assert.equal(await loc('[data-round=reinforced] [data-stock]').textContent(), '2');
    assert.deepEqual(await slots(), ['standard', 'reinforced', '', '']);
    await loc('[data-slot="0"]').scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(output, `시작-탄약-${viewport.width}.png`) });
    await click('[data-slot="0"]');
    await click('[data-shift="1"]');
    assert.deepEqual(await slots(), ['reinforced', 'standard', '', '']);
    await click('[data-slot="1"]');
    await click('[data-clear]');
    await fire();
    assert.equal(await phase(), 'combat');
    assert.equal(await loc('[data-round=reinforced] [data-stock]').textContent(), '1');
    assert.deepEqual(await slots(), ['reinforced', '', '', '']);
    await click('[data-slot="0"]');
    await click('[data-round=standard]');
    const warning = loc('[data-threat-turn="1"] .fatal-intent');
    const early = loc('[data-threat-turn="2"]');
    for (let i = 0; !(await early.count()) && i < 12; i++) await fire();
    assert.match(await early.innerText(), /다음 턴 예상\s+접촉 즉사/);
    assert.equal(await warning.count(), 0);
    await fire();
    assert.equal(await warning.innerText(), '접촉 즉사');
    assert.match(await loc('[data-target]').innerText(), /도약 3 m\s+이번 턴 예상\s+접촉 즉사/);
    assert.doesNotMatch(await loc('[data-target]').innerText(), /피해 \d+/);
    assert.equal(await loc('[data-hp]').textContent(), '100');
    await warning.scrollIntoViewIfNeeded();
    if (!touch) await page.screenshot({ path: join(output, 'desktop-contact-intent.jpg'), quality: 84 });
    await fire();
    assert.equal(await phase(), 'death');
    assert.match(await loc('.outcome').innerText(), /근접 접촉 · 즉사/);
    assert.equal(await loc('[data-hp]').textContent(), '0');

    await newRun(seed);
    await click('[data-round=reinforced]');
    await click('[data-round=reinforced]');
    await click('[data-round=standard]');
    await click('[data-round=standard]');
    for (let i = 0; (await phase()) === 'combat' && i < 8; i++) {
      if ((await slots()).includes('')) await page.getByRole('button', { name: '표준탄 채우기', exact: true }).click();
      await fire();
    }
    assert.equal(await phase(), 'results');
    await click('[data-results]');
    await loc('main[data-run-phase="reward"]').waitFor();
    assert.equal(await phase(), 'reward');
    // 같은 위치에 뜨는 다음 화면의 버튼은 360ms 동안 연타로 처리된다.
    await page.waitForTimeout(400);
    await click('[data-advance]');
    await loc('main[data-run-phase="shop"]').waitFor();
    await page.waitForTimeout(400);
    await click('[data-advance]');
    await click('[data-enter]');
    await checkEmpty();
    await click('[data-round=standard]');
    const target = loc('[data-target]');
    for (let i = 0; !(await early.count()) && i < 8; i++) await fire();
    assert.match(await early.innerText(), /다음 턴 예상\s+피해 12/);
    await fire();
    assert.match(await target.innerText(), /포격\s+이번 턴 예상\s+피해 12/);
    assert.equal(await warning.count(), 0);
    await target.scrollIntoViewIfNeeded();
    if (touch) await page.screenshot({ path: join(output, 'portrait-artillery-intent.jpg'), quality: 84 });
    await fire();
    assert.equal(await phase(), 'combat');
    assert.equal(await loc('[data-hp]').textContent(), '88');

    await page.goto(base + '?lab=1');
    await click('[data-stage="T02"]');
    await click('[data-start-recommended]');
    assert.deepEqual(await slots(), ['reinforced', 'follow_up', 'finisher']);
    assert.equal(await page.getByRole('button', { name: '추천 탄창', exact: true }).count(), 1);
    assert.deepEqual(errors, []);
    return { 화면: viewport.width + '×' + viewport.height, 조작: touch ? '터치' : '마우스',
      접촉직전체력: 100, 접촉후체력: 0, 사인: '근접 접촉 · 즉사', 포격전후체력: [100, 88],
      첫탄창: '빈 4칸', 수동부분사격: '강화탄 1발', 실험실추천탄창: '강화탄·후속탄·종결탄', 콘솔오류: errors.length };
  } finally { await page.close(); }
}

try {
  await mkdir(output, { recursive: true });
  await server.listen();
  const base = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH }
    : { channel: process.env.BROWSER_CHANNEL || 'msedge' }), args: ['--enable-unsafe-swiftshader'] });
  const checks = [];
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    checks.push(await inspect(viewport, base));
    console.log(checks.at(-1).화면, '수동 장전·접촉 즉사·포격 피해·시험장 프리셋 확인');
  }
  await writeFile(join(output, 'threats.json'), JSON.stringify({ 시드: [springSeed, seed], 검증: checks }, null, 2) + '\n');
} finally {
  await browser?.close();
  await server.close();
}
