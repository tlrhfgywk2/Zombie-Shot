/* global document, MutationObserver, window */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { preview } from 'vite';

const playwright = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const { chromium } = playwright.default || playwright;
const output = process.env.RUN_CAPTURE_DIR || join(tmpdir(), 'zombie-shot-decisions');
const seed = process.env.RUN_DECISION_SEED || 'harbor-101';
const routePath = process.env.RUN_DECISION_PATH || 'LLRLLLLLLLLLLLLLLL';
const key = 'zombie-shot.extraction.v1';
const standard = Array(4).fill('standard');
const opening = ['reinforced', 'follow_up', 'split_round', 'reinforced'];
const profiles = { desktop: { width: 1440, height: 900 }, portrait: { width: 390, height: 844 } };
const reference = await build({ stdin: { resolveDir: process.cwd(), contents: [
  "export { startLabEncounter, resolveLabVolley, selectStartingTarget } from './src/prototype/labEncounter'",
  "export { runThreatForecast } from './src/prototype/labMonsters'",
  "export { MONSTERS } from './src/prototype/labArena'",
  "export { ammo } from './src/prototype/rules'",
  "export { decisionTarget } from './src/simulation/DecisionPolicy'",
].join('\n') }, bundle: true, write: false, format: 'esm', platform: 'node' });
const resolver = await import('data:text/javascript;base64,' + Buffer.from(reference.outputFiles[0].contents).toString('base64'));
const { ammo, MONSTERS, runThreatForecast, decisionTarget } = resolver;
const server = process.env.RUN_BROWSER_URL ? null : await preview({ preview: { host: '127.0.0.1', port: 0 } });
const url = process.env.RUN_BROWSER_URL || 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
const browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
  args: ['--enable-unsafe-swiftshader'] });
const errors = [];
const lastChange = paths => execFileSync('git', ['log', '-1', '--format=%H', '--', ...paths], { encoding: 'utf8' }).trim();
const report = { seed, sourceRevision: lastChange(['src', 'index.html', 'vite.config.ts', 'package-lock.json',
  ':(exclude)src/simulation/**', ':(exclude)**/*.test.ts']), policyRevision: lastChange(['src/simulation/DecisionPolicy.ts']),
  build: '', bundleSha256: '', input: 'Playwright mouse clicks and touch taps; in-game checkpoint replay',
  profiles, paired: [], campaign: {}, restart: {} };
await mkdir(output, { recursive: true });
const phase = page => page.locator('main').getAttribute('data-run-phase');
const save = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const stage = entry => entry.route[entry.depth - 1].find(node => node.id === entry.currentId).stage;

async function screen(profile, storageState) {
  const context = await browser.newContext({ viewport: profiles[profile], hasTouch: profile === 'portrait', storageState });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(url + '?seed=' + encodeURIComponent(seed));
  await page.locator('.build-id').waitFor();
  const click = async locator => {
    const button = typeof locator === 'string' ? page.locator(locator).first() : locator;
    if (profile === 'portrait') await button.tap();
    else await button.click();
  };
  await click(storageState ? '[data-continue]' : '[data-new]');
  await page.waitForFunction(() => document.querySelector('main').dataset.runPhase !== 'title');
  return { page, click, context, profile };
}

async function capture(ui, name, selector) {
  const { page, profile } = ui;
  await page.locator(selector).first().scrollIntoViewIfNeeded();
  const overflow = await page.locator('main').evaluate(el => el.scrollWidth > el.clientWidth + 1);
  assert.equal(overflow, false, 'horizontal overflow: ' + name);
  const path = join(output, profile + '-' + name + '.jpg');
  await page.screenshot({ type: 'jpeg', quality: 78, path });
}

async function magazine(ui, rounds) {
  const { page, click } = ui;
  if (rounds.length === 4 && rounds.every(r => r === 'standard')) {
    await click(page.getByRole('button', { name: '표준탄 채우기' }));
  } else {
    for (let i = 0; i < 4; i++) {
      const slot = page.locator('[data-slot]').nth(i);
      const round = rounds[i] || '';
      if (await slot.getAttribute('data-round-id') === round) continue;
      await click(slot);
      await click(round ? '[data-round="' + round + '"]' : '[data-clear]');
    }
  }
  const result = await page.locator('[data-slot]').evaluateAll(nodes => nodes.map(n => n.dataset.roundId).filter(Boolean));
  assert.deepEqual(result, rounds);
}

