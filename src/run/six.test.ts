import { SIX_VERSION } from './operation';
import { expect, it } from 'vitest';
import { startLabEncounter } from '../prototype/labEncounter';
import { reinforce } from '../prototype/reinforcements';
import { perkIds, zoneIds } from '../prototype/tactics';
import { playFourFight, playFourStep } from '../simulation/FourEncounterPolicy';
import { acknowledgeResults, advanceRun, choosePerk, chooseRoute, commitVolley, createV25Operation, createV24Operation,
  currentEncounter, encounterDeckSeed, enterEncounter, finishFight, firstAid, mutationLimit, removeOwnedAmmo, replayFight,
  rerollShop, resolveModification, setEquipment, takeOffer, type RunState, type VolleyInput } from './campaign';
import { floorAt, floorSize, positionAt, routeOptions } from './content';
import { addTurn, beginAttempt, newReport, observedTurn, committed } from './debug/report';
import { verifyFailure } from './debug/verify';
import { sixFixture } from './debug/sixFixture';
import { ELEVEN, floorMutations } from './eleven';
import { operationAt, SIX, SIX_DEPTH } from './operation';
import { summaryScreen } from './RunScreens';
import { bestPosition, readRun, readRunHistory, storageKeys, writeRun } from './save';

it('판본별 절대 교전 번호와 층 내 번호를 분리하고 기존 전장과 체력을 유지한다', () => {
  expect(createV25Operation('새 작전')).toMatchObject({ version: 25, generation: SIX, depth: 1 });
  expect(createV24Operation('이전')).toMatchObject({ version: 24, generation: ELEVEN });
  const seed = '층 경계';
  const sizes: number[] = [];
  for (let d=1; d<=SIX_DEPTH; d++) {
    const p = operationAt(SIX,d,seed);
    sizes[p.floor-1] = p.size;
    expect([floorAt(d,25),positionAt(d,25),floorSize(25,d)]).toEqual([p.floor,p.slot,p.size]);
    expect(p.mutations).toHaveLength([0,1,2,3,4,0][p.floor-1]!);
    expect(p.successor).toBe(d === 22 ? undefined : d+1);
    if (d <= 19) expect(p.mutations).toEqual(floorMutations(seed,d));
    const routes = routeOptions(seed,d,[],'grid-v1',25);
    expect(routes.map(e=>e.kind)).toEqual(p.kinds);
    if (d <= 17) expect(routes.map(e=>e.stage)).toEqual(routeOptions(seed,d,[],'grid-v1',24).map(e=>e.stage));
    if (d >= 17) expect(routes).toHaveLength(1);
  }
  expect(sizes).toEqual([4,4,4,4,3,3]);
  expect([17,18,19].map(d=>operationAt(SIX,d,seed).routes[0]!.group)).toEqual([1,3,4]);
  expect([20,21,22].map(d=>operationAt(SIX,d,seed).finalBoss)).toEqual(['warden','origin','abyss']);
  expect(routeOptions(seed,23,[],'grid-v1',25)).toEqual([]);
  expect(routeOptions(seed,20,[],'grid-v1',24)[0]!.stage.enemies[0]!.archetype).toBe('colossus');
  expect(operationAt(ELEVEN,44,seed).terminal).toBe(true);
  expect(storageKeys('deck',24).save).not.toBe(storageKeys('deck',25).save);
});

