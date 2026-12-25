/* global innerWidth */
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createServer, preview } from 'vite';
import { loadGame, playFight } from './playtest-linear-run.mjs';

const out = process.argv[2] ?? 'v17-shock.local';
mkdirSync(out, { recursive: true });
const ts = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
const g = await loadGame(ts);
// 실제 보상·복제·판매·진입을 통과한 원장으로 결과 화면까지 검증한다.
let run = g.createRun('충격-획득-11');
run = g.enterEncounter(run, g.currentEncounter(run).id, 0, run.revision);
run = g.finishFight(run, g.currentEncounter(run).id, playFight(g, run).volleys, run.revision);
run = g.acknowledgeResults(run, run.revision);
const reward = g.ammoOptions(run).find(o => o.effect.round === 'shock_round');
assert.ok(reward);
run = g.takeOffer(run, reward.id, run.revision);
run = g.removeOwnedAmmo(run, run.revision, 'sell', 'reinforced', 1);
run = g.takeOffer(run, g.ammoOptions(run).find(o => o.effect.round === 'shock_round').id, run.revision);
run = g.advanceRun(run, run.revision);
const active = g.enterEncounter(run, g.currentEncounter(run).id, 0, run.revision);
const fight = playFight(g, active, undefined, [], (state, magazine) => {
  const index = magazine.findIndex((_, i) => g.dischargeEligible(magazine, i));
  return state.weaponCharge && index >= 0 ? index : undefined;
});
assert.ok(fight.stats.damage.shock > 0);
await ts.close();
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
const fixture = (hp, count) => ({ version: 1,
  stage: { version: 1, id: 'shock-visual', name: '충격 방출 검증', purpose: '', seed: 17,
    arena: { halfWidth: 8, depth: 16, neighborRadius: 3 },
    enemies: Array.from({ length: count }, (_, i) => ({ id: 'e' + (i + 1), order: i + 1, archetype: 'remnant', hp, position: { x: i * 2, z: 12 } })) },
  build: { version: 1, id: 'shock-visual', name: '총기 충격 시험', purpose: '', weapon: 'p220',
    ownedAmmo: { shock_round: 8, pulse_shock_round: 8, reserve_shock_round: 8, copy: 4, insulate_round: 4 },
    attachments: {}, magazine: ['standard', 'standard', 'standard', 'standard'] } });

