import assert from 'node:assert/strict';
import { builds, equip, resolve, stockOf } from './plans.mjs';
import { trace, totals } from './runs.mjs';

// *는 비교할 한 칸이다. 다른 칸은 비교군 사이에서 유지한다.
const patterns = {
  standard: '* reinforced follow_up finisher', reinforced: 'standard * follow_up finisher',
  follow_up: 'reinforced * copy standard', finisher: 'standard standard reinforced *',
  execution: 'reinforced reinforced standard *', vulnerability: '* pain reinforced follow_up',
  pain: 'vulnerability * follow_up standard', resonance: 'standard standard * standard',
  mixed: 'standard reinforced * finisher', copy: 'standard reinforced * follow_up',
  wounding_round: '* split_round pulse_round echo_round', serrated_round: '* split_round pulse_round echo_round',
  split_round: 'serrated_round * convergence_round standard', pursuit_round: 'serrated_round * pulse_round standard',
  echo_round: '* serrated_round pulse_round standard', conduit_round: 'reinforced * pulse_round standard',
  pulse_round: 'reinforced * conduit_round standard', wedge_round: 'serrated_round * convergence_round standard',
  convergence_round: 'split_round pulse_round * standard', explosive: '* highExplosive residual standard',
  highExplosive: '* highExplosive residual standard', stickyCharge: '* highExplosive residual standard',
  dispersal: '* highExplosive residual standard', residual: 'stickyCharge * standard standard',
  vent_round: 'standard standard * follow_up', bequest_round: 'serrated_round stickyCharge * split_round',
  relay_round: 'reinforced reinforced * standard', transmute_round: 'serrated_round * residual split_round',
  fork_round: 'wounding_round * highExplosive standard', linked_round: 'lead_round repeat_round * standard',
  amplify_round: '* serrated_round split_round pulse_round', lead_round: '* reinforced split_round standard',
  repeat_round: '* reinforced follow_up standard', overheat_round: '* standard standard vent_round',
  terminal_round: '* finisher follow_up reinforced', insulate_round: 'standard standard * reinforced',
  heat_charge_round: 'standard * reinforced follow_up', preserve_round: '* reinforced follow_up standard',
  bank_round: 'standard reinforced standard *', conduct_round: 'reinforced * pulse_round standard',
};
const alternative = {
  amplify_round: 'serrated_round', lead_round: 'mixed', repeat_round: 'reinforced', overheat_round: 'vent_round',
  terminal_round: 'finisher', insulate_round: 'resonance', heat_charge_round: 'vent_round',
  preserve_round: 'reinforced', bank_round: 'finisher', conduct_round: 'conduit_round',
};
function fit(list, size) {
  const result = [...list];
  if (result.length > size) result.splice(result.at(-1) === '*' ? -2 : -1, 1);
  if (result.length < size) result.splice(result.at(-1) === '*' ? result.length - 1 : result.length, 0, 'standard');
  return result;
}
function* permutations(row) {
  if (!row.length) yield [];
  for (const x of new Set(row)) {
    const rest = [...row];
    rest.splice(rest.indexOf(x), 1);
    for (const next of permutations(rest)) yield [x, ...next];
  }
}

function opening(g, stage, gear, row, heat, ids, stock, targetId) {
  const s = g.startLabEncounter({ ...stage, initialHeat: heat }, stock, targetId, 100, ids);
  const play = resolve(g, s, gear, row);
  return { play, s };
}
function finish(g, stage, gear, row, heat, ids, stock = stockOf(row), targetId) {
  let { play, s } = opening(g, stage, gear, row, heat, ids, stock, targetId);
  const m = { first: play.end.stats.hpRemoved, firstDirect: play.end.stats.damage.direct,
    firstUnused: row.length - play.end.stats.cartridges, firstSpent: g.stockSize(stock) - g.stockSize(play.end.finalStock ?? play.end.remainingAmmo),
    firstHeat: play.end.weaponHeat, firstImpact: play.end.stats.damage.impact, firstBlast: play.end.stats.damage.explosion,
    firstWound: play.end.stats.damage.wound, firstActions: play.frames.filter(f => f.kind === 'approach').length };
  trace(g, s, play, m);
  s = play.end;
  m.firstUsed = m.supportUseful;
  m.firstGenerated = m.generated;
  m.firstSlots = row.length;
  while (s.phase === 'planning') {
    assert.ok(s.turns < 40);
    const target = g.decisionTarget(s);
    const size = g.getMagazineCapacity(gear);
    const next = Object.entries(s.remainingAmmo).flatMap(([r,n]) => Array(n).fill(r)).slice(0, size);
    while (next.length < size) next.push('standard');
    play = resolve(g, s, gear, next, target);
    trace(g, s, play, m);
    s = play.end;
  }
  return { ...m, ...totals(g,s), hp: s.playerHp, win: +(s.phase === 'victory') };
}

