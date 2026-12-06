import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));
const directory = join(root, 'docs/validation/ammo-decisions');
const read = path => readFileSync(path, 'utf8');
const protocolPath = process.argv.find(x => x.startsWith('--protocol='))?.slice(11) ?? 'docs/validation/ammo-decisions/protocol.json';
const manifest = JSON.parse(read(join(root, protocolPath)));
const holdout = process.argv.includes('--holdout');
const baselineOnly = process.argv.includes('--baseline-only');
const outputArg = process.argv.find(x => x.startsWith('--out='));
// A calibration replay should never overwrite the frozen final evidence.
const output = outputArg ? resolve(outputArg.slice(6))
  : holdout && !baselineOnly && !process.argv.some(x => x.startsWith('--protocol=')) ? directory : mkdtempSync(join(tmpdir(), 'ammo-decision-calibration-'));
const digest = data => createHash('sha256').update(data).digest('hex');
const prefix = 'src/simulation/DecisionPolicy.ts';
const runner = 'tools/measure-decisions.mjs';

async function bundle(version) {
  const temp = version === 'baseline' ? mkdtempSync(join(tmpdir(), 'ammo-decision-base-')) : null;
  try {
    if (temp) {
      const archive = execFileSync('git', ['archive', manifest.baseline, 'src'], { cwd: root, maxBuffer: 24e6 });
      execFileSync('tar', ['-x', '-C', temp], { input: archive });
      writeFileSync(join(temp, prefix), read(join(root, prefix)));
    }
    const base = temp ?? root;
    const compiled = await build({ absWorkingDir: base, stdin: { resolveDir: base, contents: [
      "export * from './src/simulation/DecisionPolicy';", "export * from './src/run/campaign';",
      "export { ATTACHMENT_DEFINITIONS } from './src/data/attachmentDefinitions';", "export * from './src/prototype/labEncounter';", "export { seededRandom } from './src/exploration/ExplorationRun';",
      "export { getMagazineCapacity } from './src/combat/AttachmentLoadout';",
      "export { canReserve } from './src/prototype/labStock';",
    ].join('\n') }, platform: 'node', bundle: true, write: false, format: 'esm', metafile: true });
    const hashes = Object.keys(compiled.metafile.inputs).filter(key => key !== '<stdin>' && key !== prefix)
      .sort().map(key => [key, digest(read(join(base, key)).replaceAll('\r\n', '\n'))]);
    return { g: await import('data:text/javascript;base64,' + Buffer.from(compiled.outputFiles[0].text).toString('base64')),
      engineHash: digest(JSON.stringify(hashes)) };
  } finally { if (temp) rmSync(temp, { recursive: true, force: true }); }
}

const sum = xs => xs.reduce((a, b) => a + b, 0);
const bump = (map, key, value = 1) => { map[key] = (map[key] ?? 0) + value; };
function distribution(xs) {
  if (!xs.length) return null;
  const a = [...xs].sort((x, y) => x - y);
  const mid = (a[Math.floor((a.length - 1) / 2)] + a[Math.floor(a.length / 2)]) / 2;
  return { min: a[0], median: mid, max: a.at(-1) };
}
function seedList(spec) {
  return Array.from({ length: spec.last - spec.first + 1 }, (_, i) => spec.prefix + String(i + spec.first).padStart(spec.pad, '0'));
}
const stockKey = object => Object.entries(object).filter(([, n]) => n).sort(([a], [b]) => a.localeCompare(b));
const activeActions = f => (f.damage > 0 ? 1 : 0) + f.events.filter(e => e.type === 'spawn').length;

// Local counterfactual only records a build's first observed effect. Policies never consult this diagnostic.
function compareGrowth(g, start, end, slots, gear, starting, active) {
  const spent = { ...start.stats.usedAmmo };
  const baseSlots = slots.slice(0, g.getMagazineCapacity({})).map(round => {
    if (round === 'standard') return round;
    bump(spent, round);
    return spent[round] <= (starting[round] ?? 0) ? round : 'standard';
  });
  if (!Object.keys(gear).length && slots.every((r, i) => r === baseSlots[i])) return null;
  let control = start, controlActions = 0;
  for (const frame of g.resolveLabVolley(start, baseSlots, {})) {
    control = frame.state;
    if (frame.kind === 'approach') controlActions += activeActions(frame);
  }
  const hpRemoved = end.stats.hpRemoved - control.stats.hpRemoved;
  const damageAvoided = end.playerHp - control.playerHp;
  const actionsAvoided = controlActions - active;
  return hpRemoved > 0 || damageAvoided > 0 || actionsAvoided > 0 || (end.phase === 'victory' && control.phase !== 'victory')
    ? { volley: end.turns, hpRemoved, damageAvoided, actionsAvoided, winEarlier: end.phase === 'victory' && control.phase !== 'victory' } : null;
}

