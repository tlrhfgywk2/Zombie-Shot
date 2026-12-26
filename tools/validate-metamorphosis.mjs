import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createServer, preview } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.COMBAT_VALIDATION_DIR || 'docs/validation/metamorphosis/screens';
await mkdir(dir, { recursive: true });
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const base = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
const modules = await createServer({ server: { middlewareMode: true, hmr: false } });
const { createV25Operation, currentEncounter } = await modules.ssrLoadModule('/src/run/campaign.ts');
const { playFourStep } = await modules.ssrLoadModule('/src/simulation/FourEncounterPolicy.ts');
const { storageKeys } = await modules.ssrLoadModule('/src/run/save.ts');
let run = createV25Operation('v004-1');
while (run.depth !== 2 || run.phase !== 'combat') {
  assert.ok(run.revision < 20 && run.phase !== 'death');
  run = playFourStep(run, [2, 1]);
}
assert.equal(currentEncounter(run).stage.id, 'nest');
const key = storageKeys('deck',25).save;
await modules.close();
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
const forms = { dustwing: '인분체', resonator: '감응체', bloodsucker: '흡혈체', skydancer: '비상체', galeWing: '선풍체', stinger: '산란침체' };

async function check(width, height) {
  const touch = width < 500;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch });
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const loc = s => page.locator(s);
  const click = async s => {
    const b = typeof s === 'string' ? loc(s) : s;
    if (touch) await b.tap();
    else await b.click();
  };
  const cards = () => loc('.lab-targets').innerText();
  const photo = async (label, align = '.lab-field') => {
    await loc(align).evaluate(e => e.scrollIntoView({ block: 'start' }));
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${dir}/${width}-${label}.png` });
    assert.equal(await loc('main').evaluate(e => e.scrollWidth > e.clientWidth + 1), false, label);
    assert.deepEqual(errors, []);
  };
  const play = async id => {
    await click('[data-nav=scenarios]');
    await click(`[data-stage=${id}]`);
    await click('[data-start-recommended]');
    assert.equal(await loc('.presentation-debug').count(), 0);
  };
  const choose = async form => {
    await click('[data-form-picker]');
    assert.deepEqual(await loc('[data-form]').allTextContents(), ['무작위', ...Object.values(forms)]);
    assert.equal(await loc('[data-form][aria-pressed=true]').count(), 1);
    await click(`[data-form=${form}]`);
    assert.equal(await loc('[data-form-picker]').textContent(), '변태 지정 · ' + (forms[form] ?? '무작위'));
  };
  const pass = async () => {
    const turn = Number(await loc('[data-turns]').innerText());
    assert.equal(await loc('[data-fire]').innerText(), '턴 넘기기');
    await click('[data-fire]');
    await loc('[data-phase="planning"] [data-turns]').filter({ hasText: new RegExp('^' + (turn + 1) + '$') }).waitFor();
  };
  const hatch = async () => {
    for (const cue of ['변태까지 3턴', '변태까지 2턴', '이번 턴 종료 시 변태']) {
      assert.ok((await cards()).includes(cue));
      await pass();
    }
    assert.equal(await loc('[data-form-picker]').count(), 0);
    const text = await cards();
    console.log(width, text.replaceAll('\n', ' '));
    return Object.keys(forms).find(f => text.includes(forms[f]));
  };
  try {
    await page.goto(base + '?lab=1');
    await play('T09');
    if (!touch) {
      await loc('[data-target]').hover();
      await loc('#ammo-stat-tooltip').waitFor();
      await loc('[data-form-picker]').focus();
      await page.keyboard.press('Enter');
      await loc('[data-form=random]:focus').waitFor();
      await page.keyboard.press('Escape');
      await loc('[data-form-picker]:focus').waitFor();
      assert.equal(await loc('dialog[open]').count(), 0);
    }
    await choose('dustwing');
    await choose('stinger');
    await click('[data-form-picker]');
    await photo('picker', 'dialog');
    await page.keyboard.press('Escape');
    assert.match(await cards(), /변태 지정 · 산란침체/);
    await choose('random');
    const random = await hatch();
    assert.ok(random);
    await click('[data-retry]');
    assert.equal(await hatch(), random);
    await click('[data-retry]');
    await choose('bloodsucker');
    for (const b of (await loc('[data-copy]').all()).slice(0, 5)) await click(b);
    await photo('loaded', '.lab-planner');
    await click('[data-fire]');
    await loc('main[data-phase=victory]').waitFor();
    assert.equal(await loc('[data-form-picker]').count(), 0);
    assert.match(await loc('.combat-result').innerText(), /처치 1/);
    await play('T08');
    await click(loc('[data-round=split_round]').first());
    await photo('bloom');
    await click(loc('[data-round=split_round]:not([aria-pressed=true])').last());
    await click('[data-fire]');
    await loc('main[data-phase=firing] .form-status').filter({ hasText: '타격 피해 +50%' }).waitFor();
    await page.screenshot({ path: `${dir}/${width}-open.png` });
    await loc('main[data-phase=planning] [data-turns]').filter({ hasText: '1' }).waitFor();
    assert.match(await cards(), /개화 0\/2/);
    for (const form of Object.keys(forms)) {
      await play(form === 'galeWing' ? 'T12' : 'T09');
      assert.match(await cards(), /변태 지정 · 무작위/);
      const target = await loc('[data-target][aria-pressed=true]').getAttribute('data-target');
      await choose(form);
      assert.equal(await loc('[data-target][aria-pressed=true]').getAttribute('data-target'), target);
      assert.equal(await hatch(), form);
      await pass();
      if (form === 'resonator') {
        for (const b of (await loc('[data-copy]').all()).slice(0, 5)) await click(b);
        assert.match(await cards(), /반격 위험/);
      }
      if (form !== 'stinger' && form !== 'resonator') await pass();
      if (form === 'bloodsucker') await pass();
      await photo(form);
      if (form === 'dustwing') assert.match(await loc('.deal-note').innerText(), /인분/);
      if (form === 'resonator' || form === 'stinger' || form === 'bloodsucker') {
        if (form === 'stinger') {
          assert.match(await cards(), /독침 2\/2/);
          await click(loc('[data-round=split_round]').first());
          assert.match(await cards(), /독침 발사 · 피해 0/);
        }
        if (form === 'bloodsucker') {
          assert.match(await cards(), /흡혈 차단 0\/15/);
          await pass();
        } else {
          await click('[data-fire]');
          await loc('main[data-phase=planning]').waitFor();
        }
        assert.equal(await loc('.field-head h2').innerText(), form === 'stinger' ? '내 체력 5' : '내 체력 4');
      }
      if (form === 'skydancer') {
        await pass();
        assert.match(await cards(), /착지 · 타격 피해 150%/);
      }
      if (form === 'galeWing') {
        assert.match(await cards(), /견인 → 4칸/);
        await pass();
        await photo('pulled');
        assert.match(await loc('[data-target=e3]').innerText(), /거리 3칸/);
      }
    }
    await page.goto(base + '?rules=v25');
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, JSON.stringify(run)]);
    await page.reload();
    await click('[data-continue]');
    await choose('resonator');
    await pass();
    await choose('random');
    await pass();
    await choose('galeWing');
    await photo('campaign');
    await pass();
    assert.match(await cards(), /선풍체/);
    await photo('campaign-adult');
    assert.deepEqual(errors, []);
    console.log(width, '작전·시험장 통과');
  } catch (error) {
    await page.screenshot({ path: `${dir}/${width}-error.png` });
    console.log(errors, await cards().catch(() => ''));
    throw error;
  } finally { await page.close(); }
}
try {
  for (const size of [[390, 844], [1440, 900]]) await check(...size);
} finally {
  await browser.close();
  server.httpServer.close();
}
