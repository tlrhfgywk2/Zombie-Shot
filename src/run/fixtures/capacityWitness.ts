import oldWitness from './v18-floor-one.json';
import { acknowledgeResults, advanceRun, createRun, enterEncounter, expandCapacity, finishFight, rerollShop,
  takeOffer, type RunState } from '../campaign';
import { generateFloor } from '../content';
import { readRun } from '../save';

/** v18의 실제 입력으로 수동 방출 도입 직전 v19 한도 확장 원장을 구성한다. */
export function capacityWitness(purchaseBeforeBoss = false) {
  const baseline = readRun({ getItem: () => JSON.stringify(oldWitness) }, true);
  if (!baseline) throw new Error('v18 검증 원장 복구 실패');
  let run = createRun(baseline.seed, baseline.buildId, baseline.instanceId);
  run.schedule = generateFloor(run.seed, 1, 1, Infinity);
  delete run.encounterShockSince;
  delete run.arsenalSince;
  delete run.recoverySince;
  delete run.firstAidVisit;
  let firstShop: RunState | undefined;
  let preBossShop: RunState | undefined;
  let bossEntry: RunState | undefined;
  let bossActive: RunState | undefined;
  for (const action of baseline.log) {
    if (run.phase === 'shop' && run.depth === 1 && !firstShop) firstShop = run;
    if (run.phase === 'shop' && run.depth === 7 && action.type === 'advance') {
      preBossShop = run;
      if (purchaseBeforeBoss) run = expandCapacity(run, run.revision);
    }
    if (run.depth === 8 && run.phase === 'entry') bossEntry = run;
    if (run.depth === 8 && run.phase === 'combat') bossActive = run;
    const previous = run;
    const revision = run.revision;
    switch (action.type) {
      case 'enter': run = enterEncounter(run, action.encounterId, action.count, revision); break;
      case 'fight': {
        // 기록된 표적과 턴 수는 당시의 거리 기폭·자동 방출로 확정됐다.
        const historical = { ...run, manualShockRuleSince: revision + 1 };
        const settled = finishFight(historical, action.encounterId, action.volleys, revision);
        if (settled === historical) throw new Error('기존 교전 정산 실패');
        run = settled;
        break;
      }
      case 'acknowledgeResults': run = acknowledgeResults(run, revision); break;
      case 'claimReward': case 'take': case 'duplicate':
        run = takeOffer(run, action.offerId, revision, action.discarded); break;
      case 'skipReward': case 'advance': run = advanceRun(run, revision); break;
      case 'reroll': run = rerollShop(run, revision); break;
      default: throw new Error('검증 원장에 예상하지 않은 행동이 있습니다.');
    }
    if (run === previous) throw new Error('검증 원장 진행 실패: ' + action.type);
  }
  if (!firstShop || !preBossShop || !bossEntry || !bossActive || run.phase !== 'results') throw new Error('보스 검증 누락');
  const resume = (saved: RunState) => readRun({ getItem: () => JSON.stringify(saved) }, true)!;
  return { firstShop: resume(firstShop), preBossShop: resume(preBossShop), bossEntry: resume(bossEntry),
    bossActive: resume(bossActive), result: resume(run) };
}
