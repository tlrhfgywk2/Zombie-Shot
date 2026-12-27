import { dVersion } from '../dPlan';
import { D, D_DEPTH, SIX_VERSION, SIX, SIX_DEPTH } from '../operation';
import { ELEVEN, FINAL_DEPTH } from '../eleven';
import { getMagazineCapacity } from '../../combat/AttachmentLoadout';
import { BASE_STANDARDS, PREVIOUS_STANDARDS, matchesHand } from '../../prototype/ammoDeck';
import { quickExchange, resolveLabVolley, selectStartingTarget, startLabEncounter } from '../../prototype/labEncounter';
import { replayFight, createV27Operation, createV26Operation, createV25Operation, createV24Operation, createV23Operation, createV22Operation, createV21Operation, createV20Operation, isFiniteRun, mutationLimit, combatLoadout, createV19Operation, createOperation, createRun, currentEncounter, encounterDeckSeed, historicalGrants, finishFight, runEra } from '../campaign';
import { isRoundForEra } from '../../prototype/ammoCatalog';
import { countRounds } from '../../prototype/ammoDeck';
import { compatible, perkIds } from '../../prototype/tactics';
import { elevenVersion, fourVersion, FOUR_GENERATION, RUN_VERSION, routeOptions, floorAt, generateFloor, isFloorVersion, mutationOrder, positionAt, branchLabel, RUN_GENERATION } from '../content';
import { boundaries, observedTurn, SCHEMA, type Report } from './report';

function check(path: string, actual: unknown, recorded: unknown) {
  if (actual === recorded) return;
  if (actual && recorded && typeof actual === 'object' && typeof recorded === 'object') {
    if (Array.isArray(actual) === Array.isArray(recorded)) {
      for (const key of new Set([...Object.keys(actual), ...Object.keys(recorded)])) {
        check(path + '.' + key, Reflect.get(actual, key), Reflect.get(recorded, key));
      }
      return;
    }
  }
  if (recorded === undefined) throw Error(path + ' 기록 누락');
  throw Error(`${path} 불일치 · 재생 ${JSON.stringify(actual)} / 기록 ${JSON.stringify(recorded)}`);
}

