/* global innerWidth, document */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { preview } from 'vite';

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright'
);
const output = process.env.COMBAT_VALIDATION_DIR || 'docs/validation/combat-lab';
await mkdir(output, { recursive: true });
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.BROWSER_PATH, channel: process.env.BROWSER_PATH ? undefined : process.env.BROWSER_CHANNEL || 'msedge',
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  for (const [name, width, height] of [
    ['desktop', 1440, 900],
    ['portrait', 390, 844],
  ]) {
    const mobile = width < 500;
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: mobile });
    page.setDefaultTimeout(60000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    const loc = (s) => page.locator(s);
    const press = (s) => (mobile ? loc(s).tap() : loc(s).click());
    const shot = (key) => page.screenshot({ type: 'jpeg', quality: 82, path: join(output, name + '-' + key + '.jpg') });
    const floor = async (x, z) => {
      await loc('.arena-floor').scrollIntoViewIfNeeded();
      const box = await loc('.arena-floor').boundingBox();
      const at = [box.x + (box.width * (x + 8)) / 16, box.y + box.height * (1 - z / 16)];
      if (mobile) await page.touchscreen.tap(...at);
      else await page.mouse.click(...at);
    };
    const field = async (s, v) => {
      await loc(s).fill(String(v));
      await loc(s).press('Tab');
    };
    const checkWidth = async () =>
      assert.equal(
        await page.evaluate(() =>
          [...document.querySelectorAll('main,main section:not([hidden]),.lab-slots,.editor-fields')]
            .filter((e) => e.getBoundingClientRect().width)
            .every((e) => e.getBoundingClientRect().right <= innerWidth + 1),
        ),
        true,
      );
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/?lab=1`);
    await press('[data-stage="T11"]');
    await shot('scenarios');
    await press('[data-nav="editor"]');
    assert.ok(await loc('[data-start-custom]').isDisabled());
    assert.equal(await loc('[data-marker]').count(), 0);
    await press('[data-place="colossus"]');
    await floor(-1, 10);
    assert.equal(await loc('[data-marker]').count(), 1);
    await field('[data-field="hp"]', 2345);
    await press('[data-place="remnant"]');
    await floor(3, 9);
    await press('[data-place="bloomer"]');
    await floor(-5.1, 9);
    await press('[data-duplicate]');
    assert.equal(await loc('[data-marker]').count(), 4);
    assert.ok(await loc('[data-duplicate]').isDisabled());
    await press('[data-remove]');
    assert.equal(await loc('[data-marker]').count(), 3);
    await press('[data-place="pouncer"]');
    await floor(4, 4);
    await press('[data-enemy="e2"]');
    await floor(3.6, 11);
    assert.ok(Math.abs(Number(await loc('[data-field="x"]').inputValue()) - 3.6) < 0.1);
    if (!mobile) {
      await loc('[data-marker="e2"]').scrollIntoViewIfNeeded();
      const m = await loc('[data-marker="e2"]').boundingBox();
      const b = await loc('.arena-floor').boundingBox();
      await page.mouse.move(m.x + m.width / 2, m.y + m.height / 2);
      await page.mouse.down();
      await page.mouse.move(b.x + b.width * 0.73, b.y + b.height * 0.44, { steps: 8 });
      await page.mouse.up();
      assert.ok(Math.abs(Number(await loc('[data-field="z"]').inputValue()) - 8.96) < 0.15);
    }
    await field('[data-field="x"]', 500);
    assert.ok((await loc('.map-hint').innerText()).includes('확인'));
    assert.equal(await loc('[data-marker]').count(), 4);
    await loc('[data-editor-build]').selectOption('B9');
    await press('[data-enemy="e1"]');
    await loc('.arena-editor').scrollIntoViewIfNeeded();
    await checkWidth();
    await shot('placement');
    await loc('.editor-saves>summary').click();
    await loc('[data-save-name]').fill('배치 실험');
    await press('[data-save]');
    assert.equal(await loc('[data-saved]').inputValue(), '배치 실험');
    const downloaded = page.waitForEvent('download');
    await press('[data-export]');
    const setup = JSON.parse(await readFile(await (await downloaded).path(), 'utf8'));
    assert.equal(setup.stage.enemies.length, 4);
    assert.equal(setup.stage.enemies[0].hp, 2345);
    assert.equal(setup.build.magazine.length, 5);
    await loc('[data-import]').setInputFiles({
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"version":99}'),
    });
    await page.waitForFunction(() => document.querySelector('.editor-message')?.textContent.includes('확인'));
    assert.equal(await loc('[data-marker]').count(), 4);
    await press('[data-empty]');
    assert.ok(await loc('[data-start-custom]').isDisabled());
    await press('[data-load]');
    assert.equal(await loc('[data-marker]').count(), 4);
    await loc('[data-import]').setInputFiles({
      name: 'good.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(setup)),
    });
    await page.waitForFunction(() => document.querySelector('.editor-message')?.textContent.includes('가져왔습니다'));
    await press('[data-start-custom]');
    assert.equal(await loc('[data-target]').count(), 4);
    assert.equal(await loc('[data-slot]').count(), 5);
    await loc('.run-head').scrollIntoViewIfNeeded();
    await checkWidth();
    await shot('giant-group');
    await press('[data-fire]');
    await press('[data-edit-copy]');
    assert.equal(await loc('[data-field="hp"]').inputValue(), '2345');
    await press('[data-nav="scenarios"]');
    await press('[data-stage="T02"]');
    await press('[data-current-build]');
    assert.equal(await loc('[data-slot]').count(), 5);
    assert.equal(await loc('[data-target]').count(), 3);
    assert.ok((await loc('[data-target="e1"]').innerText()).includes('50 / 50'));
    await loc('.compare-build>summary').click();
    await loc('[data-run-build]').selectOption('B7');
    await press('[data-apply-build]');
    assert.equal(await loc('[data-slot="0"]').getAttribute('data-round-id'), 'wounding_round');
    assert.equal(await loc('[data-target]').count(), 3);
    await press('[data-restore]');
    assert.equal(await loc('[data-slot]').count(), 3);
    await press('[data-slot="1"]');
    await press('[data-shift="1"]');
    assert.deepEqual(await loc('[data-slot]').evaluateAll(slots => slots.map(s => s.dataset.roundId)), ['reinforced', 'finisher', 'follow_up']);
    await press('[data-nav="editor"]');
    const edge = structuredClone(setup);
    edge.stage.name = '초기 체력과 최대 체력이 다른 장거리 상처 전환탄 실험';
    edge.stage.enemies = [{...edge.stage.enemies[0], hp: 12345678, initialHp: 1}];
    edge.build.magazine[4] = 'transmute_round';
    edge.build.ownedAmmo.transmute_round = 1;
    await loc('[data-import]').setInputFiles({name: 'edge.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(edge))});
    await page.waitForFunction(() => document.querySelector('.editor-message')?.textContent.includes('가져왔습니다'));
    await press('[data-start-custom]');
    assert.match(await loc('[data-target]').innerText(), /12,345,678/);
    assert.equal(await loc('[data-slot][data-unfired]').count(), 4);
    await checkWidth();
    await loc('.lab-slots').scrollIntoViewIfNeeded();
    const slotBounds = () => loc('[data-slot]').evaluateAll(slots => slots.map(s => {
      const box = s.getBoundingClientRect();
      return [...s.children].map(c => {
        const child = c.getBoundingClientRect();
        if (child.right > box.right + 1 || child.bottom > box.bottom + 1) throw new Error('탄창 칸 오버플로');
        return Math.round(child.top);
      });
    }));
    const baselines = await slotBounds();
    assert.ok(baselines.every(row => row.every((y,j) => Math.abs(y-baselines[0][j]) <= 1)));
    await shot('magazine');
    for (let i = 0; i < 5; i++) {
      await press(`[data-slot="${i}"]`);
      await press('[data-clear]');
    }
    assert.ok(await loc('[data-fire]').isDisabled());
    assert.equal(await loc('[data-round-id=""]').count(), 5);
    await slotBounds();
    assert.deepEqual(errors, []);
    console.log(name, '배치·이동·복제·삭제·4인 조우·저장·JSON·설정 복원·독립 빌드 전환 통과');
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
