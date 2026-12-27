/* global document */
// 실제 장전·투척 버튼의 키보드, 마우스, 터치 경로를 함께 확인한다.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createServer } from 'vite';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const out = process.env.COMBAT_VALIDATION_DIR ?? 'simulation/expedition.local/chamber';
await mkdir(out, { recursive: true });
const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } });
await server.listen();
const base = 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
const urls = (n, kit = 'control', c = 4, items = 'decoy,flash', seed = '체험') =>
  base +
  '?runDebug=1&operation=d&encounter=' +
  n +
  '&items=' +
  items +
  '&capacity=' +
  c +
  '&build=' +
  kit +
  '&seed=' +
  seed +
  '#continue';
const errors = [];
async function setup(mobile, url) {
  const p = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    hasTouch: mobile,
    isMobile: mobile,
  });
  p.setDefaultTimeout(20000);
  p.on('pageerror', (e) => {
    console.log('error', String(e));
    errors.push(String(e));
  });
  await p.goto(url);
  await p.waitForTimeout(450);
  const click = async (sel) => p.locator(sel)[mobile ? 'tap' : 'click']();
  const snap = async (name) => {
    await p.waitForTimeout(320);
    assert.ok(await p.evaluate(() => document.body.scrollWidth <= document.documentElement.clientWidth), name);
    await p.screenshot({ path: out + '/' + (mobile ? 'm-' : 'd-') + name + '.png' });
  };
  const save = async () =>
    p.evaluate(() =>
      JSON.parse(
        sessionStorage.getItem(Object.keys(sessionStorage).find((k) => k.startsWith('six.practice'))) ||
          localStorage.getItem('zombie-shot.expedition-d.v28') ||
          'null'
      )
    );
  const load = async () => {
    if (mobile) await click('[data-view=load]');
  };
  const field = async () => {
    if (mobile) await click('[data-view=field]');
  };
  const fill = async (n) => {
    const all = await p.locator('[data-copy]').all();
    for (const c of all.slice(0, n)) await c[mobile ? 'tap' : 'click']();
  };
  const begin = async () => {
    if (await p.locator('[data-enter]').count()) await click('[data-enter]');
    await p.locator('[data-fire]').waitFor({ state: 'attached' });
  };
  return { p, snap, save, click, load, field, fill, begin };
}
try {
  for (const m of [false, true]) {
    const { p, click, save, load, begin, snap } = await setup(m, urls(2, 'direct', 6).replace('#', '&chamber=1#'));
    try {
      await begin();
      await load();
      const hand = await p
        .locator('[data-copy]')
        .evaluateAll((cards) => cards.map((c) => ({ id: c.dataset.copy, kind: c.dataset.round })));
      const pair = hand.filter((c, i) => hand.some((d, j) => i !== j && c.kind === d.kind));
      const others = hand.filter((c) => !pair.slice(0, 2).includes(c));
      const pick = (c) => click('[data-copy="' + c.id + '"]');
      await pick(others[0]);
      await pick(pair[0]);
      await click('[data-carry]');
      assert.equal((await save()).draft.reserveId, Number(pair[0].id));
      await click('[data-slot="1"]');
      await pick(pair[1]);
      assert.equal((await save()).draft.slots[1], Number(pair[1].id));
      assert.equal((await save()).draft.reserveId, undefined);
      await snap('changed');
      await click('[data-carry]');
      await pick(others[1]);
      assert.equal((await save()).draft.reserveId, undefined);
    } finally {
      await p.close();
    }
  }
  for (const m of [false, true]) {
    const { p, snap, click, load, field, fill, begin, save } = await setup(m, urls(2));
    try {
      await begin();
      await load();
      await snap('blank');
      await fill(4);
      if (m) await click('[data-carry]');
      else {
        await p.locator('[data-carry]').focus();
        await p.keyboard.press('Space');
      }
      const draft = (await save()).draft;
      assert.equal(draft.reserveId, draft.slots[3]);
      await snap('carry');
      await field();
      await click('[data-kind=flash]');
      await p.keyboard.press('ArrowRight');
      await p.keyboard.press('Escape');
      assert.equal((await save()).throwables.filter(Boolean).length, 2);
      await click('[data-kind=decoy]');
      await p.keyboard.press('ArrowLeft');
      await p.keyboard.press('ArrowLeft');
      await snap('decoy');
      assert.ok(await p.locator('[data-fire]').isDisabled());
      if (m) await click('[data-confirm]');
      else await p.keyboard.press('Enter');
      const one = await save();
      console.log('decoy', one.inFlight);
      assert.equal(one.inFlight?.length, 1);
      assert.equal(one.inFlight[0].throwAim.center, 5);
      await p.reload();
      await begin();
      await snap('resume');
      assert.equal((await save()).inFlight.length, 1);
      await click('[data-kind=flash]');
      await click('[data-adjust="1"]');
      await snap('flash');
      await click('[data-confirm]');
      const two = await save();
      assert.equal(two.inFlight.length, 2);
      assert.equal(two.throwables.filter(Boolean).length, 0);
      assert.deepEqual(two.draft.slots, draft.slots);
      assert.equal(two.draft.reserveId, draft.reserveId);
      assert.equal(two.draft.targetId, draft.targetId);
      assert.notEqual(two.inFlight.at(-1).throwAim.targetId, draft.targetId);
      await load();
      await snap('returned');
      await p.waitForTimeout(400);
      if (m) await click('[data-fire]');
      else await p.keyboard.press('r');
      await p.waitForTimeout(120);
      console.log('fired', (await save()).phase, (await save()).inFlight?.length);
      assert.equal((await save()).inFlight?.length, 3);
      await p.reload();
      await begin();
      await load();
      await snap('locked');
      console.log(
        'chamber',
        await p.locator('[data-chamber]').innerText(),
        await p.locator('[data-fire]').textContent()
      );
      assert.match(await p.locator('[data-fire]').innerText(), /약실 1발/);
      await click('[data-fire]');
      await p.waitForTimeout(2200);
      assert.equal((await save()).inFlight?.length, 4);
      await snap('after');
      console.log('after', (await save()).phase, (await save()).inFlight?.length);
    } finally {
      await p.close();
    }
  }
  for (const m of [false, true]) {
    const { p, snap, begin, click, fill, load, save } = await setup(m, base);
    try {
      await click('[data-new]');
      await p.locator('#operation-seed').fill('검증');
      await click('[data-confirm-new]');
      await p.waitForTimeout(500);
      await begin();
      await load();
      await snap('ordinary');
      assert.equal(await p.locator('[data-chamber]').count(), 0);
      await fill(4);
      await snap('ordinaryfull');
      assert.equal(await p.locator('[data-carry]').count(), 0);
      const shop = await p.evaluate(async () => {
        const c = await import('/Zombie-Shot/src/run/campaign.ts');
        const { playFourFight } = await import('/Zombie-Shot/src/simulation/FourEncounterPolicy.ts');
        let r = c.createOperation('상품');
        for (let i = 0; i < 2; i++) {
          const id = c.currentEncounter(r).id;
          r = c.enterEncounter(r, id, 0, r.revision);
          r = c.finishFight(r, id, playFourFight(r).volleys, r.revision);
          r = c.acknowledgeResults(r, r.revision);
          if (i === 0) {
            r = c.buyThrowable(r, r.throwableOffer.id, r.revision);
            r = c.advanceRun(r, r.revision);
            r = c.chooseRoute(r, r.routes[0].id, r.revision);
          }
        }
        localStorage.setItem('zombie-shot.expedition-d.v28', JSON.stringify(r));
        return r;
      });
      assert.equal(shop.phase, 'shop');
      await p.goto(base + '#continue');
      await p.reload();
      await p.waitForTimeout(500);
      const select = p.locator('[data-replacement]');
      await select.selectOption({ index: 2 });
      await select.scrollIntoViewIfNeeded();
      await snap('replace');
      await click('[data-cancel-replacement]');
      assert.equal((await save()).credits, 2);
      assert.equal(await select.inputValue(), '');
      await select.selectOption({ index: 1 });
      await click('[data-buy-throwable]');
      await p.waitForTimeout(360);
      assert.equal((await save()).credits, 0);
      await snap('purchased');
      assert.equal((await save()).throwables[0].id, shop.throwableOffer.id);
      console.log('shop OK', m);
    } finally {
      await p.close();
    }
    for (const [n, k, c, seed] of [
      [20, 'control', 4, '심장'],
      [11, 'control', 6, '검증'],
      [1, 'wound', 6, '끝'],
    ]) {
      const { p, snap, click, load, fill, begin } = await setup(m, urls(n, k, c, 'frag,pressure', seed));
      try {
        await begin();
        await load();
        await fill(c);
        if (n === 1) {
          assert.ok((await p.locator('[data-unfired]').count()) > 0);
          await p.locator('.lab-slots').evaluate((el) => {
            el.scrollLeft = el.scrollWidth;
          });
          await p.locator('[data-slot="5"]').scrollIntoViewIfNeeded();
          await p.evaluate(() => {
            document.querySelector('main').scrollTop = 0;
          });
        }
        await snap('fill' + n);
        if (k !== 'wound') {
          await click('[data-carry]');
          await snap('carry' + n);
          if (n === 20) assert.match(await p.locator('body').innerText(), /4번 미발사 · 박동 실패/);
        }
        console.log(
          'edge',
          m,
          n,
          await p.locator('.plan-summary').innerText(),
          await p.locator('[data-unfired]').count(),
          await p.locator('.lab-slots').evaluate((el) => [el.scrollLeft, el.scrollWidth, el.clientWidth]),
          await p.evaluate(() => document.body.scrollWidth)
        );
      } finally {
        await p.close();
      }
    }
  }
  for (const m of [false, true]) {
    const { p, load, begin, click, save, snap } = await setup(
      m,
      urls(11, 'shock', 4, 'flash,frag', '검증').replace('#', '&chamber=1#')
    );
    try {
      await begin();
      await load();

      const card = async (shock, index = 0) => {
        const all = await p
          .locator('[data-copy]')
          .evaluateAll((list) =>
            list.map((el) => ({ k: el.dataset.round, id: el.dataset.copy, used: el.getAttribute('aria-pressed') }))
          );
        const chosen = all.filter((c) => c.used === 'false' && c.k.includes('shock') === shock)[index];
        assert.ok(chosen, JSON.stringify(all));
        await click('[data-copy="' + chosen.id + '"]');
      };
      await card(true);
      await card(false);
      await click('[data-carry]');
      await click('[data-fire]');
      await p.reload();
      await begin();
      await load();
      await card(false);
      await click('[data-discharge="0"]');
      assert.ok(Number.isInteger((await save()).draft.dischargeId));
      await snap('discharge');
      await click('[data-carry]');
      assert.equal((await save()).draft.dischargeId, undefined);
      await snap('conflict');
      await click('[data-carry]');
      assert.equal((await save()).draft.dischargeId, undefined);
      await click('[data-discharge="-1"]');
      const armed = (await save()).draft.dischargeId;
      await click('[data-carry]');
      assert.equal((await save()).draft.dischargeId, armed);
      assert.equal(await p.evaluate(() => document.documentElement.scrollTop), 0);
      await snap('chambercharge');
      await p.reload();
      await begin();
      await load();
      assert.equal((await save()).draft.dischargeId, armed);
      await click('[data-fire]');
      assert.equal((await save()).inFlight.at(-1).dischargeId, armed);
      console.log('방출', m, armed);
    } finally {
      await p.close();
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