function measureFight(g, node, run, policy, starting) {
  const gear = run.attachments;
  let state = g.startLabEncounter(node.stage, run.ownedAmmo, undefined, run.hp);
  let changes = 0, damageActions = 0, summons = 0, firstBenefit = null, killedBy = null;
  const actions = {};
  while (state.phase === 'planning') {
    assert(state.turns < 80, 'volley limit at ' + node.name);
    const target = g.decisionTarget(state, policy);
    changes += Number(target !== state.targetId);
    state = g.selectStartingTarget(state, target);
    const start = state, slots = g.decisionMagazine(start, gear, policy);
    assert.equal(slots.length, g.getMagazineCapacity(gear));
    assert(g.canReserve(start.remainingAmmo, slots));
    let fired = 0, active = 0;
    for (const frame of g.resolveLabVolley(start, slots, gear)) {
      state = frame.state;
      if (frame.kind === 'shot') {
        assert.equal(frame.shot.round, slots[fired++]);
        if (['P0', 'P1', 'P2', 'P3'].includes(policy)) assert.equal(frame.shot.round, 'standard');
      }
      if (frame.kind !== 'approach') continue;
      bump(actions, frame.action);
      active += activeActions(frame);
      damageActions += Number(frame.damage > 0);
      summons += frame.events.filter(e => e.type === 'spawn').length;
      if (frame.lethal) killedBy = state.enemies.find(e => e.id === frame.actorId).archetype;
    }
    assert(fired && state.turns === start.turns + 1, 'stalled at ' + node.name);
    if (!firstBenefit && ['P3', 'P5'].includes(policy)) firstBenefit = compareGrowth(g, start, state, slots, gear, starting, active);
  }
  for (const [id, n] of Object.entries(state.stats.usedAmmo)) assert(id === 'standard' || n <= (run.ownedAmmo[id] ?? 0));
  if (state.phase === 'victory') assert(state.playerHp > 0 && state.enemies.every(e => !e.hp));
  else assert(state.phase === 'defeat' && !state.playerHp && state.deathCause);
  const { turns, playerHp: hp, deathCause } = state;
  const { cartridges: shots, hits, damageTaken, usedAmmo } = state.stats;
  return { stage: node.stage.id, entry: run.hp, hp, turns, shots, hits, damageTaken, usedAmmo, actions,
    damageActions, summons, changes, firstBenefit, deathCause, killedBy };
}

function pickRoute(g, run, route, random) {
  const choices = g.routeChoices(run);
  if (route === 'left') return [run, choices[0]];
  if (route === 'right') return [run, choices.at(-1)];
  const ticket = random();
  const randomChoice = choices[Math.floor(ticket * choices.length)];
  if (route !== 'scout' || choices.length < 2 || ![6, 12].includes(run.depth + 1)) return [run, randomChoice];
  // Spend a legal starting charge at the two known risk forks. Read only revealed types afterwards.
  run = g.scout(run, 'scout', choices[0].id);
  return [run, g.routeChoices(run).find(choice => choice.kind === 'normal') ?? (g.routeChoices(run)[0].kind === 'danger' ? choices[1] : randomChoice)];
}

