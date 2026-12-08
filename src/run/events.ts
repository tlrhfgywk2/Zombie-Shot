import { ATTACHMENT_DEFINITIONS } from '../data/attachmentDefinitions';
import { seededRandom } from '../exploration/ExplorationRun';
import { ammo } from '../prototype/rules';
import { RUN_TUNING as T, type EventId } from './content';
import { afterRounds, ammoSample, attachmentOffer, capacity, healing, itemOffer, offer, rarityItem, unavailable,
  type MaterialBag, type Materials, type RunOffer } from './economy';

import { catalogFor, type Generation } from './ammoGeneration';
const credits = () => offer('credits', { kind: 'credits', amount: T.foundCredits }, '보급권 회수', '보급권 +' + T.foundCredits + '장');
const noGear = () => unavailable('부착물 확보', '받을 수 있는 호환 부착물 없음');

export function exchangeOffer(bag: MaterialBag, materials: Materials, seed: string) {
  const input = materials.item;
  if (!input) return unavailable('부착물 교환', bag.ownedAttachments.length ? '반납할 부착물 선택' : '반납할 부착물 없음');
  const item = rarityItem(bag, ATTACHMENT_DEFINITIONS[input].rarity, seed + ':exchange:' + input);
  return item ? { ...attachmentOffer('exchange-' + input, item), itemCost: input } : noGear();
}

export function eventOffers(id: EventId, seed: string, bag: MaterialBag, materials: Materials, version: Generation = 5): RunOffer[] {
  const specialRounds = catalogFor(version);
  const { rounds } = materials;
  switch (id) {
    case 'survivor': case 'merchant': {
      if (rounds.length !== T.tradeRounds) return [unavailable(id === 'survivor' ? '생존자 돕기' : '탄약 맞교환', '반납할 보유 특수탄 2발 선택')];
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
      const search = item ? { ...attachmentOffer('search', item), requireUsableGear: true, hpCost: id === 'vehicle' ? T.searchHp : T.cacheHp } : noGear();
      return id === 'vehicle' ? [credits(), search] : [search];
    }
    case 'lab': {
      const family = ammo[specialRounds[Math.floor(seededRandom(seed + ':family-kind')() * specialRounds.length)]!].family;
      return [...ammoSample(seed + ':family', specialRounds.filter(r => ammo[r].family === family), T.doubleAmmo, version), credits()];
    }
    case 'keepsake': return [itemOffer('map'), ammoSample(seed, specialRounds, T.ammoReward, version)[0]!];
    case 'tuner': return [exchangeOffer(bag, materials, seed)];
    case 'nest': {
      const item = rarityItem(bag, 'advanced', seed);
      return [item ? offer('enter-nest', { kind: 'fight', item }, '소굴 진입',
        '위험 교전 승리 시 ' + ATTACHMENT_DEFINITIONS[item].name + ' · 보급권 +' + T.dangerCredits + '장') : noGear()];
    }
    case 'passage': return [{ ...itemOffer('map'), id: 'secure-passage', ropeCost: 1, extraCredits: T.passageCredits }];
    case 'medkit': return [healing(), itemOffer('injector')];
    case 'baggage': return [capacity(), itemOffer('pack', T.baggagePacks)];
    case 'sealed': return [offer('pay-seal', { kind: 'gamble' }, '봉인 해제', `${T.gambleChance * 100}% 특수탄 ${T.doubleAmmo}발 · ${(1 - T.gambleChance) * 100}% 빈 상자`, T.gamblePrice)];
  }
}

export function gambleOffers(seed: string, version: Generation = 5) {
  const specialRounds = catalogFor(version);
  return seededRandom(seed + ':seal')() < T.gambleChance ? ammoSample(seed + ':prize', specialRounds, T.doubleAmmo, version).slice(0, 1) : [];
}
