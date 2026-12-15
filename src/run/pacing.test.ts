import { describe, expect, it } from 'vitest';
import { v11Attachment, V11_ATTACHMENT_ORDER as ATTACHMENT_ORDER } from '../data/attachmentDefinitions';
import { activateFork, createRun, currentNode, enterNode, finishFight, leaveNode, readRun,
  routeChoices, selectMaterials, stockSize, takeOffer, useMap, useMysteriousInjector, useRope, type RunState } from './legacy/branching/campaign';
import { generateRoute, RUN_TUNING as T, type EventId, type NodeKind } from './legacy/branching/content';
import { offerPreview } from './legacy/branching/economy';
import { availableEvents, searchResult } from './legacy/branching/events';
import v5 from './fixtures/v5-baggage-shop.json';

const restore = (data: unknown, finished = false) => readRun({ getItem: () => JSON.stringify(data) }, finished);
const result = (hp: number) => ({ hp, turns: 2, hits: 7, shots: 8 });
const take = (run: RunState, id: string) => takeOffer(run, run.currentId!, id);
const leave = (run: RunState) => leaveNode(run, run.currentId!);
const donateAmmo = (run: RunState) => selectMaterials(run, run.currentId!, { rounds: ['reinforced'], item: null });
const use = (run: RunState) => useMysteriousInjector(run);

const events = new Map<EventId, RunState[]>();
const locations = new Map<NodeKind, RunState>();
for (let seed = 0; seed < 200; seed++) {
  const hp = [96, 80, 40, 15][seed % 4]!;
  let run = createRun('진행검증-' + seed);
  for (let depth = 0; depth < 17; depth++) {
    const visits = run.route[depth]!.map(n => enterNode(run, n.id));
    for (const visit of visits) {
      if (visit.activeEvent) {
        const group = events.get(visit.activeEvent) ?? [];
        group.push(visit);
        events.set(visit.activeEvent, group);
      }
      const kind = currentNode(visit)!.kind;
      if (run.hp === 96 && run.credits >= 2 && !locations.has(kind)) locations.set(kind, visit);
    }
    const event = visits.find(s => s.activeEvent);
    if (event?.activeEvent === 'medkit') run = take(event, 'mysteriousInjector');
    else if (event?.activeEvent === 'survivor') run = take(donateAmmo(event), 'donate');
    else {
      const next = visits.find(s => currentNode(s)?.kind === 'normal') ?? visits[0]!;
      run = leave(next.phase === 'combat' ? finishFight(next, next.currentId!, result(hp)) : next);
    }
  }
}
const all = (id: EventId) => events.get(id)!;

