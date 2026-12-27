import { expect, it } from 'vitest';
import { hearingPair } from '../prototype/descentBoss';
import { MONSTERS, validPlacement } from '../prototype/labArena';
import { PARTS, type Part } from '../prototype/finalParts';
import { perkIds, zoneIds } from '../prototype/tactics';
import { runEra, acknowledgeResults, advanceRun, chooseRoute, commitVolley, combatLoadout, createOperation, currentEncounter, enterEncounter,
  finishFight, mutationLimit, replayFight, resolveModification, type RunState, type VolleyInput } from './campaign';
import { routeOptions, RUN_VERSION } from './content';
import { D, operationAt, SIX } from './operation';
import { dBaseline, dTuning } from './dTuning';
import { dFixture } from './debug/dFixture';
import { addTurn, beginAttempt, committed, newReport, observedTurn } from './debug/report';
import { verifyFailure } from './debug/verify';
import { readRun, storageKeys, verifyDeckLog } from './save';
import { entryScreen, offersScreen, statusStrip, summaryScreen } from './RunScreens';
import { modScreen, routeScreen } from './FloorScreens';
import { combatCredits } from './economy';
import { playFourFight } from '../simulation/FourEncounterPolicy';
import { decideCamp, BUDGET } from '../simulation/ExpeditionPolicy';
import { simulate } from '../simulation/ExpeditionRunner';
import design from './fixtures/d-design.json';
import v24 from './fixtures/v24-before-d.json';
import v25 from './fixtures/v25-before-d.json';

const options = (d: number, seed = '선택') => routeOptions(seed, d, [], 'grid-v1', RUN_VERSION);
const enter = (r: RunState) => enterEncounter(r, currentEncounter(r).id, 0, r.revision);
const restore = (r: RunState) => readRun({getItem: () => JSON.stringify(r)}, true, 'deck', r.version);
const plan = { policy:'search', build:'mixed', route:'mixed', budget:BUDGET } as const;

it('68be88a에서 캡처한 24·25판의 전투, 경로와 상점 원장을 그대로 재생한다', () => {
  expect(createOperation('탐사')).toMatchObject({version:28,generation:D,sampler:'C32'});
  expect(new Set([24,25,26,27,28].map(v=>storageKeys('deck',v).save)).size).toBe(5);
  for (const fixture of [v24,v25]) {
    const raw = JSON.stringify(fixture);
    const run = readRun({ getItem:key=>key === storageKeys('deck',fixture.version).save ? raw : null },true,'deck')!;
    expect(run).toEqual(fixture);
    expect(run.depth).toBe(5);
    expect(mutationLimit(run)).toBe(1);
    expect(playFourFight(run).volleys.length).toBeGreaterThan(0);
    expect(restore({...run, version:26})).toBeNull();
  }
  expect(v25.generation).toBe(SIX);
});

it('기준선 28행의 이름·분기·편성·순서·HP·거리와 정산을 설계표 원문과 대조한다', () => {
  const current = { ...dTuning };
  try {
    Object.assign(dTuning,dBaseline);
    const rows = Array.from({length:21},(_,i)=>options(i+1)).flat().map(e => {
      const d = e.depth!;
      const p = operationAt(D,d,'선택');
      const route = p.routes.find(r=>r.id===e.id)!;
      const {arena,enemies} = e.stage;
      const units = enemies.map((u,i)=>{
        expect(u.order).toBe(i+1);
        expect(validPlacement(arena,enemies,u)).toBe(true);
        expect(u.grid?.credit).toBe(0);
        return (e.finalBoss ? PARTS[u.id as Part].name : MONSTERS[u.archetype].name) + ' ' + u.hp + '/' + u.grid!.tile;
      });
      if (p.finalBoss==='abyss') units.push('신경핵 '+PARTS.core.hp+'/'+PARTS.core.tile);
      const kind = p.finalBoss ? '결전' : {normal:'일반',danger:'위험',anomaly:'이상',boss:'보스',elite:'정예'}[e.kind];
      const payment = combatCredits(e,true).totalCredits;
      const reward = p.terminal ? '성공 판정' : p.finalBoss ? '회복 · 교체' : route.manual ? '교범' :
        payment+'장'+(route.modify ? ' · 개조' : route.round ? ' · 3택' : '');
      return [d, p.finalBoss ? ['폐문','기원실','심연의 눈'][d-19] : e.stage.name,
        kind + (e.zone && !route.manual ? '＋환경':''),units.join(' · '),reward,route.shop?'상점':'—'];
    });
    expect(rows).toEqual(design);
  } finally { Object.assign(dTuning,current); }
});

