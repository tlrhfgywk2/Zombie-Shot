import { describe, expect, it, vi } from 'vitest';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, ATTACHMENT_SLOT_ORDER, V27_ATTACHMENT_ORDER,
  attachmentDefinition, canUpgrade, type CurrentAttachmentId } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { playFourFight } from '../simulation/FourEncounterPolicy';
import { drawAttachment, initialAttachmentBags, type AttachmentSampler } from './attachmentBags';
import { acknowledgeResults, advanceRun, chooseRoute, commitVolley, createOperation, createV27Operation, currentEncounter,
  enterEncounter, finishFight, replayFight, rerollShop, runEra, setEquipment, takeOffer, upgradeAttachment, type RunState } from './campaign';
import { D, dShops } from './dPlan';
import { offerPreview, shopTransition } from './economy';
import { eligibleRunAttachment, rollRunAttachment, supportsAttachment } from './inventory';
import { operationAt } from './operation';
import { readRun, storageKeys, writeRun } from './save';
import { parseRun, serializeRun } from './saveLog';
import v27Chamber from './fixtures/v27-chamber.json';
import v27Heavy from './fixtures/v27-heavyGrip.json';
import v27Light from './fixtures/v27-lightweightGrip.json';
import v27Second from './fixtures/v27-secondRoundGrip.json';
import v27Post from './fixtures/v27-postGrip.json';

const create = (seed: string, sampler: AttachmentSampler = 'C32') =>
  createOperation(seed, '검증', seed, 'deck', undefined, sampler);
const tiers = ['common', 'advanced', 'rare'] as const;
const restore = (run: RunState) => readRun({ getItem: () => serializeRun(run) }, true, 'deck', run.version);
const gear = (r: RunState) => {
  const offer = r.offers[3]!;
  if (offer.effect.kind !== 'attachment') throw Error('부착물 누락');
  return offer.effect.item;
};
const enter = (r: RunState) => enterEncounter(r, currentEncounter(r).id, 0, r.revision);
function fight(r: RunState) {
  const active = enter(r);
  const result = finishFight(active, currentEncounter(r).id, playFourFight(active).volleys, active.revision);
  expect(result.phase).toBe('results');
  return acknowledgeResults(result, result.revision);
}
function secondShop(r: RunState) {
  const path = advanceRun(r, r.revision);
  return fight(chooseRoute(path, path.routes![0]!.id, path.revision));
}

