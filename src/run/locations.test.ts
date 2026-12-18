import { describe, expect, it } from 'vitest';
import { v11Attachment, V11_ATTACHMENT_ORDER as ATTACHMENT_ORDER, isAttachmentCompatible } from '../data/attachmentDefinitions';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { v11Ammo, type LegacyRound, type Round } from '../prototype/rules';
import { createRun, currentOffers, currentStage, declinePending, enterNode, finishFight, leaveNode, openPack, readRun,
  removeOwnedAmmo, routeChoices, selectMaterials, setEquipment, stockSize, takeOffer, transactionId, useInjector,
  useMap, useRope, writeRun, type RunState } from './legacy/branching/campaign';
import { LEGACY_EVENT_IDS as EVENT_IDS, LEGACY_TUNING as T, type EventId, type NodeKind } from './legacy/branching/content';
import { offerPreview } from './legacy/branching/economy';

function resume(run: RunState) {
  let raw = '';
  const storage = { getItem: () => raw, setItem: (_: string, value: string) => { raw = value; } };
  expect(writeRun(run, storage)).toBe(true);
  const restored = readRun(storage);
  expect(restored).toEqual(run);
  return restored!;
}
const result = (hp: number) => ({ hp, turns: 3, hits: 8, shots: 7 });
const take = (run: RunState, id: string, discard?: Round[]) => takeOffer(run, transactionId(run)!, id, discard);
const owned = (run: RunState, rounds: Round[]) => selectMaterials(run, run.currentId!, { rounds, item: null });
function pass(run: RunState) {
  if (run.phase === 'combat') run = finishFight(run, run.currentId!, result(run.hp));
  return leaveNode(run, run.currentId!);
}

// 실제 경로와 원장 전이를 거쳐 거래 재료와 보급권을 가진 입구를 수집한다.
const events = new Map<EventId, RunState[]>();
const locations = new Map<NodeKind, RunState>();
for (let seed = 0; seed < 160 && (EVENT_IDS.some(id => (events.get(id)?.length ?? 0) < 6) || locations.size < 8); seed++) {
  let run = createRun('거래검증-' + seed, 'LOCAL', 5);
  for (let depth = 0; depth < 17; depth++) {
    const row = run.route[depth]!;
    for (const n of row) {
      const visit = enterNode(run, n.id);
      if (run.credits >= 2 && run.ownedAttachments.length && run.hp < 100) {
        if (!locations.has(n.kind)) locations.set(n.kind, visit);
        if (visit.activeEvent) {
          const group = events.get(visit.activeEvent) ?? [];
          group.push(visit);
          events.set(visit.activeEvent, group);
        }
      }
    }
    const n = row.find(n => n.kind === 'danger') ?? row.find(n => n.kind === 'normal') ?? row[0]!;
    run = enterNode(run, n.id);
    if (run.phase === 'combat') {
      run = finishFight(run, n.id, result(Math.min(80, run.hp)));
      const reward = run.offers.find(o => o.effect.kind === 'attachment');
      if (reward) run = take(run, reward.id);
    }
    if (run.phase !== 'route') run = leaveNode(run, n.id);
  }
}
const event = (id: EventId) => events.get(id)![0]!;

