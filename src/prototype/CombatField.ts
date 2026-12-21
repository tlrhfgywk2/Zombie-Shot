import { nextWave } from './reinforcements';
import { ZONES } from './tactics';
import { isV17OrLater, isV16OrLater } from '../data/previousAttachmentBalance';
import type { GamePresentation } from '../presentation/GamePresentation';
import type { CombatController } from './CombatController';
import { combatIcon } from './CombatIcons';
import { magazineMovementPercent } from './attachmentEffects';
import { MONSTERS, distanceLabel } from './labArena';
import { formatCharge, shockHelp } from './weaponCharge';
import { enemyIntent, enemyPrepared, type LabFrame } from './labEncounter';
import { burstSacDanger, movement, runThreatForecast } from './labMonsters';
import { BURST_SAC } from './runEnemyTuning';
import { heatMultiplierLabel, html } from './labDom';
import { knownAmmo as ammo } from './rules';
import { hasHeavyKick } from './visualRecoil';

const format = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
const stepFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const phaseNames = {
  planning: '사격 준비',
  firing: '자동 사격 중',
  approach: '감염체 행동',
  victory: '승리',
  defeat: '패배',
};

export const combatField = `<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${combatIcon('heat')} 무기 열 <b data-weapon-heat></b></div><div data-shock-hud hidden>${combatIcon('shock')} 충격 <b data-weapon-charge></b></div><div>타격 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;

export function renderCombatField(root: HTMLElement, scene: GamePresentation, game: CombatController, kind?: LabFrame['kind'] | 'reset', preview: LabFrame[] = []) {
  const el = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const { state } = game;
  const last = game.frames.at(-1);
  el('[data-phase-label]').textContent = preview.length ? '사격 후 행동 예상' : phaseNames[state.phase];
  const conditions = root.querySelector<HTMLElement>('[data-conditions]');
  if (conditions) {
    const wave = (state.bossFloor ?? 0) > 1;
    conditions.textContent = wave ? '증원 2기 · ' + nextWave(state.turns) + '턴 후'
      : state.zone ? ZONES[state.zone].name + (state.zone === 'toxic' ? ' · 피해까지 ' + (5 - state.turns % 5) + '턴' : '') : '';
  }
  const expended = state.phase === 'planning' ? 0 : game.frames.filter(f => f.kind === 'shot' || f.kind === 'support').length;
  scene.setAttachments(game.loadout, game.slots.length);
  scene.setLabRounds(Math.max(0, game.slots.filter(Boolean).length - expended));
  if (kind === 'shot' && last?.kind === 'shot')
    scene.showLabShot(
      last.targetId,
      ammo[last.shot.round].name,
      hasHeavyKick(last.shot.round),
      last.shot.explosion?.power,
    );
  if (kind === 'approach' && last?.kind === 'approach') scene.showLabAction(last.actorId, last.action);
  if (kind && last?.kind === kind)
    for (const event of last.events) if (event.type === 'burst' || event.type === 'rupture') scene.showLabBurst(event.enemyId);
  scene.setLabEnemies(
    state.enemies.map((e) => ({ ...e, ...e.position, small: e.origin === 'division', prepared: enemyPrepared(e) })),
    state.targetId,
    state.arena,
  );
  scene.setWeaponHeat(state.weaponHeat, kind === 'reset' || kind === 'victory' || kind === 'defeat');
  el('[data-weapon-heat]').textContent = format.format(state.weaponHeat);
  el('[data-shock-hud]').hidden = !isV17OrLater(game.era);
  const rate = state.weaponChargeRate ? ` (+${formatCharge(state.weaponChargeRate)}/턴)` : '';
  el('[data-weapon-charge]').textContent = formatCharge(state.weaponCharge) + rate;
  el('[data-shock-hud]').title = game.era === 'current' ? shockHelp : '';
  el('[data-heat-multiplier]').textContent = heatMultiplierLabel(state.weaponHeat);
  el('[data-turns]').textContent = String(state.turns);
  const restoredShields = new Map(last?.events.flatMap(event =>
    event.type === 'shieldRestore' ? [[event.enemyId, event.amount] as const] : []));
  const projected = preview.find(f => f.kind === 'turn')?.state;
  const movementPercent = magazineMovementPercent(game.loadout, game.era);
  const forecasts = preview.at(-1)?.state.phase !== 'victory' && state.playerHp !== undefined && state.phase === 'planning' && projected?.playerHp !== 0
    ? runThreatForecast(state.arena, projected?.enemies ?? state.enemies, movementPercent) : undefined;
  // 이번 턴에 앞선 감염체가 깎을 체력까지 반영해 사망 위험을 표시한다.
  const forecastHp = projected?.playerHp ?? state.playerHp ?? 0;
  let remainingHp = forecastHp;
  const strip = el('.lab-targets');
  const previous = strip.querySelector<HTMLElement>('[aria-pressed=true]')?.dataset.target;
  const scroll = strip.scrollLeft;
  strip.innerHTML = state.enemies
    .filter((e) => e.hp > 0 || e.revivalPending)
    .map((e) => {
      const name = e.origin === 'division' ? '소형 잔존자' : MONSTERS[e.archetype].name;
      if (e.revivalPending) return `<button class="target-card" disabled><strong>${e.order} · ${name}</strong><span>↻ 부활 대기 · 체력 1${e.maxShield ? ' · 보호막 0' : ''}</span></button>`;
      const acting = projected?.enemies.find(other => other.id === e.id && other.hp > 0) ?? e;
      const step = acting.position.x || acting.position.z ? movement(acting, undefined, movementPercent) : 0;
      const intent = e.awaitingPlanning ? '분열 직후 · 대기' : enemyIntent(acting) +
        (step && state.playerHp !== undefined ? ' ' + stepFormat.format(step) + '\u00a0m' : '');
      const forecast = forecasts?.get(e.id);
      let warning = '';
      if (forecast) {
        const { inTurns, threat } = forecast;
        const hp = inTurns === 1 ? remainingHp : forecastHp;
        const fatal = hp > 0 && (threat.damage === undefined || hp <= threat.damage);
        if (inTurns === 1) remainingHp -= threat.damage ?? hp;
        const attack = threat.damage === undefined ? '접촉 즉사' : `피해 ${threat.damage}${fatal ? ' · 치명' : ''}`;
        warning = `<span class="threat-forecast" data-threat-turn="${inTurns}"><span>${inTurns === 1 ? '이번 턴' : '다음 턴'} 예상</span> <strong${fatal && inTurns === 1 ? ' class="fatal-intent"' : ''}>${attack}</strong></span>`;
      }
      const currentSac = e.archetype === 'burstSac' && isV16OrLater(game.era);
      const distance = currentSac ? stepFormat.format(Math.hypot(e.position.x, e.position.z)) + '\u00a0m' : distanceLabel(e.position).replace(' m', '\u00a0m');
      if (burstSacDanger(e)) warning += `<span class="threat-forecast" data-rupture-warning><strong class="fatal-intent">사망 파열 · ${state.playerHp === undefined ? '작전 ' : ''}${BURST_SAC.damage} 피해${state.playerHp === 1 ? ' · 치명' : ''}</strong></span>`;
      const statuses = [
        e.hiveStacks ? `<span>군체 ×${e.hiveStacks}</span>` : '',
        currentSac && !burstSacDanger(e) ? `<span>사망 파열 ${BURST_SAC.radiusMeters} m 이내</span>` : '',
        e.ownerId ? '<span>새끼</span>' : '',
        e.wound ? `<span>${combatIcon('wound')} 상처 ${e.wound}</span>` : '',
        e.vulnerable ? `<span>${combatIcon('vulnerability')} 취약 +${e.vulnerable.percent}% · ${e.vulnerable.remaining}턴</span>` : '',
        e.explosionStack ? `<span title="${state.deck?.physical ? '전장의 모든 생존 감염체에 기존 폭발치만큼 피해 · 기폭 개조 시 소모 없음' : game.era === 'current' ? '전장의 모든 생존 감염체에 기존 폭발치만큼 피해 · 중심 폭발치 1 소모' : '기존 폭발치만큼 기폭'}">${combatIcon('explosive')} 폭발치 ${e.explosionStack}</span>` : '',
      ].filter(Boolean);
      const recovered = restoredShields.get(e.id);
      const shield = e.maxShield ? `<span class="enemy-shield">${combatIcon('shield')} 보호막 ${e.shield} / ${e.maxShield}</span>
        <i class="shield-bar" aria-hidden="true"><i style="width:${100 * e.shield / e.maxShield}%"></i></i>
        ${recovered ? `<span class="enemy-shield">↻ 보호막 +${recovered} 회복</span>` : ''}` : '';
      return `<button class="target-card" data-target="${html(e.id)}" aria-pressed="${state.targetId === e.id}" ${state.phase === 'planning' ? '' : 'disabled'}>
        <strong>${e.order} · ${name}</strong><b>${format.format(e.hp)} / ${format.format(e.maxHp)} 체력</b>
        <i><i style="width:${(100 * e.hp) / e.maxHp}%"></i></i>
        ${shield}<span>${distance} · ${intent}</span>${warning}
        ${statuses.length ? `<em class="lab-target-statuses">${statuses.join('')}</em>` : ''}</button>`;
    })
    .join('') + (state.divisionQueue.length ? `<span class="spawn-queue">분열 대기 ${state.divisionQueue.length}마리</span>` : '');
  strip.scrollLeft = scroll;
  const selected = strip.querySelector<HTMLElement>('[aria-pressed=true]');
  if (selected && previous !== state.targetId && strip.scrollWidth > strip.clientWidth) {
    strip.scrollLeft += selected.getBoundingClientRect().left - strip.getBoundingClientRect().left
      - (strip.clientWidth - selected.offsetWidth) / 2;
  }
}
