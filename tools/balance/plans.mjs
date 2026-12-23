// 첫 네 칸은 완성 조합, 다섯 번째는 확장 시 추가한다. 조합 목표는 별도 실험에만 사용한다.
export const builds = {
  standard: ['standard standard standard standard standard', 'texturedGrip'],
  general: ['standard reinforced follow_up finisher standard', 'extendedBarrel'],
  heavy: ['standard reinforced follow_up copy execution', 'heavyBarrel'],
  multi: ['wounding_round split_round copy follow_up split_round', 'matchBarrel'],
  vulnerable: ['vulnerability pain reinforced follow_up execution', 'laserSight'],
  wound: ['wounding_round serrated_round split_round copy split_round', 'matchBarrel'],
  position: ['reinforced standard split_round copy finisher', 'secondRoundGrip'],
  blast: ['vulnerability highExplosive residual dispersal explosive', 'irFlashlight'],
  hot: ['overheat_round standard standard vent_round reinforced', 'muzzleBrake'],
  retain: ['standard standard reinforced insulate_round standard', 'compensator'],
  spend: ['standard standard overheat_round reinforced vent_round', 'linearCompensator'],
  repeat: ['standard resonance resonance standard standard', 'texturedGrip'],
  mixed: ['standard reinforced mixed finisher execution', 'customGrip'],
  edge: ['reinforced standard finisher reinforced standard', 'lastRoundGrip'],
  support: ['lead_round split_round preserve_round reinforced finisher', 'tacticalGrip'],
  cross: ['serrated_round transmute_round explosive split_round residual', 'tacticalFlashlight'],
  focused: ['pain reinforced follow_up copy split_round', 'focusedFlashlight'],
  inherit: ['reinforced follow_up copy standard execution', 'heavyGrip'],
  adaptive: ['', ''],
};
// 이전 기준 리비전의 조합은 유지하고 현행에서 퇴역한 잔류탄 칸만 표준탄으로 채운다.
export function buildFor(g, id) {
  const [recipe, gear] = builds[id];
  return [Object.hasOwn(g.ammo, 'residual') ? recipe : recipe.replaceAll('residual', 'standard'), gear];
}
export const policies = ['random', 'immediate', 'threat', 'synergy', 'resource', 'adaptive', 'search'];
export const equip = (g, id, gear = {}) => id ? { ...gear, [g.ATTACHMENT_DEFINITIONS[id].slot]: id } : gear;
export function stockOf(rounds) {
  const stock = {};
  for (const r of rounds) if (r !== 'standard') stock[r] = (stock[r] ?? 0) + 1;
  return stock;
}
const pick = (list, rng) => list[Math.floor(list.length * rng())];
const living = s => s.enemies.filter(e => e.hp);
const stockList = stock => Object.keys(stock).filter(r => stock[r]);
const options = stock => ['standard', ...stockList(stock)];

export function magazines(stock, size, budget, rng) {
  const choices = options(stock);
  const all = [];
  // 중복 수량까지 지키며 작은 공간은 부분 장전도 전수 검사한다.
  function enumerate(prefix) {
    for (const r of choices) {
      if (r !== 'standard' && prefix.filter(x => x === r).length >= stock[r]) continue;
      const next = [...prefix, r];
      all.push(next);
      if (next.length < size && all.length <= budget) enumerate(next);
      if (all.length > budget) return;
    }
  }
  enumerate([]);
  if (all.length <= budget) return all;
  const samples = new Map();
  const add = row => samples.set(row.join(','), row);
  add(Array(size).fill('standard'));
  for (let i = 0; i < budget * 4 && samples.size < budget; i++) {
    const left = { ...stock };
    const length = i % 10 === 9 ? 1 + Math.floor(rng() * size) : size;
    const row = [];
    for (let j = 0; j < length; j++) {
      const r = j === 0 && i < choices.length - 1 ? choices[i + 1] : pick(options(left), rng);
      if (r !== 'standard') left[r]--;
      row.push(r);
    }
    add(row);
    if (row.length > 1 && samples.size < budget && i % 2 === 0) add([...row].reverse());
  }
  return [...samples.values()];
}

