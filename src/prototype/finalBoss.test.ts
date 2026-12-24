import { describe, expect, it } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { currentEncounter, encounterDeckSeed } from '../run/campaign';
import { sixFixture } from '../run/debug/sixFixture';
import type { Round } from './ammoCatalog';
import { countRounds } from './ammoDeck';
import { bossForecast } from './BossForecast';
import { afterVolley, alive, applyFixed, bossIntents, bossPhase, evaluateBeat, heartbeat, planBoss } from './finalBoss';
import type { Part } from './finalParts';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from './labEncounter';

function battle(depth: number, turn = 1, kit: LoadoutSnapshot = {}) {
  const run = sixFixture(depth,'경계');
  const state = startLabEncounter(currentEncounter(run).stage,run.ownedAmmo,undefined,5,[],'current',kit,
    {...encounterDeckSeed(run)!,perks:[]});
  state.turns = turn - 1;
  planBoss(state,state.boss!.capacity);
  return state;
}

// 임계치 시험은 손패 순서와 부위 상태만 지정한다. 피해·처치·표적 이동과 다음 턴은 실전 판정기를 통과한다.
function volley(state: LabEncounter, target: Part, rounds: Round[] = ['standard'], kit: LoadoutSnapshot = {},
  opts: { cells?: number[]; dischargeIndex?: number } = {}) {
  const s = selectStartingTarget(structuredClone(state),target);
  s.deck!.hand = rounds.map((round,i)=>({round,id:100+i}));
  s.remainingAmmo = countRounds(s.deck!.hand);
  const resolve = (forecast: boolean) => [...resolveLabVolley(s,rounds,kit,'current',{...opts,forecast,copyIds:s.deck!.hand.map(c=>c.id)})];
  const frames = resolve(false);
  expect(resolve(true)).toEqual(frames);
  return { frames, end:frames.at(-1)!.state, post:frames.find(f=>f.kind==='turn')!.state,
    shots: frames.filter(f=>f.kind==='shot'), hits: frames.filter(f=>f.kind==='fixed'),
    attacks: frames.filter(f=>f.kind==='approach').map(f=>f.strike) };
}