// Read the actual rendered 'last volley' record. The planner can render the final shot
// and close the encounter within one task, so retain emitted record nodes as they change.
async function observeShots(page) {
  await page.evaluate(() => {
    window.decisionObserver?.disconnect();
    window.decisionShots = [];
    window.decisionObserver = new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) {
        if (node.nodeName !== 'OL') continue;
        const shots = [...node.children].filter(li => li.querySelector('[data-final-damage]')).map(li => ({
          name: li.querySelector('.lab-shot-name').textContent.split(' · ')[1],
          target: li.querySelector('.lab-shot-detail summary').textContent.split(' · ')[1],
          direct: Number(li.querySelector('[data-final-damage]').textContent.replaceAll(',', '')),
        }));
        if (shots.length >= window.decisionShots.length) window.decisionShots = shots;
      }
    });
    window.decisionObserver.observe(document.querySelector('[data-log]'), { childList: true });
  });
}

async function cards(page) {
  return page.locator('[data-target]').evaluateAll(nodes => nodes.map(el => ({
    id: el.dataset.target, name: el.querySelector('strong').textContent.split(' · ')[1],
    text: el.querySelector('span').textContent + ' ' + (el.querySelector('[data-threat-turn]')?.textContent || ''),
    forecast: el.querySelector('[data-threat-turn]')?.textContent || '',
    inTurns: Number(el.querySelector('[data-threat-turn]')?.dataset.threatTurn || 0),
    warning: el.querySelector('[data-threat-turn="1"]')?.textContent || '', hp: parseFloat(el.querySelector('b').textContent),
    current: el.getAttribute('aria-pressed') === 'true', neighbors: el.querySelector('em')?.textContent || '',
  })));
}

// P2/P4 read the rounded distance, intent and neighbor IDs shown on the target cards.
function pickTarget(targets, hp) {
  const ordered = [...targets].sort((a, b) => a.hp - b.hp);
  return ordered.find(t => t.warning.includes('접촉 즉사') || (t.warning.includes('피해') && hp <= Number(t.warning.match(/피해\s*(\d+)/)?.[1])))
    ?? ordered.find(t => t.name !== '포격체' && !t.text.includes('2단계') && parseFloat(t.text) <= (t.name === '잔존자' ? 2.1 : 1.8))
    ?? ordered.find(t => t.name === '도약수') ?? ordered.find(t => t.name === '파열낭' && t.neighbors.includes('인접'))
    ?? ordered.find(t => t.name === '포격체') ?? ordered.find(t => t.current);
}