it('5층 각 지대는 독립 시드로 고정되고 호위에도 적용된다. 다음 층에는 남지 않는다', () => {
  const zones = [new Set(),new Set(),new Set()];
  let repeated = false;
  for (let i=0;i<32;i++) {
    const seed = '기후-'+i;
    const row = [17,18,19].map((d,j)=>{
      const r = sixFixture(d,seed);
      const encounter = currentEncounter(r);
      const zone = encounter.zone!;
      zones[j]!.add(zone);
      expect(zone).toBe(currentEncounter(sixFixture(d,seed,'direct',3)).zone);
      const active = enterEncounter(r,encounter.id,mutationLimit(r),0);
      const start = startLabEncounter(encounter.stage,r.ownedAmmo,undefined,5,currentEncounter(active).appliedMutationIds,'current',{},encounterDeckSeed(r));
      expect(start.zone).toBe(zone);
      if (d === 19) {
        expect(start.enemies).toHaveLength(1);
        start.turns = 2;
        reinforce(start,[]);
        expect(start.enemies).toHaveLength(3);
        for (const e of start.enemies) expect(e).toMatchObject({zone, mutations: floorMutations(seed,19)});
      }
      return zone;
    });
    if (new Set(row).size < 3) repeated = true;
  }
  expect(repeated).toBe(true);
  for (const set of zones) expect(set).toEqual(new Set(zoneIds));
  const keys = new Set();
  for (const d of [20,21,22]) {
    const r = sixFixture(d,'기후-0','heat',6);
    const {id, stage} = currentEncounter(r);
    const active = enterEncounter(r,id,0,0);
    const s = replayFight(active,id,[],1)!.state;
    expect(s).toMatchObject({turns:0, playerHp:5, weaponCharge:0, weaponChargeRate:0, mutations:[],boss:{capacity:6}});
    expect(s.zone ?? s.bossFloor).toBeUndefined();
    expect(s.enemies.map(e=>e.hp)).toEqual(stage.enemies.map(e=>e.hp));
    keys.add(s.deck!.key);
    expect(()=>startLabEncounter(stage,{},undefined,5,[],'current',{}, {...encounterDeckSeed(r)!,zone:'hot'})).toThrow();
    const forged = structuredClone(r);
    currentEncounter(forged).stage.enemies[0]!.hp--;
    expect(enterEncounter(forged,id,0,0)).toBe(forged);
  }
  expect(keys.size).toBe(3);
});

// 봄-8의 수동 구매 목록. 초기 덱, 체력, 비용, 적, 전투 수치에는 시험용 보정이 없다.
const errands: Record<number,string[]> = {
  1:['serrated_round'],2:['serrated_round'],5:['제거','제거'],6:['split_round'],7:['치료'],
  9:['치료','갱신','tacticalMagazine'],10:['split_round'],11:['치료'],13:['치료','제거','제거'],
  14:['치료'],15:['치료'],17:['갱신','serrated_round','제거'],18:['제거'],19:['제거','제거'],
};
const rewards: Record<number,string> = {2:'wounding_round',10:'serrated_round',14:'vulnerability',18:'pain'};
function shopStep(r: RunState, task?: string) {
  const rev = r.revision;
  if (!task) return advanceRun(r,rev);
  if (task === '제거') return removeOwnedAmmo(r,rev,'remove','standard',1,'current',r.copies!.find(c=>c.round==='standard')!.id);
  if (task === '갱신') return rerollShop(r,rev);
  if (task === '치료') return firstAid(r,currentEncounter(r).id,rev);
  return takeOffer(r,r.offers.find(o=>o.id.endsWith('/'+task))!.id,rev);
}

// 봄-8에서 F2로 달라지는 두 구간은 손패의 실제 실탄을 직접 고른다.
// 14전 6턴에는 톱니탄을 분열탄보다 먼저 쓰고, 심연에서는 6턴 비명을 견디고 지연 처치를 노린다.
function springFight(r: RunState) {
  const automatic = playFourFight(r);
  if (r.depth !== 14 && r.depth !== 22) return automatic;
  const id = currentEncounter(r).id;
  const volleys = automatic.volleys.slice(0, r.depth === 14 ? 5 : 3);
  function fire(targetId: string, copyIds: number[], exchangeId?: number) {
    const magazine = copyIds.map(copyId => r.copies!.find(c => c.id === copyId)!.round);
    const input: VolleyInput = { targetId, turn: volleys.length, magazine, copyIds };
    if (exchangeId !== undefined) input.exchangeId = exchangeId;
    volleys.push(input);
  }
  if (r.depth === 14) {
    fire(id + '-e2', [15,13,16,17], 7);
    fire('split-' + id + '-e3', [15,13,14,4], 9);
    fire('split-' + id + '-e2', [10,17,16,18], 6);
  } else {
    fire('tongue', [19,13,20,21]);
    fire('core', [10,13,14,16], 8);
    fire('core', [17,20,15,12], 9);
    fire('core', [10,13,20,18], 8);
  }
  return replayFight(r, id, volleys, r.revision)!;
}

