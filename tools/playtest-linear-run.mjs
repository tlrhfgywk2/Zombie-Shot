import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

export async function loadGame(server) {
  const modules = await Promise.all([
    'run/campaign', 'run/content', 'run/economy', 'run/save', 'run/inventory',
    'prototype/labEncounter', 'prototype/combatMission', 'prototype/labStock',
    'prototype/rules', 'combat/AttachmentLoadout', 'simulation/DecisionPolicy',
  ].map(path => server.ssrLoadModule('/src/' + path + '.ts')));
  return Object.assign({}, ...modules);
}

function battlePlan(g, run, state, outcome, prepareFailure) {
  const mission = state.mission;
  let target = g.decisionTarget(state);
  if (!state.enemies.some(e => e.id === target && e.hp > 0)) target = state.enemies.find(e => e.hp > 0).id;
  const hostile = g.selectStartingTarget(state, target);
  const capacity = g.getMagazineCapacity(run.attachments);
  const standard = Array(capacity).fill('standard');
  const ordinary = g.decisionMagazine(hostile, run.attachments, 'P5');
  const play = (id, rounds) => {
    const start = g.selectStartingTarget(state, id);
    return { target: id, rounds, frames: [...g.resolveLabVolley(start, rounds, run.attachments)] };
  };
  if (mission?.status !== 'active') return play(target, ordinary);
  const def = mission.definition;
  if (prepareFailure && !state.turns) return play(target, ['standard']);

  const alive = state.enemies.filter(e => e.hp > 0);
  if (def.kind === 'specimen') {
    target = outcome === 'failed' ? def.markedId : alive.find(e => e.id === target && e.id !== def.markedId)?.id
      ?? alive.find(e => e.id !== def.markedId)?.id ?? def.markedId;
  } else target = def.id;

  // 표시할 수 있는 이번 탄창 미리보기만 사용한다. 가능한 조합 전체를 탐색하지 않는다.
  const candidates = [ordinary, standard, ['reinforced', 'reinforced', 'split_round', 'follow_up'],
    ['echo_round', 'split_round', 'standard'], ['repeat_round', 'split_round', 'standard'],
    ['heat_charge_round', 'standard'], ['reinforced', 'follow_up'], ['vent_round'], ['split_round']];
  const seen = new Set();
  let best;
  let bestScore = -Infinity;
  for (const recipe of candidates) {
    for (let n = 1; n <= Math.min(recipe.length, capacity); n++) {
      const rounds = recipe.slice(0, n);
      if (seen.has(String(rounds)) || !g.canReserve(state.remainingAmmo, rounds)) continue;
      seen.add(String(rounds));
      const trial = play(target, rounds);
      const end = trial.frames.at(-1).state;
      const m = end.mission;
      const reached = m.status === outcome;
      const score = (reached ? 10000 : m.status === 'active' ? 0 : -10000)
        - (end.phase === 'defeat' ? 2000 : 0) + (state.enemies.reduce((n, e) => n + e.hp, 0) - end.enemies.reduce((n, e) => n + e.hp, 0))
        + (def.kind === 'rescue' && outcome === 'succeeded' ? g.rescueVitals(m).survivor : 0)
        + (reached && trial.frames.some(f => f.kind === 'echo' || f.kind === 'support') ? 2 : 0) - rounds.length * .1;
      if (score > bestScore) { best = trial; bestScore = score; }
    }
  }
  if (def.kind === 'device' && outcome === 'succeeded' && best.frames.at(-1).state.mission.status !== outcome) {
    return play(hostile.targetId, state.weaponHeat < def.minHeat ? ['standard', 'standard'] : ['reinforced'].filter(r => state.remainingAmmo[r]).concat('standard'));
  }
  return best;
}

export function playFight(g, run, outcome = 'skipped', failureMode = g.MISSION_TUNING.missionFailureMode, prepareFailure = false) {
  const encounter = g.currentEncounter(run);
  let state = g.startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, encounter.mission);
  if (state.mission) state.mission.failureMode = failureMode;
  if (outcome !== 'skipped') state = g.setMissionParticipation(state, true);
  const turns = [];
  let actions = 0;
  let actualHeal = 0;
  while (state.phase === 'planning') {
    assert.ok(turns.length < 40, encounter.stage.id + ' 전투 시간 초과');
    const { target, rounds, frames } = battlePlan(g, run, state, outcome, prepareFailure);
    turns.push({ target, rounds, status: frames.at(-1).state.mission?.status });
    actions += frames.filter(f => f.kind === 'approach').length;
    state = frames.at(-1).state;
    actualHeal = state.mission?.failureHeal?.amount ?? 0;
  }
  const mission = g.missionResult(state.mission);
  return { turns, actions, actualHeal, damageTaken: state.stats.damageTaken, result: {
    hp: state.playerHp, damageTaken: state.stats.damageTaken, turns: state.turns, shots: state.stats.cartridges, hits: state.stats.hits,
    ...(mission && { mission }), ...(state.deathCause && { deathCause: state.deathCause }),
  } };
}

const favorites = ['echo_round', 'repeat_round', 'heat_charge_round', 'highExplosive', 'wounding_round',
  'serrated_round', 'split_round', 'reinforced', 'finisher', 'conduit_round', 'explosive', 'follow_up'];
