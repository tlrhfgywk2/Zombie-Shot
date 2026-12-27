import { attachmentDefinition, attachmentOrder } from '../data/attachmentDefinitions';
import { ARMS } from '../prototype/finalBoss';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { countRounds } from '../prototype/ammoDeck';
import { quickExchange, resolveLabVolley, resolveThrow, selectStartingTarget, startLabEncounter, type LabEncounter, type LabFrame } from '../prototype/labEncounter';
import type { Zone } from '../prototype/tactics';
import { runEra, createV27Operation, combatLoadout, createOperation, createV26Operation, currentEncounter, encounterDeckSeed, enterEncounter, finishFight, replayFight,
  type RunState, type VolleyInput } from '../run/campaign';
import { positionAt, routeOptions } from '../run/content';
import { D, operationAt } from '../run/operation';
import { readRun } from '../run/save';
import { serializeRun } from '../run/saveLog';
import { type Arm, wanted, CURRENT_POLICY, decideCamp, decideVolley, exchangeChoice, POLICY, type Plan } from './ExpeditionPolicy';
import { decideThrow } from './ExpeditionThrows';
import { expeditionAudit } from './ExpeditionAudit';
import { THROWABLES } from '../prototype/throwables';

type Counts = Record<string,number>;
function add(data: Counts, key: string, count=1) { data[key] = (data[key] ?? 0) + count; }
const profile = (r: RunState) => getMagazineCapacity(combatLoadout(r),undefined,'p220',runEra(r),0);
export function inventory(r: RunState) {
  return { copies:r.copies!, perks:r.perks!, attachments:r.attachments, attachmentLevels:r.attachmentLevels,
    ownedAttachments:r.ownedAttachments, nextId:r.nextId!, hp:r.hp, credits:r.credits };
}
export type Snapshot = ReturnType<typeof inventory>;
export const kits = ['plain','chamber','stop','lure','overcharge','corrosion',...Object.keys(THROWABLES)];
export interface Fixture {
  depth:number; capacity?:number; zone?:Zone; hp?:number; snapshot:Snapshot;
  arm?:Arm; edition?:26|27|28; kit?:string; experiments?:RunState['experiments'];
}

function operation(seed:string,params:Pick<Plan,'edition'|'experiments'|'arm'>) {
  const { arm, experiments } = params;
  const edition = params.edition ?? (arm==='V27' ? 27 : 28);
  if (arm !== undefined && (edition===26 || (edition===27 ? arm!=='V27' : arm!=='A32' && arm!=='C32')))
    throw Error('실험군과 판본이 일치하지 않습니다.');
  const run = edition===26 ? createV26Operation(seed,POLICY) :
    edition===27 ? createV27Operation(seed,CURRENT_POLICY,seed,'deck',experiments) :
    createOperation(seed,CURRENT_POLICY,seed,'deck',experiments,arm === 'A32' ? arm : 'C32');
  if (run.version!==edition || !!run.throwables !== (edition>=27) ||
      (edition===28 && (run.sampler!==(arm ?? 'C32') || !!run.attachmentBags!==(run.sampler==='C32'))))
    throw Error('원정 실험 판본 또는 추첨기 불일치');
  return run;
}

function measuredRules(run:RunState) {
  const era = runEra(run);
  const items = attachmentOrder(era);
  const rarity = items.map(id=>attachmentDefinition(id,era)!.rarity);
  const counts = (['common','advanced','rare'] as const).map(t=>rarity.filter(r=>r===t).length);
  const current = run.version === 28;
  if (counts.join('/')!==(current ? '10/19/3' : '10/13/4') ||
      items.length!==(current ? 32 : 27) || new Set(items).size!==items.length) throw Error('부착물 목록 불일치');
  return { edition:run.version, arm:run.sampler ?? ('V'+run.version), sampler:run.sampler ?? 'independent-v27',
    eligibility:current ? 'chamber-only-v28' : 'legacy', pool:items.length, counts };
}

