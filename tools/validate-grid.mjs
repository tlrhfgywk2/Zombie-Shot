/* global window, document, location */
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const [url = 'http://127.0.0.1:5173/Zombie-Shot/', output = 'docs/validation/grid'] = process.argv.slice(2);
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });

async function check(width, height) {
  const touch = width === 390;
  const page = await browser.newPage({ viewport: { width, height }, isMobile: touch, hasTouch: touch });
  const errors = [];
  page.setDefaultTimeout(90000);
  page.on('pageerror', error => { errors.push(error.message); console.error(error.message); });
  const click = async locator => touch ? locator.tap() : locator.click();
  const press = selector => click(page.locator(selector).first());
  const capture = async (name, grid = true) => {
    await page.mouse.move(2, 2);
    await page.evaluate(() => { document.querySelector('main').scrollTop = 0; window.scrollTo(0, 0); });
    await page.waitForTimeout(450);
    await page.screenshot({ path: output + '/' + width + '-' + name + '.jpg', quality: 92 });
    const result = await page.evaluate(() => {
      const field = document.querySelector('.lab-field');
      const overflow = [...document.querySelectorAll('main,[data-copy],[data-slot],[data-target],.grid-forecast')]
        .filter(b => b.scrollWidth > b.clientWidth + 2).map(b => b.innerText.slice(0, 60));
      return { text: field.innerText, overflow };
    });
    console.log(width, name, JSON.stringify(result));
    assert.deepEqual(result.overflow, []);
    if (grid) assert.doesNotMatch(result.text, /\d\s*m\b|접근 0칸|잔여 기동력|이월|크레딧/);
    assert.equal(await page.locator('[data-presentation-debug],.presentation-debug:not([hidden]),.debug-overlay:not([hidden])').count(), 0);
  };

  // 일반 플레이 경로. 저장소를 수정하지 않고 첫 사격과 진행 중인 턴 복구를 검사한다.
  await page.goto(url);
  await press('[data-guide="gear"]');
  const gear = await page.locator('[data-guide-item="lightweightMagazine"]').innerText();
  assert.match(gear, /감염체 기동력 −20% \(성채수 강습 제외\)/);
  await press('.field-guide .mobility-help');
  await page.locator('#mobility-tip:popover-open').waitFor();
  await press('#mobility-tip button');
  await press('[data-close-guide]');
  await press('[data-new]');
  await page.locator('#operation-seed').fill('v004-0');
  await press('[data-confirm-new]');
  await page.locator('[data-enter]').waitFor();
  await capture('entry');
  await press('[data-enter]');
  await page.locator('[data-copy]').first().waitFor();
  await capture('empty');
  await press('.field-head .mobility-help');
  await page.locator('#mobility-tip:popover-open').waitFor();
  assert.match(await page.locator('#mobility-tip').innerText(), /기동력이 높을수록 더 자주, 더 멀리 전진합니다/);
  await capture('help');
  await press('#mobility-tip button');
  await press('[data-copy][data-round=standard]');
  await capture('before');
  await press('[data-fire]');
  await page.waitForFunction(() => document.querySelector('[data-turns]')?.innerText === '1'
    && document.querySelector('.run-content')?.dataset.phase === 'planning');
  const hand = () => page.locator('[data-copy]').evaluateAll(nodes => nodes.map(c => c.dataset.copy));
  const restored = await hand();
  await capture('after');
  await page.reload();
  await press('[data-continue]');
  await page.locator('[data-copy]').first().waitFor();
  assert.match(await page.locator('.target-card').innerText(), /거리 6칸/);
  assert.equal(await page.locator('[data-turns]').innerText(), '1');
  assert.deepEqual(await hand(), restored);
  await capture('resume');

  // 1턴을 마치고 복구한 실제 손패로 정비 통로를 통과하고 두 번째 경로를 선택한다.
  const shots = [[3, 6, 5, 4], [1, 9, 4, 5], [10, 0, 7, 6]];
  for (const [i, ids] of shots.entries()) {
    for (const id of ids) await press('[data-copy="' + id + '"]');
    await press('[data-fire]');
    if (i < shots.length - 1) await page.waitForFunction(turn =>
      Number(document.querySelector('[data-turns]')?.textContent) === turn
      && document.querySelector('.run-content')?.dataset.phase === 'planning', i + 2);
  }
  await press('[data-results]');
  await press('[data-advance]');
  await press('[data-route="encounter-2-2"]');
  await page.locator('[data-enter]').waitFor();
  await capture('route');
  await press('[data-enter]');
  await page.locator('[data-target]').first().waitFor();
  assert.deepEqual(await page.locator('.tile-distance').allTextContents(), ['거리 9칸', '거리 8칸']);
  await capture('play');
  assert.equal(await page.locator('[data-in-blast-range]').count(), 1);
  await press('[data-target$="-e2"]');
  assert.equal(await page.locator('[data-in-blast-range][data-target$="-e1"]').count(), 1);
  await capture('play-8');
  await press('[data-home]');
  await press('[data-new]');
  await page.locator('#operation-seed').fill('v004-0');
  await press('[data-confirm-new]');
  await press('[data-enter]');
  await page.locator('[data-copy]').first().waitFor();
  assert.match(await page.locator('.target-card').innerText(), /거리 7칸/);
  await capture('restart');

  // 빈 브라우저 컨텍스트의 테스트 저장소에서만 도입 전 수문 입구를 복구한다.
  const old = readFileSync(new URL('../src/run/fixtures/v20-meter-gate.json', import.meta.url), 'utf8');
  await page.evaluate(data => window.localStorage.setItem('zombie-shot.extraction.v20.deck-v2', data), old);
  await page.reload();
  await press('[data-resume-old="v20"]');
  await page.locator('[data-copy]').first().waitFor();
  assert.match(await page.locator('.target-card').innerText(), /\d\s*m\b/);
  assert.equal(await page.locator('.mobility-help, .tile-distance').count(), 0);
  await capture('legacy', false);
  assert.deepEqual(errors, []);
  if (process.argv.includes('--play')) return page.close();

  // 실제 컴포넌트를 별도 문서에 마운트한다. 테스트 진입점·상태 변경 코드는 게임에 넣지 않는다.
  await page.route('**/grid-fixture.html', route => route.fulfill({ contentType: 'text/html',
    body: '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body><div id="app"></div></body></html>' }));
  await page.goto(new URL('grid-fixture.html', url).href);
  await page.evaluate(async () => {
    const base = new URL('./src/', location.href);
    await import(new URL('style.css', base).href);
    const g = Object.assign({}, ...await Promise.all(['run/RunView', 'run/RunScreens', 'run/RunBattle', 'run/campaign', 'run/content',
      'presentation/GamePresentation', 'presentation/RangeLines', 'prototype/CombatController', 'prototype/labMonsters',
      'prototype/labEncounter', 'buildInfo'].map(file => import(new URL(file + '.ts', base).href))));
    const preview = g.CombatController.prototype.preview;
    g.CombatController.prototype.preview = function() { window.controller = this; return preview.call(this); };
    const main = document.createElement('main');
    main.className = 'combat-lab campaign';
    main.dataset.runPhase = 'combat';
    main.innerHTML = '<header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div><span class="build-id"></span></header><div class="run-hud"></div><div class="run-content"></div><div class="kit-dock"></div>';
    main.querySelector('.build-id').textContent = g.BUILD_LABEL;
    document.querySelector('#app').append(main);
    const canvas = document.createElement('div');
    canvas.className = 'lab-scene';
    const scene = new g.GamePresentation(canvas);
    const content = main.querySelector('.run-content');
    let stop;
    window.fixture = (name, turns, target, magazine, tile) => {
      stop?.();
      const run = g.createV25Operation('거리-검증');
      run.depth = name === 'extraction-gate' ? 8 : name === 'silo' ? 5 : name === 'service-door' ? 1 : 2;
      if (magazine) run.attachments = { magazine };
      for (let i = 0; i < 200; i++) {
        const options = g.routeOptions(String(i), run.depth, [], 'grid-v1', run.version);
        const e = options.find(o => o.stage.id === name);
        if (!e) continue;
        run.schedule = Array(g.positionAt(run.depth, run.version)).fill(e);
        break;
      }
      run.phase = 'combat';
      const encounter = g.currentEncounter(run);
      if (encounter.stage.id !== name) throw Error('전장 누락');
      encounter.appliedMutationIds = g.mutationOrder(run.seed, encounter).slice(0, g.mutationLimit(run));
      main.querySelector('.run-hud').innerHTML = g.statusStrip(run);
      main.querySelector('.kit-dock').innerHTML = g.kit(run);
      stop = g.mountRunBattle(content, canvas, scene, run, hp => {
        main.querySelector('[data-hp]').textContent = hp;
        main.querySelector('[data-hp-bar]').value = hp;
      }, () => {});
      const game = window.controller;
      let state = game.state;
      if (name === 'extraction-gate') {
        for (let i = 0; i < turns; i++) {
          state.playerHp = 500;
          const c = state.deck.hand[0];
          state = [...g.resolveLabVolley(state, [c.round], game.loadout, 'current', { copyIds: [c.id] })].at(-1).state;
        }
      } else {
        // 고립시킨 충각수와 파열낭의 실제 AI 주기를 진행한다.
        if (turns) state.enemies = [state.enemies[target]];
        for (let i = 0; i < turns; i++) g.act(state.arena, state.enemies, state.enemies[0], true);
        state.turns = turns;
      }
      state.playerHp = 5;
      if (tile) state.enemies[target].grid.tile = tile;
      game.state = state;
      scene.resetLabScene();
      game.selectTarget(state.enemies[turns ? 0 : target].id);
    };
    window.positions = () => {
      const arena = scene.labArena;
      const rect = canvas.getBoundingClientRect();
      const selected = window.controller.state.targetId;
      return window.controller.state.enemies.filter(e => e.hp).map(e => {
        const actor = arena.actors.get(e.id);
        const clip = arena.target(e.id).project(scene.camera);
        return { id: e.id, x: rect.x + (clip.x + 1) * rect.width / 2, y: rect.y + (1 - clip.y) * rect.height / 2,
          tile: e.grid.tile, error: Math.abs(actor.model.root.position.z - g.tileDepth(e.grid.tile)),
          secondary: actor.blastRing.visible, ring: actor.ring.visible, selected: e.id === selected, dashed: arena.lines.dashed.visible };
      });
    };
  });
  const points = () => page.evaluate(() => window.positions());
  const stable = async () => {
    await page.waitForFunction(() => window.positions().every(p => p.error < 1e-7 && p.ring === p.selected));
    const formation = await points();
    const center = formation.find(p => p.selected);
    const expected = formation.filter(p => !p.selected && Math.abs(p.tile - center.tile) <= 1).map(p => p.id);
    assert.deepEqual(formation.filter(p => p.secondary).map(p => p.id), expected);
    assert.deepEqual(await page.locator('[data-in-blast-range][aria-description*="범위"]').evaluateAll(cards =>
      cards.map(c => c.dataset.target)), expected);
    assert.equal(await page.locator('[data-target][aria-pressed="true"]').count(), 1);
    return formation;
  };
  async function setup(name, turns = 0, target = 0, magazine, tile) {
    await page.evaluate(args => window.fixture(...args), [name, turns, target, magazine, tile]);
    return stable();
  }
  const aim = async () => {
    const all = await stable();
    for (const { id, x, y } of all.slice().reverse()) {
      if (touch) await page.touchscreen.tap(x, y);
      else await page.mouse.click(x, y);
      assert.equal((await points()).find(p => p.selected)?.id, id, '모델 선택 실패 ' + id);
    }
    for (const { id } of all) {
      await press('[data-target="' + id + '"]');
      assert.equal((await points()).find(p => p.selected)?.id, id, '카드 선택 실패 ' + id);
    }
    console.log(width, '모델·카드 선택', all.length);
  };
  const fire = async () => {
    const turn = Number(await page.locator('[data-turns]').innerText());
    await press('[data-copy][data-round=standard]');
    await press('[data-fire]');
    await page.waitForFunction(t => Number(document.querySelector('[data-turns]').textContent) === t + 1
      && document.querySelector('.run-content').dataset.phase === 'planning', turn);
    return stable();
  };
  assert.deepEqual((await setup('furnace')).map(p => p.tile), [6, 7, 7, 8]);
  assert.deepEqual(await page.locator('.tile-distance').allTextContents(), ['거리 6칸', '거리 7칸', '거리 7칸', '거리 8칸']);
  await capture('furnace');
  assert.equal(await page.locator('[data-in-blast-range]').count(), 2);
  await press('[data-target$="-e2"]');
  assert.equal(await page.locator('[data-in-blast-range]').count(), 3);
  await capture('play-7');
  await aim();
  await press('[data-target$="-e3"]');
  await stable();
  await capture('shared-7');
  await page.locator('[data-target$="-e4"]').press('Enter');
  assert.equal(await page.locator('[data-target$="-e4"]:focus').count(), 1);
  assert.equal((await stable()).find(p => p.selected).tile, 8);
  await capture('edge-8');
  await page.evaluate(() => {
    const game = window.controller;
    game.state.enemies[3].hp = 1;
    game.selectTarget(game.state.targetId);
  });
  await press('[data-copy][data-round=standard]');
  const firing = await page.evaluate(() => {
    document.querySelector('[data-fire]').click();
    return [document.querySelectorAll('[data-in-blast-range]').length,
      document.querySelectorAll('[data-target][aria-pressed=true]').length,
      window.positions().some(p => p.secondary || p.ring)];
  });
  assert.deepEqual(firing, [0, 0, false]);
  await page.waitForFunction(() => window.controller.state.phase === 'planning');
  assert.equal((await stable()).length, 3);
  await capture('retarget');
  assert.equal((await setup('bunker', 5))[0].tile, 4);
  assert.match(await page.locator('.target-card').innerText(), /돌진 3칸[\s\S]*다음 턴\s*피해 2/);
  await capture('charge-4');
  assert.equal((await fire())[0].tile, 1);
  assert.match(await page.locator('.target-card').innerText(), /접근 1칸[\s\S]*이번 턴\s*피해 2/);
  await capture('charge-1');
  assert.equal((await fire())[0].tile, 0);
  await capture('contact');
  assert.equal((await setup('furnace', 4))[0].tile, 3);
  assert.match(await page.locator('.target-card').innerText(), /이동 후 파열 위험/);
  await capture('rupture-3');
  assert.equal((await fire())[0].tile, 2);
  assert.match(await page.locator('.target-card').innerText(), /전진 준비[\s\S]*처치 시 피해 1/);
  await capture('rupture-2');
  for (const magazine of ['tacticalMagazine', 'lightweightMagazine']) {
    assert.equal((await setup('service-door', 0, 0, magazine))[0].dashed, false);
    assert.match(await page.locator('.target-card').innerText(), /전진 준비/);
    await capture(magazine);
    assert.equal((await fire())[0].tile, 7);
  }
  assert.equal((await setup('furnace', 1, 2))[0].tile, 7);
  await capture('leap-7');
  assert.equal((await fire())[0].tile, 4);
  await capture('leap-4');
  assert.equal((await setup('silo'))[0].tile, 11);
  await capture('far');
  for (const tile of [16, 22]) {
    assert.equal((await setup('service-door', 0, 0, undefined, tile))[0].tile, tile);
    await capture(tile === 16 ? 'extended' : 'extended-22');
  }
  assert.ok((await setup('extraction-gate', 5)).length >= 5);
  await capture('waves');
  await press('[data-target^="escort-2"]');
  await stable();
  await capture('waves-switch');
  if (touch) assert.ok(await page.locator('.lab-targets').evaluate(strip => strip.scrollLeft > 0));
  await aim();
  const before = await page.evaluate(() => JSON.stringify(window.controller.state));
  await page.setViewportSize({width: height, height: width});
  await page.waitForTimeout(600);
  await page.setViewportSize({width, height});
  await stable();
  await capture('resized');
  assert.equal(await page.evaluate(() => JSON.stringify(window.controller.state)), before);
  await setup('furnace');
  await page.evaluate(() => {
    const game = window.controller;
    game.state.deck.hand = ['pulse_shock_round', 'transmute_round', 'highExplosive', 'split_round', 'standard', 'vulnerability']
      .map((round, id) => ({ round, id, mod: 'retain' }));
    game.state.remainingAmmo = Object.fromEntries(game.state.deck.hand.map(c => [c.round, 1]));
    game.state.enemies[0].vulnerable = { percent: 125, remaining: 12 };
    game.state.enemies[0].wound = 18;
    game.state.enemies[0].explosionStack = 12;
    game.selectTarget(game.state.targetId);
  });
  for (let i = 0; i < 4; i++) await click(page.locator('[data-copy]').nth(i));
  await stable();
  await capture('full');
  await setup('furnace');
  await page.evaluate(() => {
    const game = window.controller;
    game.state.enemies.slice(1).forEach(e => { e.hp = 0; });
    game.state.enemies[0].hp = 1;
    game.selectTarget(game.state.targetId);
  });
  for (let i = 0; i < 4; i++) await click(page.locator('[data-copy]').nth(i));
  assert.equal((await points())[0].dashed, false);
  await capture('unfired');
  assert.deepEqual(errors, []);
  await page.close();
}

try {
  for (const [width, height] of [[1440, 900], [390, 844]]) await check(width, height);
} finally { await browser.close(); }
