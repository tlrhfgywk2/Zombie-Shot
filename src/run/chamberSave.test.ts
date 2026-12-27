import { describe, expect, it } from 'vitest';
import { countRounds, validDArsenal } from '../prototype/ammoDeck';
import { compatible } from '../prototype/tactics';
import { ammo, deckRounds } from '../prototype/ammoCatalog';
import { playFourFight } from '../simulation/FourEncounterPolicy';
import { simulate } from '../simulation/ExpeditionRunner';
import { BUDGET } from '../simulation/ExpeditionPolicy';
import { dFixture } from './debug/dFixture';
import { dShops } from './dPlan';
import { ammoRemovalPreview, shopOffers } from './economy';
import { rewardPool } from './ammoRewards';
import { guideMarkup } from './FieldGuide';
import { offersScreen } from './RunScreens';
import { readRun, storageKeys, verifyDeckLog } from './save';
import { serializeRun } from './saveLog';
import v26 from './fixtures/v26-before-chamber.json';
import { acknowledgeResults, advanceRun, buyThrowable, canModifyCopy, commitVolley, createOperation, createV26Operation,
  currentEncounter, encounterDeckSeed, enterEncounter, finishFight, remainingPerks, removeOwnedAmmo, replayFight, rerollShop,
  resolveModification, selectCopy, selectMod, throwableSupply, type RunState, type VolleyInput } from './campaign';

const enter = (r: RunState) => enterEncounter(r, currentEncounter(r).id, 0, r.revision);
const state = (r: RunState) => replayFight(r, currentEncounter(r).id, r.inFlight ?? [], r.revision)!.state;
const resume = (r: RunState) => readRun({getItem: () => serializeRun(r)}, true, 'deck', r.version);
const commit = (r: RunState, v: VolleyInput) => commitVolley(r, currentEncounter(r).id, v, r.revision);
function finish(r: RunState) {
  return finishFight(r, currentEncounter(r).id, playFourFight(r).volleys, r.revision);
}