export function atCheckpoint(seed: string, f: Fixture) {
  // 지정 지대가 실제로 나오는 시드를 찾는다. 손패와 피해, 판정 결과는 고르지 않는다.
  let attempt = 0;
  let key = seed;
  while (f.zone && operationAt(D,f.depth,key).routes[0]!.zone !== f.zone) {
    if (++attempt > 100) throw Error('지대 시드 없음');
    key = seed + '-' + attempt;
  }
  const r = operation(key,f);
  Object.assign(r, structuredClone(f.snapshot));
  for (const id of [...r.ownedAttachments,...Object.values(r.attachments)]) {
    if (!attachmentDefinition(id,runEra(r)) || !r.ownedAttachments.includes(id))
      throw Error('판본에 맞지 않는 고정 장비 ' + id);
  }
  if (f.kit) {
    if (r.version<27 || !kits.includes(f.kit)) throw Error('고정 실험 조건 오류');
    const kind = Object.keys(THROWABLES).find(k=>k===f.kit) as keyof typeof THROWABLES|undefined;
    r.throwables = [kind ? {id:'fixed-1',kind} : null,null];
    if (f.kit==='chamber' && !r.perks!.includes('chamber')) r.perks!.push('chamber');
    if (f.kit==='stop' || f.kit==='lure' || f.kit==='overcharge') {
      const round = f.kit==='overcharge' ? 'reinforced' : 'standard';
      const i = r.copies!.findIndex(c=>c.round===round && !c.mod);
      if (i<0) throw Error('실험용 실탄 없음');
      const copy = r.copies![i]!;
      r.copies![i] = f.kit==='overcharge' ? {...copy,mod:'overcharge'} : {...copy,round:f.kit};
    }
  }
  const {standard,...owned} = countRounds(r.copies!);
  r.standardCount = standard;
  r.ownedAmmo = owned;
  if (f.hp) r.hp = f.hp;
  r.depth = f.depth;
  r.encounters = r.depth - 1;
  r.schedule = [];
  for (let d = r.depth - positionAt(r.depth,r.version) + 1; d <= r.depth; d++)
    r.schedule.push(routeOptions(key,d,r.schedule,'grid-v1',r.version)[0]!);
  if (f.capacity) {
    const magazine = f.capacity === 3 ? 'lightweightMagazine' : f.capacity === 5 ? 'extendedMagazine' :
      f.capacity === 6 ? 'openingExtendedMagazine' : undefined;
    if (magazine) {
      r.attachments.magazine = magazine;
      if (!r.ownedAttachments.includes(magazine)) r.ownedAttachments.push(magazine);
    } else delete r.attachments.magazine;
  }
  return r;
}

export class SimulationError extends Error {
  constructor(public kind: 'invalid' | 'stall' | 'timeout', message:string) {super(message);}
}

