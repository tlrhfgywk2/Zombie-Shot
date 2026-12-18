import { acquire } from './acquisition.mjs';
import assert from 'node:assert/strict';
import { appraisal, buildFor, choose, equip, resolve } from './plans.mjs';

export const inc = (row, name, value = 1) => { row[name] = (row[name] ?? 0) + value; };
export function add(row, values) {
  for (const [k,v] of Object.entries(values)) if (typeof v === 'number') inc(row, k, v);
  return row;
}
export function trace(g, start, play, m, items) {
  const { end, frames, magazine } = play;
  const used = new Set();
  const first = frames.find(f => f.kind === 'shot');
  let heatUsed = 0;
  for (const f of frames) {
    if (f.kind === 'approach') {
      inc(m, 'actions');
      if (f.damage) inc(m, 'harmful');
    }
    if (f.kind === 'turn') {
      inc(m, 'cooled', f.cooling);
      if (end.phase === 'planning') {
        inc(m, 'carried', f.state.weaponHeat);
        if (f.state.weaponCharge) inc(m, 'chargeCarried', f.state.weaponCharge);
      }
    }
    if (f.kind === 'shot') {
      const a = f.shot;
      inc(m, 'attacks');
      if (a.chargeGrant) inc(m, 'chargeGained', a.chargeGrant);
      if (a.shockDamage) {
        inc(m, 'chargeSpent', a.chargeBefore);
        inc(m, 'shockDamage', a.shockDamage);
      }
      heatUsed += a.spentHeat;
      inc(m, 'preserved', Number(a.preserved));
      inc(m, 'woundApplied', a.woundApplied);
      inc(m, 'converted', a.convertedWound);
      inc(m, 'vulnerability', a.appliedVulnerability);
      m.peakHeat = Math.max(m.peakHeat ?? 0, a.heatBefore + a.spentHeat, a.heatAfter);
      inc(m, 'heatLift', a.hits.reduce((n, hit) => n + hit.modifiedDamage, 0) - a.preHeatDamage);
      if (a.inheritance) inc(m, 'inherited', a.inheritance.wound + a.inheritance.explosionStack);
      for (const u of a.supportUses) if (u.useful) used.add(u.index);
      const d = g.ammo[a.source ?? a.round];
      if (a.after && d.stack) inc(m, 'payload', d.stack * (a.supportUses.some(u => u.useful && magazine[u.index] === 'amplify_round') ? 2 : 1));
    }
    if (f.kind === 'support' && f.support.applied) {
      const a = f.support;
      m.peakHeat = Math.max(m.peakHeat ?? 0, a.heatAfter);
      if (a.round === 'heat_charge_round') heatUsed += Math.min(20, Math.floor(a.heatBefore / 2));
      if (end.phase === 'planning' && (a.round === 'insulate_round' && end.weaponHeat || a.round === 'bank_round' && end.bank)) used.add(a.index);
    }
  }
  const preCool = frames.find(f => f.kind === 'turn');
  inc(m, 'spentHeat', heatUsed);
  inc(m, 'generated', preCool.state.weaponHeat + preCool.cooling - start.weaponHeat + heatUsed);
  inc(m, 'loaded', magazine.length);
  const slots = frames.filter(f => f.kind === 'shot' || f.kind === 'support');
  inc(m, 'unfired', magazine.length - slots.length);
  inc(m, 'supportUseful', used.size);
  inc(m, 'supportUsed', slots.filter(f => f.kind === 'support').length);
  if (!items) return;
  const count = (id, key) => inc(items[id] ??= {}, key);
  const equipped = play.gear;
  for (const id of Object.values(equipped)) {
    count(id, 'equippedTurns');
    if ((end.stats.activations[id] ?? 0) > (start.stats.activations[id] ?? 0) ||
        (g.ATTACHMENT_DEFINITIONS[id].slot === 'magazine' && magazine.length > g.P220.capacity)) count(id, 'activeTurns');
  }
  for (const [i,r] of magazine.entries()) {
    count(r, 'loaded');
    const f = slots[i];
    if (!f) continue;
    count(r, 'fired');
    if (f.kind === 'support') {
      if (f.support.applied) count(r, 'activated');
      if (used.has(i)) count(r, 'recipient');
    } else {
      const a = f.shot;
      if (a.bonus || a.applied || a.woundApplied || a.inheritance || a.convertedWound || a.spentHeat ||
        a.hits.length > 1 || a.explosion || a.hits.some(h => h.impactBonus) || a.round === 'copy' && a.source ||
        frames.some(x => x.kind === 'echo' && x.echo.shotIndex === i)) count(r, 'activated');
      if (a.removed || a.woundApplied || a.applied) count(r, 'recipient');
    }
    // 같은 탄창의 한 칸만 바꾼다. 장기 이득은 별도 조우 실험으로 측정한다.
    if (r !== 'standard') {
      const alt = resolve(g, start, equipped, magazine.map((v,j) => i === j ? 'standard' : v), play.targetId).end;
      const delta = end.stats.hpRemoved - alt.stats.hpRemoved;
      inc(items[r], 'marginalHp', delta);
      if (delta > 0 || end.playerHp > alt.playerHp || end.phase === 'victory' && alt.phase !== 'victory') count(r, 'gain');
    }
  }
  if (first?.shot.bankUsed && first.shot.hits.length) inc(m, 'bankRedeemed');
}

