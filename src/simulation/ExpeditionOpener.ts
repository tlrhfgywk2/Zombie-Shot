import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { quickExchange, type LabEncounter } from '../prototype/labEncounter';
import { combatLoadout, currentEncounter, enterEncounter, finishFight, replayFight, type VolleyInput } from '../run/campaign';
import { decideVolley, exchangeChoice, type Plan } from './ExpeditionPolicy';
import { atCheckpoint, SimulationError, type Fixture } from './ExpeditionRunner';

// 08에서 첫 조준만 교체한다. 같은 실탄과 방출 예약을 유지하고 다음 턴부터 변경된 전장을 다시 판단한다.
export function flightFirst(seed:string, plan:Plan, fixture:Fixture) {
  if (fixture.depth!==8) throw Error('교차 개화 전용 진단');
  const entry = atCheckpoint(seed,fixture);
  const id = currentEncounter(entry).id;
  const active = enterEncounter(entry,id,0,entry.revision);
  const kit = combatLoadout(active);
  const volleys: VolleyInput[] = [];
  let state:LabEncounter;
  for (;;) {
    const replay = replayFight(active,id,volleys,active.revision);
    if (!replay) throw new SimulationError('invalid','교차 개화 명령 거부');
    state = replay.state;
    if (state.phase!=='planning') break;
    if (state.turns>=60) throw new SimulationError('timeout','교차 개화 60턴 초과');
    const exchange = exchangeChoice(state);
    if (exchange!==undefined) state=quickExchange(state,exchange);
    const input = decideVolley(state,kit,plan);
    if (state.deck!.exchanged!==undefined) input.exchangeId=state.deck!.exchanged;
    if (!state.turns) input.targetId=state.enemies.find(e=>e.archetype==='skydancer')!.id;
    volleys.push(input);
  }
  let firstKill;
  const received:Record<string,number> = {};
  const metrics:Record<string,number> = {};
  replayFight(active,id,volleys,active.revision,'current',(s,input,frames)=>{
    const kind = input.magazine.length===getMagazineCapacity(kit,undefined,'p220','current',s.turns) ? 'full':'partial';
    metrics[kind]=(metrics[kind]??0)+1;
    for (const f of frames) {
      if (f.kind==='approach' && f.damage) received[f.action]=(received[f.action]??0)+f.damage;
      if (f.kind==='shot') metrics.attacks=(metrics.attacks??0)+1;
      for (const e of f.events) if (e.type==='death') firstKill??=s.enemies.find(u=>u.id===e.enemyId)!.archetype;
    }
  });
  const run = finishFight(active,id,volleys,active.revision);
  if (run===active) throw new SimulationError('invalid','교차 개화 정산 거부');
  const win = state.phase==='victory';
  const {stats} = state;
  return {run,record:{seed:run.seed,status:win?'clear':'death',fights:[{
    d:8,kind:'elite',cap:getMagazineCapacity(kit,undefined,'p220','current',0),in:entry.hp,out:state.playerHp!,
    win,turns:state.turns,cause:state.deathCause,received,firstKill,firstAim:'skydancer',metrics,openings:[],pairs:[],
    ammo:stats.usedAmmo,damage:stats.damage,removed:stats.hpRemoved,deck:{...run.ownedAmmo,standard:run.standardCount},
    gear:run.attachments,levels:run.attachmentLevels,perks:run.perks,mods:run.copies!.filter(c=>c.mod).map(c=>c.round+'/'+c.mod),
    tickets:entry.credits,paid:run.credits-entry.credits,actions:{},spent:0}]}};
}
