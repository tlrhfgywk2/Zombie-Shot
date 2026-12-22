import { expect, it } from 'vitest';
import { seededRandom } from '../exploration/ExplorationRun';
import { createOperation, encounterDeckSeed, enterEncounter, mutationLimit } from '../run/campaign';
import { routeOptions, positionAt } from '../run/content';
import { ELEVEN, floorMutations } from '../run/eleven';
import { escorts } from '../run/encounters';
import { shuffle } from '../run/random';
import { earnedCredit } from './combatGrid';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';
import { act, beginPlanning, forecastActions, settleDeaths, type LabEnemy } from './labMonsters';
import { reinforce } from './reinforcements';
import { resolveDamage } from './shotImpact';

function encounter(depth = 44, seed = 'v004-0', branch = 0) {
  const run = createOperation(seed);
  run.depth = depth;
  const entry = routeOptions(seed, depth, [], 'grid-v1', run.version)[branch]!;
  run.schedule[positionAt(depth, run.version)-1] = entry;
  const active = enterEncounter(run,entry.id,mutationLimit(run),run.revision);
  const deck = { ...encounterDeckSeed(active)!, copies: Array.from({ length: 12 }, (_,id) => ({ id, round: 'reinforced' as const })) };
  return startLabEncounter(entry.stage,{},undefined,5,floorMutations(seed,depth),'current',{},deck);
}
const shoot = (state: LabEncounter, n = 1) => [...resolveLabVolley(state,Array(n).fill('reinforced'),{},'current',{copyIds: state.deck!.hand.slice(0,n).map(c => c.id)})];
const turn = (state: LabEncounter) => shoot(state).at(-1)!.state;
const weaken = (enemy: LabEnemy) => Object.assign(enemy,{ hp: 1, shield: 0 });

it('단독 성채수 사망 때 부활 자리를 보존하고 호위는 2턴 종료 뒤부터 등장한다', () => {
  const s = encounter(12,'작전-61');
  const boss = weaken(s.enemies[0]!);
  boss.hiveStacks = 2;
  s.turns = 1;
  const snapshot = structuredClone(s);
  const frames = shoot(s,4);
  expect(frames).toEqual(shoot(s,4));
  expect(s).toEqual(snapshot);
  const first = frames[0]!.state;
  expect(first.enemies[0]).toMatchObject({ hp: 0, revivalPending: true });
  expect(selectStartingTarget(first,boss.id)).toBe(first);
  const after = frames.at(-1)!.state;
  expect(after).toMatchObject({ phase: 'planning', turns: 2, targetId: boss.id, stats: { kills: 1, cartridges: 1, waves: 1 } });
  expect(after.enemies[0]).toMatchObject({ id: boss.id, order: 1, grid: boss.grid, position: boss.position,
    hp: 1, shield: 0, life: 2, hiveStacks: 2, bossPhase: 2, revivalSpent: true });
  expect(after.enemies.slice(1)).toHaveLength(2);
  for (const escort of after.enemies.slice(1)) expect(escort).toMatchObject({ origin: 'escort', aiStep: 0, hiveStacks: 0, mutations: s.mutations });
  const victory = shoot(after,3).at(-1)!.state;
  expect(victory).toMatchObject({ phase: 'victory', targetId: '', stats: { kills: 2, cartridges: 2, waves: 1 } });
  expect(victory.enemies).toHaveLength(1);
});

it('열 변이가 함께 있을 때 분열·부활·증원을 각각 한 번만 세고 미리보기는 상태를 바꾸지 않는다', () => {
  const s = encounter();
  expect(s.enemies[0]).toMatchObject({ hp: 974, maxHp: 974, shield: 8, bossPhase: 1 });
  s.turns = 1;
  const boss = weaken(s.enemies[0]!);
  const next = turn(s);
  expect(next.stats).toMatchObject({ waves: 1, summons: 3, kills: 1 });
  expect(next.enemies[0]).toMatchObject({ hp: 1, shield: 0, bossPhase: 2, splitSpent: true, revivalSpent: true });
  const child = next.enemies[1]!;
  expect(child).toMatchObject({ origin: 'division', grid: { tile: boss.grid!.tile, credit: 0 }, maxHp: 30, shield: 8, mutations: s.mutations });
  expect(earnedCredit(child,'move',100)).toBe(7475);
  const copy = structuredClone(next);
  const forecast = () => forecastActions(next.arena,next.enemies,100,5,false,next.divisionQueue);
  expect(forecast()).toEqual(forecast());
  expect(next).toEqual(copy);
  const frames = shoot(next,4);
  expect(frames.some(f => f.kind === 'approach')).toBe(false);
  expect(frames.at(-1)!.state).toMatchObject({ phase: 'victory', divisionQueue: [], stats: { kills: 2, waves: 1, cartridges: 2 } });
  expect(encounter().enemies[0]).toMatchObject({ hp: 974, life: 1, hiveStacks: 0, splitSpent: false, revivalSpent: false });
});