export function totals(g, state) {
  const { damage, hpRemoved, overkill, damageTaken, cartridges, absorbed, hits, kills } = state.stats;
  return { ...damage, hpRemoved, overkill, damageTaken, cartridges, absorbed, hits, kills, turns: state.turns,
    remaining: g.stockSize(state.finalStock), consumed: g.stockSize(state.ownedAmmo) - g.stockSize(state.finalStock) };
}

const idOf = o => o.effect.round ?? o.effect.item ?? o.effect.kind;
function market(g, run, policy, goal, rng, m, items) {
  const [wanted, preferred] = buildFor(g, goal);
  const goals = wanted.split(' ');
  const adaptive = ['adaptive', 'search', 'resource'].includes(policy);
  const standardOnly = goal === 'standard';
  const count = (id, name) => inc(items[id] ??= {}, name);
  const seen = new Set();
  const affordable = new Set();
  for (;;) {
    const seed = '상점/' + run.depth;
    const bag = run.ownedAmmo;
    const gear = run.attachments;
    const value = (loadout, stock) => appraisal(g, run, loadout, stock, policy, seed);
    const base = policy === 'random' ? 0 : value(gear, bag);
    const choices = [];
    for (const o of run.offers) {
      const id = idOf(o);
      if (id === 'unavailable') continue;
      if (!seen.has(o.id)) count(id, 'offered');
      seen.add(o.id);
      const preview = g.offerPreview(run, o);
      if (!preview.disabled && !affordable.has(o.id)) {
        count(id, 'affordable');
        affordable.add(o.id);
      }
      const e = o.effect;
      const sale = !run.purchased.includes(o.id) && e.kind !== 'catalyst' && o.price === run.credits + 1
        && adaptive && run.depth >= 2 && g.stockSize(bag) >= 3;
      if (preview.disabled && !sale) continue;
      if (standardOnly && e.kind === 'ammo') continue;
      let priority = rng();
      if (policy !== 'random') {
        if (e.kind === 'catalyst') {
          priority = adaptive && run.depth <= 3 && run.hp >= run.maxHp * .75 && !run.catalysts ? 1.9 : -1;
        } else {
          const next = e.kind === 'ammo' ? value(gear, { ...bag, [id]: (bag[id] ?? 0) + 1 }) : value(equip(g, id, gear), bag);
          const gain = (next - base) * (e.kind === 'attachment' ? 2.4 : 1);
          const focus = goals.includes(id) || preferred === id;
          priority += (focus ? 18 : 0) + gain / o.price + (e.kind === 'attachment' ? 1 : 0);
          if (sale) priority -= 2;
        }
      }
      choices.push({ o, priority, sale: preview.disabled });
    }
    const best = choices.sort((a,b) => b.priority - a.priority)[0];
    const threshold = policy === 'random' ? (rng() < .32 ? 1 : 0) : adaptive && run.depth < 6 ? .95 : -.5;
    if (!best || best.priority < threshold) {
      if (!run.rerolls && run.credits >= 4 && adaptive) {
        const next = g.rerollShop(run, run.revision);
        assert.notEqual(next, run);
        inc(m, 'rerollSpend', run.credits - next.credits);
        run = next;
        continue;
      }
      break;
    }
    const { o, sale } = best;
    const id = idOf(o);
    if (sale || g.offerPreview(run, o).overflow) {
      const candidates = Object.keys(bag).filter(r => bag[r] && r !== id);
      if (!candidates.length) break;
      const lowest = candidates.map(r => ({ r, score: value(gear, { ...bag, [r]: bag[r] - 1 }) })).sort((a,b) => b.score - a.score)[0].r;
      run = g.removeOwnedAmmo(run, run.revision, 'sell', lowest, 1);
      inc(m, 'sales');
      count(lowest, 'sold');
      if (sale && !affordable.has(o.id)) count(id, 'affordable');
    }
    const next = g.takeOffer(run, o.id, run.revision);
    assert.ok(next !== run && !next.pending);
    count(id, 'bought');
    run = next;
    inc(m, o.effect.kind + 'Spend', o.price);
    if (o.effect.kind === 'attachment') {
      const slot = g.ATTACHMENT_DEFINITIONS[id].slot;
      if (gear[slot]) {
        run = g.setEquipment(run, run.revision, slot, id);
        count(gear[slot], 'replaced');
        inc(m, 'swaps');
      }
    }
    if (run.credits < 2) break;
  }
  return g.advanceRun(run, run.revision);
}

