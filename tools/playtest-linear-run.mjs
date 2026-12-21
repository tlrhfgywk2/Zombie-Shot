import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

export async function loadGame(server) {
  const modules = await Promise.all([
    'run/campaign', 'run/content', 'run/economy', 'run/save', 'run/inventory',
    'prototype/labEncounter', 'prototype/mutations', 'run/encounters', 'prototype/labStock',
    'simulation/FourEncounterPolicy', 'prototype/tactics', 'prototype/rules', 'combat/AttachmentLoadout', 'simulation/DecisionPolicy',
  ].map(path => server.ssrLoadModule('/src/' + path + '.ts')));
  return Object.assign({}, ...modules);
}

export function playFight(g, run, opening, priorities = [], chooseDischarge) {
  if (run.copies) {
    if (opening || priorities.length || chooseDischarge) throw Error('개조 덱은 실탄별 입력이 필요합니다.');
    const { state, volleys } = g.playFourFight(run);
    return { volleys, stats: state.stats, turns: state.turns, hp: state.playerHp, cause: state.deathCause, shots: state.stats.cartridges };
  }
  const encounter = g.currentEncounter(run);
  const loadout = g.combatLoadout(run);
  const era = run.scheduleGeneration ? g.runEra(run) : 'current';
  let state = g.startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, encounter.appliedMutationIds, era, loadout, run.ammoMode && g.encounterDeckSeed(run));
  const volleys = [];
  let actions = 0;
  let closest = Infinity;
  while (state.phase === 'planning') {
    assert.ok(volleys.length < 40, encounter.stage.id + ' 전투 시간 초과');
    const targetId = state.enemies.find(e => e.hp && e.id === priorities[state.turns])?.id ?? g.decisionTarget(state, 'P2', loadout, era);
    const start = g.selectStartingTarget(state, targetId);
    const magazine = opening?.[state.turns] ?? g.decisionMagazine(start, loadout, 'P5', era);
    const dischargeIndex = chooseDischarge?.(start, magazine);
    const choice = dischargeIndex === undefined ? {} : { dischargeIndex };
    const frames = [...g.resolveLabVolley(start, magazine, loadout, era, choice)];
    assert.ok(frames.length, '잘못된 탄창 ' + magazine);
    const hand = start.deck?.hand.slice();
    const copies = hand ? { turn: start.turns, copyIds: magazine.map(round => {
      const index = hand.findIndex(c => c.round === round);
      assert.ok(index >= 0);
      return hand.splice(index, 1)[0].id;
    }) } : {};
    volleys.push({ targetId, magazine, ...copies, ...choice });
    actions += frames.filter(f => f.kind === 'approach').length;
    state = frames.at(-1).state;
    assert.ok(state.enemies.filter(e => e.hp || e.revivalPending).length <= 4);
    if (state.phase === 'planning') {
      const living = state.enemies.filter(e => e.hp > 0);
      assert.ok(living.length);
      closest = Math.min(closest, ...living.map(e => Math.hypot(e.position.x, e.position.z)));
    }
  }
  if (state.phase === 'victory') {
    assert.equal(state.divisionQueue.length, 0);
    assert.ok(!state.enemies.some(e => e.hp || e.revivalPending));
  }
  return { volleys, actions, closest, stats: state.stats, turns: state.turns, hp: state.playerHp, cause: state.deathCause, shots: state.stats.cartridges };
}

const favorites = ['vent_round', 'highExplosive', 'wounding_round',
  'serrated_round', 'split_round', 'reinforced', 'finisher', 'explosive', 'follow_up', 'shock_round', 'pulse_shock_round', 'reserve_shock_round'];
const gear = ['extendedBarrel', 'extendedMagazine', 'texturedGrip', 'reflexSight', 'matchBarrel', 'openingSight'];
function gearScore(id) { return gear.includes(id) ? 80 - gear.indexOf(id) : 6; }
function choice(g, run, saveForGear) {
  const value = (o) => {
    const e = o.effect;
    if (e.kind === 'attachment') return Object.values(run.attachments).includes(e.item) ? 0 : gearScore(e.item);
    if (e.kind !== 'ammo') return 0;
    return (favorites.includes(e.round) ? 25 - favorites.indexOf(e.round) : 5) - (run.ownedAmmo[e.round] ?? 0) * 3;
  };
  return run.offers.filter(o => {
    const p = g.offerPreview(run, o, g.runEra(run));
    if (p.disabled || p.overflow) return false;
    if (saveForGear && run.credits < 4 && run.ownedAttachments.length === 0 && run.depth < 6) return false;
    return saveForGear ? value(o) > 0 : value(o) > 12;
  }).sort((a, b) => value(b) - value(a))[0];
}