describe('판본별 보급과 선택', () => {
  it('판본 27의 기본 덱·교범·상점·탄약 보상과 26의 원래 후보를 구분한다', () => {
    const r = createOperation('가방');
    const old = createV26Operation(r.seed);
    expect(r.throwables).toEqual([{ id: 'start', kind: 'flash' }, null]);
    expect(countRounds(r.copies!)).toEqual({ standard: 10, reinforced: 2, vulnerability: 1 });
    expect(remainingPerks(r)).toHaveLength(5);
    expect(remainingPerks(old)).toEqual(['quick','reload','reserve','confirm']);
    expect(Object.keys(ammo)).toHaveLength(27);
    expect(deckRounds('current', 26)).toHaveLength(25);
    expect(guideMarkup('ammo','deck',true,true,false,26)).not.toMatch(/저지탄|유인탄|과충전/);
    expect(guideMarkup('ammo','deck')).toMatch(/저지탄/);
    const shown = new Set(Array.from({ length: 150 }, (_, i) => shopOffers(String(i), 'test', 0, r))
      .flat().flatMap(o => o.effect.kind === 'ammo' ? [o.effect.round] : []));
    for (const round of ['stop','lure'] as const) {
      expect(shown.has(round)).toBe(true);
      expect(rewardPool(r).some(o => o.round === round)).toBe(true);
      expect(rewardPool(old).some(o => o.round === round)).toBe(false);
      expect(validDArsenal({ ...encounterDeckSeed(old)!, copies: [{ id:0, round }] })).toBe(false);
    }
  });

  it('15회 진열은 5개 단위로 순환하고 새로고침·재개 뒤에도 고정된다', () => {
    const r = acknowledgeResults(finish(enter(createOperation('상점'))), 2);
    expect(r.phase).toBe('shop');
    expect(r.throwableOffer).toEqual(throwableSupply(r.seed, 1));
    expect(rerollShop(r, r.revision).throwableOffer).toEqual(r.throwableOffer);
    expect(resume(r)?.throwableOffer).toEqual(r.throwableOffer);
    const offers = dShops.map(depth => throwableSupply(r.seed, depth)!);
    expect(new Set(offers.map(t => t.id)).size).toBe(15);
    for (let i = 0; i < 15; i += 5) expect(new Set(offers.slice(i, i+5).map(t => t.kind)).size).toBe(5);
    const bought = buyThrowable(r, r.throwableOffer!.id, r.revision);
    expect(bought.credits).toBe(r.credits - 2);
    expect(bought.throwables!.filter(Boolean)).toHaveLength(2);
    expect(resume(bought)).toEqual(bought);
    expect(buyThrowable(bought, r.throwableOffer!.id, bought.revision)).toBe(bought);
    expect(rerollShop(bought, bought.revision).throwableOffer).toBeUndefined();
    expect(advanceRun(bought, bought.revision).throwables).toEqual(bought.throwables);
  });
  it('가득 찬 가방은 두 실물 중 지정한 한 개만 비용과 함께 교체한다', () => {
    const r = createOperation('마지막');
    Object.assign(r, { depth: 18, phase:'shop', credits: 2, throwableOffer:throwableSupply(r.seed, 18),
      throwables: [{ id:'a',kind:'flash' },{ id:'b',kind:'flash' }] });
    const id = r.throwableOffer!.id;
    expect(offersScreen(r)).toContain('제어 면역');
    expect(buyThrowable(r,id,0)).toBe(r);
    expect(buyThrowable(r,id,1,'b')).toBe(r);
    expect(buyThrowable(r,id,0,'없는 물품')).toBe(r);
    const bought = buyThrowable(r,id,0,'b');
    expect(bought.throwables).toEqual([r.throwables![0], r.throwableOffer]);
    expect(bought.credits).toBe(0);
    expect(advanceRun(bought,bought.revision).throwables).toEqual(bought.throwables);
  });

  it('과충전은 별도 스위치·양의 독립 직격이 필요하고 마지막 순환탄 제거와 개조를 막는다', () => {
    for (const round of ['lead_round','vulnerability','copy','stop'] as const) expect(compatible('overcharge',round)).toBe(false);
    const r = createOperation('한발', 'LOCAL', '작전', 'deck', { overcharge:true });
    expect(canModifyCopy(r,'overcharge',r.copies![0]!)).toBe(true);
    expect(canModifyCopy(createOperation('한발'),'overcharge',r.copies![0]!)).toBe(false);
    const scarce = { ...r, phase:'shop' as const, copies: [{id:0,round:'standard' as const},{id:1,round:'stop' as const},
      {id:2,round:'standard' as const, mod:'overcharge' as const}], standardCount:2, ownedAmmo:{stop:1}, credits:10 };
    expect(ammoRemovalPreview(scarce,'remove','standard',1,'current',0).valid).toBe(false);
    expect(removeOwnedAmmo(scarce,0,'remove','standard',1,'current',0)).toBe(scarce);
    expect(removeOwnedAmmo(scarce,0,'remove','standard',1,'current',2).standardCount).toBe(1);
    expect(canModifyCopy(scarce,'overcharge',scarce.copies[0]!)).toBe(false);
    const options = Array.from({length:20},(_,i) => {
      const k = dFixture(4,'실험'+i);
      k.experiments = { overcharge:true };
      const win = finish(enter(k));
      return acknowledgeResults(win, win.revision);
    });
    const offer = options.find(o => o.modOffers?.includes('overcharge'))!;
    const pick = selectMod(offer, 'overcharge', offer.revision);
    const chosen = selectCopy(pick, 0, pick.revision);
    const done = resolveModification(chosen, chosen.revision);
    expect(done.copies![0]!.mod).toBe('overcharge');
    expect(offer.copies![0]!.mod).toBe('rapid');
  });
});

