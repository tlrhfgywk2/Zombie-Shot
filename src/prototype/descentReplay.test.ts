import { expect, it } from 'vitest';
import { combatLoadout, commitVolley, currentEncounter, replayFight, type RunState, type VolleyInput } from '../run/campaign';
import { readRun } from '../run/save';
import { serializeRun } from '../run/saveLog';
import { BUDGET, decideCamp, type Plan } from '../simulation/ExpeditionPolicy';
import { simulate } from '../simulation/ExpeditionRunner';
import { selectStartingTarget } from './labEncounter';

const resume = (run: RunState) => {
  const data = serializeRun(run);
  return readRun({ getItem: () => data }, true, 'deck', run.version);
};

function recoverBattle(run: RunState) {
  return replayFight(run, currentEncounter(run).id, run.inFlight ?? [], run.revision)!.state;
}

// 시뮬레이터의 일괄 정산과 실제 화면의 탄창 단위 저장은 저장 리비전 수 외에 모든 판정이 같아야 한다.
it('실제 획득한 덱으로 21전 진행 중 만개·청음 쌍을 복구하고 마지막 신경핵까지 탄창 단위로 재생한다', () => {
  const plan: Plan = { edition:26, policy:'search', route:'danger', build:'mixed', budget:BUDGET };
  const active: RunState[] = [];
  const { run } = simulate('D-cal-1', plan, undefined, true, r => active.push(r));
  expect(run.phase).toBe('victory');
  const battles = run.log.filter(a => a.type === 'fight');
  expect(battles).toHaveLength(21);
  let r = active[0]!;
  const restored: number[] = [];
  for (const [index, fight] of battles.entries()) {
    expect(r.phase).toBe('combat');
    const depth = index + 1;
    expect(r.depth).toBe(depth);
    const id = currentEncounter(r).id;
    expect(id).toBe(fight.encounterId);
    expect(r.copies).toEqual(active[index]!.copies);
    expect(combatLoadout(r)).toEqual(combatLoadout(active[index]!));
    expect(r.credits).toBe(active[index]!.credits);
    expect(r.hp).toBe(active[index]!.hp);
    if (depth >= 19) {
      const s = recoverBattle(r);
      expect(s).toMatchObject({ weaponHeat:0, weaponCharge:0, weaponChargeRate:0, turns:0, playerHp:5, mutations:[] });
      expect(s.zone).toBeUndefined();
      expect(s.boss!.turn).toBe(1);
      expect(s.boss!.records).toEqual([]);
      expect(s.enemies.every(e=>!e.wound && !e.explosionStack)).toBe(true);
      expect(r.copies).toEqual(active[18]!.copies);
      expect(r.perks).toEqual(active[18]!.perks);
      expect(r.ownedAttachments).toEqual(active[18]!.ownedAttachments);
      if (depth === 21) {
        expect(s.enemies.map(e=>e.id)).toEqual(['sac','tongue']);
        expect(selectStartingTarget(s,'core')).toBe(s);
        expect(commitVolley(r,id,{...fight.volleys[0]!,targetId:'core'},r.revision)).toBe(r);
      }
    }
    for (const [t,input] of fight.volleys.entries()) {
      const prev = r;
      r = commitVolley(prev, id, input, prev.revision);
      expect(r.revision).toBe(prev.revision+1);
      expect(commitVolley(r,id,input,prev.revision)).toBe(r);
      if (!t && [11,18].includes(depth)) {
        const s = recoverBattle(r);
        if (depth === 11) expect(s.enemies[0]!.flower).toMatchObject({turn:2,openedAt:1,until:2});
        else {
          expect(s.enemies[0]!.hearing).toMatchObject({turn:2,shots:s.stats.attacks});
          const pass: VolleyInput = {turn:1,targetId:s.targetId,copyIds:[],magazine:[],cells:[]};
          const waiting = commitVolley(r,id,pass,r.revision);
          expect(recoverBattle(waiting).enemies[0]!.hearing).toMatchObject({turn:3,shots:0});
          expect(resume(waiting)).toEqual(waiting);
        }
        const forged = structuredClone(r);
        forged.inFlight![0]!.turn = 1;
        expect(resume(forged)).toBeNull();
        r = resume(r)!;
        expect(recoverBattle(r)).toEqual(s);
        restored.push(depth);
      }
    }
    expect(r.phase).toBe(depth === 21 ? 'victory' : 'results');
    expect(r.log.at(-1)).toMatchObject({type:'fight',result:fight.result,settlement:fight.settlement});
    expect(r.inFlight).toBeUndefined();
    if (depth === 18) expect(resume(r)).toEqual(r);
    if (depth === 21) break;
    while (r.phase !== 'combat') {
      const next = decideCamp(r,plan);
      expect(next.revision).toBe(r.revision+1);
      r = next;
    }
  }
  expect(restored).toEqual([11,18]);
  expect(r).toMatchObject({ phase:'victory',hp:run.hp,credits:run.credits,encounters:21 });
  expect(resume(r)).toEqual(r);
}, 30_000);
