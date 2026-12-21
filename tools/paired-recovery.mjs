// 패치 전 체크아웃을 첫 인수로 지정한다. 두 소스 트리의 실제 덱과 정산을 같은 정책으로 실행한다.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { loadGame } from './playtest-linear-run.mjs';

const defaultPriorities = ['serrated_round', 'wounding_round', 'reinforced', 'highExplosive', 'follow_up',
  'dispersal', 'explosive', 'split_round', 'finisher', 'mixed', 'execution', 'pulse_round'];
function combat(g, run) {
  const e = g.currentEncounter(run);
  const loadout = g.combatLoadout(run);
  let state = g.startLabEncounter(e.stage, run.ownedAmmo, undefined, run.hp, e.appliedMutationIds, 'current', loadout, g.encounterDeckSeed(run));
  const volleys = [];
  while (state.phase === 'planning') {
    assert.ok(state.turns < 60);
    const targetId = g.decisionTarget(state, 'P2', loadout);
    const start = g.selectStartingTarget(state, targetId);
    const magazine = g.decisionMagazine(start, loadout, 'P5');
    const hand = [...start.deck.hand];
    const copyIds = magazine.map(r => hand.splice(hand.findIndex(c => c.round === r), 1)[0].id);
    const index = state.weaponCharge ? magazine.findIndex((_, i) => g.dischargeEligible(magazine, i)) : -1;
    const choice = index < 0 ? {} : { dischargeIndex: index };
    volleys.push({ turn: state.turns, targetId, magazine, copyIds, ...choice });
    state = [...g.resolveLabVolley(start, magazine, loadout, 'current', choice)].at(-1).state;
  }
  const next = g.finishFight(run, e.id, volleys, run.revision);
  assert.equal(next.phase, state.phase === 'victory' ? 'results' : 'death');
  return next;
}

export function sample(g, seed, observe = () => {}, priorities = defaultPriorities) {
  let run = g.createV19Operation(seed);
  const row = { seed, entry: [], danger: 0, aid: 0, spent: 0, mutation: 0, extra: 0 };
  for (let depth = 1; depth <= 8; depth++) {
    const e = g.currentEncounter(run);
    row.entry.push(run.hp);
    const count = e.kind === 'danger' ? Math.min(1, g.mutationLimit(run)) : 0;
    run = g.enterEncounter(run, e.id, count, run.revision);
    run = combat(g, run);
    observe(run);
    if (run.phase === 'death') break;
    const { result, settlement } = run.log.at(-1);
    row.mutation += settlement.mutationBonus;
    row.extra += settlement.dangerBonus ?? 0;
    if (e.kind === 'danger') row.danger += result.healing ?? 0;
    run = g.acknowledgeResults(run, run.revision);
    const best = offers => priorities.map(r => offers.find(o => o.effect.round === r)).find(Boolean);
    if (run.phase === 'reward') {
      const reward = best(g.ammoOptions(run));
      run = reward && !g.offerPreview(run, reward).overflow ? g.takeOffer(run, reward.id, run.revision) : g.advanceRun(run, run.revision);
    }
    assert.equal(run.phase, 'shop');
    const before = run;
    if (g.firstAid && run.hp < run.maxHp && run.credits) run = g.firstAid(run, e.id, run.revision);
    row.aid += run.hp - before.hp;
    if (depth <= 3 && !run.catalysts && run.credits >= 3) run = g.takeOffer(run, run.offers.find(o => o.effect.kind === 'catalyst').id, run.revision);
    if (run.credits >= 3 && run.offers[2].effect.kind === 'attachment') run = g.takeOffer(run, run.offers[2].id, run.revision);
    const ammo = best(run.offers);
    if (ammo && !g.offerPreview(run, ammo).overflow) run = g.takeOffer(run, ammo.id, run.revision);
    row.spent += before.credits - run.credits;
    observe(run);
    run = g.advanceRun(run, run.revision);
  }
  return { ...row, clear: run.encounters === 8 };
}
async function measure(root, n) {
  const server = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', configFile: false });
  try {
    const g = await loadGame(server);
    const rows = Array.from({ length: n }, (_, i) => sample(g, '회복-' + i));
    const sum = key => rows.reduce((a, r) => a + r[key], 0);
    const hp = rows.flatMap(r => r.entry);
    const boss = rows.flatMap(r => r.entry.slice(7));
    const mean = values => values.length ? Number((values.reduce((a, x) => a + x, 0) / values.length).toFixed(2)) : null;
    console.log({ 작전: n, 보스진입: boss.length, 층완료: sum('clear'), 교전수: hp.length, 평균진입HP: mean(hp),
      보스평균진입HP: mean(boss), 위험회복: sum('danger'), 응급처치: sum('aid'), 지출: sum('spent'),
      변이기본: sum('mutation'), 위험추가: sum('extra') });
  } finally { await server.close(); }
}
if (process.argv[1]?.endsWith('paired-recovery.mjs')) {
  const n = Number(process.argv[3] ?? 64);
  if (process.argv[2]) await measure(resolve(process.argv[2]), n);
  await measure(process.cwd(), n);
}