it('128경로의 누적 지급·회복·개조·상점과 실제 첫 등장을 전수 검사한다', () => {
  const visited = new Set<string>();
  for (let mask=0; mask<128; mask++) {
    let bit=0, credits=0, specials=0, manuals=0, danger=0, zones=0, gates=0, heals=0, mods=0;
    const shops: number[] = [];
    const first = new Map<string,number>();
    for (let d=1; d<=21; d++) {
      const p = operationAt(D,d,'선택');
      const i = p.routes.length===2 ? (mask>>bit++)&1 : 0;
      const r = p.routes[i]!;
      const e = options(d)[i]!;
      expect(r.manual).toBe([3,7,10,14].includes(d) && i===1);
      expect(r.round).toBe(([3,7,10,14].includes(d) && !i) || ([2,6,13].includes(d) && i===1) || d===17);
      expect(e.id).toBe(r.id);
      visited.add(e.id);
      expect(p.mutations).toEqual([]);
      const types = e.stage.enemies.map(u=>u.archetype);
      for (const type of types) if (!first.has(type)) first.set(type,d);
      if (d===8) expect(types).toEqual(['bloomer','skydancer']);
      if (d===15) expect(types).toEqual(['galeWing','stinger','burstSac','remnant']);
      if (r.shop) shops.push(d);
      credits+=r.credits;
      specials+=Number(r.round);
      manuals+=Number(r.manual);
      danger+=Number([2,6,13].includes(d) && r.round);
      zones+=Number(!!r.zone);
      gates+=Number(r.boss==='colossus');
      heals+=Number(r.recover && d<=18);
      mods+=Number(r.modify);
      const m = [4,8,11,15,18].indexOf(d);
      if (m>=0) {
        expect([credits,specials,shops.length,heals,mods]).toEqual([
          [9,20,27,36,43][m]!-2*manuals, [1,2,3,4,5][m]!+danger-manuals,[3,7,9,12,15][m],m+1,m+1]);
      }
      if (d>=19) expect([r.credits,r.modify,r.shop,r.round,r.manual,r.zone,r.recover]).toEqual([0,false,false,false,false,undefined,d<21]);
    }
    expect(Object.fromEntries(first)).toMatchObject({bloomer:5,skydancer:6,dustwing:9,bloodsucker:10,stinger:12,galeWing:13,resonator:16});
    expect([first.has('cocoon'),first.has('broodmother'),gates,bit]).toEqual([false,false,1,7]);
    expect(shops).toEqual([1,2,3,5,6,7,8,9,10,12,13,14,16,17,18]);
    expect([credits,specials,zones]).toEqual([43-2*manuals,5+danger-manuals,3+manuals]);
  }
  expect(visited.size).toBe(28);
  expect(options(22)).toEqual([]);
  expect(()=>operationAt(D,22,'없음')).toThrow();
});

