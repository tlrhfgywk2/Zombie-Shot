import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { AttachmentEffects, type Activation } from './attachmentEffects';
import type { Round } from './ammoCatalog';
import { PARTS, partSetup, type FinalBoss, type Part } from './finalParts';
import type { LabEncounter } from './labEncounter';
import { createLabEnemy, type LabEnemy, type LabEvent } from './labMonsters';

export const ARMS = {
  claw: { turns: [2, 5, 8], threshold: 65, power: 2 },
  hammer: { turns: [4, 8], threshold: 90, power: 3 },
};
export const GATE = [7, 9, 11];
export const strikes = {
  claw: '갈퀴 휘두르기', hammer: '망치 내려찍기', gate: '폐문',
  spear: '혈창', reverse: '혈류 역전', contract: '심실 수축',
  acid: '위액 분사', sweep: '갈고리 휩쓸기', scream: '심연의 비명', crush: '압착',
};
export type Strike = keyof typeof strikes;
type Arm = keyof typeof ARMS;
const arms: Arm[] = ['claw', 'hammer'];
export type CartridgeResult = { cell: number; round: Round; copyId: number; target: Part; removed: number };
export type Finisher = { round: Round; copyId: number; method: 'shot' | 'instant' | 'delayed' };
export type Wave = Finisher & { method: 'instant' | 'delayed'; power: number; target: Part };
export type FixedHit = { type: 'resonance' | 'heartbreak'; target: Part; power: number; removed: number; method?: Wave['method'] };

export interface BossState {
  id: FinalBoss;
  turn: number;
  capacity: number;
  interrupted: Record<Arm, number>;
  successes: number;
  exposed: boolean;
  records: CartridgeResult[];
  beat?: ReturnType<typeof evaluateBeat>;
  pending?: Wave;
  generated?: Wave;
  finish?: Finisher;
}
export function startBoss(id: FinalBoss, capacity: number): BossState {
  return { id, capacity, turn: 1, interrupted: { claw: 0, hammer: 0 }, successes: 0, exposed: false, records: [] };
}
export const activeWindow = (arm: Arm, turn: number) => ARMS[arm].turns.find(n => n === turn || n === turn + 1);
export const alive = (state: LabEncounter, id: Part) => state.enemies.find(e => e.id === id && e.hp > 0);

export function bossPhase(state: LabEncounter) {
  const { id, turn, exposed } = state.boss!;
  if (id === 'warden') return turn < 6 ? '수문' : '폐문';
  if (id === 'origin') return turn < 4 ? '각성' : turn < 8 ? '역류' : '심실 수축';
  return exposed ? '심연의 눈' : alive(state, 'sac') && alive(state, 'tongue') ? '포식' : '붕괴';
}

// 전투 중에는 현재 턴의 용량과 칸 번호를 고정한다. 비워 둔 칸도 한 칸이다.
export function heartbeat(turn: number, capacity: number) {
  const outer = turn >= 8;
  const first = outer || [2, 4, 7].includes(turn);
  const a = first ? 1 : 2;
  const b = first && !outer ? capacity - 1 : capacity;
  const reverse = [4, 6, 8, 10].includes(turn);
  const strike: Strike = outer ? 'contract' : turn < 4 ? 'spear' : 'reverse';
  return { weak: reverse ? b : a, strong: reverse ? a : b, gap: outer ? 20 : turn < 4 ? 1 : 10,
    execute: outer ? turn : turn < 4 ? 3 : turn < 6 ? 5 : 7, strike, base: outer ? 2 : 3 };
}

export function evaluateBeat(turn: number, capacity: number, successes: number, damage: readonly (number | undefined)[]) {
  const marks = heartbeat(turn, capacity);
  const weak = damage[marks.weak - 1];
  const strong = damage[marks.strong - 1];
  const missing = weak === undefined || strong === undefined;
  const shortfall = missing ? undefined : Math.max(0, marks.gap - (strong - weak));
  const success = shortfall === 0;
  return { ...marks, missing, shortfall, success, rupture: success ? capacity === 3 ? 130 : 100 : 0,
    incoming: Math.max(0, marks.base - successes - Number(success)) };
}

export function planBoss(state: LabEncounter, capacity: number) {
  const b = state.boss!;
  b.turn = state.turns + 1;
  b.capacity = capacity;
  b.records = [];
  delete b.beat;
  delete b.generated;
  const move = (id: Part, tile: number) => {
    const e = alive(state, id);
    if (e) e.position.z = e.grid!.tile = tile;
  };
  if (b.id === 'warden') for (const arm of arms) {
    const strike = activeWindow(arm, b.turn);
    if (strike === b.turn + 1) b.interrupted[arm] = 0;
    move(arm, strike ? 5 : PARTS[arm].tile);
  }
  if (b.id === 'abyss') {
    move('sac', b.turn % 2 ? 6 : 7);
    move('tongue', b.turn % 2 ? 9 : 8);
  }
}

// 탄·반향 한 건의 사망과 전이가 모두 끝난 뒤에만 핵을 대형에 넣는다.
function expose(state: LabEncounter) {
  const b = state.boss!;
  if (b.id !== 'abyss' || b.exposed || alive(state, 'sac') || alive(state, 'tongue')) return;
  b.exposed = true;
  const core = createLabEnemy(partSetup('core', 3), true, [], 'initial', state.enemies[0]?.era);
  core.rules = state.rules;
  core.part = 'core';
  state.enemies.push(core);
  state.targetId = core.id;
}