describe('확정 원장과 재개', () => {
  it('32 투척 전·후, 교환, 이월과 약실 발사를 중복 없이 복구하며 손상된 편집만 버린다', () => {
    const initial = createOperation('저장');
    initial.perks = ['chamber','quick','reserve'];
    initial.throwables = [{id:'d',kind:'decoy'},{id:'s',kind:'sticky'}];
    let r = enter(initial);
    const reload = (data:RunState) => verifyDeckLog(initial, JSON.parse(serializeRun(data)))!;
    const before = state(r);
    const [a,b,other] = before.deck!.hand;
    const targetId = before.targetId;
    const id = currentEncounter(r).id;
    r.draft = {targetId,slots:[a!.id,null,b!.id,null],reserveId:b!.id,selected:2};
    const empty: VolleyInput = { turn:0, targetId, magazine:[],copyIds:[] };
    const item = { ...empty, throwAim:{itemId:'d', center:5} };
    expect(reload(r)).toEqual(r);
    expect(commitVolley(r,id,item,0)).toBe(r);
    expect(commitVolley(r,'다른 교전',item,1)).toBe(r);
    const thrown = commit(r,item);
    expect(commit(thrown,item)).toBe(thrown);
    expect(reload(thrown)).toEqual(thrown);
    expect(state(reload(thrown)).decoys).toEqual([{center:5,order:0}]);
    const corrupt = reload({ ...thrown, draft:{...r.draft, slots:[a!.id,a!.id,300,-1],targetId:'미상',reserveId:300,dischargeId:a!.id} });
    expect(corrupt.throwables![0]).toBeNull();
    expect(corrupt.draft).toEqual({targetId,slots:[a!.id,null,null,null],selected:2});
    expect(commit(thrown,{...empty,swapId:a!.id,loadedIds:[a!.id,b!.id]})).toBe(thrown);
    expect(commit(thrown,{...empty,swapId:a!.id,loadedIds:[]})).toBe(thrown);
    const swapped = commit(thrown,{...empty,swapId:other!.id,loadedIds:[a!.id,b!.id]});
    expect(swapped.revision).toBe(thrown.revision + 1);
    expect(state(reload(swapped))).toEqual(state(swapped));
    const fired = commit(swapped,{targetId,turn:0,magazine:[a!.round,b!.round],copyIds:[a!.id,b!.id],cells:[0,2],reserveId:b!.id});
    expect(fired.draft).toBeUndefined();
    expect(state(reload(fired)).deck!.chamber).toEqual(b);
    expect(state(fired).decoys?.length ?? 0).toBe(0);
    const next = commit(fired,{...empty, turn:1});
    expect(next.inFlight).toHaveLength(4);
    expect(state(reload(next))).toEqual(state(next));
    expect(state(next).deck!.chamber).toBeUndefined();
    expect(verifyDeckLog(initial,{ ...next, throwables:initial.throwables })).toBeNull();
  });
  it('32 실제 획득한 원정의 모든 사격·투척·교환과 최종 결과를 검증한다', () => {
    const plan = { policy:'search', build:'mixed', route:'danger', budget:BUDGET } as const;
    const starts:RunState[] = [];
    const {run} = simulate('D-cal-7', plan, undefined, true, r => starts.push(r));
    expect(run.encounters).toBe(21);
    expect(run.phase).toBe('victory');
    expect(resume(run)).toEqual(run);
    const kinds = new Set<string>();
    for (const [i,fight] of run.log.filter(a=>a.type==='fight').entries()) {
      let current = starts[i]!;
      for (const v of fight.volleys) {
        const next = commit(current,v);
        expect(next.revision).toBe(current.revision+1);
        kinds.add(v.throwAim?'투척':v.swapId!==undefined?'교환':'사격');
        if (v.throwAim || v.reserveId !== undefined || next.phase === 'victory') expect(resume(next)).toEqual(next);
        current=next;
      }
      expect(current.phase).not.toBe('combat');
      expect(current.log.at(-1)).toMatchObject({type:'fight',result:fight.result});
      expect(current.draft).toBeUndefined();
      expect(current.entryItems).toBeUndefined();
    }
    expect(kinds.has('투척')).toBe(true);
  },30000);
  it('33 부식은 첫 정산 뒤만 적용하고 교전 간에 이전하지 않는다', () => {
    const start = enter(createOperation('부식', 'LOCAL','검증','deck',{corrosion:true}));
    const entry = state(start);
    expect(entry.deck!.corroded).toBeUndefined();
    const copy = entry.deck!.hand[0]!;
    const after = commit(start,{targetId:entry.targetId,magazine:[copy.round],copyIds:[copy.id],turn:0});
    expect(state(after).deck!.corroded).toHaveLength(2);
    expect(state(resume(after)!)).toEqual(state(after));
    expect(after.copies).toEqual(start.copies);
    expect(state(enter(createOperation('부식'))).deck!.corroded).toBeUndefined();
  });
  it('34 b43ee48의 교전 진행 중 손패·적·상점·보상 기록을 원형 그대로 재생한다', () => {
    const old = (fixture:typeof v26.flight | typeof v26.shop) => readRun({getItem:k=>k===storageKeys('deck',26).save?JSON.stringify(fixture):null},true,'deck')!;
    const flight = old(v26.flight);
    expect(flight).toEqual(v26.flight);
    const s = state(flight);
    expect(s.deck!.hand).toEqual(v26.hand);
    expect(s.enemies.map(e=>[e.id,e.hp,e.grid,e.aiStep])).toEqual(v26.enemies);
    expect(s.throwables).toBeUndefined();
    expect(old(v26.shop)).toEqual(v26.shop);
  });
});
