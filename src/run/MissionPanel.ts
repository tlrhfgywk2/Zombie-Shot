import { RUN_TUNING } from './content';
import { activeNeutral, MISSIONS, MISSION_TUNING, rescueVitals, type MissionState, type MissionStatus } from '../prototype/combatMission';
import { ammoStat } from '../prototype/AmmoStats';
import { html } from '../prototype/labDom';
import type { LabEncounter, LabFrame } from '../prototype/labEncounter';

export const missionStatus: Record<MissionStatus, string> = {
  offered: '선택 임무', active: '도전 중', skipped: '미참여', succeeded: '성공', failed: '실패',
};

function conditions(m: MissionState, state: LabEncounter) {
  const def = m.definition;
  switch (def.kind) {
    case 'rescue': {
      const v = rescueVitals(m);
      return `사격·반향이 끝날 때 거미줄 제거, 생존자 보호 · 거미줄 <b>${v.web}</b> · 생명 <b>${v.survivor}</b>`;
    }
    case 'cache': return `첫 조준 사격 한 턴에 개봉 · 남은 내구도 <b>${m.neutral!.hp} / ${def.threshold}</b>`;
    case 'device': return `첫 직접 타격의 열 ${ammoStat('heat', def.minHeat + '~' + def.maxHeat, '첫 명중의 피해 계산 열 · 양 끝 포함 · 이 탄의 발열은 명중 뒤 적용')} · 양 끝 포함`;
    case 'specimen': return `표본 <b>${state.enemies.find(e => e.id === def.markedId)?.order}번</b>을 마지막에 처치 · 동시 처치 제외`;
  }
}
export function missionForecast(state: LabEncounter, frames: readonly LabFrame[]) {
  const final = frames.at(-1)?.state;
  const m = final?.mission;
  if (!final || !m || state.mission?.status !== 'active') return '';
  const info: string[] = [];
  if (m.definition.kind === 'rescue') {
    const { web, survivor } = rescueVitals(m);
    info.push(web ? '거미줄 ' + web : '거미줄 제거', survivor ? '생존자 체력 ' + survivor : '생존자 사망');
  }
  if (m.definition.kind === 'cache') info.push('남은 내구도 ' + m.neutral!.hp);
  if (m.definition.kind === 'device') info.push(m.contactHeat === undefined ? '장치 미접촉' : '접촉 열 ' + m.contactHeat);
  if (m.status === 'succeeded' || m.status === 'failed') info.push(missionStatus[m.status]);
  if (m.definition.kind === 'specimen' && m.status === 'active') {
    const markedId = m.definition.markedId;
    info.push('표본 체력 ' + final.enemies.find(e => e.id === markedId)!.hp,
      '다른 감염체 ' + final.enemies.filter(e => e.hp > 0 && e.id !== markedId).length + '마리');
  }
  if (m.failureHeal) info.push(healText(final, m));
  if (final?.phase === 'defeat') info.push('전투 패배');
  return info.length ? `<output class="mission-forecast">예상 · ${info.join(' · ')}</output>` : '';
}
function healText(state: LabEncounter, m: MissionState) {
  return `${state.enemies.find(e => e.id === m.failureHeal?.targetId)?.order}번 감염체 체력 +${m.failureHeal!.amount}`;
}

export function missionPanel(state: LabEncounter) {
  const m = state.mission;
  if (!m) return '';
  const def = m.definition;
  const canChoose = state.phase === 'planning' && !state.hasFired;
  const neutral = activeNeutral(m);
  const ongoing = m.status === 'offered' || m.status === 'active';
  const targetNames = { rescue: '거미줄', cache: '보급함', device: '장치', specimen: '표본' };
  const consequence = m.failureMode === 'minor' ? '부상 감염체 하나 체력 최대 +' + MISSION_TUNING.failureHeal : '추가 효과 없음';
  return `<div class="mission-info" data-mission-kind="${def.kind}" data-mission-status="${m.status}">
    <div class="mission-heading"><strong>${MISSIONS[def.kind].name}</strong><span>${missionStatus[m.status]}</span>
      ${canChoose ? `<button data-participate aria-pressed="${m.status === 'active'}">${m.status === 'active' ? '도전 해제' : '도전'}</button>` : ''}
      ${neutral ? `<button data-target="${html(neutral)}" aria-pressed="${state.targetId === neutral}" ${state.phase === 'planning' ? '' : 'disabled'}>${targetNames[def.kind]} 조준</button>` : ''}
    </div>${ongoing ? `<p>${conditions(m, state)}</p>
    <small>성공 후 승리 +${RUN_TUNING.missionSuccessBonus}장 · 실패 시 ${consequence}</small>` : ''}
    ${m.contactHeat !== undefined ? `<b>접촉 열 ${m.contactHeat}</b>` : ''}
    ${m.failureHeal ? `<small>${healText(state, m)}</small>` : ''}
    </div>`;
}
