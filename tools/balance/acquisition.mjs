import assert from 'node:assert/strict';
import { appraisal, buildFor, equip, stockOf } from './plans.mjs';

// 기존 감사의 전투 정책과 현재 전장 재평가를 공유한다. 목표 실험에서만 미보유 부품에 점수를 더한다.
export function acquire(g, run, policy, goal, variant, metrics) {
  const [wanted, preferred] = buildFor(g, goal);
  const needs = stockOf(wanted.split(' ').filter(Boolean));
  const adaptive = ['resource', 'adaptive', 'search'].includes(policy);
  const count = (key, n = 1) => { metrics[key] = (metrics[key] ?? 0) + n; };
  const seed = '상점/' + run.depth;
  const cache = new Map();
  function value(gear, stock) {
    const key = JSON.stringify([gear,stock]);
    if (!cache.has(key)) {
      const pieces = Object.entries(needs).reduce((n,[r,q]) => n + Math.min(q,stock[r] ?? 0),0);
      const fitted = Object.values(gear).includes(preferred);
      cache.set(key, appraisal(g, run, gear, stock, policy, seed) + 36 * (pieces + fitted));
    }
    return cache.get(key);
  }
  function evaluate(offers) {
    const bag = run.ownedAmmo;
    const gear = run.attachments;
    const base = value(gear, bag);
    const choices = [];
    for (const o of offers) {
      const p = g.offerPreview(run, o);
      const e = o.effect;
      if (p.disabled || (goal === 'standard' && e.kind === 'ammo')) continue;
      if (e.kind === 'catalyst') {
        if (adaptive && run.depth <= 3 && run.hp >= run.maxHp * .75 && !run.catalysts) choices.push({ o, score: 1.9 });
      } else if (e.kind === 'attachment') {
        const next = value(equip(g, e.item, gear), bag);
        choices.push({ o, score: 1 + (next - base) * 2.4 / o.price });
      } else {
        for (const discard of p.overflow ? p.discardOptions : [null]) {
          const stock = { ...bag };
          if (discard) {
            stock[discard]--;
            if (stock[discard] === 0) delete stock[discard];
          }
          stock[e.round] = (stock[e.round] ?? 0) + 1;
          const gain = value(gear, stock) - base;
          choices.push({ o, discard, score: gain / Math.max(1, o.price) });
        }
      }
    }
    return choices.sort((a,b) => b.score - a.score)[0];
  }
  function take({ o, discard }) {
    const before = run;
    run = g.takeOffer(run, o.id, run.revision);
    if (discard) {
      assert.equal(run.pending.offerId, o.id);
      assert.equal(run.credits, before.credits);
      run = g.takeOffer(run, o.id, run.revision, [discard]);
      count('replacements');
    }
    assert.ok(run !== before && !run.pending && run.credits === before.credits - o.price);
    assert.ok(run.credits >= 0 && g.stockSize(run.ownedAmmo) <= run.capacity);
    const kind = o.source ?? o.effect.kind;
    count(kind + 'Acquired');
    count(kind + 'Spend', o.price);
    if (kind === 'attachment') {
      const id = o.effect.item;
      const slot = g.ATTACHMENT_DEFINITIONS[id].slot;
      if (run.attachments[slot] !== id) run = g.setEquipment(run,run.revision,slot,id);
    }
  }
  if (['uniform','weighted','combined'].includes(variant)) {
    const options = g.ammoOptions(run);
    assert.equal(options.length, 3);
    count('rewards');
    const full = g.stockSize(run.ownedAmmo) === run.capacity;
    if (full) count('fullRewards');
    const best = evaluate(options);
    // 빈칸이 있으면 새 선택지를 확보한다. 교환은 점수가 오를 때만 한다.
    if (best && (!full || best.score > 0)) take(best);
    else count('skips');
  }
  if (run.phase === 'reward') run = g.advanceRun(run,run.revision);
  assert.equal(run.phase,'shop');
  count('visits');
  for (;;) {
    const options = [...run.offers];
    if (['duplicate','combined'].includes(variant) && run.credits >= g.RUN_TUNING.prices.duplication)
      options.push(...g.ammoOptions(run));
    const best = run.credits >= 2 && evaluate(options);
    const threshold = adaptive && run.depth < 6 ? .95 : .1;
    if (best && best.score >= threshold) {
      take(best);
      continue;
    }
    const cost = g.rerollCost(run.rerolls);
    if (cost && !(adaptive && run.credits >= cost + 2 && run.rerolls < 2)) break;
    const next = g.rerollShop(run,run.revision);
    assert.equal(next.rerolls, run.rerolls + 1);
    assert.equal(next.credits, run.credits - cost);
    count(cost ? 'paid' : 'free');
    count('rerollSpend',cost);
    run = next;
  }
  return g.advanceRun(run, run.revision);
}
