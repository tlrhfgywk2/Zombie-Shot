import { bossCue, flowerOpen, hearingDamage, rootDamage } from './descentBoss';
import { drawSchedule } from './ammoDeck';
import { extraDraws, type LabEncounter, type LabFrame } from './labEncounter';
import type { forecastActions } from './labMonsters';

type Forecast = ReturnType<typeof forecastActions>;

// 적 행동으로 시계가 초기화되기 직전의 판정을 읽는다. 다음 손에 섞일 탄종은 표시하지 않는다.
export function descentForecast(state: LabEncounter, frames: LabFrame[]) {
  const current = state.enemies[0]!;
  if (!current?.flower && !current?.hearing) return '';
  const projected = frames.find(f => f.kind === 'turn')?.state.enemies[0] ?? current;
  const end = frames.at(-1)?.state;
  const opening = (label: string, result: string, note: string) =>
    `<div><strong>${label}</strong><b class="${end?.phase === 'defeat' ? 'fatal-intent' : ''}">${result}${end?.phase === 'defeat' ? ' · 치명' : ''}</b></div><p>${note}</p>`;
  if (!projected.hp) return opening('처치 예상', '받을 피해 0', '적 행동과 환경 피해 취소');
  const f = projected.flower;
  if (f) {
    const blocked = f.loss >= f.threshold;
    const until = 3 - (f.turn - 1) % 3;
    const stateLabel = flowerOpen(f) ? `만개 ×1.5 · ${f.until}턴까지` :
      f.openedAt ? '개방 종료' : `잎 ${f.leaves}/3${f.leaves === 1 ? ' · 다음 직격 직후 만개' : ''}`;
    const progress = blocked ? '뿌리 관통 차단' : f.openedAt && !flowerOpen(f) ? '이번 턴 처치 시 안전' :
      `차단 ${f.loss}/${f.threshold}` + (f.openedAt ? ` · ${f.threshold - f.loss} 더 필요` : '');
    const damage = rootDamage(f);
    const incoming = blocked ? '피해 0' : until === 1 ? `관통 피해 ${damage}` : `${until}회 사격 후 관통 2`;
    const discharge = frames.findIndex(frame => frame.kind === 'shot' && !!frame.shot.chargeSpent);
    const before = discharge > 0 ? frames[discharge - 1]!.state.enemies[0] : current;
    const notice = discharge >= 0 && before?.flower?.leaves ? ' · 개방 전 방출은 차단 제외' : '';
    return opening(`${f.turn}턴 · ${stateLabel}`, incoming, progress + notice);
  }
  const h = projected.hearing!;
  const damage = hearingDamage(h);
  const even = h.turn % 2 === 0;
  const over = h.shots > h.limit;
  const strike = even ? `${over ? '초과 · 강타' : damage ? '붕괴' : '강타'} ${damage}` :
    over ? '초과 · 다음 강타 2' : h.shots ? `다음 안전 ${h.limit - h.shots}발` : `${h.turn + 1}턴에 판정`;
  const poison = state.zone === 'toxic' && h.turn % 5 === 0 && (state.playerHp ?? 0) > damage ? ' · 독성 1' : '';
  const after = h.shots === current.hearing!.shots ? '' : ` · 장전 시 ${h.shots}/${h.limit}`;
  const pair = `다음 쌍 한도 ${h.nextLimit}발 · 8턴부터 짝수 턴 최소 1`;
  return opening(`${h.turn}턴 · ${bossCue(current)}${after}`, strike + poison, pair);
}

export function drawForecast(state: LabEncounter, preview: LabFrame[], loaded: number, capacity: number) {
  if (!state.deck || preview.at(-1)?.state.phase !== 'planning') return '';
  const scales = preview.some(f => f.kind === 'approach' && f.action === 'scales');
  const bonus = extraDraws(state, loaded, capacity);
  if (!scales && !state.perks?.includes('reload')) return '';
  const { scheduled, reduction } = drawSchedule(state.deck, bonus, scales);
  const retained = preview.find(f => f.kind === 'turn')?.state.deck?.retained;
  const penalty = scales ? `인분 · 다음 뽑기 ${scheduled} → ${scheduled - reduction}발` :
    bonus ? `부분 장전 · 다음 뽑기 +${bonus}발` : '추가 뽑기 없음';
  return penalty + (retained ? ` · 보존 ${retained}발 별도` : '');
}

export function destinationForecast(state: LabEncounter, forecast?: Forecast) {
  const selected = state.enemies.find(e => e.id === state.targetId);
  if (!selected || !forecast || selected.flash) return '';
  if (selected.archetype === 'galeWing') {
    for (const i of [0, 1]) {
      const steps = state.enemies.flatMap(e => {
        const step = forecast.steps.get(e.id)?.[i];
        return step && !step.unknown ? [step] : [];
      });
      const to = steps.find(step => step.pulledTo !== undefined)?.pulledTo;
      if (to !== undefined) return `<span><b>${i ? '다음' : '이번'} 턴</b> ${to}칸으로 당김 · 행동 후 <strong>${steps.map(s => s.tile).join(' · ')}칸</strong></span>`;
    }
  }
  if (selected.flight === 'airborne') {
    const next = forecast.steps.get(selected.id)?.[0];
    if (next) return `<span><b>이번</b> 급강하 → <strong>${next.tile}칸</strong></span><span><b>다음</b> 착지 · 직격 <strong>×1.5</strong></span>`;
  }
  return '';
}