describe('v6 보급과 진료', () => {
  it('일반전 1장, 위험전과 소굴 2장, 피난 통로 3장을 지급한다', () => {
    for (const [kind, credits] of [['normal', 1], ['danger', 2]] as const) {
      const run = locations.get(kind)!;
      const won = finishFight(run, run.currentId!, result(run.hp));
      expect(won.credits - run.credits).toBe(credits);
      expect(won.offers).toHaveLength(3);
      expect(won.offers[0]!.effect.kind).toBe(kind === 'normal' ? 'ammo' : 'attachment');
      expect(restore(won)).toEqual(won);
    }
    const nest = all('nest')[0]!;
    const fight = restore(take(nest, 'enter-nest'))!;
    const won = finishFight(fight, fight.currentId!, result(fight.hp));
    expect(won.credits - fight.credits).toBe(2);
    expect(v11Attachment(won.ownedAttachments.at(-1)!).rarity).toBe('advanced');
    expect(restore(won)).toEqual(won);
    const passage = all('passage')[0]!;
    expect(take(passage, 'secure-passage')).toMatchObject({
      credits: passage.credits + 3, mapCharges: passage.mapCharges + 1, ropes: passage.ropes - 1,
    });
  });

  it('상점은 상품 최대 여섯 개를 각각 한 번 판매한다', () => {
    const shop = locations.get('shop')!;
    expect(shop.offers.map(o => [o.id, o.price])).toEqual([
      ['ammo-1', 2], ['ammo-2', 2], ['gear', 4], ['map', 1], ['rope', 2], ['pack', 1],
    ]);
    const paid = restore(take(shop, 'map'))!;
    expect(paid.credits).toBe(shop.credits - 1);
    expect(paid.mapCharges).toBe(shop.mapCharges + 1);
    expect(take(paid, 'map')).toBe(paid);
    expect(leave(shop)).toMatchObject({ credits: shop.credits, phase: 'route' });
  });

  it('의료소는 실제 회복량을 보여 주고 한 번 치료하면 방문을 마친다', () => {
    const clinic = locations.get('medical')!;
    const [basic, intensive] = clinic.offers;
    expect(clinic.hp).toBe(96);
    expect(offerPreview(clinic, intensive!).detail).toContain('+4');
    expect(take({ ...clinic, credits: 0 }, intensive!.id).phase).toBe('medical');
    for (const o of [basic!, intensive!]) {
      const full = { ...clinic, hp: clinic.maxHp };
      expect(take(full, o.id)).toBe(full);
      const done = restore(take(clinic, o.id))!;
      expect(done).toMatchObject({ phase: 'route', hp: 100, credits: clinic.credits - Number(o === intensive) });
      expect(takeOffer(done, clinic.currentId!, basic!.id)).toBe(done);
      expect(takeOffer(done, clinic.currentId!, intensive!.id)).toBe(done);
    }
    const wounded = { ...clinic, hp: 50 };
    expect(take(wounded, basic!.id)).toMatchObject({ hp: 56, credits: clinic.credits });
    expect(take(wounded, intensive!.id)).toMatchObject({ hp: 68, credits: clinic.credits - 1 });
    expect(leave(clinic)).toMatchObject({ hp: clinic.hp, credits: clinic.credits });
  });

  it('정비는 한 발만 증설하고 보급 창고 체력 비용은 30이다', () => {
    const shop = locations.get('workshop')!;
    expect(restore(take(shop, 'capacity'))?.capacity).toBe(shop.capacity + 1);
    const cache = locations.get('lockedCache')!;
    const paid = restore(take(cache, 'cache-hp'))!;
    expect(paid.hp).toBe(cache.hp - 30);
    expect(paid.ownedAttachments).toEqual(take(cache, 'cache-credits').ownedAttachments);
    const weak = { ...cache, hp: 30 };
    expect(take(weak, 'cache-hp')).toBe(weak);
    expect(take({ ...weak, hp: 31, credits: 0 }, 'cache-hp').hp).toBe(1);
  });
});