export function fight(run: RunState, plan: Plan, verify = false) {
  const encounter = currentEncounter(run);
  const kit = combatLoadout(run);
  let state = startLabEncounter(encounter.stage,run.ownedAmmo,undefined,run.hp,encounter.appliedMutationIds,runEra(run),kit,encounterDeckSeed(run));
  const commands: VolleyInput[] = [];
  const received: Counts = {};
  const metrics: Counts = {};
  const audit = expeditionAudit(metrics,kit);
  audit.check(state);
  // 초동 확장은 일반 냉각 로그가 없다. 기본 요청량을 넘어 실제로 지급된 첫 손만 센다.
  if (kit.magazine==='openingExtendedMagazine' &&
      state.deck!.hand.filter(c=>c.mod!=='light').length>state.deck!.drawPerTurn)
    add(metrics,'gear.'+kit.magazine);
  const openings: number[] = [];
  const pairs: {shots:number; limit:number; turn:number; resolved:boolean}[] = [];
  const enemyName = (id: string) => state.boss ? id : state.enemies.find(e => e.id === id)?.archetype ?? id;
  let firstKill: string | undefined;
  let firstAim: string | undefined;
  let hp = state.playerHp!;
  let last: LabEncounter | undefined;
  while (state.phase === 'planning') {
    if (state.turns >= 60) throw new SimulationError('timeout','전투 60턴 초과');
    const exchange = exchangeChoice(state,kit,plan);
    if (exchange !== undefined) {
      const swapped = quickExchange(state,exchange);
      if (swapped===state) throw new SimulationError('invalid','교환 거부');
      if (state.throwables) commands.push({targetId:state.targetId,turn:state.turns,magazine:[],copyIds:[],swapId:exchange});
      if (kit.grip==='burnGrip' && metrics.standardExhausted && swapped.deck!.shuffleIndex>state.deck!.shuffleIndex)
        add(metrics,'burnReshuffles',swapped.deck!.shuffleIndex-state.deck!.shuffleIndex);
      state = swapped;
      audit.check(state);
    }
    let rng = state.throwables ? audit.randomness(state) : '';
    let input = decideVolley(state,kit,plan);
    let throws = 0;
    while (state.throwables) {
      const aim = decideThrow(state,kit,input);
      audit.unchanged(state,rng);
      if (!aim) break;
      if (++throws>2) throw new SimulationError('stall','투척 슬롯 수 초과');
      const targeted = selectStartingTarget(state,input.targetId);
      const next = resolveThrow(targeted,aim,kit);
      if (next===targeted) throw new SimulationError('invalid','투척 거부');
      audit.thrown(targeted,aim,next);
      if (next.phase!=='planning' && state.decoys?.length) add(metrics,'decoyMisses',state.decoys.length);
      commands.push({targetId:input.targetId,turn:state.turns,magazine:[],copyIds:[],throwAim:aim});
      if (next.stats.kills>state.stats.kills) firstKill ??= 'frag';
      if (hp!==next.playerHp) {
        add(metrics,'hitsTaken');
        add(received,'rupture',hp-next.playerHp!);
        hp=next.playerHp!;
      }
      state = next;
      audit.check(state);
      if (state.phase!=='planning') break;
      rng = audit.randomness(state);
      input = decideVolley(state,kit,plan);
    }
    if (throws===2) add(metrics,'doubleThrow');
    if (state.phase!=='planning') break;
    if (state.deck!.exchanged !== undefined) {
      if (!state.throwables) input.exchangeId = state.deck!.exchanged;
      add(metrics,'exchange');
    }
    commands.push(input);
    firstAim ??= enemyName(input.targetId);
    const capacity = getMagazineCapacity(kit,undefined,'p220',runEra(run),state.turns);
    add(metrics,input.forceCool ? 'cool' : input.advance ? 'advance' : !input.magazine.length ?
      state.deck!.chamber && !input.pass ? 'chamberOnly' : 'pass' : input.magazine.length < capacity ? 'partial' : 'full');
    if (input.dischargeIndex !== undefined || input.dischargeId !== undefined) add(metrics,'release');
    const turn = state.turns + 1;
    const before = state.enemies[0]!;
    let heard = before.hearing?.shots ?? 0;
    let resolved = false;
    function observe(frame:LabFrame) {
      const s = frame.state;
      const delta = hp - s.playerHp!;
      if (delta) {
        const cause = frame.kind === 'approach' ? frame.strike ?? (frame.action === 'ranged' ? enemyName(frame.actorId) : frame.action)
          : frame.events.some(e => e.type === 'rupture') ? 'rupture' : 'poison';
        add(metrics,'hitsTaken');
        add(received,cause,delta);
        hp = s.playerHp!;
      }
      for (const event of frame.events) {
        if (event.type === 'death') firstKill ??= enemyName(event.enemyId);
        if (event.type === 'pull') {add(metrics,'pull'); add(metrics,'pulled',event.targets.length);}
      }
      if (frame.kind === 'shot') {
        heard++;
        add(metrics,'attacks');
        if (frame.shot.explosion) {
          add(metrics,'blasts');
          add(metrics,'covered',frame.shot.explosion.hits.length);
        }
      }
      if (frame.kind === 'support') add(metrics,'supports');
      if (frame.kind === 'fixed') {
        if (!s.enemies.find(e => e.id === frame.hit.target)?.hp) firstKill ??= frame.hit.target;
        add(metrics,frame.hit.method ?? frame.hit.type);
        if (frame.hit.method==='instant') {
          add(metrics,'instantEcho');
          add(metrics,'instantDamage',frame.hit.removed);
        }
      }
      if (frame.kind === 'turn') {
        if (s.boss?.id === 'warden') {
          for (const arm of ['claw','hammer'] as const) {
            const hit = s.boss.interrupted[arm];
            if (ARMS[arm].turns.includes(turn) && state.enemies.some(e => e.id === arm && e.hp)) {
              add(metrics, 'armChecks');
              add(metrics,arm+'Checks');
              if (hit >= ARMS[arm].threshold) {
                add(metrics,'armStops');
                add(metrics,arm+'Stops');
              }
            }
          }
        }
        if (s.boss?.beat) {
          add(metrics,'beats');
          const {beat,records} = s.boss;
          if (beat.success) add(metrics,'beatSuccess');
          if (!beat.missing) {
            add(metrics,'beatPresent');
            add(metrics,'beatWeak',records.find(r=>r.cell===beat.weak-1)!.removed);
            add(metrics,'beatStrong',records.find(r=>r.cell===beat.strong-1)!.removed);
          }
        }
        if (s.boss?.id==='abyss' && s.boss.records.length) {
          add(metrics,'abyssChecks');
          add(metrics,'abyssLoss',s.boss.records.at(-1)!.removed);
        }
        const f = s.enemies[0]?.flower;
        if (f?.openedAt === turn) openings.push(turn);
        if (f && f.loss >= f.threshold && before.flower!.loss < f.threshold) add(metrics,'locked');
      }
      if (frame.kind === 'approach') {
        if (before.flower && turn % 3 === 0) {
          add(metrics,'roots');
          if (!frame.damage) add(metrics,'interrupt');
        }
        if (before.hearing && turn % 2 === 0) {
          resolved = true;
          add(metrics,'slams');
          if (heard > before.hearing.limit) add(metrics,'over');
        }
        if (frame.action === 'interrupted' && !before.flower) add(metrics,'drainStop');
      }
    }
    last = undefined;
    const parity = state.throwables && audit.volley(state,input,capacity);
    for (const frame of resolveLabVolley(selectStartingTarget(state,input.targetId),input.magazine,kit,runEra(run),input,true)) {
      parity?.observe(frame);
      observe(frame);
      last = frame.state;
    }
    if (!last) throw new SimulationError('invalid','탄창 거부 ' + JSON.stringify(input));
    parity?.finish(last);
    if (before.hearing && (turn % 2 === 0 || last.phase !== 'planning'))
      pairs.push({turn,shots:heard,limit:before.hearing.limit,resolved});
    state = last;
  }
  if (verify) {
    const replay = replayFight(run,encounter.id,commands,run.revision);
    if (JSON.stringify(replay?.state) !== JSON.stringify(state)) throw Error('전체 전투 재생 불일치 ' + run.depth);
  }
  // 매 전투마다 운영 코드가 모든 명령을 처음부터 다시 검증하고 정산한다.
  const next = finishFight(run,encounter.id,commands,run.revision);
  const action = next.log.at(-1);
  if (next === run || action?.type !== 'fight') throw new SimulationError('invalid','정산 거부 ' + run.depth);
  const {stats} = state;
  for (const [id,count] of Object.entries(stats.activations)) add(metrics,'gear.'+id,count);

  if (action.result.combatHp !== state.playerHp || action.result.details?.hpRemoved !== stats.hpRemoved ||
      action.result.turns !== state.turns || (next.phase === 'death') !== (state.phase === 'defeat') ||
      Object.values(received).reduce((t,n)=>t+n,0) !== stats.damageTaken) throw Error('전투 집계 불일치 ' + run.depth);
  return {next, row:{d:run.depth,zone:encounter.zone,kind:encounter.kind,cap:profile(run),in:run.hp,out:state.playerHp!,
    win:state.phase === 'victory',turns:state.turns,cause:state.deathCause,received,firstKill,firstAim,metrics,openings,pairs,
    ammo:stats.usedAmmo,damage:stats.damage,removed:stats.hpRemoved,deck:countRounds(run.copies!),gear:run.attachments,
    levels:run.attachmentLevels,perks:run.perks,mods:run.copies!.filter(c=>c.mod).map(c=>c.round + '/' + c.mod),
    ...(run.throwables && { direct:audit.direct,exhausted:audit.exhausted,items:run.throwables.map(i=>i?.kind) }),
    tickets:run.credits,paid:action.settlement.totalCredits,actions:{} as Counts,spent:0}};
}