describe('방문과 서비스', () => {
  it('여덟 장소는 해당 단계로 진입하며 보상·의료·정비를 한 번만 받고 떠날 수 있다', () => {
    expect(locations.size).toBe(8);
    for (const [kind, run] of locations) {
      expect(run.phase).toBe(kind === 'normal' || kind === 'danger' ? 'combat' : kind);
      expect(pass(run)).toMatchObject({ phase: 'route', depth: run.depth });
      if (kind === 'normal' || kind === 'danger') continue;
      const poor = { ...run, credits: 0, hp: 1, ownedAmmo: {}, ownedAttachments: [], attachments: {} };
      expect(leaveNode(poor, poor.currentId!).depth).toBe(run.depth);
      expect(finishFight(run, run.currentId!, result(run.hp))).toBe(run);
    }
    const supply = locations.get('supply')!;
    expect(new Set(supply.offers.map(o => o.id)).size).toBe(3);
    const resupplied = take(supply, supply.offers[1]!.id);
    expect(stockSize(resupplied.ownedAmmo)).toBe(stockSize(supply.ownedAmmo) + 1);
    expect(resupplied.credits).toBe(supply.credits);
    expect(resupplied.ownedAttachments).toEqual(supply.ownedAttachments);
    const medical = { ...locations.get('medical')!, hp: 64 };
    expect(take(medical, 'heal').hp).toBe(88);
    const full = { ...medical, hp: medical.maxHp };
    expect(take(full, 'heal')).toBe(full);
    const recovered = take({ ...medical, hp: 92 }, 'heal');
    expect(recovered.hp).toBe(100);
    expect(takeOffer(recovered, medical.currentId!, 'heal')).toBe(recovered);
    const workshop = locations.get('workshop')!;
    expect(take(workshop, 'capacity')).toMatchObject({ phase: 'route', capacity: workshop.capacity + 3 });
  });

  it('창고의 두 지불 방법은 같은 고급 보상을 주며 생존 가능한 비용만 받는다', () => {
    const cache = locations.get('lockedCache')!;
    const [credit, hp] = cache.offers;
    expect(credit!.id).not.toBe(hp!.id);
    expect(credit!.effect).toEqual(hp!.effect);
    for (const o of cache.offers) {
      expect(o.effect.kind).toBe('attachment');
      if (o.effect.kind !== 'attachment') throw Error();
      expect(v11Attachment(o.effect.item).rarity).toBe('advanced');
      const got = take(cache, o.id);
      expect(got.ownedAttachments).toContain(o.effect.item);
      expect(got.hp).toBe(cache.hp - o.hpCost);
      expect(got.credits).toBe(cache.credits - o.price);
      expect(takeOffer(got, cache.currentId!, o.id)).toBe(got);
    }
    const poor = { ...cache, credits: 0, hp: T.cacheHp };
    for (const o of cache.offers) expect(take(poor, o.id)).toBe(poor);
  });

  it('유일한 장착 탄창을 반납하면 실제 장비와 다음 탄창 정원이 함께 바뀐다', () => {
    let entry: RunState | undefined;
    for (let i = 0; i < 500 && !entry; i++) {
      const base = createRun('정비-' + i, 'LOCAL', 5);
      const n = base.route[0]!.find(n => n.kind === 'workshop');
      if (n) entry = enterNode({ ...base, attachments: { magazine: 'extendedMagazine' }, ownedAttachments: ['extendedMagazine'] }, n.id);
    }
    const run = entry!;
    const selected = selectMaterials(run, run.currentId!, { rounds: [], item: 'extendedMagazine' });
    const o = selected.offers.find(o => o.itemCost)!;
    if (o.effect.kind !== 'attachment') throw Error();
    expect(v11Attachment(o.effect.item).rarity).toBe(v11Attachment('extendedMagazine').rarity);
    expect(isAttachmentCompatible(o.effect.item, 'p220', undefined, 'v11')).toBe(true);
    expect(selected.ownedAttachments).toEqual(run.ownedAttachments);
    const swapped = take(selected, o.id);
    expect(swapped.ownedAttachments).toEqual([o.effect.item]);
    expect(Object.values(swapped.attachments)).not.toContain('extendedMagazine');
    expect(getMagazineCapacity(swapped.attachments, undefined, 'p220', 'v11')).toBe(getMagazineCapacity({ [v11Attachment(o.effect.item).slot]: o.effect.item }));
    expect(swapped.ownedAmmo).toEqual(run.ownedAmmo);
    const saturated = { ...run, materialBag: { ...run.materialBag!, ownedAttachments: [...ATTACHMENT_ORDER] }, ownedAttachments: [...ATTACHMENT_ORDER] };
    const blocked = selectMaterials(saturated, run.currentId!, { rounds: [], item: 'extendedMagazine' });
    expect(blocked.offers.some(o => o.effect.kind === 'unavailable')).toBe(true);
    expect(take(blocked, 'unavailable')).toBe(blocked);
  });
});