function campaign(g, seed, route, policy, cache) {
  const random = g.seededRandom(seed + manifest.mixedRandomSuffix);
  let run = g.createRun(seed, 'decision-study');
  const signature = digest(JSON.stringify(run.route));
  const startStock = run.ownedAmmo;
  const path = [], fights = [], choices = [];
  let healed = 0, hpSpent = 0, spent = 0;
  for (let i = 0; !['victory', 'death'].includes(run.phase); i++) {
    assert(i < 200);
    const before = run;
    if (run.phase === 'route') {
      const [revealed, destination] = pickRoute(g, run, route, random);
      run = g.enterNode(revealed, destination.id);
      path.push(destination.id);
    } else {
      const node = g.currentNode(run);
      if (run.phase === 'combat') {
        const key = JSON.stringify([node.stage.id, run.hp, policy, stockKey(run.attachments), stockKey(run.ownedAmmo)]);
        if (!cache.has(key)) cache.set(key, measureFight(g, node, run, policy, startStock));
        const fight = cache.get(key);
        fights.push({ ...fight, depth: run.depth, allowance: run.ownedAmmo, gear: run.attachments });
        run = g.finishFight(run, node.id, { hp: fight.hp, turns: fight.turns, shots: fight.shots, hits: fight.hits, deathCause: fight.deathCause });
      } else {
        const selection = g.decisionOffer(run, policy);
        choices.push({ depth: run.depth, phase: run.phase, offered: run.offers.filter(o => !g.offerPreview(run, o).disabled).map(o => o.id),
          take: selection?.offer.id ?? null, ...(selection?.discard ? { discard: selection.discard } : {}) });
        if (selection) {
          const { offer, discard } = selection;
          run = g.takeOffer(run, node.id, offer.id, discard);
          if (offer.effect.kind === 'attachment' && g.setEquipment) {
            const item = offer.effect.item;
            run = g.setEquipment(run, run.revision, g.ATTACHMENT_DEFINITIONS[item].slot, item);
          }
          if (offer.effect.kind === 'heal') healed += run.hp - before.hp;
          hpSpent += offer.hpCost;
          spent += offer.price;
        } else run = g.leaveNode(run, node.id);
      }
    }
    assert.notEqual(run, before);
  }
  const damage = sum(fights.map(f => f.damageTaken));
  assert.equal(100 - damage + healed - hpSpent, run.hp);
  if (run.phase === 'victory') assert(run.depth === run.route.length && fights.at(-1).stage === 'extraction-gate');
  if (!['P3', 'P5'].includes(policy)) assert(!healed && !choices.some(x => x.take) && !Object.keys(run.attachments).length);
  const achieved = fights.find(f => f.firstBenefit);
  return { seed, route, policy, signature, path, outcome: run.phase, hp: run.hp, damage, healed, hpSpent,
    spent, capacity: run.capacity, credits: run.credits, owned: run.ownedAmmo, gear: run.attachments, choices, fights,
    firstBenefit: achieved ? { depth: achieved.depth, ...achieved.firstBenefit } : null };
}

function aggregate(rows) {
  const survivors = rows.filter(r => r.outcome === 'victory'), dead = rows.filter(r => r.outcome === 'death');
  const stat = (list, fn) => distribution(list.map(fn));
  const total = (r, k) => sum(r.fights.map(f => f[k]));
  const deaths = {}, uses = {}, offers = {}, taken = {}, equipment = {};
  for (const r of rows) {
    if (r.outcome === 'death') {
      const f = r.fights.at(-1);
      bump(deaths, [f.stage, f.deathCause, f.killedBy].join('/'));
    }
    for (const f of r.fights) for (const [id, n] of Object.entries(f.usedAmmo)) bump(uses, id, n);
    for (const choice of r.choices) {
      if (choice.take) bump(taken, choice.take);
    }
    for (const id of new Set(r.choices.flatMap(c => c.offered))) bump(offers, id);
    for (const id of Object.values(r.gear)) bump(equipment, id);
  }
  return { n: rows.length, escapes: survivors.length, deaths: dead.length, stalls: 0,
    contactDeaths: dead.filter(r => r.fights.at(-1).deathCause === 'contact').length, deathLocations: deaths,
    preHealLoss: stat(rows, r => r.damage), healing: stat(rows, r => r.healed), hpSurvivors: stat(survivors, r => r.hp),
    winTurns: stat(survivors, r => total(r, 'turns')), deathTurns: stat(dead, r => total(r, 'turns')),
    winShots: stat(survivors, r => total(r, 'shots')), deathShots: stat(dead, r => total(r, 'shots')),
    damagingActions: stat(rows, r => total(r, 'damageActions')), successfulSummons: stat(rows, r => total(r, 'summons')),
    targetChanges: stat(rows, r => total(r, 'changes')), capacity: stat(rows, r => r.capacity),
    benefitRuns: rows.filter(r => r.firstBenefit).length, firstBenefitDepth: stat(rows.filter(r => r.firstBenefit), r => r.firstBenefit.depth),
    preFinaleBenefitRuns: rows.filter(r => r.firstBenefit && r.firstBenefit.depth < 18).length,
    usage: uses, runsOffered: offers, taken, equippedAtEnd: equipment };
}
function pair(seeds, left, right) {
  let bothWin = 0, leftOnly = 0, rightOnly = 0, neither = 0, shared = 0, identical = 0, unavailable = 0;
  const deltas = { hpLoss: 0, turns: 0, damagingActions: 0, summons: 0 };
  for (const seed of seeds) {
    const a = left.get(seed), b = right.get(seed);
    assert(a && b && a.signature === b.signature);
    const commonDepth = Math.min(a.path.length, b.path.length);
    assert.deepEqual(a.path.slice(0, commonDepth), b.path.slice(0, commonDepth));
    if (a.outcome === 'victory' && b.outcome === 'victory') bothWin++;
    else if (a.outcome === 'victory') leftOnly++;
    else if (b.outcome === 'victory') rightOnly++;
    else neither++;
    unavailable += Math.abs(a.fights.length - b.fights.length);
    for (let i = 0; i < Math.min(a.fights.length, b.fights.length); i++) {
      const x = a.fights[i], y = b.fights[i];
      assert.equal(x.stage, y.stage);
      shared++;
      if (x.entry !== y.entry || JSON.stringify(stockKey(x.gear)) !== JSON.stringify(stockKey(y.gear))
        || JSON.stringify(stockKey(x.allowance)) !== JSON.stringify(stockKey(y.allowance))) continue;
      identical++;
      deltas.hpLoss += y.damageTaken - x.damageTaken;
      deltas.turns += y.turns - x.turns;
      deltas.damagingActions += y.damageActions - x.damageActions;
      deltas.summons += y.summons - x.summons;
    }
  }
  return { n: seeds.length, bothWin, leftOnly, rightOnly, neither, sharedEncounters: shared, identicalEntries: identical,
    unavailableDueToDeath: unavailable, deltasAtIdenticalEntries: deltas };
}
const summary = { protocol: manifest.protocolVersion, baseline: manifest.baseline,
  checkout: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  harnessHash: digest([runner, prefix, protocolPath].map(p => read(join(root, p)).replaceAll('\r\n', '\n')).join('\n')),
  engineHashes: {}, sets: {}, columns: {
    'preHealLoss': 'Actual HP removed before any recovery, including the remaining HP on lethal contact.',
    'damagingActions': 'Enemy actions removing at least 1 player HP. Summons count actual spawns. All other executed enemy actions are counted by type in the fight records.',
    'firstBenefit': 'First improved local volley against a same-target counterfactual removing equipment, restoring base capacity and replacing ammunition fired beyond the starting allowance with standard. Positive HP removed, damage avoided, executed damaging/spawn action avoided, or earlier kill of all enemies; not used to choose actions.',
    'paired': 'Deltas are right minus left, summed only across encounters both reached with identical HP, stage composition, gear, capacity and allowance. Remaining encounters only contribute to victory/death counts.',
    'raw': 'One JSON line per route and policy run. Fight and reward chronology supplies stage-level denominators, offered options, equipment and allowances.'
  }, aggregates: [], paired: [] };
