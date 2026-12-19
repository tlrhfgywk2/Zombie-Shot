/* global document, window, innerWidth */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadGame, playRun } from './playtest-linear-run.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shield-cold');
await mkdir(dir, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  const g = await loadGame(server);
  const { entry, run, fight } = playRun(g, '경화-100', { count: 6 }).entries[3];
  assert.deepEqual(g.currentEncounter(run).appliedMutationIds, ['lowTemperature', 'carapace', 'undying']);
  await server.listen();
  const address = 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const touch = width === 390;
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const loc = s => page.locator(s);
    const click = s => touch ? loc(s).tap() : loc(s).click();
    const capture = async label => {
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => new Promise(r => window.requestAnimationFrame(() => window.requestAnimationFrame(r))));
      const clipped = await page.evaluate(() => [...document.querySelectorAll('.target-card,.enemy-shield,.mutation-strip,.lab-planner,[data-preview]')]
        .filter(e => e.clientWidth && (e.getBoundingClientRect().right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 2))
        .map(e => e.className));
      assert.deepEqual(clipped, [], label);
      await page.screenshot({ path: join(dir, width + '-' + label + '.png') });
      console.log(width, label);
    };
    await page.goto(address);
    const old = { key: g.PREVIOUS_MUTATION_SAVE_KEY, raw: '{"version":9,"phase":"combat","schedule":[{"appliedMutationIds":["highTemperature"]}]}' };
    await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), old);
    await page.reload();
    assert.match(await loc('.save-alert').innerText(), /변이 규칙이 바뀌어/);
    await click('[data-new]');
    await click('[data-confirm-new]');
    assert.equal(await page.evaluate(k => localStorage.getItem(k), old.key), old.raw);
    await page.evaluate(({ key, entry }) => localStorage.setItem(key, JSON.stringify(entry)), { key: g.RUN_SAVE_KEY, entry });
    await page.reload();
    await click('[data-continue]');
    await loc('[data-count]').selectOption('3');
    await click('[data-enter]');
    const strip = loc('.mutation-strip');
    assert.match(await strip.innerText(), /저온 지대 · 경화 · 불사/);
    await click('.mutation-strip summary');
    assert.match(await strip.innerText(), /행동 단계 종료 시 보호막을 완전히 회복/);
    assert.match(await strip.innerText(), /냉각량 \+25%, 감염체 최대 체력 \+10%/);
    assert.equal(await loc('.shield-bar').count(), 3);
    assert.match(await loc('[data-target="e1"]').innerText(), /61 \/ 61 체력\s+보호막 8 \/ 8/);
    await capture('설명과보호막');
    await click('.mutation-strip summary');

    const opening = fight.volleys[0];
    await click('[data-target="' + opening.targetId + '"]');
    for (const round of opening.magazine) await click('.lab-choices [data-round="' + round + '"]');
    await click('.lab-preview summary');
    const preview = loc('[data-preview]');
    assert.match(await preview.innerText(), /보호막 −8 · 체력 −8/);
    assert.match(await preview.innerText(), /냉각 −28\.13/);
    await click('[data-fire]');
    await loc('.run-content[data-phase="planning"]').waitFor();
    assert.match(await loc('[data-target="e1"]').innerText(), /26 \/ 61 체력\s+보호막 8 \/ 8/);
    const second = fight.volleys[1];
    assert.ok(second.magazine.every(round => round === 'standard'));
    assert.equal(second.targetId, opening.targetId);
    await page.getByRole('button', { name: '표준탄 채우기', exact: true }).click();
    assert.match(await preview.innerText(), /보호막 −8 · 체력 −1/);
    assert.match(await preview.innerText(), /냉각 −45\.55/);
    assert.match(await preview.innerText(), /보호막 \+8 → 8 \/ 8/);
    assert.match(await preview.innerText(), /부활 · 체력 1 · 보호막 0/);
    await preview.scrollIntoViewIfNeeded();
    await capture('사격미리보기');

    // 프레임 사이의 보호막 소진과 부활 대기를 별도 화면으로 확인한다.
    await page.evaluate(() => {
      const schedule = window.setTimeout;
      window.setTimeout = (callback, ms, ...args) => {
        if ((ms === 300 || ms === 650) && document.querySelector('.target-card:disabled')?.textContent.includes('부활 대기')) {
          window.setTimeout = schedule;
          window.continueTurn = () => callback(...args);
          return;
        }
        return schedule(callback, ms, ...args);
      };
      document.querySelector('main').scrollTop = 0;
    });
    await loc('[data-fire]').evaluate(b => b.click());
    await page.waitForFunction(() => !!window.continueTurn);
    assert.match(await loc('.target-card').first().innerText(), /부활 대기 · 체력 1 · 보호막 0/);
    assert.match(await loc('[data-target="e2"]').innerText(), /75 \/ 99 체력\s+보호막 0 \/ 8/);
    await capture('부활대기');
    await page.evaluate(() => window.continueTurn());
    await loc('.run-content[data-phase="planning"]').waitFor();
    assert.match(await loc('[data-target="e1"]').innerText(), /1 \/ 61 체력\s+보호막 0 \/ 8/);
    assert.match(await loc('[data-target="e2"]').innerText(), /보호막 8 \/ 8\s+↻ 보호막 \+8 회복/);
    await capture('다음사격준비');
    await page.reload();
    await click('[data-continue]');
    assert.match(await strip.innerText(), /저온 지대 · 경화 · 불사/);
    assert.match(await loc('[data-target="e1"]').innerText(), /61 \/ 61 체력\s+보호막 8 \/ 8/);
    assert.equal(await loc('[data-slot][data-round-id=""]').count(), 4);
    assert.deepEqual(errors, []);
    await context.close();
  }
} finally {
  await browser.close();
  await server.close();
}