async function validate(width, height) {
  const touch = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(15000);
  const loc = s => page.locator(s);
  const click = async s => touch ? loc(s).tap() : loc(s).click();
  const text = s => loc(s).textContent();
  const phase = p => loc(`main[data-phase="${p}"]`).waitFor();
  const card = r => `[data-round="${r}"]`;
  async function capture(name, select = '.lab-slots') {
    await loc(select).first().evaluate(e => e.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(350);
    const overflow = await loc('.lab-slots button,.lab-slots button>b,.slot-shock,.lab-choices button,.lab-heat,.lab-heat>div,.damage-report,.damage-report li').evaluateAll(items =>
      items.filter(e => e.offsetWidth && (e.scrollWidth > e.clientWidth + 2 || e.getBoundingClientRect().right > innerWidth + 1))
        .map(e => [e.className, e.textContent, e.scrollWidth, e.clientWidth]));
    assert.deepEqual(overflow, [], name);
    await page.screenshot({ path: `${out}/${width}-${name}.png` });
    console.log(width, name);
  }
  async function setup(hp, count) {
    await click('[data-nav="editor"]');
    await loc('[data-import]').setInputFiles({ name: 'shock.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture(hp, count))) });
    await loc('.editor-message').filter({ hasText: '가져왔습니다' }).waitFor();
    await click('[data-start-custom]');
    await phase('planning');
  }
  const put = async (slot, round) => { await click(`[data-slot="${slot}"]`); await click(card(round)); };
  async function clear(slot) { await click(`[data-slot="${slot}"]`); await click('[data-clear]'); }
  async function empty() { for (let i = 0; i < 4; i++) await clear(i); }
  try {
    await page.goto(url + '?lab=1');
    assert.match(await text('.build-id'), /^BUILD /);
    await setup(800, 2);
    await empty();
    assert.equal(await text('[data-weapon-charge]'), '0');
    await capture('empty');
    await put(2, 'reserve_shock_round');
    assert.match(await text('[data-slot="2"] .slot-shock'), /충격 \+11/);
    assert.equal(await loc('[data-discharge]').count(), 0);
    await capture('last');
    await put(3, 'insulate_round');
    assert.match(await text('[data-slot="2"] .slot-shock'), /충격 \+3/);
    await clear(3);
    await click('[data-fire]');
    await loc('[data-weapon-charge]').filter({ hasText: '12 (+1/턴)' }).waitFor();
    await phase('planning');
    await empty();
    assert.equal(await text('[data-heat-multiplier]'), '×1.025');
    await capture('banked', '.lab-heat');
    await click('[data-target="e2"]');
    assert.equal(await loc('[data-target="e2"]').getAttribute('aria-pressed'), 'true');
    await put(0, 'shock_round');
    await put(1, 'pulse_shock_round');
    await put(2, 'copy');
    await put(3, 'standard');
    assert.match(await text('[data-slot="1"] .slot-shock'), /충격 \+2×2/);
    assert.match(await text('[data-slot="2"] .slot-shock'), /충격 \+2×2/);
    assert.equal(await loc('[data-discharge]:disabled').count(), 3);
    assert.match(await text('.volley-effects'), /충격 잔량 27 → 다음 턴 33/);
    const toggle = '[data-discharge="3"]';
    const editing = await text('[data-selected]');
    await click(toggle);
    assert.equal(await text('[data-selected]'), editing);
    assert.equal(await text('[data-weapon-charge]'), '12 (+1/턴)');
    assert.equal(await loc(toggle).getAttribute('aria-pressed'), 'true');
    await click(toggle);
    assert.equal(await loc(toggle).getAttribute('aria-pressed'), 'false');
    await click(toggle);
    assert.match(await text('[data-slot="3"] .slot-shock'), /충격 27→0.*충격 피해 27/s);
    assert.match(await text('[data-preview]'), /충격 피해 27/);
    assert.doesNotMatch(await text('[data-preview]'), /방출 피해/);
    assert.match(await text('.volley-effects'), /전량 방출 27 · 충격 잔량 0 → 다음 턴 6/);
    await capture('release');
    if (!touch) {
      await loc('[data-slot="3"]').hover();
      await loc('#ammo-stat-tooltip').getByText('충격 피해 27', { exact: true }).waitFor();
      await capture('pointer');
      await page.keyboard.press('Escape');
      await loc(toggle).focus();
      await page.keyboard.press('Space');
      assert.equal(await loc(toggle).getAttribute('aria-pressed'), 'false');
      await page.keyboard.press('Enter');
      assert.equal(await loc(toggle).getAttribute('aria-pressed'), 'true');
      await page.keyboard.press('Tab');
      await loc('#ammo-stat-tooltip').getByText('충격 피해 27', { exact: true }).waitFor();
      await capture('keyboard');
      await page.keyboard.press('Escape');
    } else {
      await click('[data-slot="3"]');
      await loc('#ammo-stat-tooltip').getByText('충격 피해 27', { exact: true }).waitFor();
      await capture('touch');
    }
    await capture('cards', card('pulse_shock_round'));
    await click('[data-fire]');
    await phase('planning');
    assert.equal(await text('[data-weapon-charge]'), '6 (+6/턴)');
    assert.match(await text('[data-log]'), /충격 피해 27/);
    assert.doesNotMatch(await text('[data-log]'), /방출 피해/);
    await capture('fired', '.lab-heat');
    await setup(1, 1);
    await empty();
    await put(0, 'reserve_shock_round');
    await put(1, 'pulse_shock_round');
    assert.match(await text('[data-slot="0"] .slot-shock'), /충격 \+3/);
    await put(2, 'copy');
    await put(3, 'standard');
    const verifySkipped = async () => {
      assert.doesNotMatch(await text('.lab-slots') + await text('.volley-effects'), /미발사|표적 소진|남은 탄 미사용/);
      assert.deepEqual(await loc('[data-slot][data-unfired] .slot-value').allTextContents(), ['', '', '']);
      assert.equal(await loc('[data-unfired] .slot-shock').count(), 0);
      assert.deepEqual(await loc('[data-unfired] template').evaluateAll(nodes => nodes.map(t => t.content.textContent)), ['', '', '']);
    };
    assert.match(await text('[data-target="e1"]'), /접근/);
    assert.doesNotMatch(await text('.lab-targets'), /처치 예상/);
    await verifySkipped();
    await capture('unfired');
    await click('[data-fire]');
    await phase('victory');
    await verifySkipped();

    await page.goto(url + '?ammoMode=legacy');
    await page.evaluate(({ key, state }) => localStorage.setItem(key, JSON.stringify(state)), { key: g.RUN_SAVE_KEY, state: active });
    await page.reload();
    await click('[data-continue]');
    for (const input of fight.volleys) {
      await loc('main[data-run-phase="combat"] .run-content[data-phase="planning"]').waitFor();
      await click(`[data-target="${input.targetId}"]`);
      for (const [i, round] of input.magazine.entries()) await put(i, round);
      if (input.dischargeIndex !== undefined) await click(`[data-discharge="${input.dischargeIndex}"]`);
      assert.doesNotMatch(await text('.lab-targets'), /처치 예상/);
      if (input === fight.volleys.at(-1)) {
        assert.match(await text('[data-target][aria-pressed="true"]'), /접근/);
        await capture('target', '.lab-targets');
      }
      await click('[data-fire]');
    }
    await loc('main[data-run-phase="results"]').waitFor();
    assert.match(await text('[data-channel="shock"]'), /충격 피해/);
    assert.equal(Number(await text('[data-channel="shock"] b')), fight.stats.damage.shock);
    await capture('result', '.damage-report');
    assert.deepEqual(errors, []);
    console.log(width, '방출 정산', fight.stats.damage.shock, 'BUILD', await loc('.build-id').first().textContent());
  } finally { await page.close(); }
}
try { await validate(1440, 900); await validate(390, 844); }
finally { await browser.close(); await new Promise(resolve => server.httpServer.close(resolve)); }
