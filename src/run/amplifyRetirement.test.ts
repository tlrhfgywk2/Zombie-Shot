import { expect, it } from 'vitest';
import { ammo, isRound, isRoundForEra, isSupport, knownAmmo, lockMagazine, magazineResolution } from '../prototype/rules';
import { SupportEffects } from '../prototype/supportEffects';
import { startDeck } from '../prototype/ammoDeck';
import { BUILDS } from '../prototype/labPresets';
import { validateSetup } from '../prototype/labStorage';
import { labTestSetup } from '../prototype/labTestSetup';
import { canReserve, restoreStock } from '../prototype/labStock';
import { compatible, modIds } from '../prototype/tactics';
import { playFourStep } from '../simulation/FourEncounterPolicy';
import { currentRounds, roundsForEra, usableSupport } from './ammoGeneration';
import { ammoReward, rewardPool } from './ammoRewards';
import { synergyScores } from './ammoSynergy';
import { createV24Operation, currentEncounter, encounterDeckSeed, rerollShop, runEra, takeOffer } from './campaign';
import { ammoOptions, isCurrentOffer, shopOffers } from './economy';
import { guideMarkup } from './FieldGuide';
import { readPlayableRun, readRun, storageKeys, writeRun } from './save';
import fixture from './fixtures/v23-amplify.json';

const retired = 'amplify_round';
it('v24는 21종의 공격탄과 4종의 지원탄만 허용하며 모든 장전·거래 입력을 검사한다', () => {
  const run = createV24Operation('탄종');
  const entries = ['standard', ...roundsForEra('current', run.version)];
  expect(Object.keys(ammo)).toHaveLength(27);
  expect(entries).toHaveLength(25);
  expect(entries.filter(isRound).filter(isSupport)).toEqual(['lead_round', 'overheat_round', 'insulate_round', 'preserve_round']);
  expect(roundsForEra('current', run.version)).toEqual(roundsForEra('v23').filter(r => r !== retired));
  expect(new Set(entries)).toEqual(new Set(['standard', ...currentRounds.filter(r => !['stop', 'lure'].includes(r))]));
  for (const id of Object.keys(knownAmmo)) {
    expect(isRound(id)).toBe(Object.hasOwn(ammo, id));
    expect(isRoundForEra(id, runEra(run))).toBe(Object.hasOwn(ammo, id));
  }
  const ownedAmmo = { amplify_round: 1 };
  expect(usableSupport(retired, { serrated_round: 1 })).toBe(false);
  expect(modIds.some(mod => compatible(mod, retired))).toBe(false);
  expect(lockMagazine([retired], 1)).toBeNull();
  expect(canReserve(ownedAmmo, [retired])).toBe(false);
  expect(() => restoreStock(ownedAmmo)).toThrow();
  expect(() => new SupportEffects(0).activate(retired, 0, 0)).toThrow();
  expect(() => magazineResolution([retired], {})).toThrow();
  const seed = encounterDeckSeed(run)!;
  expect(() => startDeck(ownedAmmo, { ...seed, copies: undefined })).toThrow();
  expect(() => startDeck({}, { ...seed, copies: [{ id: 0, round: retired }] })).toThrow();
  expect(BUILDS.every(b => !b.ownedAmmo[retired] && !b.magazine.includes(retired))).toBe(true);
  expect(validateSetup(labTestSetup({ ownedAmmo, magazine: [retired, 'standard', 'standard', 'standard'] }))).toBe(false);
  expect(guideMarkup('ammo', 'deck')).not.toMatch(/amplify_round|증폭탄/);
  const bag = { ...run, copies: undefined, ownedAmmo, phase: 'shop' as const };
  expect(ammoOptions(bag)).toEqual([]);
  const offer = ammoOptions(bag, 'v23')[0]!;
  expect(isCurrentOffer(offer)).toBe(false);
  const forged = { ...bag, offers: [offer], credits: 10 };
  expect(takeOffer(forged, offer.id, forged.revision)).toBe(forged);
  expect(readRun({ getItem: () => JSON.stringify({ ...run, ownedAmmo }) }, true, 'deck')).toBeNull();
});

it('남은 탄종의 가중치와 순서를 보존하고 상점·재추첨·위험 보상은 세 종류씩 채운다', () => {
  const bag = createV24Operation('검증');
  for (const id of roundsForEra('current', bag.version)) {
    const owned = { ...bag, ownedAmmo: { [id]: 1 } };
    const old = rewardPool(owned, 'v23').filter(o => o.round !== retired);
    expect(rewardPool(owned)).toEqual(old);
    expect(synergyScores(owned).has(retired)).toBe(false);
  }
  const encounter = { ...currentEncounter(bag), kind: 'danger' as const };
  const seen = [new Set(), new Set(), new Set()];
  for (let i = 0; i < 200; ++i) {
    const seed = '보급-' + i;
    const shop = (roll: number) => shopOffers(seed, encounter.id, roll, bag).flatMap(o => o.effect.kind === 'ammo' ? [o.effect.round] : []);
    [shop(0), shop(1), ammoReward(seed, encounter, bag)].forEach((rounds, n) => {
      expect(rounds).toHaveLength(3);
      expect(new Set(rounds).size).toBe(3);
      rounds.forEach(r => seen[n]!.add(r));
    });
  }
  for (const pool of seen) expect(pool).toEqual(new Set(roundsForEra('current', bag.version)));
});

it('75dd238에서 구매한 실탄과 진열을 그대로 복구하고 재추첨 뒤에도 v24와 별도 키로 이어간다', () => {
  const priorKey = storageKeys('deck', 23).save;
  const data = new Map([[priorKey, JSON.stringify(fixture)]]);
  const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
  const prior = readPlayableRun(storage, false, 'deck')!;
  expect(prior).toEqual({ ...fixture, wingbeatSince: fixture.revision });
  expect(prior.ownedAmmo[retired]).toBe(1);
  expect(prior.copies!.at(-1)!.round).toBe(retired);
  const next = rerollShop(prior, prior.revision);
  expect(next.offers.map(o => o.name)).toEqual(['방열탄', '확산탄', '동조탄', '중량 그립']);
  expect(writeRun(next, storage)).toBe(true);
  const bytes = data.get(priorKey);
  let run = createV24Operation(prior.seed);
  for (let i = 0; i < 3; ++i) run = playFourStep(run);
  expect(run).toMatchObject({ phase: 'shop', version: 24 });
  run = rerollShop(run, run.revision);
  expect(writeRun(run, storage)).toBe(true);
  expect(readRun(storage, false, 'deck')).toEqual(run);
  expect(readRun(storage, false, 'deck', 23)).toEqual(next);
  expect(data.get(priorKey)).toBe(bytes);
});
