import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { isSupport } from '../prototype/ammoCatalog';
import { assertOwnership, exhausts } from '../prototype/ammoDeck';
import { RUPTURE_TILES } from '../prototype/combatGrid';
import { firingPlan } from '../prototype/firingPlan';
import { resolveLabVolley, resolveThrow, selectStartingTarget, type LabEncounter, type LabFrame } from '../prototype/labEncounter';
import { BURST_SAC } from '../prototype/runEnemyTuning';
import { throwTargets, type ThrowAim } from '../prototype/throwables';
import type { VolleyInput } from '../run/campaign';
import { publicBattle } from './ExpeditionPolicy';

// 다음 손패와 그 손패의 예열은 예고 대상에서 제외한다.
function visibleState(s:LabEncounter) {
  return [s.playerHp,s.stats.hpRemoved,s.targetId,s.decoys,s.throwables,s.weaponCharge,s.weaponChargeRate,
    s.enemies.map(e=>[e.id,e.hp,e.shield,e.grid?.tile,e.grid?.credit,e.slow,e.flash,e.wound,e.explosionStack,e.vulnerable])];
}
function visibleFrame(f:LabFrame) {
  return JSON.stringify([f.kind,...visibleState(f.state),f.kind==='cleanup' ? null : f.state.weaponHeat,
    // 뽑기 전까지 예약량을 대조한다. 정산 후 실제 덱만 뽑기를 마친다.
    f.entry?.exhausts,f.entry?.returned,f.kind==='cleanup' ? null : f.state.redDotDraws,
    f.kind==='shot' ? [f.shot.index,f.shot.round,f.shot.damage,f.shot.movement] :
      f.kind==='approach' ? [f.actorId,f.action,f.damage] : null,
  ]);
}