it('실제 22승을 재생하고 교범·개조·마지막 상점·보스전 중단 및 지연 처치를 한 번씩만 확정한다', () => {
  const map = new Map<string,string>();
  const storage = { getItem: (k:string)=>map.get(k) ?? null, setItem: (k:string,v:string)=>map.set(k,v) };
  const resume = (r: RunState) => {
    expect(writeRun(r,storage)).toBe(true);
    const restored = readRun(storage,true,'deck',SIX_VERSION);
    expect(restored).toEqual(r);
    return restored!;
  };
  let r = createV25Operation('봄-8');
  const shops: number[] = [];
  let queue: string[] = [];
  const loadouts: unknown[] = [];
  while (r.phase !== 'victory' && r.revision < 200) {
    const rev = r.revision;
    const d = r.depth;
    const id = currentEncounter(r)?.id;
    let next: RunState;
    if (r.phase === 'shop') next = shopStep(r,queue.shift());
    else if (r.phase === 'reward') {
      next = rewards[d] ? takeOffer(r,d+'/reward/'+rewards[d],rev) : advanceRun(r,rev);
    } else if (r.phase === 'perk') {
      expect(r.manual).toBe(true);
      expect(new Set(r.perkOffers).size).toBe(Math.min(3,4-r.perks!.length));
      next = choosePerk(r, (['quick','reserve','reload','confirm'] as const)[r.perks!.length]!,rev);
    } else if (r.phase === 'combat' && d===14) {
      const fight = springFight(r);
      expect(fight.state.phase).toBe('victory');
      next = finishFight(r,id,fight.volleys,rev);
    } else if (r.phase === 'combat' && d>=20) {
      loadouts.push([r.copies,r.attachments,r.attachmentLevels,r.perks,r.credits]);
      expect(r.hp).toBe(5);
      const fight = springFight(r);
      expect(fight.state.phase).toBe('victory');
      expect(finishFight(r,id,[...fight.volleys,fight.volleys[0]!],rev)).toBe(r);
      next = r;
      for (const [i,input] of fight.volleys.entries()) {
        const before: RunState = next;
        next = commitVolley(before,id,input,before.revision);
        expect(next).not.toBe(before);
        expect(commitVolley(next,id,input,before.revision)).toBe(next);
        if (i===0 || i===fight.volleys.length-2) next = resume(next);
      }
      next = resume(next);
      expect(next.phase).toBe(d===22 ? 'victory':'results');
      expect(next.credits).toBe(r.credits);
      expect(next.inFlight).toBeUndefined();
      if (d<22) expect(next.hp).toBe(5);
      if (d===22) expect(next.log.at(-1)).toMatchObject({result:{turns:7,finish:{method:'delayed',round:'split_round',copyId:18}}});
    } else {
      if (r.phase === 'mod' && d===19 && !r.selectedMod) {
        r = resume(r);
        const skipped = resolveModification(r,rev,true);
        expect(skipped).toMatchObject({phase:'shop',depth:19,credits:r.credits});
        expect(resolveModification(skipped,rev,true)).toBe(skipped);
        expect(advanceRun(skipped,skipped.revision)).toMatchObject({depth:20,phase:'entry'});
        expect(skipped.credits).toBeGreaterThanOrEqual(3);
        const paid = takeOffer(skipped,skipped.offers[0]!.id,skipped.revision);
        expect(paid.credits).toBe(skipped.credits-2);
      }
      next = playFourStep(r,[2,2]);
    }
    expect(next).not.toBe(r);
    expect(next.phase).not.toBe('death');
    if (next.phase==='shop' && r.phase!=='shop') {
      shops.push(d);
      queue = [...errands[d] ?? []];
      if (d===19) next = resume(next);
    }
    if (next.phase==='entry' && d>=19) next = resume(next);
    if (r.phase==='combat') {
      const action = next.log.at(-1)!;
      if (action.type!=='fight') throw Error('정산 누락');
      const route = operationAt(SIX,d,r.seed).routes.find(o=>o.id===id)!;
      expect(action.settlement.totalCredits).toBe(route.credits);
      if (route.round) expect(new Set(action.reward).size).toBe(3);
      if (!route.recover) expect(action.result.healing).toBeUndefined();
      if (route.manual) expect(next.manual).toBe(true);
      if (d>=17) expect(next.manual).toBe(false);
    }
    r = next;
  }
  expect(r).toMatchObject({phase:'victory',hp:2,depth:22,encounters:22});
  expect(shops).toEqual([1,2,3,5,6,7,9,10,11,13,14,15,17,18,19]);
  expect(r.log.filter(a=>a.type==='modify')).toHaveLength(5);
  expect(r.log.filter(a=>a.type==='fight')).toHaveLength(22);
  expect(loadouts[1]).toEqual(loadouts[0]);
  expect(loadouts[2]).toEqual(loadouts[0]);
  expect(advanceRun(r,r.revision)).toBe(r);
  expect(acknowledgeResults(r,r.revision)).toBe(r);
  expect(summaryScreen(r)).toContain('지연 메아리');
  expect(readRun(storage,false,'deck')).toBeNull();
  expect(bestPosition(storage,'deck',25)).toBe(22);
  expect(readRunHistory(r,storage,'deck')).toHaveLength(1);
  const tamper = (change:(bad:RunState)=>void) => {
    const bad = structuredClone(r);
    change(bad);
    expect(readRun({getItem:()=>JSON.stringify(bad)},true,'deck',25)).toBeNull();
  };
  tamper(bad=>{bad.depth=23;});
  tamper(bad=>{bad.hp=5;});
  tamper(bad=>{currentEncounter(bad).zone='fog';});
  tamper(bad=>{ const a=bad.log.find(a=>a.type==='volley')!; if (a.type==='volley') a.input.targetId='core'; });
  const restarted = createV25Operation('다시 시작');
  expect(resume(restarted)).toMatchObject({depth:1,encounters:0,manual:false,perks:[]});
  expect(bestPosition(storage,'deck',25)).toBe(22);
},30000);