// 약실(칸 없음)과 파편(실탄 없음)도 실제 부위 손실·파괴를 처리한다. 정규탄만 박동과 메아리에 기록한다.
export type BossImpact = CartridgeResult | Omit<CartridgeResult, 'cell'>;
export function afterCartridge(state: LabEncounter, before: readonly number[], record: BossImpact | undefined,
  events: LabEvent[], loadout: LoadoutSnapshot, activations: Activation[], echo = false) {
  const b = state.boss!;
  if (!echo && record && 'cell' in record) b.records.push(record);
  if (b.id === 'warden') {
    const body = alive(state, 'body');
    for (const arm of arms) {
      const index = state.enemies.findIndex(e => e.id === arm);
      const lost = before[index]! - state.enemies[index]!.hp;
      if (activeWindow(arm, b.turn)) b.interrupted[arm] += lost;
      if (body && events.some(e => e.type === 'death' && e.enemyId === arm)) {
        body.vulnerable = new AttachmentEffects(loadout, body.era).vulnerability(body.vulnerable, 3, activations);
        if (state.targetId === arm) state.targetId = body.id;
      }
    }
  }
  expose(state);
  const objective = b.id === 'warden' ? 'body' : b.id === 'origin' ? 'hearts' : 'core';
  if (events.some(e => e.type === 'death' && e.enemyId === objective)) {
    if (record) b.finish = { round: record.round, copyId: record.copyId, method: 'shot' };
    return true;
  }
  return false;
}

export function resonance(state: LabEncounter, committed: number): Wave | undefined {
  const { capacity, records } = state.boss!;
  const last = records.at(-1);
  if (!last?.removed || !committed) return;
  const left = alive(state, 'sac');
  const right = alive(state, 'tongue');
  const target = left && right ? last.target === 'sac' ? 'tongue' : 'sac' : left ? 'sac' : right ? 'tongue' : 'core';
  return { target, round: last.round, copyId: last.copyId, power: last.removed + (capacity === 3 ? 100 : 80),
    method: committed === capacity ? 'delayed' : 'instant' };
}

// 고정 피해는 일반 타격·처치 효과에 재진입하지 않는다. 초과분은 다른 부위로 넘기지 않는다.
export function applyFixed(state: LabEncounter, hit: Wave | { target: 'hearts'; power: number }): FixedHit {
  const target = alive(state, hit.target)!;
  const removed = Math.min(hit.power, target.hp);
  target.hp -= removed;
  const type = 'method' in hit ? 'resonance' : 'heartbreak';
  const { stats, boss } = state;
  stats.hpRemoved += removed;
  stats.damage[type] = (stats.damage[type] ?? 0) + removed;
  stats.hits++;
  if (!target.hp) {
    target.settledLife = target.life;
    stats.kills++;
    if ('method' in hit && hit.target === 'core') {
      boss!.finish = { round: hit.round, copyId: hit.copyId, method: hit.method };
    } else if (hit.target === 'hearts') {
      const last = boss!.records.at(-1)!;
      boss!.finish = { round: last.round, copyId: last.copyId, method: 'shot' };
    }
    expose(state);
  }
  return { type, target: hit.target, power: hit.power, removed, ...('method' in hit && { method: hit.method }) };
}

export function afterVolley(state: LabEncounter, committed: number) {
  const b = state.boss!;
  if (b.finish) return;
  if (b.id === 'origin') {
    const damage: number[] = [];
    for (const r of b.records) damage[r.cell] = r.removed;
    b.beat = evaluateBeat(b.turn, b.capacity, b.successes, damage);
    if (b.beat.success) {
      b.successes++;
      return applyFixed(state, { target: 'hearts', power: b.beat.rupture });
    }
  }
  if (b.id === 'abyss') {
    const wave = resonance(state, committed);
    if (!wave) return;
    b.generated = wave;
    if (wave.method === 'instant') return applyFixed(state, wave);
    b.pending = wave;
  }
}

export interface BossIntent { actor: Part; strike: Strike; turn: number; power: number; cancelled: boolean }
export function bossIntents(state: LabEncounter): BossIntent[] {
  const b = state.boss!;
  const { turn } = b;
  if (b.finish) return [];
  const intents: BossIntent[] = [];
  function add(actor: Part, strike: Strike, when: number | undefined, power: number, cancelled = false) {
    if (when !== undefined) intents.push({ actor, strike, turn: when, power: cancelled ? 0 : power, cancelled });
  }
  if (b.id === 'warden') {
    for (const arm of arms) if (alive(state, arm)) {
      add(arm, arm, activeWindow(arm, turn), ARMS[arm].power, b.interrupted[arm] >= ARMS[arm].threshold);
    }
    add('body', 'gate', GATE.find(n => n >= turn), 2);
  } else if (b.id === 'origin') {
    const { strike, execute, base } = heartbeat(turn, b.capacity);
    add('hearts', strike, execute, Math.max(0, base - b.successes));
  } else {
    if (alive(state, 'sac')) add('sac', 'acid', [3,5,7,9,11].find(n => turn <= n && n <= turn + 1), 1);
    if (alive(state, 'tongue')) add('tongue', 'sweep', [4,7,10].find(n => turn <= n && n <= turn + 2), 2);
    const scream = [6,9].find(n => turn <= n && n <= turn + 1);
    add('core', 'scream', scream, 2, scream === turn && b.generated?.method === 'instant' && b.generated.power >= 120);
    if (turn >= 6) add('core', 'crush', Math.max(7, turn), 1);
  }
  return intents;
}

export function threatensPart(state: LabEncounter, enemy: LabEnemy) {
  return bossIntents(state).some(i => i.actor === enemy.id && i.turn === state.boss!.turn && i.power);
}