// 정책의 입력을 고른 뒤 별도 관측기로만 실행한다. 관측치는 후보 점수에 전달하지 않는다.
export function expeditionAudit(metrics:Record<string,number>,kit:LoadoutSnapshot) {
  const add = (key:string,n=1) => { metrics[key]=(metrics[key]??0)+n; };
  const direct:Record<number,number[]> = {};
  const exhausted:number[] = [];

  function check(s:LabEncounter) {
    if (!s.throwables) return;
    assertOwnership(s.deck!);
    add('ownershipChecks');
  }
  function randomness(s:LabEncounter) {
    return JSON.stringify([s.deck,s.enemies.map(e=>e.cocoon?.key)]);
  }
  function unchanged(s:LabEncounter,original:string) {
    if (!s.throwables) return;
    if (randomness(s)!==original) throw Error('후보 탐색 중 난수·덱 변경');
    add('rngChecks');
  }
  function thrown(s:LabEncounter,aim:ThrowAim,after:LabEncounter) {
    const projected = resolveThrow(publicBattle(s),aim,kit);
    if (JSON.stringify(visibleState(projected))!==JSON.stringify(visibleState(after))) throw Error('투척 예고 불일치');
    add('previewThrows');
    const item = s.throwables!.find(i=>i?.id===aim.itemId)!;
    const targets = throwTargets(s,aim).targets;
    add('throws');
    add('throw.'+item.kind);
    if (!targets.some(t=>t.id===s.targetId)) add('splitTargets');
    if (!targets.length) add('emptyGround');
  }
  function volley(s:LabEncounter,input:VolleyInput,capacity:number) {
    const entries = firingPlan(s,capacity,input.magazine,input)?.entries;
    if (!entries) throw Error('검증 대상 장전 거부');
    const attacks = entries.filter(e=>!isSupport(e.copy.round)).length;
    if (attacks===1) add(entries.length>1 ? 'supportedSolo':'bareSolo');
    if (attacks===2) add('twoAttack');
    if (input.reserveId!==undefined) {
      add('carryAttempt');
      if (kit.grip==='returnGrip') add('returnReservations');
    }
    const chamber = s.deck!.chamber;
    const publicStart = selectStartingTarget(publicBattle(s),input.targetId);
    const expected = Array.from(resolveLabVolley(publicStart,input.magazine,kit,undefined,{...input,forecast:true},true),visibleFrame);
    const seals = new Set<string>();
    const initialTiles = new Map(s.enemies.map(e=>[e.id,e.grid!.tile]));
    const pulled = new Map<string,number>();
    const lured = new Set<number>();
    let cursor = 0;
    let first = true;
    function observe(frame:LabFrame) {
      if (expected[cursor++]!==visibleFrame(frame)) throw Error('결정론적 예고 불일치 '+s.turns+'턴 '+frame.kind);
      add('previewFrames');
      if (frame.kind==='approach' && frame.decoyResult) {
        add('decoy.'+frame.decoyResult);
        if (frame.decoyResult==='lured') {
          const tile = frame.state.enemies.find(e=>e.id===frame.actorId)!.grid!.tile;
          const order = s.decoys!.find(d=>d.center===tile)!.order;
          lured.add(order);
        }
      }
      if (frame.kind==='shot' || frame.kind==='support') {
        const current = frame.entry!;
        if (entries![current.ordinal-1]?.eventId!==current.eventId) throw Error('발사 순서 불일치');
        if (current.exhausts || exhausts(s.deck!,current.copy)) {
          if (exhausted.includes(current.copy.id)) throw Error('중복 소진');
          exhausted.push(current.copy.id);
          if (current.copy.round==='standard') add('standardExhausted');
        }
        if (current.returned) add('returned');
        if (first && chamber) {
          add('chamberFired');
          if (['copy','follow_up'].includes(chamber.round) || entries!.some(e=>e.cell!==null && e.copy.round==='lead_round'))
            add('blockedCombo');
        }
        first=false;
      }
      if (frame.kind==='shot') {
        const {movement,explosion,hits} = frame.shot;
        const {copy} = frame.entry!;
        (direct[copy.id]??=[]).push(hits.reduce((n,h)=>n+h.removed,0));
        // 같은 사격의 피해가 모두 끝난 뒤에만 기준점을 바꾼다.
        if (explosion) {
          if (copy.mod==='sustain') {
            add('sustainBlasts');
            if (frame.entry!.ordinal===entries!.length) add('sustainLast');
          }
          const center = initialTiles.get(frame.targetId)!;
          for (const {lane} of explosion.hits) {
            const target = frame.state.enemies[lane];
            if (!target || !(pulled.has(target.id) || pulled.has(frame.targetId))) continue;
            if (Math.abs((pulled.get(target.id)??initialTiles.get(target.id)!)-(pulled.get(frame.targetId)??center))>1)
              add('extraBlastHits');
          }
        }
        if (movement) {
          const {id,from,to} = movement;
          initialTiles.set(id,to);
          if (to<from) {
            if (!pulled.has(id)) pulled.set(id,from);
            add('lureMoves');
          }
          if (to>from) {
            pulled.delete(id);
            add('stopMoves');
            if (from<=RUPTURE_TILES && to>RUPTURE_TILES && frame.state.enemies.some(e=>e.id===id && e.archetype==='burstSac'))
              seals.add(id);
          }
        }
      }
      if (frame.kind==='shot' || frame.kind==='echo') for (const e of frame.events)
        if (e.type==='death' && seals.delete(e.enemyId) && initialTiles.get(e.enemyId)!>RUPTURE_TILES)
          add('rupturePrevented',BURST_SAC.damage);
    }
    function finish(end:LabEncounter) {
      if (end.redDotDraws !== undefined) throw Error('레드닷 뽑기 예약 미정산');
      if (expected.length!==cursor) throw Error('예고 프레임 수 불일치');
      if (input.reserveId!==undefined && end.deck!.chamber?.id===input.reserveId) {
        add('carried');
        add('carry.'+end.deck!.chamber.round);
        if (kit.grip==='returnGrip') add('returnCarry.'+end.deck!.chamber.round);
      }
      if (end.phase==='planning') {
        const deck = end.deck!;
        if (exhausted.length!==deck.exhausted!.length || deck.exhausted!.some(c=>!exhausted.includes(c.id)))
          throw Error('실제 소진과 사용한 실탄 ID 불일치');
        if (kit.grip==='burnGrip' && metrics.standardExhausted && deck.shuffleIndex>s.deck!.shuffleIndex)
          add('burnReshuffles',deck.shuffleIndex-s.deck!.shuffleIndex);
        if (kit.grip==='burnGrip' && metrics.standardExhausted) {
          add('burnNextHand');
          const ids = new Set(deck.hand.map(c=>c.id));
          if (ids.size===s.deck!.hand.length && s.deck!.hand.every(c=>ids.has(c.id))) add('burnSameHand');
        }
      }
      if (s.decoys?.length) {
        add('decoyHits',lured.size);
        add('decoyMisses',s.decoys.length-lured.size);
      }
      check(end);
    }
    return {observe,finish};
  }
  return {check,randomness,unchanged,thrown,volley,direct,exhausted};
}
