/* global document */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const output = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-run-recon');
await mkdir(output, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  await server.listen();
  const url = `http://127.0.0.1:${server.httpServer.address().port}/Zombie-Shot/`;
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport, hasTouch: viewport.width === 390 });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const press = selector => viewport.width === 390 ? page.locator(selector).tap() : page.locator(selector).click();
    const capture = async name => {
      assert.equal(await page.locator('main').evaluate(el => el.scrollWidth > el.clientWidth + 1), false);
      await page.screenshot({ path: join(output, viewport.width + '-' + name + '.jpg') });
    };
    await page.goto(url + '?seed=recon-ui');
    await press('[data-new]');
    await press('[data-manage]');
    await capture('empty');
    await press('[data-close]');
    await press('[data-map]');
    await capture('map');
    await press('[data-scan="1-2"]');
    await page.locator('.recon[open]').waitFor();
    assert.equal(await page.locator('[data-scan="1-1"]').count(), 1);
    await capture('scan');
    await page.reload();
    await press('[data-continue]');
    await press('[data-enter="1-2"]');
    const standard = page.locator('[data-round="standard"]');
    assert.equal(await standard.locator('[data-ammo-stat=damage] b').innerText(), '9');
    assert.equal(await standard.locator('[data-ammo-stat=heat] b').innerText(), '+14');
    await press('[data-round="standard"]');
    const before = await page.locator('[data-slot="0"]').elementHandle();
    await press('.run-kit summary');
    assert.ok(await page.locator('[data-manage]').isDisabled());
    assert.ok(await before.evaluate(el => el.isConnected && el.dataset.roundId === 'standard'));
    await page.locator('[data-manage]').scrollIntoViewIfNeeded();
    await capture('combat-lock');
    await page.goto(url + '?lab=1');
    await press('[data-start-recommended]');
    assert.equal(await standard.locator('[data-ammo-stat=damage] b').innerText(), '9');
    assert.equal(await standard.locator('[data-ammo-stat=heat] b').innerText(), '+14');

    // Render the production panel with a synthetic, fully owned inventory (layout stress fixture).
    await page.goto(url);
    await page.evaluate(async () => {
      const { createRun } = await import('./src/run/campaign.ts');
      const { mountEquipment } = await import('./src/run/RunEquipment.ts');
      const { ATTACHMENT_ORDER: ids, ATTACHMENT_DEFINITIONS: defs } = await import('./src/data/attachmentDefinitions.ts');
      const run = createRun('layout');
      run.ownedAttachments = [...ids];
      for (const id of ids) run.attachments[defs[id].slot] = id;
      mountEquipment(document.querySelector('main'), () => {}).show(run);
    });
    await press('[data-equipment-slot="rail"]');
    assert.equal(await page.locator('dialog[open] [data-item]').count(), 4);
    await capture('full');
    assert.deepEqual(errors, []);
    await page.close();
  }
  // Hold both tabs at the same displayed revision until their scan requests are queued.
  const context = await browser.newContext();
  const left = await context.newPage();
  await left.goto(url + '?seed=recon-lock');
  await left.locator('[data-new]').click();
  await left.locator('[data-enter="1-1"]').waitFor();
  const right = await context.newPage();
  await right.goto(url);
  await right.locator('[data-continue]').click();
  const key = 'zombie-shot.extraction.v1';
  await left.evaluate(key => new Promise(ready => {
    void navigator.locks.request(key, () => new Promise(release => {
      globalThis.releaseScanLock = release;
      ready();
    }));
  }), key);
  await Promise.all([left.locator('[data-scan="1-1"]').click(), right.locator('[data-scan="1-2"]').click()]);
  await left.evaluate(() => globalThis.releaseScanLock());
  await left.evaluate(key => navigator.locks.request(key, () => {}), key);
  const saved = await right.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  assert.equal(saved.inspected.length, 1);
  assert.equal(saved.scoutCharges, 1);
  assert.equal(saved.revision, 1);
  assert.equal(saved.phase, 'route');
  await context.close();
  console.log('Both viewports passed route, reload, locked combat, laboratory and inventory checks.');
} finally {
  await browser.close();
  await server.close();
}
