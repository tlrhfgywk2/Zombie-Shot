import { ammo, dischargeEligible, isRound, isSupport } from '../prototype/ammoCatalog';
import { bossIntents, heartbeat } from '../prototype/finalBoss';
import type { LabEncounter } from '../prototype/labEncounter';
import type { PhysicalRound } from '../prototype/tactics';
import type { VolleyInput } from '../run/campaign';

export type BossStrategy = 'focus' | 'interrupt' | 'order' | 'full' | 'partial' | 'adaptive';

// 손패와 공개된 예고만 쓴다. 실전 자동 장전이나 조준에는 연결하지 않는다.
export function bossVolley(state: LabEncounter, strategy: BossStrategy): VolleyInput {
  const b = state.boss!;
  const { turn, capacity } = b;
  const living = state.enemies.filter(e => e.hp > 0);
  const upcoming = bossIntents(state);
  const arm = upcoming.find(i => !i.cancelled && (i.actor === 'hammer' || i.actor === 'claw'));
  const targetId = b.id === 'warden' ? strategy === 'interrupt' && arm ? arm.actor : 'body'
    : living.find(e => e.id === 'tongue')?.id ?? living[0]!.id;
  const hand = [...state.deck!.hand].filter(c => isRound(c.round));
  const partial = strategy === 'partial' || (strategy === 'adaptive' &&
    (upcoming.some(i => i.turn === turn && i.strike !== 'crush') || living.length === 1 && living[0]!.hp < 300));
  const n = Math.min(capacity - Number(partial), hand.length);
  const score = (c: PhysicalRound) => {
    const r = c.round;
    if (!isRound(r)) return 0;
    if (r === 'split_round') return 24;
    if (r === 'serrated_round' || r === 'wounding_round') return 23;
    if (r === 'vulnerability') return 4;
    if (r === 'insulate_round' || r === 'overheat_round') return state.weaponHeat < 45 ? 17 : 1;
    if (r === 'highExplosive') return 18;
    if (r === 'finisher') return 19;
    if (r === 'pain') return 17;
    return ammo[r].base + (c.mod === 'rapid' ? 5 : 0);
  };
  const order = (c: PhysicalRound) => isSupport(c.round) ? -2 : c.round === 'vulnerability' ? -1
    : c.round === 'serrated_round' || c.round === 'wounding_round' ? 0 : score(c);
  const placed = hand.sort((a, b) => score(b) - score(a)).slice(0, n).sort((a,b) => order(a) - order(b));
  let strong = placed.length - 1;
  if (strategy === 'order' && n === capacity) {
    const beat = heartbeat(turn, capacity);
    strong = beat.strong - 1;
    // 두 칸을 먼저 고정한다. 약 칸을 뒤로 옮겨도 강 칸이 밀리지 않는다.
    const weakest = placed.shift()!;
    const strongest = placed.pop()!;
    for (let i = 0; i < n; i++) {
      if (i === strong) placed.splice(i, 0, strongest);
      if (i === beat.weak - 1) placed.splice(i, 0, weakest);
    }
  }
  const magazine = placed.map(c => c.round);
  const dischargeIndex = dischargeEligible(magazine, strong) ? strong : magazine.findIndex((_, i) => dischargeEligible(magazine, i));
  return { targetId, turn: state.turns, copyIds: placed.map(c => c.id), magazine,
    ...(state.weaponCharge && dischargeIndex >= 0 ? { dischargeIndex } : {}) };
}
