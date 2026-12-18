import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const playtest = !process.argv.includes('--historical');
const validation = path.join(root, 'docs/validation', playtest ? 'playtest-equipment' : 'ammo-decisions');
const protocol = JSON.parse(await readFile(path.join(validation, 'protocol.json'), 'utf8'));
const sha256 = value => createHash('sha256').update(value).digest('hex');
const baselineOnly = process.argv.includes('--baseline');
const write = process.argv.includes('--write');
assert.ok(!(baselineOnly && write), '--baseline prints only baseline data. Use --write for the complete paired artifact.');

// Both revisions use the same visible-information target policy. Load the original generator,
// scheduler and resource rules from the pinned Git objects rather than guessing old parameters.
async function loadModule(contents, revision) {
  if (revision) contents = contents.replaceAll('./src/run/legacy/branching/', './src/run/');
  const bundle = await build({
    absWorkingDir: root, stdin: { contents, resolveDir: root, sourcefile: 'trace-entry.ts' },
    platform: 'node', format: 'esm', bundle: true, write: false,
    plugins: revision ? [{
      name: 'pinned-game-source',
      setup(builder) {
        builder.onLoad({ filter: /\.ts$/ }, ({ path: filename }) => ({
          contents: execFileSync('git', ['show', revision + ':' + path.relative(root, filename)], { cwd: root }),
          loader: 'ts', resolveDir: path.dirname(filename),
        }));
      },
    }] : [],
  });
  const source = bundle.outputFiles[0].text;
  return { hash: sha256(source), module: { ...await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64')), legacyEra: revision ? 'current' : 'v15' } };
}
const target = await loadModule("export { decisionTarget } from './src/simulation/DecisionPolicy'");
const gameExports = [
  "export { startLabEncounter, selectStartingTarget, resolveLabVolley } from './src/prototype/labEncounter'",
  "export { enemyIntent, enemyThreat } from './src/prototype/labMonsters'",
  "export { canReserve } from './src/prototype/labStock'",
  "export { ammo } from './src/prototype/rules'",
  "export { RUN_ENCOUNTERS, RUN_TUNING } from './src/run/legacy/branching/content'",
  "export { createRun, enterNode, currentNode, finishFight, takeOffer, leaveNode } from './src/run/legacy/branching/campaign'",
].join('\n');
const standard = ['standard', 'standard', 'standard', 'standard'];
const starters = ['reinforced', 'reinforced', 'split_round', 'follow_up'];
function permutations(rounds) {
  if (!rounds.length) return [[]];
  return [...new Set(rounds)].flatMap(round => {
    const rest = [...rounds];
    rest.splice(rest.indexOf(round), 1);
    return permutations(rest).map(suffix => [round, ...suffix]);
  });
}
const startingOrders = permutations(starters);
const recipes = new Map([['standard', standard], ['reported', starters], ['reinforced-follow', ['reinforced', 'follow_up', 'split_round', 'reinforced']],
  ['follow-first', ['follow_up', 'reinforced', 'reinforced', 'split_round']]]);
for (const order of startingOrders) {
  if (![...recipes.values()].some(recipe => String(recipe) === String(order))) recipes.set('order-' + (recipes.size - 2), order);
}
const orderIds = [...recipes.keys()];
const openerIds = ['standard', 'reported', 'reinforced-follow', 'follow-first'];
const ammoPairs = [
  { reward: 'wounding_round', lead: ['wounding_round', 'split_round', 'reinforced', 'standard'],
    reverse: ['split_round', 'wounding_round', 'reinforced', 'standard'] },
  { reward: 'conduit_round', lead: ['standard', 'reinforced', 'conduit_round', 'follow_up'],
    reverse: ['reinforced', 'standard', 'conduit_round', 'follow_up'] },
  { reward: 'explosive', lead: ['explosive', 'standard', 'reinforced', 'follow_up'],
    reverse: ['reinforced', 'standard', 'explosive', 'follow_up'] },
];
for (const { reward, lead, reverse } of ammoPairs) {
  recipes.set(reward + '-lead', lead);
  recipes.set(reward + '-alternate', reverse);
}

// Every policy chooses once per magazine. The resolver owns hit order, automatic target changes,
// effects, inventory consumption, enemy scheduling, and HP. No event is inferred from a DPS estimate.
function selectTarget(g, state, policy) {
  if (policy !== 'immediate-ranged') return target.module.decisionTarget(state, policy);
  const visible = state.enemies.filter(e => e.hp > 0);
  const contact = visible.find(e => g.enemyThreat(e)?.kind === 'contact');
  const ranged = visible.find(e => g.enemyThreat(e)?.kind === 'ranged');
  const displayedDistance = e => Math.round(10 * Math.hypot(e.position.x, e.position.z));
  const nearest = visible.sort((a, b) => displayedDistance(a) - displayedDistance(b) || a.order - b.order)[0];
  return (contact ?? ranged ?? nearest).id;
}

function encounter(g, stage, stock, hp, policy, recipeForTurn, record = false) {
  let state = g.startLabEncounter(stage, stock, undefined, hp, [], g.legacyEra);
  const actions = {}, impacts = { artillery: 0, shockwave: 0, contact: 0 };
  const followUps = [], volleys = [];
  let adjacentHits = 0, chosenTargetChanges = 0, firstWarning, firstDamage;
  while (state.phase === 'planning') {
    const turn = state.turns + 1;
    assert.ok(turn <= 60, stage.id + ' stalled');
    const id = selectTarget(g, state, policy);
    chosenTargetChanges += Number(id !== state.targetId);
    state = g.selectStartingTarget(state, id);
    const intended = recipeForTurn(turn, state);
    assert.ok(intended.length > 0 && intended.length <= 4 && g.canReserve(state.remainingAmmo, intended));
    const visible = state.enemies.filter(e => e.hp > 0);
    const threats = visible.flatMap(e => {
      const threat = g.enemyThreat(e);
      return threat ? [[e.id, threat.kind === 'contact' ? 'contact' : threat.cause]] : [];
    });
    if (threats.length) firstWarning ??= turn;
    const forecast = g.runThreatForecast?.(state.arena, state.enemies);
    const forecastRows = forecast && [...forecast].map(([actor, { inTurns, threat }]) =>
      [actor, inTurns, threat.kind === 'contact' ? 'contact' : threat.cause]);
    const volley = { turn, target: id, ...(forecastRows ? { forecast: forecastRows } : {}), intent: visible.map(e => [e.id, g.enemyIntent(e)]), threats, fired: [], actions: [], events: [] };
    let previousModified = 0, previousRound = null;
    for (const frame of g.resolveLabVolley(state, intended, {})) {
      state = frame.state;
      if (frame.kind === 'shot') {
        const shot = frame.shot;
        if (shot.round === 'follow_up') {
          // Includes all attempted direct hits of the preceding cartridge. Excludes Wound, transfer and splash.
          assert.equal(shot.bonus, previousModified * g.ammo.follow_up.previousRatio);
          followUps.push({ turn, slot: shot.index + 1, after: previousRound, priorModifiedDirect: previousModified, bonus: shot.bonus });
        }
        const explosion = (shot.explosion?.hits ?? []).map(({ lane, hit }) => [state.enemies[lane].id, hit.damage]);
        adjacentHits += explosion.filter(([victim]) => victim !== frame.targetId).length;
        volley.fired.push([frame.targetId, shot.round, shot.hits.map(h => h.modifiedDamage),
          shot.hits.map(h => h.woundDamage), shot.hits.map(h => h.impactBonus), explosion]);
        previousModified = shot.hits.reduce((sum, h) => sum + h.modifiedDamage, 0);
        previousRound = shot.round;
      }
      if (frame.kind === 'approach') {
        const actor = state.enemies.find(e => e.id === frame.actorId);
        actions[frame.action] = (actions[frame.action] ?? 0) + 1;
        if (frame.damage > 0) {
          const cause = frame.action === 'ranged' ? (actor.archetype === 'colossus' ? 'shockwave' : 'artillery') : 'contact';
          impacts[cause]++;
          firstDamage ??= turn;
        }
        volley.actions.push([actor.id, frame.action, frame.damage]);
      }
      for (const event of frame.events) {
        if (event.type === 'burst') volley.events.push(['burst', event.enemyId, event.hits.map(h => [h.targetId, h.hit.damage])]);
        else volley.events.push([event.type, event.enemyId]);
      }
    }
    assert.equal(state.turns, turn);
    if (record) volleys.push({ ...volley, hpAfter: state.playerHp });
  }
  const { damage, hits, cartridges: shots, usedAmmo, hpRemoved, overkill } = state.stats;
  return { outcome: state.phase, hp: state.playerHp, damageTaken: hp - state.playerHp, turns: state.turns, shots, hits,
    usedAmmo, actions, impacts, firstWarning: firstWarning ?? null, firstDamage: firstDamage ?? null, chosenTargetChanges,
    damage, hpRemoved, overkill, adjacentHits, followUps, ...(record ? { volleys } : {}) };
}

function compare(g, stage, caseId, stock, ids, options = {}) {
  const hp = options.hp ?? 100, policy = options.policy ?? 'P2';
  const results = ids.map(id => {
    const fight = encounter(g, stage, stock, hp, policy, turn => turn === 1 ? recipes.get(id) : standard,
      (options.full ?? (playtest ? ['standard', 'reported', 'reinforced-follow'] : ['standard', 'reported'])).includes(id));
    return { recipe: id, ...fight };
  });
  return { id: caseId, stage: stage.id, entryHp: hp, heat: stage.initialHeat ?? 0, inventory: stock, policy,
    enemies: stage.enemies, results };
}

function progressFight(g, run, recipeForTurn) {
  const node = g.currentNode(run);
  const f = encounter(g, node.stage, run.ownedAmmo, run.hp, 'P2', recipeForTurn);
  assert.equal(f.outcome, 'victory');
  return g.finishFight(run, node.id, { hp: f.hp, turns: f.turns, shots: f.shots, hits: f.hits });
}

// Real route nodes, real first reward and cache transaction. Fire deliberately short magazines
// at the first artillery to stress low-HP re-entry. This is a reachable fixture, not representative play.
function lowHpEntry(g) {
  const seed = 'qa-low-53';
  let run = g.createRun(seed, protocol.baseline);
  const pathIds = [];
  function enter(i) {
    const id = run.route[run.depth][i].id;
    pathIds.push(id);
    run = g.enterNode(run, id);
    return g.currentNode(run);
  }
  enter(0);
  run = progressFight(g, run, () => standard);
  run = g.takeOffer(run, run.currentId, 'conduit_round');
  assert.equal(run.ownedAmmo.conduit_round, 1);
  const cache = enter(0);
  assert.equal(cache.event, 'cache');
  const risk = run.offers.find(offer => offer.hpCost > 0 && offer.effect.kind === 'ammo');
  run = g.takeOffer(run, run.currentId, risk.id);
  const cacheHp = run.hp;
  assert.equal(risk.id, 'copy');
  assert.equal(enter(1).stage.id, 'platform');
  const singleRounds = ['copy', 'conduit_round', 'follow_up', 'split_round'];
  const prior = encounter(g, g.currentNode(run).stage, run.ownedAmmo, run.hp, 'P2',
    turn => [singleRounds[turn - 1] ?? 'standard']);
  assert.equal(prior.outcome, 'victory');
  run = g.finishFight(run, run.currentId, { hp: prior.hp, turns: prior.turns, shots: prior.shots, hits: prior.hits });
  run = g.leaveNode(run, run.currentId);
  const stage = enter(1).stage;
  assert.equal(stage.id, 'platform');
  const test = compare(g, stage, 'reachable-low-hp', run.ownedAmmo, ['standard', 'reported'], { hp: run.hp, full: [] });
  return { seed, nodes: pathIds, cacheOffer: risk.id, afterCache: cacheHp, priorArtillery: {
    entryHp: cacheHp, firstFourSingleRounds: singleRounds, subsequentMagazines: ['standard'], hitsTaken: prior.impacts, turns: prior.turns, hpAfter: prior.hp,
  }, test };
}

function rewardStocks(g) {
  const historical = g.createRun('ammo-decisions-calibration-001', protocol.baseline);
  const startSeed = historical.version >= 4 ? g.createRun('경로계약0', protocol.baseline) : historical;
  const seed = startSeed.seed;
  let start = g.enterNode(startSeed, startSeed.route[0].find(n => n.kind === 'normal').id);
  const node = start.currentId;
  const reward = progressFight(g, start, () => standard);
  return ammoPairs.map(({ reward: id }) => {
    const choice = reward.offers.find(o => o.effect.kind === 'ammo' && o.effect.round === id);
    const acquired = g.takeOffer(reward, node, choice.id);
    assert.equal(acquired.ownedAmmo[id], (start.ownedAmmo[id] ?? 0) + 1);
    return { seed, node, rewardId: id, inventory: acquired.ownedAmmo };
  });
}

function collect(g, changed) {
  const options = new Map(g.RUN_ENCOUNTERS.map(stage => [stage.id, stage]));
  const start = g.RUN_TUNING.startingAmmo;
  const platform = options.get('platform');
  const early = compare(g, platform, 'early-orders', start, orderIds);
  const standardEarly = early.results[0];
  if (changed) {
    assert.ok(early.results.some(r => r.turns === 2 && r.damageTaken === 0));
    assert.equal(standardEarly.firstWarning, 2);
    assert.equal(standardEarly.firstDamage, 2);
    assert.equal(standardEarly.turns, 3);
    assert.equal(standardEarly.hp, 88);
    assert.deepEqual(standardEarly.volleys.slice(0, 2).map(v => v.forecast), [[['e1', 2, 'artillery']], [['e1', 1, 'artillery']]]);
  }
  const stocks = rewardStocks(g);
  const cases = [early];
  const stages = changed ? ['relay-crossfire', 'valve-cluster'] : ['canal', 'drums'];
  for (const id of stages) {
    const stage = options.get(id);
    assert.ok(stage, id);
    cases.push(compare(g, stage, id + '-starting', start, openerIds));
  }
  for (const [i, { reward }] of ammoPairs.entries()) {
    const stage = options.get(i === 2 ? stages[1] : stages[0]);
    cases.push(compare(g, stage, stage.id + '-' + reward, stocks[i].inventory,
      ['standard', reward + '-lead', reward + '-alternate'], { full: [reward + '-lead', reward + '-alternate'] }));
  }
  if (changed) {
    const relay = options.get('relay-crossfire');
    cases.push(compare(g, relay, 'relay-alternate-target', start, ['standard'], { policy: 'immediate-ranged' }));
    const lastHp = compare(g, relay, 'relay-alternate-target-at-1-hp', start, ['standard'],
      { hp: 1, policy: 'immediate-ranged', full: [] });
    if (!playtest) assert.equal(lastHp.results[0].hp, 1);
    cases.push(lastHp);
    const nullExample = compare(g, options.get('valve-cluster'), 'valve-wound-control', stocks[0].inventory,
      ['standard', 'wounding_round-lead', 'wounding_round-alternate'], { full: [] });
    cases.push(nullExample);
  }
  for (const policy of ['P2', 'P0']) {
    cases.push(compare(g, options.get('extraction-gate'), 'boss-' + policy, start, ['standard', 'reported'],
      { policy, full: policy === 'P2' ? ['standard', 'reported'] : [] }));
  }
  return { firstRewardOrigins: stocks, ...(playtest ? {} : { lowHp: lowHpEntry(g) }), cases };
}

const baseline = await loadModule(gameExports + (playtest ? "\nexport { runThreatForecast } from './src/prototype/labMonsters'" : ''), protocol.baseline);
const report = {
  baselineRevision: protocol.baseline, sourceHashes: { baselineBundle: baseline.hash, targetPolicyBundle: target.hash,
    runner: sha256(await readFile(fileURLToPath(import.meta.url))) },
  method: 'Isolated matched stages; same bare P220, four slots, entry HP, inventory, heat and P2 (or named P0). Only turn-one recipe varies; all later magazines are four standard rounds. For later stages the stocks are legal first-node rewards, not frequency estimates. The low-HP case replays actual campaign transitions.',
  additionalTargetPolicy: { 'immediate-ranged': 'Separate legal diagnostic. Before each magazine prioritize current contact, then current ranged threat, then displayed closest distance. Ties follow visible roster order.' },
  shotColumns: ['target', 'round', 'modifiedDirectPerHit', 'woundPerHit', 'transferPerHit', 'explosionVictimAndDamage'],
  actionColumns: ['actor', 'action', 'playerDamage'], forecastColumns: ['actor', 'turnsIncludingCurrent', 'conditionalAttack'], recipes: Object.fromEntries(recipes), baseline: collect(baseline.module, playtest),
};
if (!baselineOnly) {
  const working = await loadModule(gameExports + "\nexport { runThreatForecast } from './src/prototype/labMonsters'", playtest ? undefined : 'd05dee1');
  report.sourceHashes.candidateBundle = working.hash;
  report.candidate = collect(working.module, true);
}
// One compact JSON row per volley preserves the ordered replay while keeping it easy to diff.
function format(value, depth = 0) {
  const oneLine = JSON.stringify(value);
  if (oneLine.length <= 150 || value?.fired || value === null || typeof value !== 'object') return oneLine;
  const array = Array.isArray(value);
  const entries = array ? value.map(item => format(item, depth + 1))
    : Object.entries(value).map(([key, item]) => JSON.stringify(key) + ': ' + format(item, depth + 1));
  const indent = '  '.repeat(depth);
  return (array ? '[' : '{') + '\n' + entries.map(line => indent + '  ' + line).join(',\n') + '\n' + indent + (array ? ']' : '}');
}
const output = format(report) + '\n';
if (write) await writeFile(path.join(validation, 'traces.json'), output);
else process.stdout.write(output);