export function simulate(seed:string, plan:Plan, fixture?:Fixture, verify=false, capture?:(run:RunState)=>void,
  camp = decideCamp) {
  if (fixture && ((fixture.edition && plan.edition && fixture.edition!==plan.edition) ||
      (fixture.arm && plan.arm && fixture.arm!==plan.arm))) throw Error('고정 진입 실험군 불일치');
  let run = fixture ? atCheckpoint(seed,{...fixture,arm:fixture.arm??plan.arm,edition:fixture.edition??plan.edition}) : operation(seed,plan);
  const rules = measuredRules(run);
  if (!Number.isSafeInteger(plan.budget) || plan.budget < 1 || !Object.hasOwn(wanted,plan.build))
    throw Error('탐색 예산 또는 운용 경로 오류');
  const fights: ReturnType<typeof fight>['row'][] = [];
  while (run.phase !== 'victory' && run.phase !== 'death') {
    if (run.revision >= 500) throw new SimulationError('stall','명령 500개 초과');
    if (run.phase === 'combat') {
      capture?.(run);
      const {next,row} = fight(run,plan,verify);
      fights.push(row);
      run = next;
      if (fixture) break;
    } else {
      const next = fixture ? enterEncounter(run,currentEncounter(run).id,0,run.revision) : camp(run,plan);
      if (run === next) throw new SimulationError('invalid',run.depth + '단계 명령 거부 ' + run.phase);
      const action = next.log.at(-1)!;
      const row = fights.at(-1);
      if (row && action.type !== 'enter' && action.type !== 'route') {
        if (action.type==='buyThrowable') {
          add(row.metrics,'purchases');
          add(row.metrics,'buy.'+run.throwableOffer!.kind);
          add(row.metrics,'itemCost',action.cost);
        }
        if (run.phase==='perk' && run.perkOffers?.includes('chamber')) add(row.metrics,'chamberOffered');
        add(row.actions,action.type);
        row.spent += run.credits - next.credits;
      }
      run = next;
    }
  }
  if (verify && !fixture) {
    const save = serializeRun(run);
    const restored = readRun({getItem:()=>save},true,'deck',run.version);
    if (JSON.stringify(restored) !== JSON.stringify(run)) throw Error('종료 원장 재생 실패 ' + run.seed);
  }
  return {run, record:{...rules,seed:run.seed,fights,status:fixture ? fights[0]!.win ? 'clear':'death' : run.phase}};
}
