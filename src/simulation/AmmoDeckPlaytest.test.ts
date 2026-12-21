import { expect, it } from 'vitest';
import { startDeck } from '../prototype/ammoDeck';
import { resolveLabVolley, startLabEncounter } from '../prototype/labEncounter';
import { createV19Operation, currentEncounter, encounterDeckSeed, enterEncounter, finishFight, type VolleyInput } from '../run/campaign';
import { stockSize } from '../run/inventory';

// 새 작전 첫 조우 100회. 손 왼쪽부터 4발을 그대로 넣고 최초 표적을 유지한다.
it('6발 뽑기 표본과 첫 조우의 실제 발사 순서를 측정하고 원장으로 재현한다', () => {
  let openings = 0, turns = 0, hands = 0, magazines = 0, laterSpecials = 0, repeats = 0, wins = 0;
  let standardPlans = 0, repeatedPlans = 0, laterTurnsWithSpecial = 0;
  const sample = 2000;
  const fights = 100;
  for (let i = 0; i < sample; i++) {
    const run = createV19Operation('덱실험-' + i);
    const context = encounterDeckSeed(run)!;
    const opening = startDeck(run.ownedAmmo, context);
    if (opening.hand.every(c => c.round === 'standard')) openings++;
    if (i >= fights) continue;

    const { id, stage } = currentEncounter(run);
    const active = enterEncounter(run, id, 0, 0);
    let state = startLabEncounter(stage, run.ownedAmmo, undefined, run.hp, [], 'current', {}, context);
    expect(state.deck).toEqual(opening);
    const inputs: VolleyInput[] = [];
    let previous = '', previousPlan = '';
    const trace = [];
    while (state.phase === 'planning' && state.turns < 20) {
      const deck = state.deck!;
      const selected = deck.hand.slice(0, 4);
      const magazine = selected.map(c => c.round);
      inputs.push({ targetId: state.targetId, magazine, turn: state.turns, copyIds: selected.map(c => c.id) });
      const frames = [...resolveLabVolley(state, magazine)];
      const fired = frames.flatMap(f => f.kind === 'shot' ? [f.shot.round] : f.kind === 'support' ? [f.support.round] : []);
      turns++;
      if (deck.hand.every(c => c.round === 'standard')) hands++;
      if (fired.every(r => r === 'standard')) magazines++;
      if (magazine.every(r => r === 'standard')) standardPlans++;
      if (previousPlan === magazine.join(',')) repeatedPlans++;
      previousPlan = magazine.join(',');
      if (state.turns && fired.some(r => r !== 'standard')) {
        laterSpecials += fired.filter(r => r !== 'standard').length;
        laterTurnsWithSpecial++;
      }
      if (previous === fired.join(',')) repeats++;
      previous = fired.join(',');
      trace.push({ hand: deck.hand.map(c => c.round), magazine, fired, draw: deck.draw.length, discard: deck.discard.length, shuffled: deck.reshuffled });
      state = frames.at(-1)!.state;
    }
    const settled = finishFight(active, id, inputs, active.revision);
    expect(settled.log.at(-1)).toMatchObject({ type: 'fight', result: {
      shots: state.stats.cartridges, details: { usedAmmo: state.stats.usedAmmo, consumedSpecial: stockSize(state.stats.usedAmmo) },
    } });
    if (state.phase === 'victory') wins++;
    if (i === 2) console.log(run.seed, JSON.stringify(trace));
  }
  console.log({ sample, openings, fights, wins, turns, hands, standardPlans, magazines, laterSpecials, laterTurnsWithSpecial, repeatedPlans, repeats, adjacent: turns - fights });
});
