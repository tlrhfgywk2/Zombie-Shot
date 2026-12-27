import { magazineMovementPercent } from '../prototype/attachmentEffects';
import { hearingPair } from '../prototype/descentBoss';
import { MONSTERS } from '../prototype/labArena';
import { act, initialEnemies } from '../prototype/labMonsters';
import { ZONES } from '../prototype/tactics';
import { combatLoadout, runEra, isD, remainingPerks, type RunState } from './campaign';
import { routeOptions, type RunEncounter } from './content';
import { dLabel, dPosition, D } from './dPlan';
import { dTuning } from './dTuning';
import { operationAt } from './operation';

export function dPrize(run: RunState, kind: RunEncounter['kind']) {
  const p = operationAt(D, run.depth, run.seed);
  const route = p.routes.find(r => r.kind === kind)!;
  if (route.manual) {
    if (!remainingPerks(run).length) return '획득 가능한 특성 없음';
    const tips: Record<number,string> = {3:'성채수전 미적용', 7:'개조 후 상점', 10:'이후 가시·날갯짓', 14:'이후 공격탄 수 주의'};
    const caution = !run.credits && run.hp === 1 ? ' · 치료비 부족' : '';
    return `교범 예약 · ${String(run.depth + 1).padStart(2,'0')}교전 승리 후 사용 · ${tips[run.depth]}${caution}`;
  }
  const reward = `보급권 +${route.credits}장`;
  if (route.modify) return reward + ' · 완전 회복' + (run.manual ? ' · 교범 사용' : '') + ' · 실탄 개조';
  return reward + (route.round ? ' · 특수탄 3종 중 1발' : '');
}

// 실제 행동을 초기 대형의 사본에 적용한다. 공격하지 않은 경우의 첫 피격 시점을 알려 준다.
function firstThreat(run: RunState, e: RunEncounter) {
  const formation = initialEnemies(e.stage.enemies, true, [], runEra(run));
  const speed = magazineMovementPercent(combatLoadout(run), runEra(run));
  for (const enemy of formation) { enemy.rules = D; enemy.zone = e.zone; }
  for (let turn = 1; turn <= 30; turn++) {
    for (const enemy of formation) {
      const { threat } = act(e.stage.arena, formation, enemy, true, speed);
      if (threat) return `방치 시 ${turn}턴 · ${MONSTERS[enemy.archetype].name} 피해 ${threat.damage}`;
    }
    if (e.zone === 'toxic' && turn % 5 === 0) return `${turn}턴 · 독성 피해 1`;
  }
  return '';
}

export function dThreat(run: RunState, e: RunEncounter) {
  const p = dPosition(e.depth!);
  if (p.depth === 18) {
    const loadout = combatLoadout(run);
    const caps = [1, 3, 5, 7].map(turn => hearingPair(turn, loadout).limit).join('→');
    return `청음수 · 두 턴씩 공격탄 ${caps}발 허용 · 초과 시 강타 2 · 8턴부터 짝수 턴 한도 이내도 피해 1 · 빈 탄창 대기 가능`;
  }
  const advice: Record<number, string> = {
    4: '체력 절반부터 원거리 충격파',
    5: '같은 턴 세 번째 직접 타격부터 피해 ×1.5',
    6: '비상체는 공중 ×0.5 · 착지 ×1.5',
    8: '전원 처치 · 비상체 3턴 공중, 4턴 착지',
    9: '인분 살포 시 다음 드로우 −2',
    10: '흡혈 준비 후 실제 피해 18로 차단',
    11: `직접 3타 후 만개 ×1.5 · 개방 중 피해 ${dTuning.interrupt}로 3턴마다 오는 관통 차단`,
    12: '가시 하나당 직접 1타로 제거',
    13: '선풍체가 3턴마다 뒤의 적을 당김',
    15: '전원 처치 · 가시 제거 후 3턴 당김 주의',
    16: '공격탄으로 탄창을 채우면 생존한 감응체가 반격',
    17: '감응체 반격과 가시 발사에 주의',
  };
  return [advice[p.depth], firstThreat(run, e)].filter(Boolean).join(' · ');
}

export function recoveryHint(run: RunState) {
  const milestone = dPosition(run.depth).milestone;
  return milestone ? `완전 회복까지 ${milestone + 1 - run.depth}전` : '';
}

export function nextBrief(run: RunState) {
  if (!isD(run) || run.depth >= 19) return '';
  const d = run.depth + 1;
  const routes = routeOptions(run.seed, d, [], 'grid-v1', run.version);
  const next = routes[0]!;
  const zone = next.zone && ZONES[next.zone].name;
  const hint = run.depth === 17 ? dThreat(run, next) + ' · 승리 시 3장 지급 후 마지막 상점 1회'
    : run.depth === 18 ? '문지기 · 이후 부착물 교체만 가능'
    : routes.length > 1 ? (next.kind === 'normal' ? '일반 / 위험 선택' : '위험 / 이상 선택')
    : next.stage.enemies.map(e => MONSTERS[e.archetype].name).join(' + ');
  return `<div class="d-brief"><b>다음 · ${dLabel(d)}${zone ? ' · ' + zone : ''}</b><span>${hint}</span></div>`;
}