export function controls(g, { index }) {
  const stage = g.RUN_ENCOUNTERS[index];
  const out = [];
  const record = (kind, id, variant, heat, gear, values) => out.push({
    kind, id, variant, stage: stage.id, heat, size: g.getMagazineCapacity(gear), ...values,
  });
  assert.deepEqual(Object.keys(g.ammo).sort(), Object.keys(patterns).sort());
  for (const heat of [0, 36]) {
    for (const [id, pattern] of Object.entries(patterns)) {
      const support = g.isSupport(id);
      for (const mag of [undefined, 'lightweightMagazine', 'extendedMagazine']) {
        const gear = equip(g, mag);
        const plan = fit(pattern.split(' '), g.getMagazineCapacity(gear));
        const slot = plan.indexOf('*');
        const fill = r => plan.map(x => x === '*' ? r : x);
        const row = fill(id);
        const moved = [...row];
        moved.splice(slot,1);
        moved.splice(slot === 0 ? moved.length : 0, 0, id);
        const plain = row.map((r,i) => slot === i ? r : 'standard');
        const variants = { item: row, standard: fill('standard'), moved, plain, empty: plain.map(() => 'standard') };
        if (support) {
          variants.attack = fill(alternative[id]);
          variants.support = fill(id === 'repeat_round' ? 'heat_charge_round' : 'repeat_round');
          variants.linked = [...row];
          variants.linked[slot === row.length - 1 ? 0 : row.length - 1] = 'linked_round';
          variants.second = [...row];
          variants.second[(slot + 1) % row.length] = id === 'amplify_round' ? 'stickyCharge'
            : id === 'conduct_round' ? 'split_round' : id === 'overheat_round' ? 'standard' : 'mixed';
        }
        for (const [key, rounds] of Object.entries(variants)) {
          const stats = finish(g, stage, gear, rounds, heat, []);
          record('item', id, key, heat, gear, stats);
        }
      }
    }
    // 특수 공격탄 재고가 1발일 때 보존의 실제 재사용 가치.
    for (const partner of ['reinforced','serrated_round','highExplosive','vent_round','vulnerability','split_round']) {
      for (const first of ['preserve_round','standard','repeat_round']) {
        const row = [first,partner,'standard','standard'];
        record('reserve',partner,first,heat,{},finish(g,stage,{},row,heat,[]));
      }
    }
    for (const [id,[recipe, preferred]] of Object.entries(builds)) {
      if (!recipe) continue;
      const row = recipe.split(' ');
      const bag = stockOf(row);
      const plain = row.slice(0,4);
      const choices = [...permutations(plain)].map(r => opening(g, stage, {}, r, heat, [], bag).play.end.stats.hpRemoved).sort((a,b) => a-b);
      const max = choices.at(-1);
      record('order', id, 'fixed', heat, {}, { worst: choices[0], median: choices[Math.floor(choices.length / 2)], best: max,
        spread: max - choices[0], near: choices.filter(x => x >= max * .95).length, choices: choices.length, distinct: new Set(choices).size });
      for (const a of ['none', ...g.ATTACHMENT_ORDER]) {
        const gear = equip(g, a === 'none' ? undefined : a);
        const size = g.getMagazineCapacity(gear);
        const rounds = row.slice(0,size);
        record('gear', a, id, heat, gear, finish(g, stage, gear, rounds, heat, [], bag));
      }
      for (const partial of [true,false]) {
        const gear = partial ? {} : equip(g, preferred);
        const rounds = partial ? plain.map((r,i) => i % 2 ? 'standard' : r) : plain;
        record('build', id, partial ? 'partial' : 'full', heat, gear, finish(g, stage, gear, rounds, heat, []));
      }
      if (!heat) for (const mutation of g.mutationIds) {
        if (g.compatibleMutations(stage.enemies,[mutation])) {
          const gear = equip(g, preferred);
          record('mutation', id, mutation, heat, gear, finish(g, stage, gear, plain, heat, [mutation]));
        }
      }
    }
  }
  return out;
}
