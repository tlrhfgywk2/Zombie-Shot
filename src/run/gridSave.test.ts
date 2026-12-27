import { expect, it } from 'vitest';
import { playFourStep } from '../simulation/FourEncounterPolicy';
import { startLabEncounter, resolveLabVolley } from '../prototype/labEncounter';
import { zoneDetail, ZONES } from '../prototype/tactics';
import { mutationDescription } from '../prototype/mutations';
import { labTestSetup } from '../prototype/labTestSetup';
import { createOperation, createV25Operation, createV20Operation, createV19Operation, currentEncounter, encounterDeckSeed, enterEncounter } from './campaign';
import { readRun, storageKeys, writeRun } from './save';
import { floorSize } from './content';
import { shopOffers } from './economy';
import { guideMarkup } from './FieldGuide';
import { kit } from './RunScreens';
import { verifyFailure } from './debug/verify';
import gate from './fixtures/v20-meter-gate.json';
import report from './fixtures/v20-meter-report.json';

function memory() {
  const map = new Map<string, string>();
  return { getItem: (key: string) => map.get(key) ?? null, setItem: (key: string, value: string) => map.set(key, value) };
}

it('도감·장비 툴팁·상점 진열은 거리 판본에 맞고 추첨·가격은 동일하다', () => {
  const current = createV25Operation('탄창');
  const prior = createV20Operation('탄창', 'LOCAL', '탄창', 'deck', 'meters');
  const samples = { lightweightMagazine: 3, extendedMagazine: 8, tacticalMagazine: 47, openingExtendedMagazine: 343 };
  for (const [item, roll] of Object.entries(samples)) {
    const next = shopOffers(current.seed, 'encounter-1', roll, current).at(-1)!;
    const old = shopOffers(prior.seed, 'encounter-1', roll, prior).at(-1)!;
    expect(next.effect).toEqual({ kind: 'attachment', item });
    expect(next.effect).toEqual(old.effect);
    expect(next.price).toBe(old.price);
    expect(old.detail).toContain('적 이동');
    if (item === 'openingExtendedMagazine') {
      expect(next.detail).toContain('첫 턴 용량 +2 · 드로우 +2');
      expect(next.detail).not.toContain('기동력');
    } else {
      expect(next.detail).toContain('감염체 기동력');
      expect(next.detail).toContain('성채수 강습 제외');
    }
  }
  for (const run of [current, prior]) {
    run.attachments = { magazine: 'lightweightMagazine' };
    const label = run.distanceRule ? '감염체 기동력 −20% (성채수 강습 제외)' : '적 이동 −20%';
    expect(kit(run)).toContain(label);
    expect(guideMarkup('gear', 'deck', !!run.distanceRule, undefined, false, run.version)).toContain(label);
  }
});

it('새 환경과 변이의 기동력 설명을 이전 저온 효과와 구분한다', () => {
  expect(zoneDetail('cold', true)).toBe('냉각률 +25%p · 감염체 기동력 −10% (강습 포함)');
  expect(zoneDetail('cold', false)).toBe(ZONES.cold.detail);
  expect(zoneDetail('fog', true)).toBe('직접 타격 피해 −2 (최소 1) · 원거리 준비 +1턴');
  expect(mutationDescription('hiveMind', 'current', true).detail).toBe('다른 감염체 사망 시 기동력 +15% 누적');
  expect(mutationDescription('lowTemperature', 'current', true).detail).toBe('감염체 최대 체력 +10% · 턴 종료 냉각량 +25%');
  expect(guideMarkup('gear', 'deck')).toContain('기동력이 높을수록 더 자주, 더 멀리 전진합니다.');
  expect(guideMarkup('gear', 'legacy')).not.toContain('기동력');
});

it('eaec73c에서 기록한 2층 수문 입구와 사망 보고서를 기존 미터 규칙으로 검증한다', () => {
  const storage = memory();
  storage.setItem(storageKeys('deck', 20).save, JSON.stringify(gate));
  const run = readRun(storage, false, 'deck')!;
  expect(run).toEqual(gate);
  expect(floorSize(run.version)).toBe(4);
  expect(run.depth).toBe(8);
  expect(run.distanceRule).toBeUndefined();
  expect(writeRun(run, storage)).toBe(true);
  expect(readRun(storage, true, 'deck')).toEqual(gate);
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
  const death = playFourStep(run);
  expect(death.phase).toBe('death');
  expect(writeRun(death, storage)).toBe(true);
  expect(readRun(storage, true, 'deck')).toEqual(death);
});

it('거리 판본과 초기값을 검증하며 저장한 교전 입구에서 첫 손패와 판정을 재현한다', () => {
  const storage = memory();
  const previous = createV19Operation('8교전');
  writeRun(previous, storage);
  const run = createOperation('v004-0');
  const active = enterEncounter(run, currentEncounter(run).id, 0, 0);
  expect(active.distanceRule).toBe('grid-v1');
  expect(writeRun(active, storage)).toBe(true);
  const restored = readRun(storage, false, 'deck')!;
  expect(restored).toEqual(active);
  expect(readRun(storage, false, 'deck', 19)).toEqual(previous);
  const first = (entry: typeof run) => {
    const encounter = currentEncounter(entry);
    const state = startLabEncounter(encounter.stage, entry.ownedAmmo, undefined, entry.hp, [], 'current', {}, encounterDeckSeed(entry));
    const card = state.deck!.hand[0]!;
    return [...resolveLabVolley(state, [card.round], {}, 'current', { copyIds: [card.id] })];
  };
  expect(first(active)).toEqual(first(restored));
  expect(currentEncounter(restored).stage.enemies[0]!.grid).toEqual({ tile: 7, credit: 0 });
  expect(first(restored).at(-1)!.state.enemies[0]!.grid).toEqual({ tile: 6, credit: 0 });
  const key = storageKeys('deck').save;
  for (const distanceRule of ['grid-v2', undefined, null]) {
    storage.setItem(key, JSON.stringify({ ...active, distanceRule }));
    expect(readRun(storage, true, 'deck')).toBeNull();
  }
  currentEncounter(restored).stage.enemies[0]!.grid!.credit++;
  storage.setItem(key, JSON.stringify(restored));
  expect(readRun(storage, true, 'deck')).toBeNull();
  const lab = startLabEncounter(labTestSetup({ distance: 5.25 }).stage, {});
  expect(lab.enemies[0]!.grid).toBeUndefined();
  expect(lab.enemies[0]!.position.z).toBe(5.25);
});