describe('반복 없는 열두 이벤트', () => {
  it('진입한 경우에만 기록하고 거절해도 다시 배정하지 않는다. 소진은 다음 공개 전에 처리한다', () => {
    expect([...events.keys()].sort()).toEqual([...EVENT_IDS].sort());
    let observedReroute = false;
    for (let i = 0; i < 50; i++) {
      const base = createRun('소진' + i, 'LOCAL', 5);
      const first = base.route[0]!.find(n => n.kind === 'event');
      if (!first || !base.route[1]!.some(n => n.kind === 'event')) continue;
      const run = { ...base, seenEvents: EVENT_IDS.slice(0, -1) };
      const bypass = useRope(run, first.id);
      expect(bypass.seenEvents).toEqual(run.seenEvents);
      expect(enterNode(run, base.route[0]!.find(n => n !== first)!.id).seenEvents).toEqual(run.seenEvents);
      const last = enterNode(run, first.id);
      expect(last.activeEvent).toBe(EVENT_IDS.at(-1));
      const next = leaveNode(last, first.id);
      expect(next.seenEvents).toEqual(EVENT_IDS);
      expect(next.route[1]!.some(n => n.kind === 'event')).toBe(false);
      expect(new Set(next.route[1]!.map(n => n.kind)).size).toBe(next.route[1]!.length);
      expect(routeChoices(next).filter(c => c.known)).toHaveLength(1);
      expect(useRope(next, next.route[1]![0]!.id).route[1]!.some(n => n.kind === 'event')).toBe(false);
      observedReroute = true;
      break;
    }
    expect(observedReroute).toBe(true);
    for (const group of events.values()) for (const run of group) {
      expect(new Set(run.seenEvents).size).toBe(run.seenEvents.length);
      expect(leaveNode(run, run.currentId!).seenEvents).toContain(run.activeEvent);
    }
  });

  it('생존자와 상인은 보유 특수탄 두 발만 받고, 정규화된 재료 선택과 미리보기를 복구한다', () => {
    for (const id of ['survivor', 'merchant'] as const) {
      const run = event(id);
      expect(owned(run, ['standard', 'reinforced'])).toBe(run);
      expect(owned(run, ['follow_up', 'follow_up'])).toBe(run);
      const one = owned(run, ['reinforced']);
      expect(currentOffers(one)[0]!.effect.kind).toBe('unavailable');
      const a = owned(one, ['reinforced', 'follow_up']);
      const b = owned(a, ['reinforced', 'reinforced']);
      const again = resume(owned(b, ['follow_up', 'reinforced']));
      expect(again.offers).toEqual(a.offers);
      const nextPack = (r: RunState) => openPack({ ...leaveNode(r, r.currentId!), packs: 1 }).pending;
      expect(nextPack(again)).toEqual(nextPack(a));
      expect(again.ownedAmmo).toEqual(run.ownedAmmo);
      expect(removeOwnedAmmo(again, again.revision, 'discard', 'reinforced', 1)).toBe(again);
      const choice = again.offers[0]!;
      const traded = take(again, choice.id);
      expect(traded.phase).toBe('route');
      expect(traded.ownedAmmo.follow_up).toBeUndefined();
      expect(traded.ownedAmmo.reinforced).toBe(1);
      if (id === 'merchant') {
        expect(new Set(a.offers.map(o => o.id)).size).toBe(3);
        for (const o of a.offers) {
          expect(o.effect.kind).toBe('ammo');
          if (o.effect.kind === 'ammo') expect(a.materials.rounds).not.toContain(o.effect.round);
        }
        if (choice.effect.kind !== 'ammo') throw Error();
        const r = choice.effect.round;
        expect(traded.ownedAmmo[r]).toBe((run.ownedAmmo[r] ?? 0) + 2);
      } else {
        const item = traded.ownedAttachments.at(-1)!;
        expect(v11Attachment(item).rarity).toBe('common');
        expect(traded.ownedAttachments).toHaveLength(run.ownedAttachments.length + 1);
      }
      resume(traded);
    }
  });

  it('차량·건물·연구소·유품·개조·통로·응급함·짐은 각각 표시한 선택 하나만 정산한다', () => {
    const vehicle = event('vehicle');
    expect(take(vehicle, 'credits').credits).toBe(vehicle.credits + 2);
    for (const [id, cost, rarity] of [['vehicle', 9, 'common'], ['collapse', 15, 'advanced']] as const) {
      const run = event(id);
      const o = run.offers.find(o => o.effect.kind === 'attachment')!;
      const claimed = take(run, o.id);
      expect(claimed.hp).toBe(run.hp - cost);
      expect(v11Attachment(claimed.ownedAttachments.at(-1)!).rarity).toBe(rarity);
      expect(claimed.credits).toBe(run.credits);
      const weak = { ...run, hp: cost };
      expect(take(weak, o.id)).toBe(weak);
    }
    const lab = event('lab');
    const rounds = lab.offers.flatMap(o => o.effect.kind === 'ammo' ? [o.effect.round] : []);
    expect(new Set(rounds.map(r => v11Ammo[r as LegacyRound].family)).size).toBe(1);
    expect(stockSize(take(lab, lab.offers[0]!.id).ownedAmmo)).toBe(stockSize(lab.ownedAmmo) + 2);
    expect(take(lab, 'credits').credits).toBe(lab.credits + 2);
    const keepsake = event('keepsake');
    expect(take(keepsake, 'map').mapCharges).toBe(keepsake.mapCharges + 1);
    expect(stockSize(take(keepsake, keepsake.offers[1]!.id).ownedAmmo)).toBe(stockSize(keepsake.ownedAmmo) + 1);
    const tuner = event('tuner');
    const item = tuner.ownedAttachments[0]!;
    const selected = selectMaterials(tuner, tuner.currentId!, { rounds: [], item });
    const cleared = selectMaterials(selected, tuner.currentId!, { rounds: [], item: null });
    const again = selectMaterials(cleared, tuner.currentId!, { rounds: [], item });
    expect(resume(again).offers).toEqual(selected.offers);
    const exchange = take(again, again.offers[0]!.id);
    expect(exchange.ownedAttachments).not.toContain(item);
    expect(v11Attachment(exchange.ownedAttachments.at(-1)!).rarity).toBe(v11Attachment(item).rarity);
    const passage = event('passage');
    expect(take(passage, 'secure-passage')).toMatchObject({ phase: 'route', depth: passage.depth,
      ropes: passage.ropes - 1, mapCharges: passage.mapCharges + 1, credits: passage.credits + 3 });
    const noRope = { ...passage, ropes: 0 };
    expect(take(noRope, 'secure-passage')).toBe(noRope);
    const med = event('medkit');
    expect(take(med, 'heal').hp).toBe(Math.min(med.maxHp, med.hp + 24));
    expect(take(med, 'injector')).toMatchObject({ hp: med.hp, injectors: med.injectors + 1 });
    const baggage = event('baggage');
    expect(take(baggage, 'pack').packs).toBe(baggage.packs + 2);
    expect(take(baggage, 'capacity').capacity).toBe(baggage.capacity + 3);
  });

  it('소굴은 같은 지점의 전투 입구에서 재개하고 생존 시 장비와 위험전 보급권을 한 번 준다', () => {
    const nest = event('nest');
    const bypass = leaveNode(nest, nest.currentId!);
    expect(bypass.credits).toBe(nest.credits);
    const combat = resume(take(nest, 'enter-nest'));
    expect(currentStage(combat)?.enemies.length).toBeGreaterThan(1);
    expect(combat).toMatchObject({ depth: nest.depth, currentId: nest.currentId, phase: 'combat', activeEvent: 'nest' });
    expect(take(combat, 'enter-nest')).toBe(combat);
    expect(openPack(combat)).toBe(combat);
    expect(useInjector(combat)).toBe(combat);
    const won = resume(finishFight(combat, combat.currentId!, result(50)));
    expect(won).toMatchObject({ phase: 'route', credits: nest.credits + 4, depth: nest.depth });
    expect(won.ownedAttachments).toContain(combat.eventFight!.item);
    expect(v11Attachment(combat.eventFight!.item).rarity).toBe('advanced');
    expect(finishFight(won, combat.currentId!, result(50))).toBe(won);
    const dead = finishFight(combat, combat.currentId!, result(0));
    expect(dead).toMatchObject({ phase: 'death', hp: 0, credits: nest.credits, ownedAttachments: nest.ownedAttachments });
    expect(readRun({ getItem: () => JSON.stringify(dead) })).toBeNull();
  });

  it('군용 상자는 지불한 양쪽 결과를 확정한 뒤 보여 주고 포기·재개에도 다시 뽑지 않는다', () => {
    const outcomes = new Set<number>();
    for (const sealed of events.get('sealed')!) {
      const paid = take(sealed, 'pay-seal');
      expect(paid.credits).toBe(sealed.credits - 1);
      expect(takeOffer(paid, sealed.currentId!, 'pay-seal')).toBe(paid);
      expect(openPack(paid)).toBe(paid);
      const pending = resume(paid).pending!;
      outcomes.add(pending.offers.length);
      const declined = declinePending(paid, pending.id);
      expect(declined.credits).toBe(paid.credits);
      expect(declined.phase).toBe('route');
      if (pending.offers[0]) {
        const claim = take(paid, pending.offers[0].id);
        expect(stockSize(claim.ownedAmmo)).toBe(stockSize(sealed.ownedAmmo) + 2);
        expect(claim.credits).toBe(paid.credits);
      }
      if (outcomes.size === 2) break;
    }
    expect(outcomes).toEqual(new Set([0, 1]));
  });
});

