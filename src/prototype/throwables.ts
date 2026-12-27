import type { LabEncounter } from './labEncounter';
import type { LabEnemy } from './labMonsters';

export const THROWABLES = {
  flash: { name: '섬광탄', radius: 0, summary: '1기 · 다음 행동 취소' },
  sticky: { name: '점착 수류탄', radius: 1, summary: '±1칸 · 2턴 기동력 절반' },
  pressure: { name: '폭압 수류탄', radius: 1, summary: '±1칸 · 후퇴 2칸' },
  frag: { name: '파편 수류탄', radius: 2, summary: '±2칸 · 폭발 피해 18' },
  decoy: { name: '디코이', radius: 1, summary: '±1칸 · 턴 종료 후 일반 접근 유인' },
} as const;
export type ThrowableKind = keyof typeof THROWABLES;
export type Throwable = { id: string; kind: ThrowableKind };
export type ThrowAim = { itemId: string; center?: number; targetId?: string };
export type Decoy = { center: number; order: number };
export const MAX_TILE = 16;

export function validInventory(items: readonly (Throwable | null)[]) {
  if (!Array.isArray(items) || items.length !== 2) return false;
  const ids = new Set<string>();
  for (const item of items) {
    if (item === null) continue;
    if (!item || typeof item.id !== 'string' || !item.id || ids.has(item.id) || !Object.hasOwn(THROWABLES, item.kind)) return false;
    ids.add(item.id);
  }
  return true;
}

export function controlImmune(enemy: LabEnemy) {
  return !!enemy.part || enemy.archetype === 'colossus' || enemy.archetype === 'bloomLord' || enemy.archetype === 'listener';
}

const present = (e: LabEnemy) => e.hp > 0 && !!e.grid && !e.revivalPending && !e.awaitingPlanning;
export function movable(enemy: LabEnemy) {
  return present(enemy) && !controlImmune(enemy) && enemy.archetype !== 'cocoon' && enemy.flight !== 'airborne';
}

export function throwBand(kind: ThrowableKind, center: number) {
  const radius = THROWABLES[kind].radius;
  return { min: Math.max(0, center - radius), max: Math.min(MAX_TILE, center + radius) };
}

// 확정 전과 실제 투척에서 같은 유효성 판정을 거친다. 디코이의 targets는 현재 범위일 뿐 행동 대체 명단이 아니다.
export function throwTargets(state: LabEncounter, aim: ThrowAim) {
  const fail = (reason: string) => ({ valid: false, reason, targets: [] as LabEnemy[] });
  if (state.phase !== 'planning' || !state.throwables || !aim) return fail('투척 불가');
  const item = state.throwables.find(slot => slot && slot.id === aim.itemId);
  if (!item) return fail('소지품 없음');
  const eligible = state.enemies.filter(present);
  if (item.kind === 'flash') {
    const enemy = eligible.find(e => e.id === aim.targetId);
    if (!enemy || aim.center !== undefined) return fail('표적을 선택하세요');
    if (controlImmune(enemy)) return fail('제어 면역');
    if (enemy.flash) return fail('이미 섬광 적용 중');
    return { valid: true, reason: '', targets: [enemy] };
  }
  const center = aim.center;
  if (center === undefined || !Number.isSafeInteger(center) || center < 0 || center > MAX_TILE || aim.targetId !== undefined) {
    return fail('투척할 칸을 선택하세요');
  }
  const { min, max } = throwBand(item.kind, center);
  const inBand = eligible.filter(e => e.grid!.tile >= min && e.grid!.tile <= max);
  const targets = inBand.filter(e => {
    if (item.kind === 'frag') return true;
    if (controlImmune(e)) return false;
    if (item.kind === 'pressure') return movable(e) && e.grid!.tile < MAX_TILE;
    if (item.kind === 'sticky') return e.archetype !== 'cocoon' && e.archetype !== 'artillery';
    return true;
  });
  if (item.kind === 'decoy') {
    if (!eligible.some(e => !controlImmune(e))) return fail('일반 감염체 없음');
  } else if (!targets.length) {
    if (!inBand.length) return fail('범위 내 대상 없음');
    if (inBand.every(controlImmune)) return fail('제어 면역');
    return fail(item.kind === 'pressure' ? '후퇴 불가' : '둔화 불가');
  }
  return { valid: true, reason: '', targets };
}

// 사격 직전의 기준점과 후보를 잠근다. 기폭·사망 처리 뒤 후보가 사라져도 다른 적으로 바꾸지 않는다.
export function lureTarget(enemies: readonly LabEnemy[], tile: number) {
  return enemies.filter(e => movable(e) && e.grid!.tile > tile)
    .sort((a, b) => a.grid!.tile - b.grid!.tile || a.order - b.order || a.id.localeCompare(b.id))[0];
}

export function displace(enemy: LabEnemy, tile: number) {
  const from = enemy.grid!.tile;
  const to = Math.min(MAX_TILE, Math.max(0, tile));
  enemy.grid = { ...enemy.grid!, tile: to };
  return { id: enemy.id, from, to };
}
