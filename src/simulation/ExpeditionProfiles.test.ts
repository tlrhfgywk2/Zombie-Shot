import { expect, it } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { startLabEncounter, type LabEncounter } from '../prototype/labEncounter';
import type { PhysicalRound } from '../prototype/tactics';
import { createOperation, currentEncounter, encounterDeckSeed, type VolleyInput } from '../run/campaign';
import { decideVolley, exchangeChoice, type Plan } from './ExpeditionPolicy';
import { simulate } from './ExpeditionRunner';

const plan:Plan = { build:'mixed',policy:'search',route:'mixed',budget:10,arm:'C32' };
const setup = createOperation('정책');
function trial(hand: PhysicalRound['round'][], kit: LoadoutSnapshot, prep?:(s: LabEncounter)=>void) {
  const s = startLabEncounter(currentEncounter(setup).stage,setup.ownedAmmo,undefined,5,[],'v28',kit,encounterDeckSeed(setup));
  const deck = s.deck!;
  s.enemies = s.enemies.slice(0,1);
  s.enemies[0]!.hp = s.enemies[0]!.maxHp = 500;
  deck.hand = hand.map((round,id)=>({id,round}));
  deck.draw = Array.from({length:12-hand.length},(_,i)=>({id:i+hand.length,round:'standard'}));
  deck.arsenalIds = [...deck.hand,...deck.draw].map(c=>c.id);
  deck.standardCount = [...deck.hand,...deck.draw].filter(c=>c.round==='standard').length;
  prep?.(s);
  const before = structuredClone(s);
  const evaluated:VolleyInput[] = [];
  const best = decideVolley(s,kit,plan,q=>evaluated.push(q));
  expect(evaluated).toContain(best);
  expect(s).toEqual(before);
  return {s,best,evaluated};
}

it('10묶음 안에서 지원 단발·2공격·빈칸·소진·이월을 평가하고 전투 결과로 선택한다',()=>{
  const single = trial(['lead_round','preserve_round','finisher','standard','standard','standard'],
    {barrel:'heavyBarrel',grip:'tacticalGrip'});
  expect(single.best.copyIds).toEqual([0,1,2]);
  expect(single.evaluated.some(v=>v.copyIds?.length===4)).toBe(true);
  const pair = trial(['reinforced','reinforced','lead_round'],{barrel:'heavyBarrel'});
  expect(pair.best.magazine).toEqual(['lead_round','reinforced','reinforced']);
  expect(trial(['pain','pain','pain','standard'],{rail:'focusedFlashlight'}).best.cells).toEqual([0,2,3]);
  const burn = trial(['reinforced','standard','standard','standard','standard'],{grip:'burnGrip'});
  expect(burn.best.magazine.at(-1)).toBe('standard');
  const carry = trial(['lead_round','standard','standard','standard','standard'],{grip:'returnGrip'},s=>s.perks=['chamber']);
  expect(carry.best.reserveId).toBe(0);
});

it('보존·압축을 구분하고 초기 충전·끝 축전·유효 방출을 결정한다',()=>{
  function blast(hp:number) {
    return trial(['standard','standard','standard','standard'],{muzzle:'compressionDetonator'},s=>{
      s.deck!.hand[3] = {id:3,round:'standard',mod:'sustain'};
      Object.assign(s.enemies[0]!,{hp,explosionStack:20});
    }).best;
  }
  expect(blast(500).copyIds?.at(-1)).toBe(3);
  expect(blast(117).copyIds?.at(-1)).not.toBe(3);
  const charged = trial(['pulse_shock_round','reserve_shock_round','standard','reinforced'],{muzzle:'rapidCharger'},s=>{
    s.deck!.hand[0]={id:0,round:'pulse_shock_round',mod:'rapid'};
    s.weaponCharge=5;
  });
  expect(charged.best.dischargeId).toBe(3);
  expect(charged.best.magazine[0]).toBe('pulse_shock_round');
  expect(charged.best.magazine.at(-1)).toBe('reserve_shock_round');
});

it('처치·제어·상처·표준 연속 후보와 빠른 손의 기회비용을 반영한다',()=>{
  const chain = trial(['execution','standard','standard','standard','standard'],{optic:'microRedDot'},s=>s.enemies[0]!.hp=19);
  expect(chain.best.copyIds![0]).toBe(0);
  const push = trial(['stop','standard','standard','standard'],{rail:'targetDesignator',optic:'pistolScope'},s=>s.enemies[0]!.grid!.tile=4);
  expect(push.best.copyIds![0]).toBe(0);
  const fracture = trial(['serrated_round','split_round','standard','standard'],{barrel:'fractureBarrel'});
  expect(fracture.best.copyIds?.slice(0,2)).toEqual([0,1]);
  const kit:LoadoutSnapshot = {barrel:'standardBarrel',grip:'texturedGrip',levels:{texturedGrip:2}};
  const repeated = trial(['standard','reinforced','standard','standard','standard','reinforced'],kit,s=>s.perks=['quick']);
  expect(repeated.best.magazine).toEqual(Array(4).fill('standard'));
  expect(exchangeChoice(repeated.s,kit,plan)).toBeUndefined();
  expect(exchangeChoice(repeated.s,{},plan)).toBe(0);
});

it('지정한 판본·추첨기 조합을 바꿔 실행하지 않는다',()=>{
  expect(()=>simulate('오류',{...plan,edition:27})).toThrow('판본');
  expect(()=>simulate('오류',{...plan,arm:'Unknown' as never})).toThrow('실험군');
});