describe('v6 이벤트와 소모품', () => {
  it('처음에는 여덟 개만 등장하고 거절하면 방문만 기록한다', () => {
    const fresh = createRun('이벤트');
    expect(availableEvents(fresh)).toEqual(['survivor', 'vehicle', 'collapse', 'keepsake', 'nest', 'passage', 'medkit', 'sealed']);
    expect([...events.keys()].sort()).toEqual([...availableEvents(fresh), 'recoveredSurvivor'].sort());
    for (const group of events.values()) for (const visit of group) {
      expect(new Set(visit.seenEvents).size).toBe(visit.seenEvents.length);
      expect(availableEvents(leave(visit))).not.toContain(visit.activeEvent);
    }
    const survivor = all('survivor')[0]!;
    const skipped = restore(leave(survivor))!;
    expect(skipped.eventUnlocks).toEqual([]);
    expect(availableEvents(skipped)).not.toContain('recoveredSurvivor');
  });

  it('특수탄 한 발 또는 주사기 한 개 기부로만 후속 이벤트를 해금한다', () => {
    const survivor = all('survivor').find(s => s.mysteriousInjectors === 1)!;
    expect(availableEvents(survivor)).not.toContain('recoveredSurvivor');
    expect(selectMaterials(survivor, survivor.currentId!, { rounds: ['standard'], item: null })).toBe(survivor);
    expect(selectMaterials(survivor, survivor.currentId!, { rounds: ['reinforced', 'reinforced'], item: null })).toBe(survivor);
    expect(take(survivor, 'donate')).toBe(survivor);
    expect(take(survivor, 'donate-injector')).toBe(survivor);
    const ammo = restore(take(restore(donateAmmo(survivor))!, 'donate'))!;
    const mystery = restore(take(survivor, 'donate-mysteriousInjector'))!;
    const regular = take({ ...survivor, injectors: 1 }, 'donate-injector');
    expect(ammo.ownedAmmo.reinforced).toBe(survivor.ownedAmmo.reinforced! - 1);
    expect(stockSize(ammo.ownedAmmo)).toBe(stockSize(survivor.ownedAmmo) - 1);
    expect(mystery.mysteriousInjectors).toBe(0);
    expect(regular.injectors).toBe(0);
    for (const next of [ammo, mystery, regular]) {
      expect(next).toMatchObject({ phase: 'route', hp: survivor.hp, credits: survivor.credits, ownedAttachments: survivor.ownedAttachments });
      expect(next.eventUnlocks).toEqual(['helpedSurvivor']);
      expect(availableEvents(next)).toContain('recoveredSurvivor');
      expect(takeOffer(next, survivor.currentId!, 'donate')).toBe(next);
    }
    expect(createRun(survivor.seed).eventUnlocks).toEqual([]);
  });

  it('답례는 일반 부착물 또는 보급권이고 거절하거나 수락하면 다시 등장하지 않는다', () => {
    const recovered = all('recoveredSurvivor')[0]!;
    expect(recovered.seenEvents.indexOf('survivor')).toBeLessThan(recovered.seenEvents.indexOf('recoveredSurvivor'));
    const received = restore(take(recovered, 'gift'))!;
    expect(received.credits).toBe(recovered.credits);
    expect(v11Attachment(received.ownedAttachments.at(-1)!).rarity).toBe('common');
    expect(availableEvents(received)).not.toContain('recoveredSurvivor');
    expect(leave(recovered).ownedAttachments).toEqual(recovered.ownedAttachments);
    const saturated = { ...recovered, seenEvents: recovered.seenEvents.filter(id => id !== 'recoveredSurvivor'),
      phase: 'route' as const, depth: recovered.depth - 1,
      ownedAttachments: [...ATTACHMENT_ORDER] };
    const entry = enterNode(saturated, recovered.currentId!);
    expect(entry.activeEvent).toBe('recoveredSurvivor');
    const fallback = take(entry, 'credits');
    expect(fallback.credits).toBe(entry.credits + 1);
    expect(fallback.ownedAttachments).toEqual(entry.ownedAttachments);
  });

  it('미해금 이벤트만 남으면 경로를 대체하고 해금하면 바로 그 후보를 쓸 수 있다', () => {
    const base = all('collapse')[0]!;
    const root = { ...base, phase: 'route' as const, depth: base.depth - 1, seenEvents: availableEvents(createRun('소진')) };
    const next = activateFork(root);
    expect(next.route[next.depth]!.some(n => n.kind === 'event')).toBe(false);
    expect(new Set(next.route[next.depth]!.map(n => n.kind)).size).toBe(next.route[next.depth]!.length);
    const bypass = useRope(next, next.route[next.depth]![0]!.id);
    expect(bypass.route[next.depth]!.some(n => n.kind === 'event')).toBe(false);
    const unlocked = activateFork({ ...root, eventUnlocks: ['helpedSurvivor'] });
    expect(enterNode(unlocked, base.currentId!).activeEvent).toBe('recoveredSurvivor');
  });

  it('차량은 무료이고 등급 비율과 양방향 대체를 지킨다', () => {
    const vehicle = all('vehicle')[0]!;
    const found = restore(take(vehicle, 'search'))!;
    expect(found).toMatchObject({ hp: vehicle.hp, credits: vehicle.credits });
    expect(found.ownedAttachments).toHaveLength(vehicle.ownedAttachments.length + 1);
    const sizes = { common: 0, advanced: 0 };
    for (let i = 0; i < 10000; i++) {
      const reward = searchResult('vehicle', '차량-' + i, vehicle);
      const rarity = v11Attachment(reward.item!).rarity;
      if (rarity === 'common' || rarity === 'advanced') sizes[rarity]++;
    }
    expect(sizes.common + sizes.advanced).toBe(10000);
    expect(sizes.advanced / 10000).toBeCloseTo(T.vehicleRarity.advanced / 100, 2);
    for (const rarity of ['common', 'advanced'] as const) {
      const saturated = { ...vehicle, ownedAttachments: ATTACHMENT_ORDER.filter(id => v11Attachment(id).rarity !== rarity) };
      for (let i = 0; i < 20; i++) expect(v11Attachment(searchResult('vehicle', '대체-' + i, saturated).item!).rarity).toBe(rarity);
    }
    const saturated = { ...vehicle, ownedAttachments: [...ATTACHMENT_ORDER] };
    expect(take(saturated, 'search').ownedAttachments).toEqual(saturated.ownedAttachments);
  });

  it('일반·심층 수색은 비용을 지불하고 별개 발견·부상 결과를 저장한다', () => {
    const normal = new Set<boolean>();
    const deep = new Set<string>();
    let lethal = false;
    for (const entry of all('collapse')) {
      if (entry.hp > 15) {
        const done = take(entry, 'search-common');
        normal.add(!!done.log.at(-1)?.item);
        expect(done.hp).toBe(entry.hp - 15);
      }
      if (entry.hp <= 35) {
        expect(take(entry, 'search-advanced')).toBe(entry);
        continue;
      }
      const done = take(entry, 'search-advanced');
      const last = done.log.at(-1)!;
      expect(last.outcome).toMatchObject({ kind: 'search', site: 'collapse', hpChange: done.hp - entry.hp });
      if (last.outcome?.kind !== 'search') throw Error('수색 결과가 없습니다.');
      deep.add([!!last.item, !!last.outcome.injury].join('/'));
      expect(done.hp).toBe(Math.max(0, entry.hp - 35 - last.outcome.injury));
      expect(done.encounters).toBe(entry.encounters);
      if (done.phase === 'death') lethal = true;
      expect(restore(done, true)).toEqual(done);
      expect(takeOffer(done, entry.currentId!, 'search-advanced')).toBe(done);
      if (deep.size === 4 && normal.size === 2 && lethal) break;
    }
    expect(normal.size).toBe(2);
    expect(deep.size).toBe(4);
    expect(lethal).toBe(true);
    const entry = all('collapse')[0]!;
    const saturated = { ...entry, ownedAttachments: [...ATTACHMENT_ORDER], hp: 100 };
    expect(take(saturated, 'search-common')).toBe(saturated);
    expect(take(saturated, 'search-advanced')).toBe(saturated);
    expect(leave(entry)).toMatchObject({ hp: entry.hp, ownedAttachments: entry.ownedAttachments });
  });

  it('심층 수색은 부상 여부와 관계없이 설정된 발견 확률을 유지한다', () => {
    const entry = all('collapse')[0]!;
    const injured = { attempts: 0, found: 0 };
    const unharmed = { attempts: 0, found: 0 };
    for (let i = 0; i < 10000; i++) {
      const result = searchResult('advanced', '심층-' + i, entry);
      const group = result.injury ? injured : unharmed;
      group.attempts++;
      if (result.item) group.found++;
    }
    expect(injured.attempts / 10000).toBeCloseTo(T.collapse.advanced.injuryChance, 1);
    for (const group of [injured, unharmed]) {
      expect(group.found / group.attempts).toBeCloseTo(T.collapse.advanced.discovery, 1);
    }
  });

  it('유품은 지도 또는 보급권 한 장을 주고 응급함은 즉시 주사하지 않는다', () => {
    const keepsake = all('keepsake')[0]!;
    const credits = take(keepsake, 'credits');
    expect(credits).toMatchObject({ credits: keepsake.credits + 1, mapCharges: keepsake.mapCharges, ownedAmmo: keepsake.ownedAmmo });
    expect(take(keepsake, 'map')).toMatchObject({ credits: keepsake.credits, mapCharges: keepsake.mapCharges + 1 });
    const medkit = all('medkit')[0]!;
    const claim = restore(take(medkit, 'mysteriousInjector'))!;
    expect(claim).toMatchObject({ hp: medkit.hp, mysteriousInjectors: 1, injectors: 0 });
    expect(leave(medkit).mysteriousInjectors).toBe(0);
    expect(takeOffer(claim, medkit.currentId!, 'mysteriousInjector')).toBe(claim);
  });

  it('의문의 주사기는 양수·음수·0을 적용하고 사망을 전투 없이 복구한다', () => {
    const signs = new Set<number>();
    let lethal = false;
    let clamped = false;
    for (const entry of all('medkit')) {
      const held = take(entry, 'mysteriousInjector');
      const done = use(held);
      const change = done.hp - held.hp;
      signs.add(Math.sign(change));
      expect(change).toBeGreaterThanOrEqual(-30);
      expect(change).toBeLessThanOrEqual(30);
      expect(done.mysteriousInjectors).toBe(0);
      expect(done.log.at(-1)).toMatchObject({ type: 'mysteriousInjector', outcome: { kind: 'injector', hpChange: change } });
      expect(done.log.filter(r => r.type === 'fight')).toEqual(held.log.filter(r => r.type === 'fight'));
      expect(restore(done, true)).toEqual(done);
      expect(use(restore(done, true)!)).toEqual(done);
      expect(use(restore(held)!)).toEqual(done);
      if (held.hp < 100 && done.hp === 100) clamped = true;
      if (done.phase === 'death') {
        lethal = true;
        expect(restore(done)).toBeNull();
        expect(done.hp).toBe(0);
        expect(done.encounters).toBe(held.encounters);
      }
      if (lethal && signs.size === 3 && clamped) break;
    }
    expect(signs.size).toBe(3);
    expect(lethal && clamped).toBe(true);
    const held = { ...take(all('medkit')[0]!, 'mysteriousInjector'), hp: 60, mysteriousInjectors: 2 };
    const used = use(held);
    expect(useMysteriousInjector(used, held.revision)).toBe(used);
    const twice = use(used);
    expect(twice.mysteriousInjectors).toBe(0);
    expect(twice.log.at(-1)?.outcome).not.toEqual(used.log.at(-1)?.outcome);
    const valid = use(take(all('medkit').find(s => s.hp >= 40)!, 'mysteriousInjector'));
    expect(restore(valid)).toEqual(valid);
    const tampered = { ...valid, log: [...valid.log.slice(0, -1), { ...valid.log.at(-1), outcome: { kind: 'injector', hpChange: 100 } }] };
    expect(restore(tampered)).toBeNull();
  });
});