export function simulate(g, { seed, policy, goal, variant }) {
  let run = g.createRun(seed);
  const entries = [], items = {}, metrics = {};
  const count = (id, name) => inc(items[id] ??= {}, name);
  while (run.phase === 'entry') {
    const { id, stage } = g.currentEncounter(run);
    const rng = g.seededRandom(seed + '/' + run.depth);
    const mutations = run.hp >= run.maxHp * .65 ? Math.min(1, g.mutationLimit(run)) : 0;
    run = g.enterEncounter(run, id, mutations, run.revision);
    const owned = goal === 'standard' ? {} : run.ownedAmmo;
    const gear = run.attachments;
    const capacity = run.capacity;
    let s = g.startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, g.currentEncounter(run).appliedMutationIds, 'current', gear);
    const m = { mutations, peakHeat: 0, stock: g.stockSize(run.ownedAmmo), gear: Object.keys(gear).length, credits: run.credits };
    if (variant) {
      m.inventory = run.ownedAmmo;
      m.equipped = gear;
      m.distinct = Object.keys(run.ownedAmmo).length;
      m.duplicates = m.stock - m.distinct;
      m.full = +(m.stock === run.capacity);
      m.ownedGear = run.ownedAttachments.length;
    }
    if (variant === 'length') {
      m.entryHp = run.hp;
      m.kind = g.currentEncounter(run).kind;
      m.ownedAttachments = run.ownedAttachments;
    }
    const inputs = [];
    const focus = buildFor(g, goal)[0].split(' ').filter(r => r && r !== 'standard');
    const parts = [...new Set(focus)];
    const pieces = parts.filter(r => owned[r]).length;
    const fitted = Object.values(gear).includes(buildFor(g, goal)[1]);
    const complete = parts.every(r => (owned[r] ?? 0) >= focus.filter(t => t === r).length);
    const fired = new Set();
    while (s.phase === 'planning') {
      assert.ok(s.turns < 45, seed + ' ' + stage.id);
      const play = choose(g, goal === 'standard' ? { ...s, remainingAmmo: {} } : s, gear, policy, rng);
      const { magazine, targetId } = play;
      const actual = goal === 'standard' ? resolve(g, s, gear, magazine, targetId) : play;
      inputs.push({ targetId, magazine });
      for (const r of ['standard', ...Object.keys(s.remainingAmmo)]) if (r === 'standard' || s.remainingAmmo[r]) {
        count(r, 'availableTurns');
        if (magazine.includes(r)) count(r, 'selectedTurns');
      }
      trace(g, s, { ...actual, gear }, m, variant ? undefined : items);
      s = actual.end;
      for (const r of Object.keys(s.stats.usedAmmo)) fired.add(r);
    }
    for (const r of ['standard', ...Object.keys(run.ownedAmmo), ...run.ownedAttachments]) {
      count(r, 'ownedFights');
      if (fired.has(r) || Object.values(gear).includes(r)) count(r, 'usedFights');
    }
    if (variant) m.standard = s.stats.usedAmmo.standard ?? 0;
    add(m, totals(g, s));
    run = g.finishFight(run, id, inputs, run.revision);
    if (variant === 'length') {
      const { settlement, result } = run.log.at(-1);
      const total = Object.values(s.stats.damage).reduce((a,b) => a+b, 0);
      assert.equal(total, m.hpRemoved + m.absorbed + m.overkill);
      assert.ok(m.overkill >= 0);
      if (result.details) assert.deepEqual(result.details.damage, s.stats.damage);
      m.usedAmmo = s.stats.usedAmmo;
      m.activations = s.stats.activations;
      m.income = settlement.totalCredits;
      m.baseIncome = settlement.baseVictoryCredits;
    }
    assert.equal(run.hp, s.playerHp + (run.log.at(-1).result.healing ?? 0));
    assert.equal(run.phase === 'death', s.phase === 'defeat');
    entries.push({ stage: stage.id, depth: run.depth, capacity, lost: +(run.phase === 'death'), hp: run.hp, pieces, fitted: +fitted, complete: +(complete && fitted), ...m });
    add(metrics, m);
    metrics.peakHeat = Math.max(...entries.map(e => e.peakHeat));
    if (run.phase === 'results') run = g.acknowledgeResults(run, run.revision);
    if (run.phase !== 'reward') break;
    run = variant ? acquire(g, run, policy, goal, variant === 'length' ? 'combined' : variant, metrics) : market(g, g.advanceRun(run, run.revision), policy, goal, rng, metrics, items);
  }
  const won = run.phase === 'victory' || (run.phase === 'shop' && g.isEndless?.(run) && g.currentEncounter(run).kind === 'boss');
  assert.ok(won || run.phase === 'death');
  if (variant) assert.deepEqual(g.readRun({ getItem: () => JSON.stringify(run) }, true), run);
  if (variant === 'length') {
    for (const key of ['exchange','discard','sell']) {
      metrics[key] = run.log.filter(a => a.type === key).reduce((n,a) => n + (a.quantity ?? 1), 0);
    }
    assert.equal(metrics.exchange, metrics.replacements ?? 0);
  }
  return { seed, policy, goal, items, entries, metrics: { ...metrics, win: +won, hp: run.hp,
    depth: run.depth, left: run.credits, ammo: g.stockSize(run.ownedAmmo), attachments: run.ownedAttachments.length,
    pieces: entries.at(-1).pieces, fitted: entries.at(-1).fitted, complete: +entries.some(e=>e.complete) } };
}