mkdirSync(output, { recursive: true });
const raw = [];
const baselineRows = new Map();
summary.beforeAfter = [];
for (const version of baselineOnly ? ['baseline'] : ['baseline', 'candidate']) {
  const { g, engineHash } = await bundle(version);
  summary.engineHashes[version] = engineHash;
  const cache = new Map();
  for (const set of holdout ? ['calibration', 'holdout'] : ['calibration']) {
    const seeds = seedList(manifest[set]);
    summary.sets[set] = seeds;
    for (const route of manifest.routes) {
      const byPolicy = {};
      for (const policy of g.decisionPolicies) {
        const rows = seeds.map(seed => campaign(g, seed, route, policy, cache));
        const bySeed = new Map(rows.map(r => [r.seed, r]));
        if (byPolicy.P0) pair(seeds, byPolicy.P0, bySeed);
        byPolicy[policy] = bySeed;
        if (version === 'baseline') {
          for (const r of rows) baselineRows.set([set, route, policy, r.seed].join('/'), { win: r.outcome === 'victory', path: r.path });
        } else {
          const paired = { n: rows.length, bothWin: 0, baselineOnly: 0, candidateOnly: 0, neither: 0 };
          for (const r of rows) {
            const prior = baselineRows.get([set, route, policy, r.seed].join('/'));
            const length = Math.min(r.path.length, prior.path.length);
            assert.deepEqual(r.path.slice(0, length), prior.path.slice(0, length));
            const win = r.outcome === 'victory';
            if (prior.win && win) paired.bothWin++;
            else if (prior.win) paired.baselineOnly++;
            else if (win) paired.candidateOnly++;
            else paired.neither++;
          }
          summary.beforeAfter.push({ set, route, policy, ...paired });
        }
        raw.push(...rows.map(r => JSON.stringify({ version, set, ...r })));
        summary.aggregates.push({ version, set, route, policy, ...aggregate(rows) });
      }
      for (const [a, b] of [['P0','P1'], ['P1','P2'], ['P2','P4'], ['P2','P3'], ['P3','P5']]) {
        summary.paired.push({ version, set, route, left: a, right: b, ...pair(seeds, byPolicy[a], byPolicy[b]) });
      }
      console.log(version, set, route, summary.aggregates.slice(-6).map(r => r.policy + '=' + r.escapes + '/' + r.n).join(' '));
    }
  }
}
const packed = gzipSync(raw.join('\n') + '\n', { level: 9 });
summary.raw = { path: 'runs.ndjson.gz', bytes: packed.length, sha256: digest(packed), rows: raw.length };
writeFileSync(join(output, summary.raw.path), packed);
writeFileSync(join(output, 'runs.json'), JSON.stringify(summary, null, 2) + '\n');
console.log('Evidence directory', output);