describe('판본 경계와 실제 저장', () => {
  it('12b5810의 퇴역 손잡이·진열·후속 피해·투척과 미완성 약실 예약을 보존한다', () => {
    const store = new Map<string,string>();
    const storage = { getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key,value); } };
    const legacy = storageKeys('deck',27);
    const current = storageKeys('deck');
    for (const key of ['best','history','save'] as const) expect(current[key]).not.toBe(legacy[key]);
    for (const [snapshot, next] of [[v27Heavy, 'compensator'], [v27Light, 'muzzleBrake'],
      [v27Second, 'pistolScope'], [v27Post, null], [v27Chamber, null]] as const) {
      store.set(legacy.save, JSON.stringify(snapshot));
      const run = readRun(storage, false, 'deck', 27)!;
      expect(run).toEqual(snapshot);
      expect(runEra(run)).toBe('current');
      expect(restore({ ...run, version: 28 })).toBeNull();
      if (next) {
        const refreshed = rerollShop(run, run.revision);
        expect(gear(refreshed)).toBe(next);
        expect(restore(refreshed)).toEqual(refreshed);
        expect(canUpgrade(run.attachments.grip, runEra(run))).toBe(true);
      }
    }
    const old = readRun(storage, false, 'deck')!;
    const id = currentEncounter(old).id;
    const state = replayFight(old, id, old.inFlight!, old.revision)!.state;
    expect(state.deck!.chamber?.id).toBe(5);
    expect(old.draft).toMatchObject({ slots: [9, null, 2, null], reserveId: 2 });
    expect(state.throwables).toEqual([{ id: 'start', kind: 'flash' }, null]);
    const fired = commitVolley(old, id, { targetId: state.targetId, turn: 1, cells: [0,2], copyIds: [9,2],
      magazine: ['standard','standard'], reserveId: 2 }, old.revision);
    expect(fired.revision).toBe(old.revision + 1);
    expect(restore(fired)).toEqual(fired);
    expect(writeRun(create(old.seed), storage)).toBe(true);
    expect(readRun(storage, false, 'deck', 27)).toEqual(v27Chamber);
    expect(readRun(storage, false, 'deck')!.version).toBe(28);
  });

  it('유지 16종과 개편 8종, 신규 8종만 규정 부위·등급·가격과 강화 조건을 따른다', () => {
    const r = createOperation('신규');
    expect(r.sampler).toBe('C32');
    expect(runEra(r)).toBe('v28');
    expect(V27_ATTACHMENT_ORDER).toHaveLength(27);
    expect(ATTACHMENT_ORDER).toHaveLength(32);
    const all = new Set<string>(ATTACHMENT_ORDER);
    const old = new Set<string>(V27_ATTACHMENT_ORDER);
    const retired = V27_ATTACHMENT_ORDER.filter(id => !all.has(id));
    expect(retired).toEqual(['secondRoundGrip','lightweightGrip','heavyGrip']);
    expect(ATTACHMENT_ORDER.filter(id => old.has(id))).toHaveLength(24);
    expect(ATTACHMENT_ORDER.filter(id => !old.has(id))).toHaveLength(8);
    expect(ATTACHMENT_ORDER.filter(id => ATTACHMENT_DEFINITIONS[id] === attachmentDefinition(id,'current',true))).toHaveLength(16);
    const values = Object.values(ATTACHMENT_DEFINITIONS);
    expect(tiers.map(t => values.filter(v => v.rarity === t).length)).toEqual([10,19,3]);
    expect(ATTACHMENT_SLOT_ORDER.map(t => values.filter(v => v.slot === t).length)).toEqual([6,6,4,4,6,6]);
    for (const id of retired) {
      const fake = { ...r, phase: 'shop' as const, credits: 10, ownedAttachments: [id] };
      expect(eligibleRunAttachment(r,id)).toBe(false);
      expect(setEquipment(fake,0,'grip',id)).toBe(fake);
      expect(upgradeAttachment(fake,id,0)).toBe(fake);
    }
    for (const item of values) {
      const r = create('가격');
      r.perks = ['chamber'];
      r.ownedAttachments = ATTACHMENT_ORDER.filter(id => id !== item.id);
      r.credits = 100;
      r.phase = 'shop';
      Object.assign(r, shopTransition(r.seed, 'encounter-1', 0, r));
      expect(gear(r)).toBe(item.id);
      const offer = r.offers[3]!;
      expect(offer.price).toBe({ common:3, advanced:4, rare:5 }[item.rarity]);
      const bought = takeOffer(r, offer.id, 0);
      expect(bought.attachments[item.slot]).toBe(item.id);
      expect(bought.attachmentBags).toBe(r.attachmentBags);
      expect(takeOffer(bought, offer.id, 1)).toBe(bought);
      expect(takeOffer(bought, offer.id, 0)).toBe(bought);
      const after = upgradeAttachment(bought, item.id, 1);
      const fixed = item.slot === 'magazine' || ['standardBarrel','compressionDetonator','rapidCharger','capacitorCoil','returnGrip'].includes(item.id);
      expect(canUpgrade(item.id)).toBe(!fixed);
      if (fixed) expect(after).toBe(bought);
      else {
        expect(after.credits).toBe(bought.credits - 3);
        expect(upgradeAttachment(after, item.id, 2)).toBe(after);
        const plusTwo = upgradeAttachment({ ...after, upgradesUsed: 0 }, item.id, 2);
        expect(plusTwo.credits).toBe(after.credits - 4);
        expect(plusTwo.attachmentLevels![item.id]).toBe(2);
      }
    }
  });

  it.each(['A32','C32'] as const)('%s에서 진열, 실패, 구매, 보관, 재장착, 원장 재개와 다음 갱신이 한 번씩 정산된다', arm => {
    const start = create('D-chamber-16', arm);
    const before = structuredClone(start);
    const opening = fight(start);
    expect(start).toEqual(before);
    expect(opening.credits).toBe(2);
    const initial = opening.offers[3]!;
    expect(offerPreview(opening, initial).disabled).toBe(true);
    expect(takeOffer(opening,initial.id,opening.revision)).toBe(opening);
    const refresh = rerollShop(opening,opening.revision);
    expect(refresh.credits).toBe(opening.credits);
    expect(rerollShop(refresh,opening.revision)).toBe(refresh);
    expect(takeOffer(refresh,initial.id,refresh.revision)).toBe(refresh);
    const paid = rerollShop(refresh,refresh.revision);
    expect(paid.credits).toBe(0);
    expect(rerollShop(paid,paid.revision)).toBe(paid);
    expect(restore(paid)).toEqual(paid);
    expect(restore(refresh)).toEqual(refresh);
    expect(rerollShop(restore(refresh)!,refresh.revision)).toEqual(paid);
    const shop = secondShop(refresh);
    const id = gear(shop);
    const slot = attachmentDefinition(id,'v28')!.slot;
    const purchase = takeOffer(shop,shop.offers[3]!.id,shop.revision);
    expect(purchase.ownedAttachments).toEqual([id]);
    expect(restore(purchase)).toEqual(purchase);
    expect(purchase.attachmentBags).toBe(shop.attachmentBags);
    const stored = setEquipment(purchase,purchase.revision,slot,null);
    expect(stored.ownedAttachments).toEqual([id]);
    expect(eligibleRunAttachment(stored,id)).toBe(false);
    let r = setEquipment(stored,stored.revision,slot,id);
    expect(r.attachments[slot]).toBe(id);
    for (let n = r.revision; n < 256; n++) r = setEquipment(r,r.revision,slot,r.attachments[slot] ? null : id);
    const packed = serializeRun(r);
    expect(JSON.parse(packed).blocksV1).toHaveLength(1);
    expect(restore(r)).toEqual(r);
    expect(rerollShop(restore(r)!,r.revision)).toEqual(rerollShop(r,r.revision));
    const corrupt = parseRun(packed);
    corrupt.log[2].atRevision++;
    expect(restore(corrupt)).toBeNull();
    const offers = structuredClone(r.offers);
    offers[3]!.price++;
    expect(restore({ ...r,offers })).toBeNull();
    expect(restore({ ...r,sampler: arm === 'A32' ? 'C32' : 'A32' })).toBeNull();
    if (arm === 'C32') {
      const forged = structuredClone(r);
      forged.attachmentBags!.advanced.remaining.reverse();
      expect(restore(forged)).toBeNull();
      expect(restore({ ...r,attachmentBags: undefined })).toBeNull();
    }
  });
});