/** 입구 스냅샷을 기준으로 사망 교전 하나를 재생한다. 그 이전 거래의 진위는 판정하지 않는다. */
export function verifyFailure(report: Report) {
  if (report?.schema !== SCHEMA || report.generation !== (dVersion(report.version) ? D : report.version === SIX_VERSION ? SIX : elevenVersion(report.version) ? ELEVEN : report.version === 20 ? FOUR_GENERATION : RUN_GENERATION) || !isFloorVersion(report.version)
    || !['deck', 'legacy'].includes(report.ammoMode) || typeof report.seed !== 'string') throw Error('지원하지 않는 작전 또는 보고서 판본');
  const a = report.attempts?.at(-1);
  if (!a?.entry || a.status !== 'death') throw Error('사망 교전 입구 기록 누락');
  const e = a.entry;
  if (!a.turns?.length || a.turns[0]!.number !== 1) throw Error('사망 교전 1턴 누락 · 기록 한도 또는 중간 활성화를 확인하세요.');
  if (!e.encounter?.appliedMutationIds || !e.boundaries || !Number.isSafeInteger(e.credits) || !Number.isSafeInteger(e.hp)) {
    throw Error('진입 변이·잔액·체력 또는 규칙 경계 누락');
  }
  if (report.distanceRule !== undefined && (!fourVersion(report.version) || report.distanceRule !== 'grid-v1')) throw Error('지원하지 않는 거리 규칙');
  if ((report.version >= SIX_VERSION || elevenVersion(report.version)) && (report.distanceRule !== 'grid-v1' || !Number.isSafeInteger(e.depth) ||
      e.depth < 1 || e.depth > (dVersion(report.version) ? D_DEPTH : report.version === SIX_VERSION ? SIX_DEPTH : FINAL_DEPTH) || e.catalysts !== undefined)) throw Error(dVersion(report.version) ? '심부 탐사 규칙 오류' : report.version === SIX_VERSION ? '6층 작전 규칙 오류' : '11층 작전 규칙 오류');
  const run = report.version === RUN_VERSION ? createOperation(report.seed, report.build, report.runId, 'deck', e.experiments, e.sampler)
    : report.version === 27 ? createV27Operation(report.seed, report.build, report.runId, 'deck', e.experiments)
    : report.version === 26 ? createV26Operation(report.seed, report.build, report.runId)
    : report.version === 25 ? createV25Operation(report.seed, report.build, report.runId)
    : report.version === 24 ? createV24Operation(report.seed, report.build, report.runId)
    : report.version === 23 ? createV23Operation(report.seed, report.build, report.runId)
    : report.version === 22 ? createV22Operation(report.seed, report.build, report.runId)
    : report.version === 21 ? createV21Operation(report.seed, report.build, report.runId)
    : report.version === 20 ? createV20Operation(report.seed, report.build, report.runId, 'deck', report.distanceRule ?? 'meters')
    : report.ammoMode === 'deck' ? createV19Operation(report.seed, report.build, report.runId)
    : createRun(report.seed, report.build, report.runId, RUN_GENERATION, report.version);
  const era = runEra(run);
  check('부착물 추첨', run.sampler, e.sampler);
  check('판본', run.version, report.version);
  check('체력 상한', run.maxHp, e.maxHp);
  check('층', floorAt(e.depth, report.version), e.floor);
  check('조우 순서', positionAt(e.depth, report.version), e.slot);
  check('규칙 경계', report.balance, e.boundaries);
  const { revision, depth, hp, credits, ownedAmmo, attachments, attachmentLevels, capacity, catalysts } = e;
  if (run.generation === D) check('심부 탐사 규칙', boundaries(run), e.boundaries);
  if (run.version >= 25) {
    run.f2WoundSince = e.boundaries.f2WoundSince;
    run.shockChargeSince = e.boundaries.shockChargeSince;
    if (e.resumedTurns !== undefined) {
      if ((!e.encounter.finalBoss && run.generation !== D) || !Number.isSafeInteger(e.resumedTurns) || e.resumedTurns < 1 ||
          e.resumedTurns >= revision || e.resumedTurns >= a.turns.length) throw Error('재개 턴 오류');
    }
  }
  if (run.version >= 23) run.wingbeatSince = e.boundaries.wingbeatSince;
  if (isFiniteRun(run)) check('작전 규칙 경계', boundaries(run), e.boundaries);
  const rules = boundaries(e.boundaries);
  if (rules.recoverySince === undefined || !Number.isSafeInteger(revision) || revision < 1 ||
    Object.values(rules).some(value => value !== undefined && (!Number.isSafeInteger(value) || value < 0 || value > revision))) {
    throw Error('정산 또는 전투 규칙 경계 누락·범위 오류');
  }
  // 보고서는 재개 이전 탄창도 첫 턴부터 재생한다. 교전 입구와 보고서 기록 시작 리비전을 구분한다.
  const entryRevision = revision - (run.version >= 25 ? e.resumedTurns ?? 0 : 0);
  Object.assign(run, rules, { revision: entryRevision, depth, hp, credits, ownedAmmo, attachments, attachmentLevels, capacity, catalysts,
    phase: 'combat', encounters: depth - 1, schedule: fourVersion(run.version) ? [] : generateFloor(report.seed, e.floor, rules.setbackFromDepth ?? Infinity) });
  if (fourVersion(run.version)) {
    if (report.ammoMode !== 'deck' || !e.copies || !e.branches || !e.perks || e.branches.length !== e.slot ||
      new Set(e.copies.map(c => c.id)).size !== e.copies.length ||
      e.copies.some(c => !Number.isSafeInteger(c.id) || c.id < 0 || !isRoundForEra(c.round, era) || (c.mod && !compatible(c.mod, c.round, era))) ||
      new Set(e.perks).size !== e.perks.length || e.perks.some(p => !perkIds.includes(p))) throw Error('실탄·특성 기록 오류');
    const { standard, ...counts } = countRounds(e.copies);
    check('탄약', counts, ownedAmmo);
    check('표준탄', standard ?? 0, e.standard);
    if (run.version >= 27) {
      if (!e.throwables) throw Error('투척물 기록 누락');
      run.throwables = e.throwables;
    }
    run.copies = e.copies;
    run.perks = e.perks;
    for (const [i, branch] of e.branches.entries()) {
      const options = routeOptions(run.seed, depth - e.slot + i + 1, run.schedule, run.distanceRule ?? 'meters', run.version);
      const selected = options.find(o => (o.branch ?? 0) === branch);
      if (!selected) throw Error('선택 경로 오류');
      run.schedule.push(selected);
    }
  }
  if (run.ammoMode === 'deck') {
    if (rules.arsenalSince === undefined) check('이전 표준탄', PREVIOUS_STANDARDS, e.standard);
    if (e.standard === null || !Number.isSafeInteger(e.standard) || e.standard < 0 || e.standard > BASE_STANDARDS) throw Error('표준탄 수량 오류');
    run.standardCount = e.standard;
  } else check('무제한 표준탄', null, e.standard);
  const encounter = currentEncounter(run);
  if (!encounter || !Array.isArray(e.encounter.appliedMutationIds)) throw Error('조우 또는 적용 변이 기록 누락');
  const count = e.encounter.appliedMutationIds.length;
  if (isFiniteRun(run) ? count !== mutationLimit(run) : count > (catalysts ?? 0)) throw Error('진입 변이 수 불일치');
  encounter.appliedMutationIds = mutationOrder(run.seed, encounter).slice(0, count);
  check('진입 배치', encounter, e.encounter);
  const loadout = combatLoadout(run);
  check('장비', loadout, e.loadout);
  // v19~23에서 이미 내보낸 보고서의 판본명은 current였다. 재생 규칙은 작전 버전으로 고정한다.
  check('전투 규칙', era === 'v23' && e.era === 'current' ? 'current' : era, e.era);
  let state = startLabEncounter(encounter.stage, ownedAmmo, undefined, hp, encounter.appliedMutationIds, era, loadout, encounterDeckSeed(run));
  const choices = a.turns.map(t => t.input);
  if (run.throwables) {
    let index = 0;
    const replay = replayFight(run, encounter.id, choices, entryRevision, era, (start, input, frames) => {
      check(++index + '번째 행동', observedTurn(start, input, frames, input.cells ?? input.magazine.map((_, i) => i)), a.turns[index - 1]);
    });
    if (!replay) throw Error('교전 행동 기록 오류');
    state = replay.state;
  } else for (const [i, turn] of a.turns.entries()) {
    const path = (i + 1) + '턴';
    if (!turn?.complete || !turn.input || !Array.isArray(turn.cells) || !Array.isArray(turn.incoming)) throw Error(path + ' 입력 또는 결과 누락');
    check(path + ' 순서', i + 1, turn.number);
    if (turn.input.exchangeId !== undefined) {
      const next = quickExchange(state, turn.input.exchangeId);
      if (next === state) throw Error(path + ' 빠른 손 입력 오류');
      state = next;
    }
    check(path + ' 손패', state.deck?.hand ?? null, turn.hand);
    const { targetId, magazine, copyIds, dischargeIndex } = turn.input;
    const start = selectStartingTarget(state, targetId);
    if (start === state) throw Error(path + ' 표적 불일치');
    const capacity = getMagazineCapacity(loadout, undefined, 'p220', era, state.turns);
    if (!Array.isArray(magazine) || magazine.length !== turn.cells.length || turn.cells.some((c, j) =>
      !Number.isSafeInteger(c) || c < 0 || c >= capacity || (j > 0 && c <= turn.cells[j - 1]!))) throw Error(path + ' 탄창 칸 불일치');
    if (start.deck && (turn.input.turn !== start.turns || !matchesHand(start.deck, magazine, copyIds))) throw Error(path + ' 복사본 또는 턴 불일치');
    if (turn.input.cells) check(path + ' 발사 위치', turn.input.cells, turn.cells);
    const frames = [...resolveLabVolley(start, magazine, loadout, era, { dischargeIndex, copyIds, cells: turn.input.cells, forceCool: turn.input.forceCool,
      ...(turn.input.formChoice && { formChoice: turn.input.formChoice }),
      legacyDoublingShock: revision < (rules.encounterShockSince ?? Infinity),
      legacyVulnerability: revision < (rules.vulnerabilityStackingSince ?? Infinity),
      legacyPreserve: rules.retentionSince === undefined, legacyGrants: historicalGrants(run) })];
    if (!frames.length) throw Error(path + ' 탄창 또는 방출 불일치');
    const replay = observedTurn(start, turn.input, frames, turn.cells);
    check(path, replay, turn);
    state = frames.at(-1)!.state;
  }
  check('첫 표적', choices[0]!.targetId, a.firstTarget);
  if (state.phase !== 'defeat') throw Error('사망 턴 누락 또는 결과 불일치');
  const fatal = a.turns.at(-1)!.incoming.at(-1);
  if (!fatal || fatal.after !== 0) throw Error('마지막 피해 누락');
  check('사망 원인', fatal, a.fatal);
  const settled = finishFight(run, encounter.id, choices, entryRevision);
  const fight = settled.log.at(-1);
  if (fight?.type !== 'fight' || settled.phase !== 'death') throw Error('사망 정산 실패');
  check('교전 피해', fight.result.damageTaken, a.loss);
  check('교전 결과', fight.result, a.result);
  check('보급 정산', fight.settlement, a.settlement);
  check('체력', settled.hp, report.hp);
  check('보급권', settled.credits, report.credits);
  const last = report.actions?.at(-1);
  if (last?.action.type !== 'fight') throw Error('최종 정산 기록 누락');
  const checkpoints = report.actions.filter(r => r.depth === depth && r.action.type === 'volley' && r.action.atRevision >= revision);
  for (const [i, { action }] of checkpoints.entries()) {
    if (action.type !== 'volley' || (!encounter.finalBoss && run.generation !== D) || action.atRevision !== revision + i || action.encounterId !== encounter.id) throw Error('턴 저장 오류');
    // 재개 시 이전 턴도 재생하므로, 마지막 사격 직전의 연속된 입력과 대조한다.
    check('저장된 턴', choices[choices.length - 1 - checkpoints.length + i], action.input);
  }
  if (report.version >= SIX_VERSION) {
    check('교전 식별자', encounter.id, last.action.encounterId);
    check('교전 종류', encounter.kind, last.action.kind);
    check('정산 직전 리비전', revision + checkpoints.length, last.action.atRevision);
    check('마지막 위치', depth, last.depth);
    check('마지막 상태', settled.phase, last.phase);
  }
  check('최종 리비전', revision + checkpoints.length + 1, report.revision);
  check('최종 체력 변화', settled.hp - hp, last.hpDelta);
  check('최종 보급권 변화', settled.credits - credits, last.creditDelta);
  check('최종 체력', settled.hp, last.hp);
  check('최종 보급권', settled.credits, last.credits);
  check('최종 정산', fight.settlement, last.action.settlement);
  check('최종 결과', fight.result, last.action.result);
  if (!report.totals) throw Error('누적 체력·보급권 누락');
  check('체력 합계', report.initialHp - report.totals.lost + report.totals.healed + report.totals.otherHp, report.hp);
  check('보급권 합계', report.initialCredits + report.totals.credits, report.credits);
  return `사망 교전 일치 · ${branchLabel(e.depth, report.version, encounter.branch)} ${encounter.stage.name} · ${fatal.turn}턴 ${fatal.enemyId} · 체력 ${fatal.before} → 0 · 보급권 ${settled.credits}장`;
}