it('공생으로 함께 죽은 파열낭은 패배가 먼저며 생존 시 부하 부활·분열 대기를 제거한다', () => {
  for (const hp of [1,2]) {
    const s = encounter();
    s.turns = 2;
    reinforce(s,[]);
    s.turns = 4;
    s.playerHp = hp;
    const boss = weaken(s.enemies[0]!);
    boss.revivalSpent = boss.splitSpent = true;
    const sac = weaken(s.enemies[1]!);
    sac.archetype = 'burstSac';
    sac.position = { ...boss.position };
    sac.grid!.tile = 2;
    s.divisionQueue.push({ ...boss, id: '대기' });
    const frames = shoot(s,4);
    const shot = frames[0]!;
    expect(shot.kind === 'shot' && shot.shot.hits[0]!.shared?.assigned).toBe(4);
    expect(shot.state.enemies[1]).toMatchObject({ hp: 0, revivalPending: true, splitSpent: false });
    expect(shot.state.enemies[2]!.hiveStacks).toBe(2);
    expect(frames.some(f => f.kind === 'approach')).toBe(false);
    const end = frames.at(-1)!.state;
    expect(end.stats).toMatchObject({ waves: 1, kills: 2, cartridges: 1 });
    if (hp === 1) expect(end).toMatchObject({ phase: 'defeat', deathCause: 'rupture', playerHp: 0 });
    else {
      expect(end).toMatchObject({ phase: 'victory', playerHp: 1, divisionQueue: [] });
      expect(end.enemies.map(e => e.id)).toEqual([boss.id]);
    }
  }
});

it('증원은 원본 호위의 체력만 사용하며 4칸을 넘어도 두 기씩 들어오고 재분열하지 않는다', () => {
  const s = encounter();
  const boss = s.enemies[0]!;
  for (let t = 1; t <= 32; t++) {
    s.turns = t;
    reinforce(s,[]);
    const waves = Math.floor((t+1)/3);
    expect(s.enemies).toHaveLength(1+waves*2);
    expect(s.stats.waves ?? 0).toBe(waves);
    if (t % 3 !== 2) continue;
    const pair = shuffle(escorts,seededRandom(s.deck!.key + ':wave:' + waves));
    s.enemies.slice(-2).forEach((e,i) => {
      expect(e).toMatchObject({ mutations: s.mutations, origin: 'escort', rules: ELEVEN, shield: 8,
        hp: Math.round(pair[i]!.hp * 2.5), hiveStacks: 0, revivalSpent: false });
      expect(e.grid).toBeDefined();
    });
  }
  const escort = s.enemies[1]!;
  for (let life = 1; life <= 2; life++) {
    escort.hp = 0;
    settleDeaths(s);
    settleDeaths(s);
    beginPlanning(s);
    expect(boss.hiveStacks).toBe(life);
    expect(escort.hp).toBe(2-life);
    expect(s.divisionQueue).toHaveLength(0);
  }
  expect(s.enemies).toHaveLength(23);
});

it('네 자리의 동시 사망과 부활, 두 번째 파열, 분열 대기의 소진을 구별한다', () => {
  const s = findStage('furnace');
  const sac = s.enemies[0]!;
  sac.grid!.tile = 2;
  sac.explosionStack = 500;
  const first = turn(s);
  expect(first.playerHp).toBe(4);
  expect(first.divisionQueue).toHaveLength(4);
  expect(first.enemies.map(e => e.hp)).toEqual([1,1,1,1]);
  expect(first.enemies.every(e => e.shield === 0 && e.hiveStacks === 0 && e.life === 2)).toBe(true);
  expect(first.enemies[0]!.explosionStack).toBe(0);
  first.enemies[0]!.explosionStack = 500; // 두 번째 생명에서도 동시 사망을 재현한다.
  const again = turn(first);
  expect(again.playerHp).toBe(3);
  expect(again.stats.kills).toBe(8);
  expect(again.divisionQueue).toHaveLength(0);
  expect(again.enemies.filter(e => e.hp)).toHaveLength(4);
  expect(again.enemies.find(e => e.hp)?.origin).toBe('division');
  expect(again.targetId).toBe(again.enemies.find(e => e.hp)!.id);
});

function findStage(id: string) {
  for (let i = 0; i < 200; i++) {
    const seed = '환경-' + i;
    const e = routeOptions(seed,43,[],'grid-v1',21)[1]!;
    if (e.stage.id === id && e.zone === 'cold') return encounter(43,seed,1);
  }
  throw Error('전장 누락');
}

it('저온지대에서 소환수·기동력·회복은 다른 변이와 함께 동작한다', () => {
  const s = findStage('nest');
  const mother = s.enemies[1]!;
  mother.hiveStacks = 1;
  act(s.arena,s.enemies,mother,true);
  const child = s.enemies[2]!;
  expect(child).toMatchObject({ ownerId: mother.id, origin: 'summon', hp: 88, maxHp: 88, shield: 8,
    hiveStacks: 0, mutations: s.mutations, zone: 'cold' });
  child.hp = 44;
  child.shield = 0;
  expect(earnedCredit(child,'move',80)).toBe(8424);
  expect(earnedCredit(mother,'leap',80)).toBe(28080);
  expect(earnedCredit(mother,'charge',80)).toBe(30888);
  expect(earnedCredit(mother,'heavyAdvance',80)).toBe(29250);
  beginPlanning(s);
  expect(child).toMatchObject({ hp: 48, shield: 8 });
  const hit = resolveDamage(child,'standard',17,0,undefined,[],0,1,false,() => 20)!;
  expect(hit.forwarded).toBe(4);
  expect(hit.hit.assigned).toBe(33);
  child.hp = 0;
  settleDeaths(s);
  expect(child.splitSpent).toBe(false);
  expect(s.divisionQueue).toHaveLength(0);
});