describe('추첨과 활성 조건의 분리', () => {
  it('탄약 없는 장비도 미리 사며 정밀 총열은 실제로 추가타를 내는 개조만 인정한다', () => {
    for (const sampler of ['A32','C32'] as const) {
      const r = create('미리 구매',sampler);
      expect(ATTACHMENT_ORDER.filter(id => !eligibleRunAttachment(r,id))).toEqual(['returnGrip']);
      for (const id of ['rapidCharger','capacitorCoil','matchBarrel','fractureBarrel','targetDesignator','tacticalGrip'] as const) {
        const visit = { ...r, phase: 'shop' as const, credits: 4, ownedAttachments: ATTACHMENT_ORDER.filter(x => x !== id) };
        Object.assign(visit,shopTransition(r.seed,'a',0,visit));
        expect(gear(visit)).toBe(id);
        const item = visit.offers[3]!;
        expect(offerPreview(visit,item)).toMatchObject({ disabled:false, detail:expect.stringContaining('발동 조건 없음') });
        expect(takeOffer(visit,item.id,0).ownedAttachments).toContain(id);
      }
      const active = () => supportsAttachment(r.ownedAmmo,'matchBarrel','v28',r);
      expect(active()).toBe(false);
      r.copies = [{id:1,round:'vulnerability'}, {id:2,round:'copy',mod:'rapid'}];
      expect(active()).toBe(false);
      r.copies.push({id:3,round:'standard'});
      expect(active()).toBe(true);
      r.copies = [{id:3,round:'standard',mod:'rapid'}];
      expect(active()).toBe(true);
      r.ownedAmmo = {wounding_round:1};
      expect(supportsAttachment(r.ownedAmmo,'fractureBarrel','v28',r)).toBe(true);
      r.copies = [];
      expect(active()).toBe(false);
      for (const round of ['split_round','pulse_shock_round']) {
        r.ownedAmmo = { [round]:1 };
        expect(active()).toBe(true);
      }
    }
    const old = createV27Operation('이전');
    old.copies = [{id:1,round:'standard',mod:'rapid'}];
    expect(eligibleRunAttachment(old,'matchBarrel')).toBe(false);
    expect(eligibleRunAttachment(old,'tacticalGrip')).toBe(false);
  });

  it('첫 등급 난수와 탄약·투척물·경로·전투 결과를 독립 추첨과 공유한다', () => {
    const seed = '공통 난수';
    let a = create(seed,'A32');
    let c = create(seed);
    const aOpening = fight(a), cOpening = fight(c);
    expect(aOpening.log).toEqual(cOpening.log);
    const aNext = secondShop(rerollShop(aOpening,aOpening.revision));
    const cNext = secondShop(rerollShop(cOpening,cOpening.revision));
    expect(aNext.log).toEqual(cNext.log);
    expect(aNext.throwableOffer).toEqual(cNext.throwableOffer);
    expect(aNext.schedule).toEqual(cNext.schedule);
    expect(aNext.offers.slice(0,3)).toEqual(cNext.offers.slice(0,3));
    for (const depth of dShops) {
      const encounter = operationAt(D,depth,seed).routes[0]!.id;
      for (const i of [0,1,2]) {
        const start = structuredClone(c);
        const candidate = shopTransition(seed,encounter,i,c);
        expect(candidate).toEqual(shopTransition(seed,encounter,i,c));
        expect(c).toEqual(start);
        const rng = seededRandom(JSON.stringify([D,seed,encounter + '/shop/' + i]) + ':gear');
        const expected = rollRunAttachment(a,rng,[],'v28');
        a = { ...a,...shopTransition(seed,encounter,i,a) };
        c = { ...c,...candidate };
        expect(a.offers.slice(0,3)).toEqual(c.offers.slice(0,3));
        expect(gear(a)).toBe(expected);
        expect(attachmentDefinition(gear(a),'v28')!.rarity).toBe(attachmentDefinition(gear(c),'v28')!.rarity);
        expect(a.attachmentBags).toBeUndefined();
      }
    }
  });

  it('각 등급을 모두 쓴 뒤에만 해당 등급 하나를 다시 채운다', () => {
    for (const [tier,roll] of [['common',0],['advanced',.7],['rare',.99]] as const) {
      const run = create('층별 순환');
      run.perks = ['chamber'];
      const original = initialAttachmentBags(run.seed);
      expect(run.attachmentBags).toEqual(original);
      const size = original[tier].remaining.length;
      for (let cycle=0;cycle<4;cycle++) {
        const unique = new Set<CurrentAttachmentId>();
        for (let i=0;i<size;i++) {
          const rng = vi.fn(() => roll);
          const result = drawAttachment(run.seed,run,rng);
          expect(rng).toHaveBeenCalledTimes(1);
          run.attachmentBags = result.attachmentBags!;
          expect(run.attachmentBags[tier]).toMatchObject({cycle});
          expect(run.attachmentBags[tier].remaining).toHaveLength(size - i - 1);
          for (const other of tiers.filter(t => t !== tier)) expect(run.attachmentBags[other]).toEqual(original[other]);
          unique.add(result.item!);
        }
        expect(unique).toEqual(new Set(original[tier].remaining));
      }
    }
  });

  it('잠긴 회송은 건너뛰되 순서를 지키며, 잠금만 남아도 다시 채운다', () => {
    const r = create('잠금');
    const bag = r.attachmentBags!.advanced;
    const order = bag.remaining.filter(id => id !== 'returnGrip');
    bag.remaining = ['returnGrip',...order];
    const next = () => {
      const draw = drawAttachment(r.seed,r,() => .7);
      r.attachmentBags = draw.attachmentBags!;
      return draw.item;
    };
    expect(next()).toBe(order[0]);
    expect(r.attachmentBags!.advanced.remaining[0]).toBe('returnGrip');
    r.perks = ['chamber'];
    expect(next()).toBe('returnGrip');
    expect(next()).toBe(order[1]);
    expect(r.attachmentBags!.advanced.remaining).not.toContain('returnGrip');
    const locked = create('잠금');
    locked.attachmentBags!.advanced.remaining = ['returnGrip'];
    const draw = drawAttachment(locked.seed,locked,() => .7);
    expect(draw.item).not.toBe('returnGrip');
    expect(draw.attachmentBags!.advanced.cycle).toBe(1);
    expect(draw.attachmentBags!.advanced.remaining).toContain('returnGrip');
    expect(draw.attachmentBags!.advanced.remaining).toHaveLength(18);
  });

  it('한 종이면 경계에서 반복할 수 있고, 잠긴 재고뿐이면 다른 등급이나 빈칸으로 처리한다', () => {
    const run = create('한 종');
    run.ownedAttachments = ATTACHMENT_ORDER.filter(id => id !== 'rapidCharger' && id !== 'returnGrip');
    for (let cycle=0;cycle<4;cycle++) {
      const result = drawAttachment(run.seed,run,() => .95);
      expect(result.item).toBe('rapidCharger');
      run.attachmentBags = result.attachmentBags!;
      expect(run.attachmentBags.advanced.cycle).toBe(cycle);
    }
    run.attachments = {muzzle:'rapidCharger'};
    expect(shopTransition(run.seed,'e',0,run).offers[3]!.effect.kind).toBe('unavailable');
    run.ownedAttachments = ATTACHMENT_ORDER.filter(id => !['returnGrip','customGrip','standardBarrel'].includes(id));
    expect(drawAttachment(run.seed,run,() => 64.9/70).item).toBe('standardBarrel');
    expect(drawAttachment(run.seed,run,() => 65.1/70).item).toBe('customGrip');
    run.ownedAttachments = [...ATTACHMENT_ORDER];
    const rng = vi.fn(() => .5);
    expect(drawAttachment(run.seed,run,rng).item).toBeUndefined();
    expect(rng).not.toHaveBeenCalled();
    expect(shopTransition(run.seed,'e',0,run).offers[3]!.effect.kind).toBe('unavailable');
  });
});
