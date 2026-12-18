import { v11Attachment } from '../../../data/attachmentDefinitions';
import { seededRandom } from '../../../exploration/ExplorationRun';
import { v11Ammo, type LegacyRound } from '../../../prototype/rules';
import { combatCredits, LEGACY_EVENT_IDS, LEGACY_TUNING as L, RUN_TUNING as T, type EventId } from './content';
import { afterRounds, ammoSample, attachmentOffer, capacity, healingItems, itemOffer, legacyHealing, offer, rarityItem, unavailable,
  type MaterialBag, type Materials, type RunOffer } from './economy';

import { catalogFor, type Generation } from '../../ammoGeneration';
export type EventUnlock = 'helpedSurvivor';
type EventAvailability = { status: 'active'; requires?: readonly EventUnlock[] } | { status: 'disabled' | 'retired' };

const eventRegistry: Record<EventId, EventAvailability> = {
  survivor: { status: 'active' },
  recoveredSurvivor: { status: 'active', requires: ['helpedSurvivor'] },
  vehicle: { status: 'active' },
  merchant: { status: 'disabled' },
  collapse: { status: 'active' },
  lab: { status: 'disabled' },
  keepsake: { status: 'active' },
  tuner: { status: 'disabled' },
  nest: { status: 'active' },
  passage: { status: 'active' },
  medkit: { status: 'active' },
  baggage: { status: 'retired' },
  sealed: { status: 'active' },
};

export function availableEvents(run: { version: Generation; seenEvents: readonly EventId[]; eventUnlocks?: readonly EventUnlock[] }) {
  const pool = run.version === 6 ? Object.entries(eventRegistry).flatMap(([id, definition]) =>
    definition.status === 'active' && (!definition.requires || definition.requires.every(key => run.eventUnlocks?.includes(key)))
      ? [id as EventId] : []) : LEGACY_EVENT_IDS;
  return pool.filter(id => !run.seenEvents.includes(id));
}

export const eventBriefs: Partial<Record<EventId, string>> = {
  survivor: '부상자가 담벼락에 기대어 있습니다. 도우면 나중에 다시 마주칠지도 모릅니다.',
  recoveredSurvivor: '전에 도왔던 생존자가 당신을 알아보고 답례를 건넵니다.',
  vehicle: '버려진 차량에 쓸 만한 부착물이 남아 있을지도 모릅니다.',
  collapse: '잔해 안쪽에 장비가 보입니다. 깊이 들어갈수록 더 크게 다칠 수 있습니다.',
  medkit: '오염된 응급함에 정체를 알 수 없는 주사기 하나가 남아 있습니다.',
};

const credits = (amount: number, name = '보급권 회수') => offer('credits', { kind: 'credits', amount }, name, '보급권 +' + amount + '장');
const noGear = () => unavailable('부착물 확보', '받을 수 있는 호환 부착물 없음');

export function exchangeOffer(bag: MaterialBag, materials: Materials, seed: string) {
  const input = materials.item;
  if (!input) return unavailable('부착물 교환', bag.ownedAttachments.length ? '반납할 부착물 선택' : '반납할 부착물 없음');
  const item = rarityItem(bag, v11Attachment(input).rarity, seed + ':exchange:' + input);
  return item ? { ...attachmentOffer('exchange-' + input, item), itemCost: input } : noGear();
}

const percent = (chance: number) => Number((chance * 100).toFixed(2)) + '%';

function pacedEventOffers(id: EventId, seed: string, bag: MaterialBag, materials: Materials): RunOffer[] | undefined {
  switch (id) {
    case 'survivor': {
      const unlock = { kind: 'unlock', unlock: 'helpedSurvivor' } as const;
      const rounds = materials.rounds;
      const ammoDonation = rounds.length === T.survivor.rounds && afterRounds(bag.ownedAmmo, rounds)
        ? { ...offer('donate', unlock, '특수탄 기부', '선택한 특수탄을 건넵니다.'), roundCost: rounds }
        : unavailable('특수탄 기부', '기부할 특수탄 ' + T.survivor.rounds + '발 선택');
      return [ammoDonation, ...healingItems.map(item => ({
        ...offer('donate-' + item, unlock, itemOffer(item).name + ' 기부', '주사기를 건넵니다.'),
        healingCost: { item, amount: T.survivor.healingItems },
      }))];
    }
    case 'recoveredSurvivor': {
      const item = rarityItem(bag, 'common', seed + ':survivor-gift');
      return [item ? { ...attachmentOffer('gift', item), requireUsableGear: true } : credits(T.survivor.fallbackCredits, '보급권 받기')];
    }
    case 'vehicle': {
      const { common, advanced } = T.vehicleRarity;
      const total = common + advanced;
      return [offer('search', { kind: 'search', target: 'vehicle' }, '차량 수색',
        `일반 부착물 ${percent(common / total)} · 고급 부착물 ${percent(advanced / total)}. 해당 등급에 후보가 없으면 다른 등급을 찾습니다.`)];
    }
    case 'collapse': {
      const { common, advanced } = T.collapse;
      return [
        offer('search-common', { kind: 'search', target: 'common' }, '일반 수색',
          `일반 부착물 ${percent(common.discovery)} · 빈손 ${percent(1 - common.discovery)}`, 0, common.hp),
        offer('search-advanced', { kind: 'search', target: 'advanced' }, '심층 수색',
          `고급 부착물 ${percent(advanced.discovery)} · 빈손 ${percent(1 - advanced.discovery)}. 수색 결과와 별개로 ${percent(advanced.injuryChance)} 확률로 체력을 ${advanced.injuryHp} 더 잃습니다. 사망할 수 있습니다.`, 0, advanced.hp),
      ];
    }
    case 'keepsake': return [itemOffer('map'), credits(T.keepsakeCredits)];
    case 'medkit': return [itemOffer('mysteriousInjector')];
  }
}

