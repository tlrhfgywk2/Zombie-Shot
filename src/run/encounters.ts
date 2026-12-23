import { FORM_TUNING as F, isNewEnemy } from '../prototype/metamorphosis';
import { DEFAULT_ARENA, type Archetype, type EnemySetup } from '../prototype/labArena';
import type { StagePreset } from '../prototype/labPresets';

type Spawn = [type: Archetype, hp: number, x: number, z: number, overrides?: EnemySetup['overrides']];
function encounter(id: string, name: string, purpose: string, ...spawns: Spawn[]): StagePreset {
  const enemies = spawns.map(([archetype, hp, x, z, overrides], i): EnemySetup => ({
    id: 'e' + (i + 1), order: i + 1, archetype, hp, position: { x, z }, ...(overrides ? { overrides } : {}),
  }));
  return { version: 1, id, name, purpose, arena: { ...DEFAULT_ARENA }, seed: 0, enemies };
}
export const singles = [
  encounter('service-door', '정비 통로', '잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.', ['remnant', 82, 0, 5]),
  encounter('springwell', '승강기 구덩이', '도약 준비를 보고 다음 탄창의 화력을 정하세요.', ['pouncer', 83, 0, 6]),
];
export const introductions = [
  encounter('tank', '배수조', '파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.', ['burstSac', 52, -1, 5], ['remnant', 68, 1, 5]),
  encounter('platform', '검문 승강장', '포격체가 조준하는 동안 화력을 모으세요.', ['artillery', 115, 0, 8, { preparation: 1 }]),
  encounter('ramp', '차량 경사로', '충각수가 준비하는 동안 연속 탄창을 시험하세요.', ['rambeast', 145, 0, 6]),
];
export const middle = [
  encounter('wires', '끊어진 전선로', '두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.', ['pouncer', 78, -1, 5], ['remnant', 98, 1, 6]),
  encounter('drums', '연료 집적소', '파열낭을 중심으로 모인 적에게 폭발을 연결하세요.', ['burstSac', 55, 0, 5], ['remnant', 90, -1.5, 5.6], ['remnant', 84, 1.5, 5.5]),
  encounter('canal', '유출 수로', '도약과 포격 중 먼저 끊을 행동을 고르세요.', ['pouncer', 80, -2, 5], ['artillery', 112, 2.3, 8, { preparation: 2 }]),
  encounter('nursery', '부화실', '두 번 맞으면 개화합니다. 같은 턴의 세 번째 타격부터 피해가 50% 증가합니다.', ['bloomer', F.bloomerHp, 0, 7]),
  encounter('axle', '폐차 차고', '충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.', ['rambeast', 137, 0, 4.5], ['remnant', 70, 2.2, 5.5]),
];
export const late = [
  encounter('vault', '격납고 입구', '밀집한 파열낭을 이용해 충각수를 노리세요.', ['burstSac', 61, 0, 4.4], ['rambeast', 180, -1.8, 5], ['pouncer', 92, 1.5, 5]),
  encounter('silo', '분리 저장고', '멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.', ['artillery', 141, -3, 8], ['pouncer', 102, 2, 5.3], ['remnant', 60, 0, 5]),
  encounter('brood', '수문 배양실', '파열낭이 다가오는 동안 고치체가 3턴 뒤 변태합니다.', ['burstSac', 56, -1.8, 5.5], ['cocoon', F.cocoonHp, 0, 5.3]),
  encounter('junction', '방폭 격벽', '양쪽의 충각수가 번갈아 압박합니다.', ['rambeast', 166, -1.2, 4.4], ['rambeast', 152, 1.2, 7]),
];
export const danger = [
  encounter('nest', '위험 구역 · 산란장', '포격을 견디며 3턴 안에 고치체를 처치하거나 성체를 상대하세요.', ['artillery', 139, -1.7, 7], ['cocoon', F.cocoonHp, 0.7, 6.5]),
  encounter('furnace', '위험 구역 · 소각로', '세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.', ['burstSac', 63, 0, 4], ['rambeast', 168, -1.8, 4.6], ['pouncer', 109, 1.6, 4.5], ['remnant', 66, 0, 6]),
  encounter('bunker', '위험 구역 · 참호', '도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.', ['rambeast', 169, -1, 6.4], ['artillery', 145, 3.3, 6], ['pouncer', 111, 0.8, 5.6]),
];
export const crossfire = encounter('relay-crossfire', '중계기 통로', '가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.',
  ['remnant', 74, 0, 2.1], ['artillery', 62, 3, 7.2, { preparation: 1 }], ['pouncer', 108, -2, 7]);
export const cluster = encounter('valve-cluster', '밸브 제어실', '도약수와 포격체가 파열낭 주변에 모여 있습니다.',
  ['burstSac', 53, 0, 5.8], ['artillery', 125, -1.5, 6.8, { preparation: 1 }],
  ['remnant', 94, 1.3, 6.2], ['pouncer', 100, 0.3, 8.1]);
export const boss = encounter('extraction-gate', '탈출 수문 · 성채수', '성채수 체력 50%부터 원거리 충격파를 준비합니다.',
  ['colossus', 460, 0, 8], ['burstSac', 68, -2.2, 8], ['artillery', 112, 2.4, 8.5]);

export const escorts = [...middle, crossfire, ...late, cluster].flatMap(s => s.enemies)
  .filter(e => !isNewEnemy(e.archetype) && e.archetype !== 'broodmother');
export const RUN_ENCOUNTERS = [...singles, ...introductions, ...middle, crossfire, ...late, cluster, ...danger, boss];

// v22까지의 원장은 전장 설명·원본 좌표·체력까지 그대로 대조한다.
const previous = [
  encounter('nursery', '부화실', '무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.', ['broodmother', 202, 0, 7]),
  encounter('brood', '수문 배양실', '무덤어미와 파열낭이 함께 있는 전장입니다.', ['burstSac', 56, -1.8, 5.5], ['broodmother', 239, 0, 5.3]),
  encounter('nest', '위험 구역 · 산란장', '포격을 차단하거나 무덤어미부터 제거할 수 있습니다.', ['artillery', 139, -1.7, 7], ['broodmother', 249, 0.7, 6.5]),
];
export function historicalStage(stage: StagePreset) {
  return previous.find(legacy => legacy.id === stage.id) ?? stage;
}