describe('문지기',()=>{
  it.each([['claw',2,65,2],['hammer',4,90,3]] as const)('%s의 실행 턴 합계와 초과분', (id,turn,limit,damage)=>{
    for (const diff of [-1,0]) {
      const s = battle(20,turn-1);
      alive(s,id)!.wound = limit - 12 + diff;
      const prep = volley(s,id).end;
      expect(prep.boss!.interrupted[id]).toBe(limit-6+diff);
      alive(prep,id)!.wound = 0;
      prep.weaponHeat = 0;
      const result = volley(prep,id);
      expect(result.post.boss!.interrupted[id]).toBe(limit+diff);
      expect(result.end.playerHp).toBe(5-(diff ? damage : 0));
      expect(result.end.stats.kills).toBe(0);
      expect(alive(result.end,'body')!.vulnerable).toBeNull();
    }
  });
  it('창 밖 피해를 차감하고 새 창만 초기화한다',()=>{
    const s = battle(20,3);
    s.boss!.interrupted.claw=60;
    s.boss!.interrupted.hammer=42;
    expect(s.enemies.map(e=>e.grid!.tile)).toEqual([7,8,5]);
    const end = volley(s,'claw').end;
    expect(end.boss!.interrupted).toEqual({claw:0,hammer:42});
    expect(end.enemies.map(e=>e.grid!.tile)).toEqual([5,8,5]);
    expect(alive(end,'claw')!.hp).toBe(134);
    expect(battle(20,9).enemies.map(e=>e.grid!.tile)).toEqual([7,8,9]);
  });
  it('살아 있는 격자에서만 폭발한다. 8턴 동시 중단과 동시 파괴를 분리한다',()=>{
    const s = battle(20);
    alive(s,'body')!.explosionStack=20;
    const first = volley(s,'body');
    expect(first.post.enemies.map(e=>e.hp)).toEqual([140,874,170]);
    expect(first.post.boss!.records[0]!.removed).toBe(26);
    for (const turn of [7,8]) {
      const both = battle(20,turn);
      expect(both.enemies.map(e=>e.grid!.tile)).toEqual([5,8,5]);
      alive(both,'claw')!.explosionStack=90;
      const stopped = volley(both,'claw');
      expect(stopped.post.boss!.interrupted).toEqual({claw:96,hammer:90});
      expect(stopped.attacks).toEqual(turn===7 ? ['gate']:[]);
      alive(both,'hammer')!.hp=50;
      alive(both,'claw')!.hp=50;
      const destroyed = volley(both,'claw',['standard','reinforced']);
      expect(destroyed.shots.map(f=>f.targetId)).toEqual(['claw','body']);
      expect(destroyed.end.stats.kills).toBe(2);
      expect(alive(destroyed.post,'body')!.vulnerable).toMatchObject({percent:25,remaining:6});
    }
  });
  it('부위 처치 뒤 다음 탄부터 세 턴간 취약을 부여하고 다단 공격의 잔여 타격을 버린다',()=>{
    const s = battle(20);
    alive(s,'claw')!.hp = 1;
    const first = volley(s,'claw',['split_round','reinforced']);
    expect(first.shots.map(f=>[f.targetId,f.shot.removed])).toEqual([['claw',1],['body',23]]);
    expect(alive(first.end,'body')!.vulnerable?.remaining).toBe(2);
    const second = volley(first.end,'body').end;
    expect(alive(second,'body')!.vulnerable?.remaining).toBe(1);
    expect(alive(volley(second,'body').end,'body')!.vulnerable).toBeNull();
  });
  it('양팔, 폐문 순서와 11턴 마지막 사격을 지킨다',()=>{
    const simultaneous = volley(battle(20,8),'body');
    expect(simultaneous.attacks).toEqual(['claw','hammer']);
    expect(simultaneous.end.phase).toBe('defeat');
    for (const turn of [7,9,10,11]) {
      const s = battle(20,turn);
      s.playerHp=1;
      expect(volley(s,'body').attacks).toEqual(turn===10 ? []:['gate']);
      alive(s,'body')!.hp=1;
      const kill = volley(s,'body',['standard','standard']);
      expect(kill.end).toMatchObject({phase:'victory',playerHp:1,stats:{kills:1,cartridges:1}});
      expect(kill.attacks).toEqual([]);
      expect(kill.end.enemies.filter(e=>e.hp)).toHaveLength(2);
    }
  });
});