export function searchResult(target: 'vehicle' | 'common' | 'advanced', seed: string, bag: MaterialBag) {
  if (target === 'vehicle') {
    const { common, advanced } = T.vehicleRarity;
    const rarity = seededRandom(seed + ':vehicle-rarity')() * (common + advanced) < common ? 'common' : 'advanced';
    const other = rarity === 'common' ? 'advanced' : 'common';
    const item = rarityItem(bag, rarity, seed + ':vehicle-item:' + rarity) ?? rarityItem(bag, other, seed + ':vehicle-item:' + other);
    return { item, injury: 0 };
  }
  const discovered = seededRandom(seed + ':collapse-discovery:' + target)() < T.collapse[target].discovery;
  const deep = T.collapse.advanced;
  const injury = target === 'advanced' && seededRandom(seed + ':collapse-injury')() < deep.injuryChance ? deep.injuryHp : 0;
  return { item: discovered ? rarityItem(bag, target, seed + ':collapse-item:' + target) : undefined, injury };
}

export function eventOffers(id: EventId, seed: string, bag: MaterialBag, materials: Materials, version: Generation): RunOffer[] {
  if (version === 6) {
    const offers = pacedEventOffers(id, seed, bag, materials);
    if (offers) return offers;
  }
  const specialRounds = catalogFor(version);
  const { rounds } = materials;
  switch (id) {
    case 'survivor': case 'merchant': {
      if (rounds.length !== L.tradeRounds) return [unavailable(id === 'survivor' ? '생존자 돕기' : '탄약 맞교환', '반납할 보유 특수탄 2발 선택')];
      const remaining = afterRounds(bag.ownedAmmo, rounds);
      if (!remaining) return [unavailable('탄약 교환', '반납할 보유 특수탄 부족')];
      const key = seed + ':' + rounds.join(',');
      if (id === 'survivor') {
        const item = rarityItem({ ...bag, ownedAmmo: remaining }, 'common', key);
        return [item ? { ...attachmentOffer('donate', item), roundCost: rounds } : noGear()];
      }
      return ammoSample(key, specialRounds.filter(r => !rounds.includes(r)), T.doubleAmmo, version).map(o => ({ ...o, roundCost: rounds }));
    }
    case 'vehicle': case 'collapse': {
      const item = rarityItem(bag, id === 'vehicle' ? 'common' : 'advanced', seed);
      const search = item ? { ...attachmentOffer('search', item), requireUsableGear: true, hpCost: id === 'vehicle' ? L.vehicleSearchHp : L.collapseHp } : noGear();
      return id === 'vehicle' ? [credits(L.foundCredits), search] : [search];
    }
    case 'lab': {
      const family = v11Ammo[specialRounds[Math.floor(seededRandom(seed + ':family-kind')() * specialRounds.length)]! as LegacyRound].family;
      return [...ammoSample(seed + ':family', specialRounds.filter(r => v11Ammo[r as LegacyRound].family === family), T.doubleAmmo, version), credits(L.foundCredits)];
    }
    case 'keepsake': return [itemOffer('map'), ammoSample(seed, specialRounds, T.ammoReward, version)[0]!];
    case 'tuner': return [exchangeOffer(bag, materials, seed)];
    case 'nest': {
      const item = rarityItem(bag, 'advanced', seed);
      return [item ? offer('enter-nest', { kind: 'fight', item }, '소굴 진입',
        '위험 교전 승리 시 ' + v11Attachment(item).name + ' · 보급권 +' + combatCredits(version, true) + '장') : noGear()];
    }
    case 'passage': return [{ ...itemOffer('map'), id: 'secure-passage', ropeCost: 1, extraCredits: T.passageCredits }];
    case 'medkit': return [legacyHealing(), itemOffer('injector')];
    case 'recoveredSurvivor': return [];
    case 'baggage': return [capacity(L.capacityUpgrade), itemOffer('pack', L.baggagePacks)];
    case 'sealed': return [offer('pay-seal', { kind: 'gamble' }, '봉인 해제', `${T.gambleChance * 100}% 특수탄 ${T.doubleAmmo}발 · ${(1 - T.gambleChance) * 100}% 빈 상자`, T.gamblePrice)];
  }
}

export function gambleOffers(seed: string, version: Generation = 5) {
  const specialRounds = catalogFor(version);
  return seededRandom(seed + ':seal')() < T.gambleChance ? ammoSample(seed + ':prize', specialRounds, T.doubleAmmo, version).slice(0, 1) : [];
}