it('의문의 주사기 결과는 −30~+30의 모든 정수에 걸쳐 균등하게 나온다', () => {
  const entry = take(all('medkit')[0]!, 'mysteriousInjector');
  const counts = new Map<number, number>();
  for (let i = 0; i < 10000; i++) {
    const before = { ...entry, seed: '주사기-' + i, hp: 60 };
    const change = use(before).hp - before.hp;
    counts.set(change, (counts.get(change) ?? 0) + 1);
  }
  const { min, max } = T.mysteriousInjector;
  const expected = 1 / (max - min + 1);
  expect(counts.size).toBe(61);
  for (let change = min; change <= max; change++) {
    expect(Math.abs(counts.get(change)! / 10000 - expected)).toBeLessThan(0.005);
  }
});

describe('v6 경로 생성과 저장 정책', () => {
  it('기존 develop에서 저장한 v5의 은퇴 이벤트와 구매 및 개봉을 그대로 재생한다', () => {
    const old = restore(v5)!;
    expect(old).toEqual(v5);
    expect(old.seenEvents).toEqual(['baggage']);
    expect(old.purchased).toContain('capacity');
    expect(old.capacity).toBe(15);
    expect(old.offers.find(o => o.id === 'heal')).toMatchObject({ price: 2, effect: { amount: 24 } });
    const paid = takeOffer(old, old.pending!.id, old.pending!.offers[0]!.id);
    expect(restore(paid)).toEqual(paid);
  });

  it('동일한 시드 10,000개에서 배치, 공개, 우회 및 이전 정책 대비 빈도를 검증한다', () => {
    const count = 10000;
    const previous = new Map<NodeKind, number>();
    const current = new Map<NodeKind, number>();
    const tally = (map: Map<NodeKind, number>, kind: NodeKind) => map.set(kind, (map.get(kind) ?? 0) + 1);
    let two = 0;
    let previousTwo = 0;
    const slots = new Set<number>();
    for (let seed = 0; seed < count; seed++) {
      const key = String(seed);
      for (const row of generateRoute(key, 5).slice(0, -1)) {
        if (row.length === 2) previousTwo++;
        for (const node of row) tally(previous, node.kind);
      }
      const run = createRun(key);
      const scheduled: { kind: NodeKind; point: number }[] = [];
      for (const [depth, row] of run.route.slice(0, -1).entries()) {
        if (row.length === 2) two++;
        else if (row.length !== 3) throw Error(`잘못된 경로 수 · ${seed}/${depth}`);
        if (new Set(row.map(n => n.kind)).size !== row.length) throw Error(`중복 장소 · ${seed}/${depth}`);
        for (const node of row) tally(current, node.kind);
        const facilities = row.filter(n => n.kind === 'shop' || n.kind === 'medical');
        if (!facilities.length) continue;
        const [facility] = facilities;
        if (facilities.length !== 1 || !facility) throw Error(`시설 중복 · ${seed}/${depth}`);
        scheduled.push({ kind: facility.kind, point: depth + 1 });
        slots.add(row.indexOf(facility));
        const active = activateFork({ ...run, depth });
        const choices = routeChoices(active).filter(c => c.known);
        if (choices.length !== 1 || choices[0]?.id !== facility.id) throw Error(`시설 미공개 · ${seed}/${depth}`);
        const bypass = useRope(useMap(active), facility.id);
        const replacement = bypass.route[depth]!.find(n => n.id !== facility.id && !row.includes(n));
        if (!replacement || row.some(n => n.kind === replacement.kind) || ['shop', 'medical'].includes(replacement.kind) ||
          routeChoices(bypass).some(c => !c.known) || bypass.route[depth + 1] !== run.route[depth + 1]) {
          throw Error(`잘못된 시설 우회 · ${seed}/${depth}`);
        }
      }
      if (scheduled.length !== T.facilities.length || T.facilities.some(({ kind, min, max }, i) => {
        const actual = scheduled[i];
        return actual?.kind !== kind || actual.point < min || actual.point > max;
      })) throw Error(`잘못된 예약 시설 · ${seed}`);
      if (run.route.length !== 18 || run.route[17]!.length !== 1 || run.route[17]![0]!.kind !== 'boss') throw Error(`보스 누락 · ${seed}`);
    }
    expect(two / (count * 17)).toBeCloseTo(0.4, 2);
    expect(slots.size).toBe(3);
    expect(current.get('shop')).toBe(20000);
    expect(current.get('medical')).toBe(30000);
    expect(current.get('workshop')).toBeLessThan(previous.get('workshop')!);
    expect(current.get('lockedCache')).toBeLessThan(previous.get('lockedCache')!);
    expect(current.get('event')).toBeGreaterThan(previous.get('event')!);
    console.info('경로 빈도 (보스 제외 170,000개 갈래길)', { previous: Object.fromEntries(previous), current: Object.fromEntries(current), previousTwo, two });
  }, 30000);
});