it('첫 발사와 진입 검증은 모든 편성에서 동일하며 위조한 복사본·칸·지대·위치를 거부한다',()=>{
  for (let d=1; d<=21; d++) for (const e of options(d)) {
    const r = dFixture(d,'선택','direct',4,e.branch);
    const bad = structuredClone(r);
    currentEncounter(bad).stage.enemies[0]!.hp++;
    expect(enter(bad)).toBe(bad);
    for (const depth of [0,22,NaN]) {
      const forged = {...r,depth,encounters:depth-1};
      expect(enterEncounter(forged,e.id,0,0)).toBe(forged);
    }
    const active = enter(r);
    expect(active.phase).toBe('combat');
    const replay = (v: VolleyInput[]) => replayFight(active,e.id,v,active.revision)?.state;
    const start = replay([])!;
    expect(start.zone).toBe(e.zone);
    expect(start.mutations).toEqual([]);
    const card = start.deck!.hand[0]!;
    const input = {targetId:start.targetId,turn:0,magazine:[card.round],copyIds:[card.id],cells:[1]};
    expect(replay([input])?.turns).toBe(1);
    for (const change of [{targetId:'핵'},{cells:[4]},{copyIds:[999]},{turn:1},{forceCool:true as const}])
      expect(replay([{...input,...change}])).toBeUndefined();
    expect(statusStrip(r)+entryScreen(r)).not.toMatch(/\d층|돌연변이|신경핵/);
  }
  for (const d of [16,17,18]) expect(new Set(Array.from({length:64},(_,i)=>options(d,String(i))[0]!.zone))).toEqual(new Set(zoneIds));
});

it('마지막 탄창을 중복 정산하지 않고 만개·추적을 진행 중인 그대로 복원한다',()=>{
  for (const d of [11,18]) {
    const initial=dFixture(d,'직전','direct',4);
    const run=enter(initial);
    const id=currentEncounter(run).id;
    const get = (r:RunState)=>replayFight(r,id,r.inFlight??[],r.revision)!.state;
    const s=get(run);
    const cards=s.deck!.hand.filter(c=>c.round!=='vulnerability').slice(0,3);
    const input={targetId:s.targetId,turn:0,magazine:cards.map(c=>c.round),copyIds:cards.map(c=>c.id)};
    const saved=commitVolley(run,id,input,run.revision);
    const resumed=verifyDeckLog(initial,structuredClone(saved))!;
    expect(resumed).toEqual(saved);
    expect(get(resumed)).toEqual(get(saved));
    const boss=get(resumed).enemies[0]!;
    if (d===11) expect(boss.flower?.openedAt).toBe(1);
    else expect(boss.hearing?.shots).toBe(3);
    expect(commitVolley(resumed,id,input,resumed.revision)).toBe(resumed);
    const corrupted=structuredClone(saved);
    corrupted.inFlight![0]!.copyIds![0]=500;
    expect(verifyDeckLog(initial,corrupted)).toBeNull();
  }
});

it('교범 후보 0~3개, 개조 포기, 08·18 정산 후 단 한 번의 상점을 처리한다',()=>{
  for (const depth of [4,8,11,15,18]) {
    const initial=dFixture(depth,'확인','wound',6);
    const active=enter(initial);
    const id=currentEncounter(active).id;
    const inputs=playFourFight(active).volleys;
    const won=finishFight(active,id,inputs,active.revision);
    expect(won).toMatchObject({phase:'results',hp:5,credits:depth===8?5:3});
    expect(finishFight(won,id,inputs,won.revision)).toBe(won);
    expect(verifyDeckLog(initial,structuredClone(won))).toEqual(won);
    for (let n=0;n<=3;n++) {
      const state={...won,manual:depth!==18,perks:perkIds.slice(n)};
      const ack=acknowledgeResults(state,state.revision);
      expect(ack.perkOffers?.length??0).toBe(depth===18?0:n);
      expect(acknowledgeResults(ack,ack.revision)).toBe(ack);
      const mods=ack.phase==='perk'?decideCamp(ack,plan):ack;
      expect(mods.phase).toBe('mod');
      if (depth===15) expect(modScreen(mods)).toContain('무음 관측소');
      const next=resolveModification(mods,mods.revision,true);
      expect(next.phase).toBe(depth===8||depth===18?'shop':'entry');
      expect(resolveModification(next,next.revision,true)).toBe(next);
      if (depth===18) {
        expect(offersScreen(next)).toContain('마지막 상점');
        const final=advanceRun(next,next.revision);
        expect(final.depth).toBe(19);
        expect(currentEncounter(final).zone).toBeUndefined();
      }
    }
  }
});

