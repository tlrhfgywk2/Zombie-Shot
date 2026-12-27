import { expect, it } from 'vitest';
import { advanceRun, commitVolley, createOperation, currentEncounter, replayFight, rerollShop, takeOffer,
  type RunState } from '../run/campaign';
import { readRun } from '../run/save';
import { serializeRun } from '../run/saveLog';
import { decideCamp, type Plan } from '../simulation/ExpeditionPolicy';
import { fight } from '../simulation/ExpeditionRunner';
import { assertOwnership } from './ammoDeck';

// 양쪽 모두 4전 뒤 약실 이월 획득, 5전 무료 갱신에서 소각 그립 구매가 가능한 입력이다.
it.each(['A32','C32'] as const)('%s · 실제 구매 후 소진·이월·미확정 장전·재셔플을 저장 원장으로 복구한다', arm => {
  const seed = 'D-chamber-63';
  const plan: Plan = { policy:'search', build:'chamber', route:'mixed', budget:10, arm };
  let run = createOperation(seed, 'LOCAL', seed, 'deck', undefined, arm);
  while (run.depth !== 6 || run.phase !== 'combat') {
    const revision = run.revision;
    if (run.phase === 'combat') run = fight(run,plan,true).next;
    else if (run.phase === 'shop') {
      const offer = run.offers.find(o => o.effect.kind === 'attachment' &&
        o.effect.item === 'burnGrip' && !run.purchased.includes(o.id));
      run = offer ? takeOffer(run,offer.id,revision) : !run.rerolls ? rerollShop(run,revision) : advanceRun(run,revision);
    } else run = decideCamp(run,plan);
    expect(run.revision).toBe(revision + 1);
    expect(run.phase).not.toBe('death');
  }
  expect(run.attachments.grip).toBe('burnGrip');
  expect(run.perks).toContain('chamber');
  const id = currentEncounter(run).id;
  const replay = (r: RunState) => replayFight(r,id,r.inFlight ?? [],r.revision)!.state;
  const input = { targetId:replay(run).targetId, turn:0, magazine:['standard','standard'] as const,
    copyIds:[5,6], cells:[0,3], reserveId:6 };
  const active = commitVolley(run,id,{...input,magazine:[...input.magazine]},run.revision);
  expect(active.phase).toBe('combat');
  const state = replay(active);
  assertOwnership(state.deck!);
  expect(state.deck!.exhausted).toEqual([{id:5,round:'standard'}]);
  expect(state.deck!.chamber?.id).toBe(6);
  expect(active.standardCount).toBe(10);
  const next = state.deck!.hand.find(c => c.round === 'standard')!;
  active.draft = { targetId:state.targetId, slots:[null,null,next.id,null] };
  const raw = serializeRun(active);
  const restored = readRun({getItem:()=>raw},false,'deck',28)!;
  expect(restored.draft).toEqual(active.draft);
  expect(replay(restored)).toEqual(state);
  const replayNext = (r:RunState) => replay(commitVolley(r,id,{targetId:state.targetId,turn:1,
    magazine:['standard'],copyIds:[next.id],cells:[2]},r.revision));
  const after = replayNext(restored);
  expect(after).toEqual(replayNext(active));
  expect(after.deck!.shuffleIndex).toBeGreaterThan(0);
  expect(after.deck!.incinerated).toEqual([5,next.id]);
  expect(after.deck!.hand.some(c => c.id === 5 || c.id === next.id)).toBe(false);
  assertOwnership(after.deck!);
  const tampered = JSON.parse(raw);
  tampered.inFlight[0].reserveId = 5;
  expect(readRun({getItem:()=>JSON.stringify(tampered)},false,'deck',28)).toBeNull();
}, 30_000);
