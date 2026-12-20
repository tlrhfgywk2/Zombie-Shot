import { describe, expect, it } from 'vitest';
import { createRun, currentEncounter, enterEncounter, type RunState } from './campaign';
import { generateFloor } from './content';
import { readRun } from './save';
import fixture from './fixtures/v17-residual.json';
import floor from './fixtures/v18-floor-one.json';

describe('충격 잔량·상처 개편 저장 경계', () => {
  const read = (value: unknown) => readRun({ getItem: () => JSON.stringify(value) }, true);

  it('기존 v19 진입 저장을 복원하고 충격 열 보정 경계와 독립적으로 새 경계를 기록한다', () => {
    const fresh = createRun('이전 저장 경계');
    const active = enterEncounter(fresh, currentEncounter(fresh).id, 0, fresh.revision);
    expect(active.carryoverWoundRuleSince).toBe(0);
    const prior = { ...active };
    delete prior.carryoverWoundRuleSince;
    delete prior.manualShockRuleSince;
    delete prior.encounterShockSince;
    const restored = read(prior);
    expect(restored).toEqual({ ...prior, carryoverWoundRuleSince: prior.revision, manualShockRuleSince: prior.revision, encounterShockSince: prior.revision });
    expect(restored?.shockRuleSince).toBe(0);
    expect(read(restored)).toEqual(restored);
    expect(read({ ...prior, carryoverWoundRuleSince: -1 })).toBeNull();
    expect(read({ ...prior, carryoverWoundRuleSince: prior.revision + 1 })).toBeNull();
  });

  it('기존 v17 단일 정산 저장의 결과·보유량·진열을 보존한다', () => {
    const prior = fixture.shop;
    expect(read(prior)).toEqual({ ...prior, shockRuleSince: prior.revision });
  });

  it('한도 개편 이전에 기록한 첫 정산으로 v19 경계가 없는 저장의 원장을 검증한다', () => {
    // 첫 조우는 v18과 v19의 한도·보상 규칙이 같다. 이미 저장된 첫 정산만 사용한다.
    const fresh = createRun(floor.seed, floor.buildId, floor.instanceId);
    const active = enterEncounter(fresh, currentEncounter(fresh).id, 0, fresh.revision);
    const action = floor.log[1] as RunState['log'][number];
    if (action.type !== 'fight') throw new Error('첫 교전 정산 누락');
    active.schedule = generateFloor(active.seed, 1, 1, Infinity);
    active.schedule[0]!.appliedMutationIds = [];
    delete active.arsenalSince;
    delete active.recoverySince;
    delete active.firstAidVisit;
    const prior: RunState = { ...active, revision: 2, phase: 'results', hp: action.result.hp,
      credits: action.settlement.totalCredits, encounters: 1, progression: { ...active.progression!, reward: action.reward! },
      log: [...active.log, action] };
    delete prior.carryoverWoundRuleSince;
    delete prior.manualShockRuleSince;
    delete prior.encounterShockSince;
    const restored = read(prior);
    expect(restored).toEqual({ ...prior, schedule: [{ ...fresh.schedule[0], appliedMutationIds: [] }, ...fresh.schedule.slice(1)], arsenalSince: 2, recoverySince: 2, firstAidVisit: null, carryoverWoundRuleSince: 2, manualShockRuleSince: 2, encounterShockSince: 2 });
    expect(read(restored)).toEqual(restored);
  });
});