async function fight(ui, entry, recipe, { captureName, singleRound = false, targetRule = pickTarget } = {}) {
  const { page, click, profile } = ui;
  const encounter = stage(entry);
  let state = resolver.startLabEncounter(encounter, entry.ownedAmmo, undefined, entry.hp);
  const turns = [];
  const special = Object.keys(entry.ownedAmmo).filter(r => entry.ownedAmmo[r] > 0);
  assert.equal(Number(await page.locator('[data-turns]').textContent()), 0);
  assert.equal(Number(await page.locator('[data-weapon-heat]').textContent()), state.weaponHeat);
  assert.equal(await page.locator('[data-slot]:not([data-round-id=""])').count(), 0);
  assert.equal(await page.locator('[data-fire]').isDisabled(), true);
  while (state.phase === 'planning' && turns.length < 50) {
    const live = await cards(page);
    const forecasts = runThreatForecast(state.arena, state.enemies);
    for (const card of live) {
      const f = forecasts.get(card.id);
      assert.equal(card.inTurns, f?.inTurns || 0, 'displayed action window ' + card.id);
      if (f) assert.ok(card.forecast.includes(f.threat.kind === 'contact' ? '접촉 즉사' : '피해 ' + f.threat.damage));
    }
    const target = targetRule(live, state.playerHp);
    assert.equal(target.id, decisionTarget(state, 'P2'), encounter.id + ' UI targeting vs shared policy');
    const rounds = singleRound ? ['standard'] : state.turns ? standard : recipe;
    if (!target.current) await click('[data-target="' + target.id + '"]');
    await magazine(ui, rounds);
    const inventory = await page.locator('.lab-planner').evaluate(planner => {
      const selected = Number(planner.querySelector('[data-slot][aria-pressed=true]').dataset.slot);
      const stock = Object.fromEntries([...planner.querySelectorAll('[data-round]')].map(button => [button.dataset.round, {
        shown: button.querySelector('[data-stock]').textContent.match(/\d+/g)?.map(Number),
        loaded: Number(button.querySelector('[data-loaded]')?.textContent.match(/\d+/)?.[0] || 0), disabled: button.disabled,
      }]));
      return { selected, stock };
    });
    for (const r of special) {
      const shown = inventory.stock[r];
      const left = state.remainingAmmo[r] || 0;
      const reserved = rounds.filter(round => round === r).length;
      assert.deepEqual(shown.shown, [left, entry.ownedAmmo[r]], 'encounter remaining / allowance ' + r);
      assert.equal(shown.loaded, reserved, 'reserved rounds ' + r);
      assert.equal(shown.disabled, left - reserved + Number(rounds[inventory.selected] === r) <= 0, 'available at selected slot ' + r);
    }
    if (captureName === 'early' && state.turns === 0 && profile === 'portrait') {
      await click('[data-slot="2"]');
      assert.equal(await page.locator('[data-round="reinforced"]').isDisabled(), true, 'both copies reserved in other slots');
      await click('[data-slot="0"]');
      assert.equal(await page.locator('[data-round="reinforced"]').isEnabled(), true, 'same-slot replacement legal');
    }
    if (captureName && state.turns === 0) {
      assert.equal(await page.locator('.ammo-refill').isVisible(), true);
      await capture(ui, captureName, profile === 'portrait' ? '.lab-targets' : '[data-fire]');
    }
    if (captureName && profile === 'portrait' && state.turns === 0 && recipe[0] === 'reinforced') {
      await capture(ui, 'reserve', '[data-round="follow_up"]');
    }
    const predicted = [...resolver.resolveLabVolley(resolver.selectStartingTarget(state, target.id), rounds, entry.attachments)];
    const expected = predicted.filter(f => f.kind === 'shot').map(f => {
      const enemy = f.state.enemies.find(e => e.id === f.targetId);
      return { name: ammo[f.shot.round].name, target: MONSTERS[enemy.archetype].name + ' ' + enemy.order,
        direct: f.shot.hits.reduce((n, hit) => n + hit.damage, 0) };
    });
    await observeShots(page);
    const n = state.turns;
    await click('[data-fire]');
    await page.waitForFunction(n => document.querySelector('main').dataset.runPhase !== 'combat' ||
      (document.querySelector('.run-content').dataset.phase === 'planning' && +document.querySelector('[data-turns]').textContent > n), n);
    const actual = await page.evaluate(() => window.decisionShots);
    assert.deepEqual(actual, expected, encounter.id + ' fired sequence, target and direct hit damage at turn ' + (n + 1));
    state = predicted.at(-1).state;
    assert.equal(Number(await page.locator('[data-hp]').textContent()), state.playerHp, encounter.id + ' HP');
    if (state.phase === 'planning') {
      const rounded = n => Number(n.toFixed(1));
      assert.deepEqual((await cards(page)).map(t => [t.id, t.hp]),
        state.enemies.filter(e => e.hp > 0).map(e => [e.id, rounded(e.hp)]), 'enemy HP');
      assert.equal(Number(await page.locator('[data-weapon-heat]').textContent()), rounded(state.weaponHeat), 'heat');
    }
    turns.push({ turn: n + 1, target: target.id, magazine: rounds, warnings: live.filter(t => t.forecast).map(t => t.name + ' · ' + t.forecast),
      fired: actual, hp: state.playerHp });
  }
  assert.ok(state.phase === 'victory' || state.phase === 'defeat', encounter.id + ' stalled');
  const journal = (await save(page)).log.findLast(record => record.type === 'fight');
  assert.deepEqual(journal.result, { hp: state.playerHp, hits: state.stats.hits, shots: state.stats.cartridges,
    turns: state.turns, ...(state.deathCause ? { deathCause: state.deathCause } : {}) });
  return { stage: encounter.id, depth: entry.depth, entryHp: entry.hp, owned: entry.ownedAmmo, attachments: entry.attachments,
    ...journal.result, used: state.stats.usedAmmo, decisions: turns };
}

async function paired(entry, snapshot, kind) {
  for (const profile of Object.keys(profiles)) {
    for (const [strategy, recipe] of Object.entries({ standard, starting: opening })) {
      console.log('paired', kind, profile, strategy);
      const ui = await screen(profile, snapshot);
      assert.deepEqual(await save(ui.page).then(s => [s.currentId, s.ownedAmmo, s.attachments, s.hp]),
        [entry.currentId, entry.ownedAmmo, entry.attachments, entry.hp], 'unchanged encounter entry');
      const result = await fight(ui, entry, recipe, { captureName: kind === 'early' && profile === 'portrait' && strategy === 'starting' ? 'early' : undefined });
      report.paired.push({ kind, profile, strategy, ...result });
      await ui.context.close();
    }
  }
  for (const strategy of ['standard', 'starting']) {
    const [desktop, portrait] = report.paired.filter(x => x.kind === kind && x.strategy === strategy);
    assert.deepEqual(desktop.decisions, portrait.decisions, 'desktop and touch parity');
  }
}

