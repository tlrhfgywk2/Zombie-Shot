import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { canAdvance, resolveLabVolley, resolveThrow, selectStartingTarget, type LabEncounter } from '../prototype/labEncounter';
import { MAX_TILE, throwTargets, type ThrowAim, type Throwable } from '../prototype/throwables';
import type { VolleyInput } from '../run/campaign';
import { publicBattle } from './ExpeditionPolicy';

function* aims(s:LabEncounter,item:Throwable) {
  const itemId = item.id;
  const points:ThrowAim[] = item.kind==='flash'
    ? s.enemies.filter(e=>e.hp).map(e=>({itemId,targetId:e.id}))
    : Array.from({length:MAX_TILE+1},(_,center)=>({itemId,center}));
  const seen = new Set<string>();
  for (const aim of points) {
    const {targets,valid} = throwTargets(s,aim);
    if (!valid) continue;
    // 즉시형은 대상 집합이 같으면 효과가 같다. 디코이는 발사 중 새로 들어오는 적도 고려한다.
    const key = targets.map(e=>e.id).join('/');
    if (item.kind!=='decoy' && seen.has(key)) continue;
    seen.add(key);
    yield aim;
  }
}

// 동일한 총기 계획에 투척 하나를 더했을 때의 공개 결과를 비교한다.
// 확정한 뒤에는 바뀐 전장에서 총기 표적과 탄창, 두 번째 투척을 다시 평가한다.
function outcome(state:LabEncounter,kit:LoadoutSnapshot,input:VolleyInput) {
  let end = state;
  let control = 0;
  if (state.phase==='planning' && !canAdvance(state)) {
    const start = selectStartingTarget(state,input.targetId);
    for (const f of resolveLabVolley(start,input.magazine,kit,'current',{...input,forecast:true},true)) {
      end = f.state;
      if (f.kind!=='approach') continue;
      if (f.action==='decoy') control+=9;
      if (f.action==='scales' || f.action==='wingbeat') control-=14;
    }
  }
  if (end.phase==='defeat') return -10000;
  const hp = end.playerHp! * 120;
  if (end.phase==='victory') return hp + 10000;
  for (const e of end.enemies) if (e.hp && !e.part) {
    const tile = e.grid!.tile;
    control += Math.min(5,tile)*3 + (e.slow ? 4 : 0);
    if (e.archetype==='burstSac' && tile<=2) control-=48;
  }
  return hp + control + end.stats.hpRemoved + end.stats.kills*22;
}

export function decideThrow(state:LabEncounter,kit:LoadoutSnapshot,input:VolleyInput):ThrowAim|undefined {
  if (!state.throwables?.some(Boolean) || canAdvance(state)) return;
  const s = selectStartingTarget(publicBattle(state),input.targetId);
  const save = outcome(s,kit,input);
  let best = 0;
  let result:ThrowAim|undefined;
  const seen = new Set<string>();
  for (const item of s.throwables!) {
    if (!item || seen.has(item.kind)) continue;
    seen.add(item.kind);
    const cost = item.kind==='frag' ? (s.boss ? 14 : 32) : item.kind==='flash' ? 12 : item.kind==='pressure' ? 7 : 6;
    for (const aim of aims(s,item)) {
      const after = resolveThrow(s,aim,kit);
      if (after===s) continue;
      const benefit = outcome(after,kit,input)-save-cost;
      if (benefit>best) {
        best = benefit;
        result = aim;
      }
    }
  }
  return result;
}