describe('기원체',()=>{
  it.each([3,4,5,6])('%i칸 전 턴의 방향, 빈칸, 동점, 정확한 차이', c=>{
    const pairs = [[2,c],[1,c-1],[2,c],[c-1,1],[2,c],[c,2],[1,c-1],[c,1],[1,c],[c,1]];
    pairs.forEach(([weak,strong],i)=>{
      const turn = i+1;
      const gap = turn<4 ? 1: turn<8 ? 10:20;
      expect(heartbeat(turn,c)).toMatchObject({weak,strong,gap});
      const damage: number[]=[];
      damage[weak!-1]=0;
      const check=()=>evaluateBeat(turn,c,0,damage);
      expect(check().missing).toBe(true);
      damage[strong!-1]=0;
      expect(check().shortfall).toBe(gap);
      damage[strong!-1]=gap-1;
      expect(check().shortfall).toBe(1);
      damage[strong!-1]=gap;
      expect(check()).toMatchObject({success:true,rupture:c===3 ? 130:100});
    });
  });
  it('5턴 산술 예시와 공격별 감소 초기화',()=>{
    expect(evaluateBeat(5,4,1,[49,61,93,58])).toMatchObject({success:false,shortfall:13,rupture:0,incoming:2});
    expect(evaluateBeat(5,4,1,[49,35,75,70])).toMatchObject({success:true,rupture:100,incoming:1});
    let state = battle(21);
    const damage:number[]=[];
    for (let t=1;t<=10;t++) {
      const m = heartbeat(t,4);
      const rounds = Array<Round>(4).fill('vulnerability');
      rounds[m.weak-1]='overheat_round';
      rounds[m.strong-1]='reinforced';
      const step = volley(state,'hearts',rounds);
      expect(step.post.boss!.beat?.success).toBe(true);
      if (t===8) expect(state.playerHp).toBe(3);
      if (t===m.execute) {
        damage.push(state.playerHp!-step.end.playerHp!);
        expect(step.end.boss!.successes).toBe(0);
      }
      state = step.end;
    }
    expect(damage).toEqual([0,1,1,1,1,1]);
    expect(state.phase).toBe('defeat');
    state = battle(21);
    while (state.phase==='planning') state=volley(state,'hearts').end;
    expect(state.turns).toBe(5);
  });
  it('개막 용량 6→4와 비워 둔 칸, 지원탄 0 및 심장 파열 처치',()=>{
    const kit = {magazine:'openingExtendedMagazine'} as const;
    const s = battle(21,1,kit);
    expect(s.boss!.capacity).toBe(6);
    const pair: Round[] = ['overheat_round','reinforced'];
    expect(volley(s,'hearts',pair,kit).post.boss!.beat!.missing).toBe(true);
    const good = volley(s,'hearts',pair,kit,{cells:[1,5]});
    expect(good.post.boss!.records[0]!.removed).toBe(0);
    expect(good.hits[0]!.hit).toMatchObject({power:100,removed:100});
    expect(good.end.boss!.capacity).toBe(4);
    alive(s,'hearts')!.hp=60;
    expect(volley(s,'hearts',pair,kit,{cells:[1,5]}).end.phase).toBe('victory');
    alive(s,'hearts')!.hp=1;
    const early = volley(s,'hearts',['reinforced','standard'],kit);
    expect(early.shots).toHaveLength(1);
    expect(early.hits).toHaveLength(0);
    expect(early.end.phase).toBe('victory');
    expect([...resolveLabVolley(s,['standard'],kit,'current',{cells:[6]})]).toEqual([]);
  });
  it('복제, 다단, 상처, 폭발, 충격은 주 표적의 실제 체력 감소만 한 번 기록한다',()=>{
    const s = battle(21);
    Object.assign(alive(s,'hearts')!,{wound:8,explosionStack:18});
    s.weaponCharge=40;
    const {post,shots}=volley(s,'hearts',['split_round','copy','standard'],{},{dischargeIndex:1});
    expect(shots[0]!.shot.hits.length).toBeGreaterThan(1);
    expect(post.stats.damage.shock).toBeGreaterThan(0);
    expect(shots[1]!.shot.source).toBe('split_round');
    let hp=2000;
    const losses=shots.map(f=>{const after=alive(f.state,'hearts')!.hp; const loss=hp-after;hp=after;return loss;});
    expect(post.boss!.records.map(r=>r.removed)).toEqual(losses);
    expect(post.stats.hpRemoved).toBe(2000-hp);
  });
});

