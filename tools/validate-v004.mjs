/* global window, document, location */
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright'
);
const [url, checkpoint, output] = process.argv.slice(2);
const examples = JSON.parse(readFileSync(checkpoint, 'utf8'));
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
const key = 'zombie-shot.extraction.v20.deck-v2';
async function inspect(width, height) {
  const touch = width === 390;
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  const errors = [];
  page.on('pageerror', (error) => {
    errors.push(error.message);
    console.error(error);
  });
  page.setDefaultTimeout(10000);
  const loc = (s) => page.locator(s);
  const click = async (s, i = 0) => {
    const target = loc(s).nth(i);
    if (touch) await target.tap();
    else await target.click();
  };
  const shot = async (name) => {
    await page.mouse.move(1, 1);
    if (['hot', 'long', 'lethal', 'waves', 'boss', 'full', 'cool'].includes(name))
      await page.evaluate(() => {
        window.scrollTo(0, 0);
        document.body.scrollTop = document.querySelector('#app').scrollTop = document.querySelector('main').scrollTop = 0;
      });
    await page.waitForTimeout(300);
    await page.screenshot({ path: output + '/' + width + '-' + name + '.jpg', quality: 87 });
    const overflow = await page.evaluate(() => {
      const main = document.querySelector('main');
      return [
        main.scrollWidth - main.clientWidth,
        ...[
          ...document.querySelectorAll(
            '[data-copy],[data-slot],[data-target],.routes article,.floor-offers button,.copy-picker button'
          ),
        ]
          .filter((b) => b.scrollWidth - b.clientWidth > 2)
          .map((b) => [b.innerText, b.scrollWidth - b.clientWidth]),
      ];
    });
    console.log(width, name, overflow);
    assert.deepEqual(overflow, [0]);
    assert.equal(
      await loc('[data-presentation-debug],.presentation-debug:not([hidden]),.debug-overlay:not([hidden])').count(),
      0
    );
  };
  await page.goto(url + '?rules=v20');
  await loc('[data-new]').waitFor();
  const restore = async (name) => {
    await page.evaluate(([key, run]) => localStorage.setItem(key, JSON.stringify(run)), [key, examples[name]]);
    await page.reload();
    await click('[data-continue]');
    await loc('main[data-run-phase="' + examples[name].phase + '"]').waitFor();
    await shot(name);
  };
  // 새 작전과 판본 19의 이어하기를 한 브라우저에서 모두 검증한다.
  await page.evaluate(
    ([key, examples]) => {
      localStorage.setItem('zombie-shot.extraction.linear.v19.deck-v1', JSON.stringify(examples.oldDeck));
      localStorage.setItem(key, JSON.stringify(examples.route3));
    },
    [key, examples]
  );
  await page.reload();
  await click('[data-resume-old]');
  await loc('[data-enter]').waitFor();
  assert.match(await loc('.run-hud').innerText(), /1층\s*·\s*1\s*\/\s*8/);
  await click('[data-enter]');
  await loc('[data-copy]').first().waitFor();
  assert.equal(await loc('[data-copy][data-round=standard] [data-ammo-stat=heat] b').first().innerText(), '+14');
  await page.goto(url + '?rules=v20');
  await loc('[data-continue]').waitFor();
  await restore('route3');
  await click('[data-route]', 1);
  await loc('[data-enter]').waitFor();
  await shot('anomaly');
  await restore('shop');
  assert.equal(await loc('[data-offer-kind=ammo]').count(), 3);
  await click('[data-shop-tab=remove]');
  await click('[data-open-remove]');
  await shot('remove');
  await click('[data-cancel]');
  await restore('modifiedShop');
  await click('[data-shop-tab=remove]');
  await click('[data-open-remove]:has(.mod-badge)');
  assert.match(await loc('[data-terms]').innerText(), /개조도 함께 사라집니다/);
  await shot('warning');
  await click('[data-cancel]');
  await restore('reward');
  await restore('perk');
  await click('[data-perk]');
  await loc('[data-mod]').first().waitFor();
  await shot('mod');
  await click('[data-mod]');
  await loc('[data-mod-copy]').first().waitFor();
  await shot('copies');
  await click('[data-mod-copy]');
  await loc('[data-mod-confirm]').waitFor();
  await shot('confirm');
  await page.reload();
  await click('[data-continue]');
  await click('[data-mod-confirm]');
  await loc('[data-enter]').waitFor();
  await shot('next');
  await restore('combat');
  await click('[data-copy]', 0);
  await click('[data-manage]');
  await page.keyboard.press('Space');
  await page.keyboard.press('r');
  assert.equal(await loc('[data-fill]').innerText(), '1/4');
  assert.equal(await loc('[data-item]').count(), 0);
  await click('[data-close]');
  await click('[data-copy]', 1);
  await click('[data-copy]', 2);
  await click('[data-copy]', 3);
  await shot('full');
  // 아래부터 시험용 배치. 실제 저장 검증을 건너뛰는 경로는 게임 번들에 포함하지 않는다.
  await page.route('**/fixture.html', (request) =>
    request.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body><div id="app"></div></body></html>',
    })
  );
  await page.goto(new URL('fixture.html', url).href);
  await page.evaluate(async () => {
    const base = new URL('./src/', location.href);
    await import(new URL('style.css', base).href);
    await import(new URL('run/RunView.ts', base).href);
    const load = (path) => import(new URL(path + '.ts', base).href);
    const g = Object.assign(
      {},
      ...(await Promise.all(
        [
          'prototype/CombatController',
          'run/campaign',
          'run/RunScreens',
          'prototype/labEncounter',
          'prototype/ammoDeck',
          'run/content',
          'run/RunBattle',
          'run/RunEquipment',
          'presentation/GamePresentation',
        ].map(load)
      ))
    );
    const preview = g.CombatController.prototype.preview;
    g.CombatController.prototype.preview = function () {
      window.game = this;
      return preview.call(this);
    };
    const host = document.createElement('main');
    host.className = 'combat-lab campaign';
    host.dataset.runPhase = 'combat';
    host.innerHTML =
      '<header class="mission-mast"></header><div class="run-hud"></div><div class="run-content"></div><div class="kit-dock"></div>';
    document.querySelector('#app').replaceChildren(host);
    const content = host.querySelector('.run-content');
    const canvas = document.createElement('div');
    canvas.className = 'lab-scene';
    const scene = new g.GamePresentation(canvas);
    window.bossPoint = () => {
      const clip = scene.labArena.target(window.game.state.enemies[0].id).project(scene.camera);
      const rect = canvas.querySelector('canvas').getBoundingClientRect();
      return [rect.x + ((clip.x + 1) * rect.width) / 2, rect.y + ((1 - clip.y) * rect.height) / 2];
    };
    const equipment = g.mountEquipment(host, () => {
      throw Error('장비 변경 금지');
    });
    let stop;
    window.fixture = (name) => {
      stop?.();
      scene.resetLabScene();
      host.scrollTop = 0;
      const run = g.createV20Operation('브라우저-경계');
      run.phase = 'combat';
      run.hp = 5;
      run.perks = ['quick', 'reload', 'reserve', 'confirm'];
      run.attachments = { grip: 'texturedGrip' };
      run.ownedAttachments = ['texturedGrip', 'secondRoundGrip'];
      run.attachmentLevels = { texturedGrip: 2, secondRoundGrip: 3 };
      const boss = name === 'waves';
      if (boss) {
        run.depth = 8;
        run.schedule[3] = g.routeOptions(run.seed, 8, [])[0];
      }
      const e = g.currentEncounter(run);
      e.appliedMutationIds = [];
      if (['hot', 'cool'].includes(name)) e.zone = 'hot';
      if (name === 'long') run.attachments.magazine = 'openingExtendedMagazine';
      host.querySelector('.run-hud').innerHTML = g.statusStrip(run);
      host.querySelector('.kit-dock').innerHTML = g.kit(run);
      host.querySelector('[data-manage]').onclick = () => equipment.show(run);
      stop = g.mountRunBattle(
        content,
        canvas,
        scene,
        run,
        () => {},
        () => {}
      );
      const game = window.game;
      let s = game.state;
      if (boss) {
        for (let i = 0; i < 29; i++) {
          s.playerHp = 9999;
          const c = s.deck.hand[0];
          s = [...g.resolveLabVolley(s, [c.round], game.loadout, 'current', { copyIds: [c.id] })].at(-1).state;
        }
        s.playerHp = 5;
        game.state = s;
      } else {
        const types =
          name === 'long'
            ? [
                'pulse_shock_round',
                'amplify_round',
                'transmute_round',
                'standard',
                'standard',
                'copy',
                'overheat_round',
                'serrated_round',
                'reserve_shock_round',
                'highExplosive',
                'insulate_round',
                'preserve_round',
              ]
            : ['overheat_round', 'standard', 'reinforced', 'finisher', 'standard', 'standard'];
        s.deck.hand = types.map((round, id) => ({
          round,
          id,
          mod:
            name === 'long'
              ? [
                  'rapid',
                  'light',
                  'incendiary',
                  'sustain',
                  'preheat',
                  'retain',
                  'incendiary',
                  'rapid',
                  'preheat',
                  'sustain',
                  'retain',
                  'light',
                ][id]
              : id === 4
                ? 'preheat'
                : id === 5
                  ? 'rapid'
                  : undefined,
        }));
        s.deck.retained = name === 'long' ? 2 : 0;
        s.deck.draw = [
          { round: 'standard', id: 40, mod: 'rapid' },
          { round: 'standard', id: 41, mod: 'light' },
        ];
        s.remainingAmmo = g.countRounds(s.deck.hand);
        if (name === 'lethal') s.enemies[0].hp = 1;
        s.weaponHeat = name === 'hot' ? 75 : name === 'cool' ? 108 : 0;
        s.weaponCharge = name === 'long' ? '12345678901234567890' : 0;
      }
      game.selectTarget(s.targetId);
    };
  });
  const fixture = (name) => page.evaluate((name) => window.fixture(name), name);
  for (const name of ['hot', 'lethal', 'long']) {
    await fixture(name);
    const count = name === 'long' ? 6 : 4;
    for (let i = 0; i < count; i++) await click('[data-copy]', i);
    await shot(name);
    if (name === 'hot') {
      assert.equal(await loc('[data-blocked]').count(), 2);
      await click('[data-manage]');
      await click('[data-equipment-slot=grip]');
      await shot('locked');
      await click('[data-close]');
      assert.equal(await loc('[data-blocked]').count(), 2);
    }
    if (name === 'lethal') assert.equal(await loc('[data-unfired]:not([data-blocked])').count(), 2);
    if (name === 'long') {
      await loc('.lab-choices').evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await shot('hand');
      await click('[data-pile=draw] summary');
      await shot('pile');
      await click('[data-quick]');
      await click('[data-copy]', 7);
      assert.ok(await loc('[data-quick]').isDisabled());
    }
  }
  await fixture('cool');
  await shot('cool');
  await click('[data-cool]');
  await loc('.run-content[data-phase=planning] [data-fire]').waitFor();
  assert.equal(await loc('[data-turns]').innerText(), '1');
  await fixture('waves');
  assert.equal(await loc('[data-target]').count(), 21);
  await click('[data-target]', 20);
  assert.equal(await loc('[data-target]').last().getAttribute('aria-pressed'), 'true');
  await shot('waves');
  const [x, y] = await page.evaluate(() => window.bossPoint());
  if (touch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  assert.equal(await loc('[data-target]').first().getAttribute('aria-pressed'), 'true');
  await shot('boss');
  await click('[data-target]', 20);
  await click('[data-target]', 0);
  assert.equal(await loc('[data-target]').first().getAttribute('aria-pressed'), 'true');
  assert.deepEqual(errors, []);
  await page.close();
}
try {
  for (const [w, h] of [
    [390, 844],
    [1440, 900],
  ])
    await inspect(w, h);
} finally {
  await browser.close();
}