async function verifyFrozenCases() {
  const fixed = JSON.parse(await readFile('docs/validation/playtest-equipment/traces.json', 'utf8')).candidate.cases;
  for (const run of report.paired) {
    const c = fixed.find(c => c.id === (run.kind === 'early' ? 'early-orders' : run.stage + '-starting'));
    const r = c.results.find(r => r.recipe === (run.strategy === 'starting' ? 'reinforced-follow' : 'standard'));
    assert.deepEqual([run.owned, run.attachments, run.entryHp], [c.inventory, {}, c.entryHp]);
    assert.deepEqual([run.hp, run.turns, run.shots, run.hits, run.used], [r.hp, r.turns, r.shots, r.hits, r.usedAmmo]);
    for (const [i, volley] of r.volleys.entries()) {
      const actual = run.decisions[i];
      assert.deepEqual([actual.turn, actual.target, actual.hp], [volley.turn, volley.target, volley.hpAfter]);
      const fired = volley.fired.map(([id, round, direct, wound, transfer]) => {
        const enemy = c.enemies.find(e => e.id === id);
        return { name: ammo[round].name, target: MONSTERS[enemy.archetype].name + ' ' + enemy.order,
          direct: [...direct, ...wound, ...transfer].reduce((n, damage) => n + damage, 0) };
      });
      assert.deepEqual(actual.fired, fired, 'screen vs recorded headless trace');
    }
  }
}

async function verifyRestart(entry, snapshot) {
  const ui = await screen('portrait', snapshot);
  const result = await fight(ui, entry, ['standard'], { singleRound: true });
  assert.equal(await phase(ui.page), 'death');
  assert.ok(await ui.page.locator('.death-cause').isVisible());
  await ui.click('[data-new]');
  await ui.page.waitForSelector('main[data-run-phase=route]');
  const reset = await save(ui.page);
  assert.deepEqual([reset.depth, reset.hp, reset.encounters], [0, 100, 0]);
  report.restart = { seed, stage: result.stage, oldDepth: result.depth, cause: result.deathCause, turns: result.turns,
    warnings: result.decisions.flatMap(t => t.warnings), newDepth: reset.depth, hp: reset.hp };
  await ui.context.close();
}

async function run() {
  const ui = await screen('desktop');
  const { page, click } = ui;
  const script = await page.locator('script[type=module][src*="assets/"]').first().getAttribute('src');
  const bundle = await page.request.get(new URL(script, url).href);
  assert.equal(bundle.ok(), true);
  report.bundleSha256 = createHash('sha256').update(await bundle.body()).digest('hex');
  report.build = await page.locator('.build-id').textContent();
  const checkpoints = {};
  const battles = [];
  const route = [];
  for (let visits = 0; visits < 100; visits++) {
    const runPhase = await phase(page);
    if (runPhase === 'victory' || runPhase === 'death') break;
    const entry = await save(page);
    if (runPhase === 'route') {
      const side = Number(routePath[entry.depth] === 'R');
      const available = page.locator('[data-enter]');
      const button = available.nth(Math.min(side, await available.count() - 1));
      route.push(await button.getAttribute('data-enter'));
      await click(button);
      await page.waitForFunction(({ depth, key }) => JSON.parse(localStorage.getItem(key)).depth > depth, { depth: entry.depth, key });
    } else if (runPhase === 'combat') {
      const id = stage(entry).id;
      console.log('campaign', entry.depth, id, entry.hp);
      const kind = id === 'platform' ? 'early' : ['relay-crossfire', 'valve-cluster'].includes(id) ? 'later' : null;
      if (kind && !checkpoints[kind]) checkpoints[kind] = { entry, storage: await ui.context.storageState() };
      if (!checkpoints.first) checkpoints.first = { entry, storage: await ui.context.storageState() };
      const result = await fight(ui, entry, opening);
      battles.push({ depth: result.depth, stage: id, hp: result.hp, turns: result.turns, shots: result.shots,
        hits: result.hits, used: result.used });
    } else {
      assert.ok(['reward', 'shop', 'event'].includes(runPhase));
      await click('[data-leave]');
      await page.waitForSelector('main[data-run-phase=route]');
    }
  }
  const final = await save(page);
  report.campaign = { policy: 'reinforced-follow, P2 targeting', routePath, ending: await phase(page), route, depth: final.depth, hp: final.hp, completedEncounters: final.encounters, battles };
  assert.equal(report.campaign.ending, 'victory', 'complete browser run');
  await capture(ui, 'escape', '.outcome');
  await ui.context.close();
  for (const kind of ['early', 'later']) assert.ok(checkpoints[kind], 'route must exercise ' + kind + ' encounter');
  await paired(checkpoints.early.entry, checkpoints.early.storage, 'early');
  await paired(checkpoints.later.entry, checkpoints.later.storage, 'later');
  await verifyFrozenCases();
  await verifyRestart(checkpoints.first.entry, checkpoints.first.storage);
  assert.deepEqual(errors, []);
  await writeFile(join(output, 'browser.json'), JSON.stringify(report, null, 2) + '\n');
}

try { await run(); }
finally {
  await browser.close();
  if (server) await new Promise(resolve => server.httpServer.close(resolve));
}