describe('심연',()=>{
  it.each([['sac','tongue'],['tongue','sac']] as const)('%s에서 %s로, 그 뒤 신경핵으로 이동한다',(first,second)=>{
    const s = battle(22);
    expect(selectStartingTarget(s,'core')).toBe(s);
    expect(bossPhase(s)).toBe('포식');
    for (const e of s.enemies) Object.assign(e,{hp:1,explosionStack:5,wound:6});
    const result = volley(s,first,['standard','standard','standard']);
    expect(result.shots.map(f=>f.targetId)).toEqual([first,second,'core']);
    expect(result.shots.map(f=>bossPhase(f.state))).toEqual(['붕괴','심연의 눈','심연의 눈']);
    expect(alive(result.shots[1]!.state,'core')).toMatchObject({hp:1000,wound:0,explosionStack:0,vulnerable:null});
    expect(result.post.boss!.generated?.target).toBe('core');
    expect(result.post.boss!.records[0]!.removed).toBe(1);
  });
  it('짝수 턴만 동시 폭발하고 메아리가 새 핵에 닿는다',()=>{
    for (const t of [1,2]) {
      const s = battle(22,t);
      for (const e of s.enemies) Object.assign(e,{hp:5,explosionStack:10});
      const step=volley(s,'sac');
      expect(step.shots[0]!.state.stats.kills).toBe(t);
      expect(step.post.boss!.generated?.target).toBe(t===2 ? 'core':'tongue');
      expect(alive(step.end,'core')!.hp).toBe(t===2 ? 915:1000);
      expect(step.end.enemies).toHaveLength(3);
    }
  });
  it.each([1,2,3,4])('%i발 확정 시 보너스는 용량에 따르며 마지막 지원이나 피해 0은 무효',n=>{
    const s=battle(22);
    const step=volley(s,'tongue',Array(n).fill('standard'));
    const last=step.post.boss!.records.at(-1)!;
    expect(step.post.boss!.generated).toMatchObject({target:'sac',method:n===4?'delayed':'instant',power:last.removed+80});
    expect(step.hits).toHaveLength(1);
    expect(step.end.boss!.pending).toBeUndefined();
    for (const round of ['overheat_round','vulnerability'] as const) {
      const zero = volley(s,'tongue',[...Array(n-1).fill('reinforced'),round]);
      expect(zero.hits).toHaveLength(0);
    }
    expect([...resolveLabVolley(s,[])]).toHaveLength(0);
  });
  it('3턴 84/318 예시에서 생성 위력과 실제 제거량, 지연과 즉시를 구분한다',()=>{
    for (const [n,total,last,power] of [[4,220,121,201],[3,184,89,169]] as const) {
      const s=battle(22,3);
      alive(s,'sac')!.hp=84;
      alive(s,'tongue')!.hp=318-total;
      s.boss!.records.push({target:'tongue',cell:n-1,copyId:7,round:'standard',removed:last});
      const instant = afterVolley(s,n);
      expect(bossIntents(s).some(i=>i.strike==='acid')).toBe(n===4);
      const hit = instant ?? applyFixed(s,s.boss!.pending!);
      expect(hit).toMatchObject({power,removed:84,target:'sac',method:n===4?'delayed':'instant'});
      expect(alive(s,'tongue')!.hp).toBe(n===4 ? 98:134);
    }
  });
  it('3/4칸 즉시 위력 119와 120 경계, 비명과 압착의 독립 시계',()=>{
    for(const capacity of [3,4]) for(const power of [119,120]) {
      const kit:LoadoutSnapshot=capacity===3?{magazine:'lightweightMagazine'}:{};
      const s=battle(22,9,kit);
      alive(s,'tongue')!.wound=power-(capacity===3?100:80)-6;
      alive(s,'sac')!.hp=1;
      const step=volley(s,'tongue',['standard'],kit);
      expect(step.hits[0]!.hit).toMatchObject({power,removed:1});
      expect(step.attacks).toEqual(power===120?['crush']:['scream','crush']);
    }
    const s=battle(22,9);
    alive(s,'tongue')!.wound=50;
    expect(volley(s,'tongue',Array(4).fill('standard')).attacks).toEqual(['acid','scream','crush']);
    expect(volley(battle(22,7),'sac').attacks).toEqual(['acid','sweep','crush']);
  });
  it('총탄, 즉시, 지연 처치와 적 공격 우선 사망을 검증한다',()=>{
    const s=battle(22,7);
    s.enemies.forEach(e=>{e.hp=1;});
    const core=volley(s,'sac',['standard','standard']).end;
    expect(core.boss!.turn).toBe(8);
    expect(core.boss!.exposed).toBe(true);
    for (const [method,n,hp] of [['shot',3,2],['instant',1,40],['delayed',4,65]] as const) {
      alive(core,'core')!.hp=hp;
      const step=volley(core,'core',Array(n).fill('standard'));
      expect(step.end).toMatchObject({phase:'victory',turns:8,boss:{finish:{method,copyId:method==='delayed'?103:100}}});
      expect(step.attacks).toEqual(method==='delayed'?['crush']:[]);
      expect(step.frames.some(f=>f.kind==='cleanup')).toBe(false);
      if (method==='delayed') expect(step.post.boss!.pending?.copyId).toBe(103);
    }
    core.playerHp=1;
    const lost=volley(core,'core',Array(4).fill('standard'));
    expect(lost.end.phase).toBe('defeat');
    expect(lost.hits).toHaveLength(0);
    expect(lost.end.boss!.pending).toBeUndefined();
    expect(bossForecast(core,lost.frames).detail).toContain('메아리 도착 전 사망');
    expect(volley(core,'core',['standard']).end.phase).toBe('victory');
  });
});