describe('탐색 물품과 만재 교환', () => {
  it('갈래길과 상점에서 팩을 개봉하고 재개해도 비용과 후보 세 개가 고정된다', () => {
    const route = take(event('baggage'), 'pack');
    const opened = resume(openPack(route));
    expect(opened.depth).toBe(route.depth);
    expect(opened.packs).toBe(route.packs - 1);
    const offers = currentOffers(opened);
    expect(new Set(offers.map(o => o.id)).size).toBe(3);
    expect(offers.every(o => o.effect.kind === 'ammo' && o.effect.round !== 'standard')).toBe(true);
    expect(openPack(opened)).toBe(opened);
    expect(useMap(opened)).toBe(opened);
    expect(useRope(opened, route.route[route.depth]![0]!.id)).toBe(opened);
    const item = route.ownedAttachments[0]!;
    expect(setEquipment(opened, opened.revision, v11Attachment(item).slot, item)).toBe(opened);
    const claimed = resume(take(opened, offers[0]!.id));
    expect(claimed.phase).toBe('route');
    expect(stockSize(claimed.ownedAmmo)).toBe(stockSize(route.ownedAmmo) + 1);
    expect(takeOffer(claimed, opened.pending!.id, offers[0]!.id)).toBe(claimed);
    expect(declinePending(opened, opened.pending!.id).packs).toBe(claimed.packs);
    const med = take(event('medkit'), 'injector');
    const healed = resume(useInjector(med));
    expect(healed.hp).toBe(Math.min(med.maxHp, med.hp + 20));
    expect(healed.injectors).toBe(med.injectors - 1);
    const full = { ...med, hp: med.maxHp };
    expect(useInjector(full)).toBe(full);
    expect(useInjector(med, med.revision - 1)).toBe(med);
    const shop = locations.get('shop')!;
    for (const [id, price] of [['map', 1], ['rope', 2], ['pack', 1], ['injector', 2]] as const) {
      expect(shop.offers.find(o => o.id === id)?.price).toBe(price);
    }
    const bought = take(shop, 'pack');
    const unpacked = resume(openPack(bought));
    const returned = resume(take(unpacked, currentOffers(unpacked)[0]!.id));
    expect(returned.phase).toBe('shop');
    expect(returned.purchased).toEqual(bought.purchased);
  });

  it('주사기는 비전투 장소에서도 사용하며 진행 중인 거래와 전투에서는 재고를 보존한다', () => {
    for (const [kind, entry] of locations) {
      const run = { ...entry, hp: 55, injectors: 1 };
      if (kind === 'danger' || kind === 'normal') expect(useInjector(run)).toBe(run);
      else expect(useInjector(run)).toMatchObject({ hp: 75, maxHp: run.maxHp, injectors: 0, phase: run.phase, depth: run.depth });
    }
    const trade = owned({ ...event('merchant'), injectors: 1 }, ['reinforced']);
    expect(useInjector(trade)).toBe(trade);
    const pack = openPack({ ...take(event('baggage'), 'pack'), injectors: 1 });
    expect(useInjector(pack)).toBe(pack);
  });

  it('두 발 보상이 넘칠 때 수량·반납 비용을 검증한 뒤 한꺼번에 정산한다', () => {
    const lab = event('lab');
    const full = { ...lab, ownedAmmo: { reinforced: 1, follow_up: 1 }, capacity: 2 };
    const reward = full.offers.find(o => o.effect.kind === 'ammo' && !['reinforced', 'follow_up'].includes(o.effect.round))!;
    expect(offerPreview(full, reward).overflow).toBe(2);
    for (const invalid of [[], ['standard', 'reinforced'], ['reinforced'], ['reinforced', 'reinforced']] as Round[][]) {
      expect(take(full, reward.id, invalid)).toBe(full);
    }
    const won = take(full, reward.id, ['reinforced', 'follow_up']);
    if (reward.effect.kind !== 'ammo') throw Error();
    expect(won.ownedAmmo).toEqual({ [reward.effect.round]: 2 });
    const pack = openPack({ ...full, phase: 'route', packs: 1 });
    const offered = currentOffers(pack).find(o => o.effect.kind === 'ammo' && o.effect.round !== 'reinforced')!;
    expect(take(pack, offered.id)).toBe(pack);
    expect(stockSize(take(pack, offered.id, ['reinforced']).ownedAmmo)).toBe(2);
  });
});