export function resolve(g, s, gear, magazine, targetId = s.targetId) {
  const frames = [...g.resolveLabVolley(g.selectStartingTarget(s, targetId), magazine, gear)];
  if (!frames.length) throw new Error('불법 탄창 ' + magazine);
  return { frames, end: frames.at(-1).state, magazine, targetId };
}

function score(g, s, end, policy) {
  const removed = end.stats.hpRemoved - s.stats.hpRemoved;
  const spent = g.stockSize(s.remainingAmmo) - g.stockSize(end.finalStock ?? end.remainingAmmo);
  if (policy === 'immediate') return removed - 0.001 * spent;
  const healthScale = 100 / g.RUN_TUNING.hp;
  const danger = living(end).reduce((sum, e) => {
    const threat = g.enemyThreat(e);
    return sum + (threat?.kind === 'contact' ? 40 + e.hp * .52 : threat ? threat.damage * healthScale * .6 : 0)
      + Math.max(0, 4 - Math.hypot(e.position.x, e.position.z)) * 4;
  }, 0);
  const survival = (end.phase === 'defeat' ? -10000 : end.phase === 'victory' ? 500 : 0)
    - 3 * (s.playerHp - end.playerHp) * healthScale - danger + 7 * (end.stats.kills - s.stats.kills);
  if (policy === 'threat') return survival + removed;
  const future = end.weaponHeat * .36 + (end.weaponCharge ?? 0) + (end.bank ?? 0) + living(end).reduce((n, e) =>
    n + Math.min(e.hp, e.wound * 3 + e.explosionStack * 1.4 + (e.vulnerable?.percent ?? 0) * .45), 0);
  const scarcity = policy === 'resource' ? 6 : policy === 'synergy' ? 0 : 2;
  return survival + removed + future * (policy === 'synergy' ? 1.4 : 1) - spent * scarcity;
}

export function choose(g, s, gear, policy, rng) {
  const size = g.getMagazineCapacity(gear, undefined, 'p220', s.enemies[0]?.era ?? 'current', s.turns);
  const targets = living(s).map(e => e.id);
  if (policy === 'random') {
    const left = { ...s.remainingAmmo };
    const row = Array.from({ length: size }, () => {
      const r = pick(options(left), rng);
      if (r !== 'standard') left[r]--;
      return r;
    });
    return resolve(g, s, gear, row, pick(targets, rng));
  }
  const deep = policy === 'search';
  const plans = magazines(s.remainingAmmo, size, deep ? 46 : 14, rng);
  const ranked = [];
  const consider = (row, id) => {
    const attempt = resolve(g, s, gear, row, id);
    ranked.push({ attempt, value: score(g, s, attempt.end, policy) });
  };
  for (const id of targets) for (const row of plans) consider(row, id);
  const sort = () => ranked.sort((a, b) => b.value - a.value);
  sort();
  if (deep) {
    // 상위 두 조합의 모든 두 칸 교환을 추가한다. 화면에 공개된 예고와 현 재고만 쓴다.
    for (const { attempt: { magazine, targetId } } of ranked.slice(0, 2)) {
      for (let i = 0; i < magazine.length; i++) for (let j = 0; j < i; j++) {
        if (magazine[i] === magazine[j]) continue;
        const swap = [...magazine];
        [swap[i], swap[j]] = [swap[j], swap[i]];
        consider(swap, targetId);
      }
    }
    sort();
  }
  return ranked[0].attempt;
}

// 이미 본 전장의 입구에서 현재 보유 조합을 재평가한다. 미래 조우·상점은 조회하지 않는다.
export function appraisal(g, run, gear, owned, policy, seed) {
  const stage = g.currentEncounter(run).stage;
  const era = g.runEra?.(run) ?? 'current';
  const s = g.startLabEncounter(stage, owned, undefined, run.maxHp, g.currentEncounter(run).appliedMutationIds, era, gear);
  const size = g.getMagazineCapacity(gear, undefined, 'p220', era, s.turns);
  const rows = magazines(owned, size, 12, g.seededRandom(seed));
  const scores = rows.map(row => {
    const { end } = resolve(g, s, gear, row);
    return score(g, s, end, policy === 'immediate' ? policy : 'synergy');
  }).sort((a,b) => b - a);
  return scores[0] * .7 + scores[Math.floor(scores.length / 2)] * .3;
}