const gear = ['extendedBarrel', 'extendedMagazine', 'texturedGrip', 'reflexSight', 'matchBarrel', 'adjustableIronSight'];
function gearScore(id) { return gear.includes(id) ? 80 - gear.indexOf(id) : 6; }
function choice(g, run, saveForGear) {
  const value = (o) => {
    const e = o.effect;
    if (e.kind === 'attachment') return Object.values(run.attachments).includes(e.item) ? 0 : gearScore(e.item);
    if (e.kind !== 'ammo') return 0;
    return (favorites.includes(e.round) ? 25 - favorites.indexOf(e.round) : 5) - (run.ownedAmmo[e.round] ?? 0) * 3;
  };
  return run.offers.filter(o => {
    const p = g.offerPreview(run, o);
    if (p.disabled || p.overflow) return false;
    if (saveForGear && run.credits < 4 && run.ownedAttachments.length === 0 && run.depth < 6) return false;
    return saveForGear ? value(o) > 0 : value(o) > 12;
  }).sort((a, b) => value(b) - value(a))[0];
}

export function playRun(g, seed, { reroll = false, mission = 'skipped', saveForGear = false } = {}) {
  let run = g.createRun(seed);
  const entries = [];
  let hpRecovered = 0;
  let ammoBought = 0;
  let gearBought = 0;
  let spent = 0;
  let rerolls = 0;
  while (run.phase === 'combat') {
    const entry = { run, fight: playFight(g, run, mission) };
    entries.push(entry);
    run = g.finishFight(run, g.currentEncounter(run).id, entry.fight.result, run.revision);
    hpRecovered += run.hp - entry.fight.result.hp;
    if (run.phase !== 'reward') break;
    entry.settlement = run.log.at(-1).settlement;
    run = g.advanceRun(run, run.revision);
    assert.equal(run.phase, 'shop');
    if (reroll && run.credits >= g.rerollCost(run.rerolls)) {
      run = g.rerollShop(run, run.revision);
      spent += g.rerollCost(0);
      rerolls++;
    }
    entry.shop = run;
    const item = choice(g, run, saveForGear);
    entry.purchaseId = item?.id;
    if (item) {
      run = g.takeOffer(run, item.id, run.revision);
      if (item.effect.kind === 'ammo') ammoBought++;
      else gearBought++;
      spent += item.price;
    }
    run = g.advanceRun(run, run.revision);
  }
  assert.ok(['death', 'victory'].includes(run.phase));
  return { run, entries, hpRecovered, ammoBought, gearBought, spent, rerolls };
}

async function measure() {
  const server = await createServer({ logLevel: 'error', server: { hmr: false } });
  try {
    const g = await loadGame(server);
    const seeds = Array.from({ length: 8 }, (_, i) => '동굴-' + (i + 1));
    const summarize = trials => trials.map(t => ({ seed: t.run.seed, result: t.run.phase, hp: t.run.hp, depth: t.run.depth,
      deathCause: t.run.log.at(-1)?.result?.deathCause,
      turns: t.entries.reduce((n, e) => n + e.fight.turns.length, 0), damage: t.entries.reduce((n, e) => n + e.fight.damageTaken, 0),
      recovered: t.hpRecovered, ammoBought: t.ammoBought, gearBought: t.gearBought, spent: t.spent,
      rerolls: t.rerolls, credits: t.run.credits,
      damageFree: t.entries.reduce((n, e) => n + (e.settlement?.damageFreeBonus ?? 0), 0),
      missions: t.entries.reduce((n, e) => n + (e.settlement?.missionSuccessBonus ?? 0), 0),
      shops: t.entries.filter(e => e.shop).map(e => ({ depth: e.run.depth, hp: e.shop.hp, credits: e.shop.credits,
        purchased: e.shop.offers.find(o => o.id === e.purchaseId)?.effect.kind })) }));
    const trials = seeds.map(s => playRun(g, s));
    const refreshed = seeds.map(s => playRun(g, s, { reroll: true }));
    const attempted = seeds.map(s => playRun(g, s, { mission: 'succeeded' }));
    const saved = seeds.map(s => playRun(g, s, { saveForGear: true }));
    const failures = [];
    const opportunities = trials.flatMap(t => t.entries.filter(e => g.currentEncounter(e.run).mission));
    for (const kind of Object.keys(g.MISSIONS)) {
      for (const { run } of opportunities.filter(({ run }) => g.currentEncounter(run).mission.kind === kind).slice(0, 3)) {
        const minor = playFight(g, run, 'failed', 'minor', true);
        const none = playFight(g, run, 'failed', 'none', true);
        failures.push({ kind, seed: run.seed, depth: run.depth, result: minor.result.mission.status, healed: minor.actualHeal,
          extraTurns: minor.result.turns - none.result.turns, extraShots: minor.result.shots - none.result.shots,
          extraActions: minor.actions - none.actions, extraDamage: minor.damageTaken - none.damageTaken,
          deathChanged: (minor.result.hp === 0) !== (none.result.hp === 0) });
      }
    }
    console.log(JSON.stringify({ skipped: summarize(trials), refreshed: summarize(refreshed), attempted: summarize(attempted), saved: summarize(saved), failures }, null, 2));
  } finally { await server.close(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await measure();