export function playRun(g, seed, { count = 0, saveForGear = false, stockUp = false, scheduleGeneration } = {}) {
  let run = g.createRun(seed, 'LOCAL', seed, scheduleGeneration);
  const entries = [];
  while (run.phase === 'entry') {
    const entry = run;
    const id = g.currentEncounter(run).id;
    run = g.enterEncounter(run, id, Math.min(count, g.mutationLimit(run)), run.revision);
    const fight = playFight(g, run);
    const settled = g.finishFight(run, id, fight.volleys, run.revision);
    assert.equal(settled.hp, fight.hp + (settled.log.at(-1).result.healing ?? 0));
    const item = { entry, run, fight, settled };
    entries.push(item);
    run = settled;
    if (run.phase === 'results') run = g.acknowledgeResults(run, run.revision);
    if (run.phase === 'reward') run = g.advanceRun(run, run.revision);
    if (run.phase !== 'shop') break;
    item.shop = run;
    const catalyst = run.offers.find(o => o.effect.kind === 'catalyst');
    if (!run.ammoMode && count && run.catalysts < count && run.depth === 1) {
      run = g.removeOwnedAmmo(run, run.revision, 'sell', 'reinforced', 1);
    }
    const purchase = run.catalysts < count ? catalyst : choice(g, run, saveForGear);
    if (purchase) run = g.takeOffer(run, purchase.id, run.revision);
    if (stockUp) {
      for (const offer of [run.offers[2], run.offers[0], run.offers[1]]) {
        if (!g.offerPreview(run, offer, g.runEra(run)).overflow) run = g.takeOffer(run, offer.id, run.revision);
      }
    }
    run = g.advanceRun(run, run.revision);
  }
  assert.ok(['death', 'victory'].includes(run.phase));
  return { run, entries };
}

// 같은 배치·체력·장비에서 규칙만 바꾸는 비교군. 상점과 무관하게 조합을 직접 지정한다.
export function samples(g) {
  const matrix = [[], ...g.mutationIds.map(id => [id]), ['undying', 'division'], ['undying', 'regeneration'],
    ['division', 'hiveMind'], ['hiveMind', 'frenzy', 'acceleration']];
  const plans = {
    '직접': ['reinforced', 'follow_up', 'reinforced', 'finisher'],
    '누적': ['serrated_round', 'split_round', 'wounding_round', 'split_round'],
    '지원': ['overheat_round', 'standard', 'standard', 'standard'],
  };
  const rows = [];
  for (const id of ['tank', 'drums', 'furnace', 'extraction-gate']) {
    const stage = g.RUN_ENCOUNTERS.find(e => e.id === id);
    for (const appliedMutationIds of matrix) {
      assert.ok(g.compatibleMutations(stage.enemies, appliedMutationIds));
      for (const [build, first] of Object.entries(plans)) {
        const late = ['furnace', 'extraction-gate'].includes(id);
        const opening = [first];
        if (build === '지원') opening.push(['reinforced', 'vent_round', 'follow_up', 'standard']);
        const ownedAmmo = late ? { reinforced: 1, follow_up: 1 } : {};
        for (const r of opening.flat()) if (r !== 'standard') ownedAmmo[r] = (ownedAmmo[r] ?? 0) + 1;
        const bag = { schedule: [{ stage, appliedMutationIds }], depth: 1, hp: g.RUN_TUNING.hp, ownedAmmo,
          attachments: late ? { grip: 'texturedGrip' } : {} };
        const { turns, hp, shots, cause, closest } = playFight(g, bag, opening);
        rows.push({ id, build, rules: appliedMutationIds.join('+') || '기본', turns, hp, shots, cause, closest });
      }
    }
  }
  return rows;
}

// 소각로에서 장비와 탄을 고정하고 첫 세 턴의 표적만 바꾼다.
function focusTrials(g) {
  const stage = g.RUN_ENCOUNTERS.find(e => e.id === 'furnace');
  return [['division', 'hiveMind'], ['hiveMind', 'frenzy', 'acceleration']].flatMap(appliedMutationIds =>
    [['e3', 'e3', 'e1'], ['e2', 'e3', 'e2']].map(targets => {
      const bag = { schedule: [{ stage, appliedMutationIds }], depth: 1, hp: g.RUN_TUNING.hp, ownedAmmo: { reinforced: 2, follow_up: 1 },
        attachments: { magazine: 'extendedMagazine', grip: 'texturedGrip' } };
      return { appliedMutationIds, targets, ...playFight(g, bag, [Array(5).fill('standard')], targets) };
    }));
}

async function measure() {
  const server = await createServer({ logLevel: 'error', server: { hmr: false } });
  try {
    const g = await loadGame(server);
    const runs = [0, 1].flatMap(count => Array.from({ length: 8 }, (_, i) => {
      const { run, entries } = playRun(g, '동굴-' + (i + 1), { count });
      return { seed: run.seed, count, phase: run.phase, hp: run.hp, depth: run.depth, credits: run.credits,
        turns: entries.reduce((n, e) => n + e.fight.turns, 0), cause: run.log.at(-1).result.deathCause };
    }));
    console.log(JSON.stringify({ runs, samples: samples(g), focus: focusTrials(g) }, null, 2));
  } finally { await server.close(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await measure();