it('실제 경로 선택·특수탄 거절과 별도 저장 키에서 정산을 보존한다',()=>{
  let run=createOperation('거절');
  while (run.depth===1 && run.revision<20) {
    if (run.phase==='combat') run=finishFight(run,currentEncounter(run).id,playFourFight(run).volleys,run.revision);
    else run=decideCamp(run,plan);
  }
  expect(routeScreen(run)).toContain('완전 회복까지 3전');
  expect(restore(run)).toEqual(run);
  const forged=structuredClone(run);
  forged.routes![1]!.stage.enemies[0]!.hp--;
  expect(chooseRoute(forged,forged.routes![1]!.id,forged.revision)).toBe(forged);
  run=enter(chooseRoute(run,run.routes![1]!.id,run.revision));
  run=finishFight(run,currentEncounter(run).id,playFourFight(run).volleys,run.revision);
  run=acknowledgeResults(run,run.revision);
  expect(run.phase).toBe('reward');
  expect(new Set(run.progression!.reward).size).toBe(3);
  const skipped=advanceRun(run,run.revision);
  expect(skipped).toMatchObject({phase:'shop',credits:run.credits,copies:run.copies});
  expect(restore(skipped)).toEqual(skipped);
  expect(advanceRun(skipped,run.revision)).toBe(skipped);
  expect(restore({...skipped,credits:1000})).toBeNull();
});

it('청음수 사망 보고서 재생과 대기 중 패배는 보상·회복을 허용하지 않는다',()=>{
  const run=enter(dFixture(18,'사망'));
  run.hp=1;
  const id=currentEncounter(run).id;
  const inputs=Array.from({length:currentEncounter(run).zone==='toxic'?5:8},(_,turn)=>({turn,targetId:id+'-e1',magazine:[],copyIds:[]}));
  const report=newReport(run,'LOCAL',true);
  beginAttempt(report,run);
  const replay=replayFight(run,id,inputs,run.revision,runEra(run),(s,v,frames)=>addTurn(report.attempts[0]!,observedTurn(s,v,frames,[])));
  expect(replay?.state.phase).toBe('defeat');
  const loss=finishFight(run,id,inputs,run.revision);
  expect(loss).toMatchObject({phase:'death',hp:0,credits:0,manual:false});
  expect(summaryScreen(loss)).not.toMatch(/심연|신경핵|\d층/);
  committed(report,loss);
  expect(verifyFailure(JSON.parse(JSON.stringify(report)))).toContain('사망 교전 일치');
});

it('실제 작전에서 결전 세 번을 거쳐 살아서 핵 파괴 후에만 종료한다',()=>{
  const {run,record}=simulate('예비-2',{...plan,edition:26},undefined,true);
  expect(run.phase).toBe('victory');
  expect(run.encounters).toBe(21);
  expect(record.fights.slice(-3).map(f=>[f.in,f.paid,f.zone])).toEqual(Array(3).fill([5,0,undefined]));
  expect(run.log.at(-1)).toMatchObject({type:'fight',result:{finish:{}}});
  expect(restore(run)).toEqual(run);
  expect(advanceRun(run,run.revision)).toBe(run);
  expect(summaryScreen(run)).not.toContain('층 클리어');
},15000);

it('선택판은 5·6턴만 허용량을 늘리고 다음 쌍의 예고와 실제 한도는 일치한다', () => {
  for (const [i, limits] of [[5,4,4,3,3], [7,6,6,5,5], [9,8,8,7,7], [9,6,6,5,5]].entries()) {
    const loadout = combatLoadout(dFixture(18, '허용량', 'direct', 3+i));
    const pairs = [1,3,5,7,9].map(t => hearingPair(t, loadout));
    expect(pairs.map(p => p.limit)).toEqual(limits);
    expect(pairs.slice(0,4).map(p => p.nextLimit)).toEqual(limits.slice(1));
  }
});