it('다른 갈래·교범 소진·남은 특성 수와 보스 사이 장비 변경을 검사한다', () => {
  let r = createV25Operation('봄-8');
  r = playFourStep(playFourStep(r));
  r = advanceRun(acknowledgeResults(r,r.revision),r.revision+1);
  expect(chooseRoute(r,'encounter-3-2',r.revision)).toBe(r);
  expect(playFourStep(r,[1,1]).schedule[1]!.kind).toBe('normal');
  const s = sixFixture(20,'장비');
  expect(setEquipment(s,0,'magazine','extendedMagazine').attachments.magazine).toBe('extendedMagazine');
  for (const d of [16,19]) {
    const stale: RunState = {...sixFixture(d,'교범'),phase:'results',manual:true,perks:[]};
    expect(acknowledgeResults(stale,0)).toMatchObject({phase:'mod',manual:false});
  }
  const fourth = sixFixture(16,'교범');
  fourth.schedule[2] = routeOptions(fourth.seed,15,fourth.schedule.slice(0,2),'grid-v1',25)[1]!;
  for (const n of [0,1,2]) {
    const results: RunState = {...fourth,phase:'results',manual:true,perks:perkIds.slice(n)};
    const award = acknowledgeResults(results,0);
    if (!n) expect(award).toMatchObject({phase:'mod',manual:false});
    else {
      expect(award.perkOffers!.sort()).toEqual([...perkIds.slice(0,n)].sort());
      expect(choosePerk(award,award.perkOffers![0]!,award.revision)).toMatchObject({phase:'mod',manual:false});
    }
  }
});

it.each([20,21,22])('%i에서 사망하면 회복·처치 정산·이동이 없다', d=>{
  const r = sixFixture(d,'패배','direct');
  const id = currentEncounter(r).id;
  let active = enterEncounter(r,id,0,0);
  const report = newReport(active,'LOCAL',true);
  beginAttempt(report,active);
  while(active.phase==='combat' && active.revision<15) {
    const state = replayFight(active,id,active.inFlight ?? [],active.revision)!.state;
    const c = state.deck!.hand.at(-1)!;
    const input = {turn:state.turns,targetId:state.targetId,magazine:[c.round],copyIds:[c.id],cells:[0]};
    replayFight(active,id,[...active.inFlight ?? [],input],active.revision,'current',(before,shot,frames)=>{
      if (shot===input) addTurn(report.attempts[0]!,observedTurn(before,shot,frames,[0]));
    });
    active = commitVolley(active,id,input,active.revision);
    committed(report,active);
  }
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('6층');
  const bad = structuredClone(report);
  bad.attempts[0]!.turns[0]!.cells[0]=1;
  expect(()=>verifyFailure(bad)).toThrow();
  const repeated = structuredClone(report);
  const checkpoints = repeated.actions.filter(a=>a.action.type==='volley');
  const first = checkpoints[0]!.action;
  const second = checkpoints[1]!.action;
  if (first.type !== 'volley' || second.type !== 'volley') throw Error('저장된 턴 누락');
  second.input = first.input;
  expect(()=>verifyFailure(repeated)).toThrow();
  expect(active).toMatchObject({phase:'death',hp:0,depth:d,encounters:d-1,credits:r.credits});
  expect(acknowledgeResults(active,active.revision)).toBe(active);
});
