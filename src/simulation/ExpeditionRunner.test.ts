import { describe, expect, it } from 'vitest';
import { resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import { combatLoadout, createOperation, currentEncounter, encounterDeckSeed, enterEncounter, replayFight } from '../run/campaign';
import { BUDGET, decideVolley, forks, routes, type Plan } from './ExpeditionPolicy';
import { atCheckpoint, inventory, simulate } from './ExpeditionRunner';
import { decideThrow } from './ExpeditionThrows';
import { expeditionAudit } from './ExpeditionAudit';

const plan:Plan={route:'mixed',build:'mixed',budget:BUDGET,policy:'search'};

describe('원정 D 정책의 관찰 범위와 원장',()=>{
  it('일곱 갈림길을 절대 번호로 고정한다',()=>{
    const totals = Object.values(routes).map(code=>{
      const second = forks.filter((_,i)=>code[i]==='2');
      const risk = second.filter(n=>[2,6,13].includes(n)).length;
      return [risk,second.length-risk];
    });
    expect(totals).toEqual([[0,0],[3,0],[1,2],[3,4],[0,4]]);
  });

  it('다음 손패 순서와 덱 키는 표적, 탄종, 방출 및 실탄 ID를 바꾸지 않는다',()=>{
    const initial = createOperation('가림');
    const r = enterEncounter(initial,currentEncounter(initial).id,0,initial.revision);
    const kit = combatLoadout(r);
    const before = startLabEncounter(currentEncounter(r).stage,r.ownedAmmo,undefined,r.hp,[],'current',kit,encounterDeckSeed(r));
    const changed = structuredClone(before);
    changed.deck!.draw.reverse();
    changed.deck!.key = '미래 숨김';
    const input = decideVolley(before,kit,plan);
    expect(decideVolley(changed,kit,plan)).toEqual(input);
    expect(decideThrow(before,kit,input)).toBeUndefined();
    expect(decideThrow(changed,kit,input)).toBeUndefined();
    expect(replayFight(r,currentEncounter(r).id,[input],r.revision)).toBeDefined();
    expect(replayFight(r,currentEncounter(r).id,[{...input,copyIds:[]}],r.revision)).toBeUndefined();
  });

  it('판정기 전체 프레임과 신속 관측의 최종 상태 및 종료 저장을 대조한다',()=>{
    const seed = 'D-cal-1';
    const {run,record} = simulate(seed,plan,undefined,true);
    expect(record.fights.length).toBeGreaterThan(0);
    expect(record.fights.every((f,i)=>f.d===i+1)).toBe(true);
    expect(run.version).toBe(27);
    expect(record.fights.some(f=>f.metrics.chamberFired)).toBe(true);
    expect(record.fights.some(f=>f.metrics.splitTargets)).toBe(true);
    expect(record.fights.every(f=>f.metrics.ownershipChecks && f.metrics.rngChecks && f.metrics.previewFrames)).toBe(true);
    const purchases = run.log.filter(a=>a.type==='buyThrowable');
    const spent = record.fights.reduce((sum,f)=>sum+(f.metrics.itemCost??0),0);
    expect(spent).toBeGreaterThan(0);
    expect(spent).toBe(purchases.length*2);
    expect(simulate(seed,plan).run).toEqual(run);
  },30000);

  it('고정 시나리오도 실제로 선택된 지대와 진입·사격 검증을 거친다',()=>{
    const fixture = {depth:18,capacity:3,zone:'toxic' as const,hp:3,snapshot:inventory(createOperation('진입'))};
    const run = atCheckpoint('독성',fixture);
    expect(currentEncounter(run).zone).toBe(fixture.zone);
    const {record} = simulate('독성',plan,fixture,true);
    expect(record.fights).toHaveLength(1);
    expect(record.fights[0]).toMatchObject({d:18,cap:3,in:3,zone:'toxic'});
  });

  it('실제 판정에서 저지탄으로 피한 파열과 유인탄 뒤에 늘어난 기폭만 집계한다',()=>{
    for (const round of ['stop','lure'] as const) {
      const fixture = {depth:15,kit:round,snapshot:inventory(createOperation('계측'))};
      const run = atCheckpoint('계측',fixture);
      const s = startLabEncounter(currentEncounter(run).stage,run.ownedAmmo,undefined,5,[],'current',{},encounterDeckSeed(run));
      const [first,second,third] = s.deck!.hand;
      s.deck!.hand.splice(0,3,{id:first!.id,round},{id:second!.id,round:round==='lure'?'highExplosive':'reinforced'},
        {id:third!.id,round:'standard'});
      const target = s.enemies.find(e=>e.archetype==='burstSac')!;
      s.enemies.forEach(e=>e.grid!.tile=14);
      target.grid!.tile=round==='stop'?2:6;
      target.hp=round==='stop'?12:70;
      if (round==='lure') s.enemies[0]!.grid!.tile=8;
      const slots=s.deck!.hand.slice(0,3);
      const input={turn:0,targetId:target.id,magazine:slots.map(c=>c.round),copyIds:slots.map(c=>c.id)};
      const metrics:Record<string,number>={};
      const audit=expeditionAudit(metrics,{}).volley(s,input,4);
      const frames=[...resolveLabVolley(selectStartingTarget(s,target.id),input.magazine,{},'current',input)];
      frames.forEach(audit.observe);
      audit.finish(frames.at(-1)!.state);
      if (round==='stop') expect(metrics).toMatchObject({stopMoves:1,rupturePrevented:1});
      else expect(metrics).toMatchObject({lureMoves:1,extraBlastHits:1});
    }
  });
});
