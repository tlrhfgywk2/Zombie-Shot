import { D } from '../run/operation';
import { descentForecast, destinationForecast } from './DescentForecast';
import { woundHelp } from './AmmoStats';
import { bossForecast, partName } from './BossForecast';
import { bindFormPicker, formButton, formStatus } from './FormControl';
import { tileBlastIndices } from './combatGrid';
import { blastRange } from './ammoCatalog';
import { nextWave } from './reinforcements';
import { ZONES } from './tactics';
import { isV19OrLater, isV17OrLater, isV16OrLater } from '../data/previousAttachmentBalance';
import type { GamePresentation } from '../presentation/GamePresentation';
import type { CombatController } from './CombatController';
import { combatIcon } from './CombatIcons';
import { magazineMovementPercent } from './attachmentEffects';
import { MONSTERS, distanceLabel } from './labArena';
import { formatCharge, shockHelp } from './weaponCharge';
import { enemyIntent, enemyPrepared, type LabFrame } from './labEncounter';
import { burstSacDanger, movement, forecastActions, nextAction } from './labMonsters';
import { BURST_SAC } from './runEnemyTuning';
import { heatMultiplierLabel, html } from './labDom';
import { knownAmmo as ammo } from './rules';
import { hasHeavyKick } from './visualRecoil';
import { controlImmune, throwBand, throwTargets } from './throwables';

const format = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
const stepFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const phaseNames = {
  planning: '사격 준비',
  firing: '자동 사격 중',
  approach: '감염체 행동',
  victory: '승리',
  defeat: '패배',
};

export const combatField = `<div class="run-scene-dock"></div><div class="grid-forecast" hidden aria-label="선택 표적의 예상 행동"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${combatIcon('heat')} 무기 열 <b data-weapon-heat></b></div><div data-shock-hud hidden>${combatIcon('shock')} 충격 <b data-weapon-charge></b></div><div>타격 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;

export function renderCombatField(root: HTMLElement, scene: GamePresentation, game: CombatController, kind?: LabFrame['kind'] | 'reset', frames: LabFrame[] = []) {
  const el = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const { state } = game;
  const projectedThrow = game.forecastState;
  const aim = game.aim;
  const item = game.aimingItem;
  const affected = aim && throwTargets(state, aim).targets;
  const range = item && aim?.center !== undefined ? throwBand(item.kind, aim.center) : undefined;
  // 재고 시험장은 적의 현재 행동을 표시하면서 상처만 턴 종료까지 예측한다.
  const preview = state.deck || state.playerHp !== undefined ? frames : [];
  const last = game.frames.at(-1);
  const expedition = state.rules === D;
  el('[data-phase-label]').textContent = aim ? '투척 후 예상' : game.canAdvance ? '후속 개체 대기' : game.canCool ? '강제 냉각 예정' : expedition && game.canPass && !game.canFire ? '대기 시 예상' :
    preview.length ? '사격 후 행동 예상' : phaseNames[state.phase];
  const conditions = root.querySelector<HTMLElement>('[data-conditions]');
  if (conditions) {
    const wave = (state.bossFloor ?? 0) > 1;
    conditions.textContent = [
      state.zone ? ZONES[state.zone].name + (state.zone === 'toxic' ? ' · 피해까지 ' + (5 - state.turns % 5) + '턴' : '') : '',
      wave ? '증원 2기 · ' + nextWave(state.turns) + '턴 후' : '',
    ].filter(Boolean).join(' · ');
  }
  const expended = state.phase === 'planning' ? 0 : game.frames.filter(f => (f.kind === 'shot' || f.kind === 'support') && f.entry?.cell !== null).length;
  scene.setAttachments(game.loadout, game.slots.length);
  scene.setLabRounds(Math.max(0, game.slots.filter(Boolean).length - expended));
  if (game.tactical) {
    scene.setThrowMarkers(range, aim?.targetId, state.decoys ?? []);
    if (kind === 'turn' && !game.skipping && state.decoys?.length && state.playerHp && state.enemies.some(e => e.hp > 0))
      scene.activateDecoys(state.decoys);
    if (state.phase === 'planning' && (game.chamber || game.slots.some(Boolean))) scene.releaseLabSlide();
    if (kind === 'turn' && expended + Number(game.committedCells.includes(-1)) > 0)
      scene.holdLabSlide(!state.deck?.chamber);
  }
  if (kind === 'shot' && last?.kind === 'shot')
    scene.showLabShot(
      last.targetId,
      ammo[last.shot.round].name,
      hasHeavyKick(last.shot.round),
      last.shot.explosion?.power,
    );
  if (kind === 'approach' && last?.kind === 'approach') {
    const pose = last.action === 'slam' ? last.rawDamage === 2 ? 'overload' : last.rawDamage ? 'slam' : 'avoided' : last.action;
    scene.showLabAction(last.actorId, last.strike ?? pose);
  }
  if (kind && last?.kind === kind)
    for (const event of last.events) if (event.type === 'burst' || event.type === 'rupture') scene.showLabBurst(event.enemyId);
  const turn = frames.find(f => f.kind === 'turn')?.state;
  const projected = preview.length ? turn : aim ? projectedThrow : undefined;
  const beforeTurn = preview.filter(f => f.kind === 'shot').at(-1)?.state;
  const projectedById = new Map(projected?.enemies.map(e => [e.id, e]));
  const movementPercent = magazineMovementPercent(game.loadout, game.era);
  const grid = !!state.enemies[0]?.grid;
  el('.lab-field').toggleAttribute('data-grid', grid);
  const counters = preview.filter(f => f.kind === 'approach' && f.action === 'counter');
  const attacks = (state.phase === 'planning' ? preview : game.frames).filter(f => f.kind === 'shot').length;
  const forecastHp = counters.at(-1)?.state.playerHp ?? projected?.playerHp ?? state.playerHp ?? 0;
  const formation = projected?.enemies ?? state.enemies.map(e => e.cocoon && game.formChoice
    ? { ...e, cocoon: { ...e.cocoon, forced: game.formChoice.form ?? undefined } } : e);
  const victory = (preview.at(-1)?.state ?? projectedThrow).phase === 'victory';
  const boss = state.boss && bossForecast(projectedThrow, preview);
  const descent = descentForecast(projectedThrow, preview);
  const forecast = !boss && !descent && !victory && state.phase === 'planning' && forecastHp > 0
    ? forecastActions(state.arena, formation, movementPercent, grid ? forecastHp : Infinity,
      state.zone === 'toxic' && (state.turns + 1) % 5 === 0, projected?.divisionQueue ?? state.divisionQueue, projectedThrow.decoys) : undefined;
  const selectedSteps = forecast?.steps.get(state.targetId);
  const detail = el('.grid-forecast');
  detail.hidden = !selectedSteps && !boss && !descent;
  detail.innerHTML = selectedSteps?.map(({ intent, tile, unknown, pulledTo }, i) =>
    `<span><b>${i ? '다음' : '이번'}</b> ${intent.replace('이번 턴 종료 시 변태', '턴 종료 시 변태')} <strong>${unknown ? '· 성체 미정' : (pulledTo !== undefined ? '견인 ' + pulledTo + ' → ' : '→ ') + tile + '칸'}</strong></span>`).join('') ?? '';
  const special = descent || boss?.detail || (expedition && destinationForecast(projectedThrow, forecast));
  if (special) detail.innerHTML = special;
  el('.lab-field').toggleAttribute('data-descent', !!descent);
  el('.lab-field').toggleAttribute('data-expedition', expedition);
  el('.lab-field').toggleAttribute('data-final', !!boss);
  const planning = state.phase === 'planning';
  const selectedId = planning ? state.targetId
    : last?.kind === 'shot' || last?.kind === 'echo' ? last.targetId : null;
  const secondary = new Set<string>();
  if (planning && state.tileBlast) {
    const origin = state.enemies.findIndex(e => e.id === selectedId);
    for (const i of tileBlastIndices(state.enemies, origin)) {
      if (i !== origin) secondary.add(state.enemies[i]!.id);
    }
  }
  const blastHelp = game.loadout.muzzle === 'compressionDetonator'
    ? '끝 발 기폭은 중심 2배 · 기존 폭발치 전부 소모 · 기폭 개조 제외'
    : isV19OrLater(game.era)
    ? blastRange(state.tileBlast) + '에 기존 폭발치만큼 피해 · 중심 폭발치 1 소모' + (state.deck?.physical ? ' · 기폭 개조 시 소모 없음' : '')
    : '기존 폭발치만큼 기폭';
  scene.setLabEnemies(
    state.enemies.map((e) => ({ ...e, ...e.position,
      rupture: e.grid && burstSacDanger(e) ? 'danger' : forecast?.steps.get(e.id)?.[0]?.danger ? 'approaching' : undefined,
      attacks,
      predictedShots: victory ? undefined : projectedById.get(e.id)?.hearing?.shots,
      pulledTo: forecast?.steps.get(e.id)?.[0]?.pulledTo,
      counterReady: counters.some(f => f.kind === 'approach' && f.actorId === e.id),
      landing: forecast?.steps.get(e.id)?.[0]?.unknown ? undefined : forecast?.steps.get(e.id)?.[0]?.tile, defeated: projectedById.get(e.id)?.hp === 0,
      inBlastRange: secondary.has(e.id), small: e.origin === 'division', prepared: enemyPrepared(e) })),
    selectedId,
    state.arena, state.boss,
  );
  if (kind === 'fixed' && last?.kind === 'fixed') scene.showFixedHit(last.hit);
  scene.setWeaponHeat(state.weaponHeat, kind === 'reset' || kind === 'victory' || kind === 'defeat');
  el('[data-weapon-heat]').textContent = format.format(state.weaponHeat);
  el('[data-shock-hud]').hidden = !isV17OrLater(game.era);
  const rate = state.weaponChargeRate ? ` (+${formatCharge(state.weaponChargeRate)}/턴)` : '';
  el('[data-weapon-charge]').textContent = formatCharge(state.weaponCharge) + rate;
  el('[data-shock-hud]').title = game.loadout.muzzle === 'rapidCharger' ? '즉시 충전 2배 · 턴당 증가 없음'
    : game.loadout.muzzle === 'capacitorCoil' ? '즉시 충전 없음 · 충전당 턴당 획득량 +2'
    : isV19OrLater(game.era) ? shockHelp : '';
  el('[data-heat-multiplier]').textContent = heatMultiplierLabel(state.weaponHeat);
  el('[data-turns]').textContent = String(state.turns);
  const restoredShields = new Map(last?.events.flatMap(event =>
    event.type === 'shieldRestore' ? [[event.enemyId, event.amount] as const] : []));
  // 실제 행동 순서에 따라 치명 여부를 표시한다.
  let remainingHp = forecastHp;
  const strip = el('.lab-targets');
  const previous = strip.querySelector<HTMLElement>('[aria-pressed=true]')?.dataset.target;
  const keepFocus = strip.querySelector('[data-target]:focus-visible');
  const scroll = strip.scrollLeft;
  strip.innerHTML = state.enemies
    .filter((e) => e.hp > 0 || e.revivalPending)
    .map((e) => {
      const name = e.part ? partName(e.id) : e.origin === 'division' ? '소형 잔존자' : MONSTERS[e.archetype].name;
      if (e.revivalPending) return `<button class="target-card" disabled><strong>${e.order} · ${name}</strong><span>↻ 부활 대기 · 체력 1${e.maxShield ? ' · 보호막 0' : ''}</span></button>`;
      const afterShot = projectedById.get(e.id);
      const acting = afterShot?.hp ? afterShot : e;
      const next = forecast?.steps.get(e.id)?.[0];
      const step = !grid && (acting.position.x || acting.position.z) ? movement(acting, undefined, movementPercent) : 0;
      const part = boss?.card(e);
      const intent = part ? part.status : e.awaitingPlanning ? '분열 직후 · 대기'
        : grid && afterShot?.revivalPending ? '부활 대기'
        : grid && afterShot?.hp === 0 ? '처치 예상'
        : grid && victory ? '교전 종료'
        : next?.intent ?? (enemyIntent(acting, movementPercent, nextAction(acting, formation)) +
          (step && state.playerHp !== undefined ? ' ' + stepFormat.format(step) + '\u00a0m' : ''));
      const danger = forecast?.threats.get(e.id);
      let warning = '';
      if (danger) {
        const { inTurns, threat } = danger;
        const hp = inTurns === 1 ? remainingHp : forecastHp;
        const fatal = grid ? forecast!.fatal.has(e.id) : hp > 0 && (threat.damage === undefined || hp <= threat.damage);
        if (inTurns === 1) remainingHp -= threat.damage ?? hp;
        const attack = threat.damage === undefined ? '접촉 즉사' : `피해 ${threat.damage}${fatal ? ' · 치명' : ''}`;
        warning = `<span class="threat-forecast" data-threat-turn="${inTurns}"><span>${inTurns === 1 ? '이번 턴' : '다음 턴'}${grid ? '' : ' 예상'}</span> <strong${fatal && inTurns === 1 ? ' class="fatal-intent"' : ''}>${attack}</strong></span>`;
      }
      const currentSac = e.archetype === 'burstSac' && isV16OrLater(game.era);
      const afterThrow = projectedThrow.enemies.find(enemy => enemy.id === e.id);
      const path = [e.grid?.tile, afterThrow?.grid?.tile, afterShot?.grid?.tile].filter(n => n !== undefined);
      const route = path.filter((n, i) => i === 0 || n !== path[i - 1]).join('→');
      const distance = e.grid ? `거리 ${route}칸` : currentSac ? stepFormat.format(Math.hypot(e.position.x, e.position.z)) + '\u00a0m' : distanceLabel(e.position).replace(' m', '\u00a0m');
      if (e.grid && burstSacDanger(e)) warning += `<span class="threat-forecast" data-rupture-warning><strong class="fatal-intent">처치 시 피해 ${BURST_SAC.damage}${state.playerHp === 1 ? ' · 치명' : ''}</strong></span>`;
      else if (next?.danger) warning += '<span class="threat-forecast" data-rupture-warning>이동 후 파열 위험</span>';
      else if (burstSacDanger(e)) warning += `<span class="threat-forecast" data-rupture-warning><strong class="fatal-intent">사망 파열 · ${state.playerHp === undefined ? '작전 ' : ''}${BURST_SAC.damage} 피해${state.playerHp === 1 ? ' · 치명' : ''}</strong></span>`;
      const counter = counters.find(f => f.kind === 'approach' && f.actorId === e.id);
      const progress = e.bloom ? beforeTurn?.enemies.find(enemy => enemy.id === e.id) ?? e : afterShot ?? e;
      const status = formStatus(e, progress, attacks, game.slots.length, !!counter);
      const survivor = turn?.enemies.find(enemy => enemy.id === e.id && enemy.hp > 0 && enemy.life === e.life);
      const predictWound = planning && survivor && survivor.wound !== e.wound;
      const woundTip = (game.era === 'current' || game.era === 'v28') && !state.legacyFixedWounds
        ? `data-ammo-stat="wound" data-ammo-description="${woundHelp}${predictWound ? ' · 턴 종료 예상 ' + survivor.wound : ''}"` : '';
      const statuses = [
        game.tactical && controlImmune(e) ? '<span class="immune">⬡ 제어 면역</span>' : '',
        afterThrow?.flash && !next ? '<span>✴ 섬광</span>' : '',
        afterThrow?.slow ? `<span>◴ 둔화 ${afterThrow.slow}턴</span>` : '',
        status,
        e.flight === 'airborne' && next ? `<span>다음 턴 착지 ×1.5 · ${next.tile}칸</span>` : '',
        next?.pulledTo !== undefined ? `<span>견인 ${next.pulledTo} → ${next.tile}칸</span>` : '',
        counter?.state.playerHp === 0 ? '<span class="fatal-intent">반격 치명</span>' : '',
        e.hiveStacks ? `<span>군체 ×${e.hiveStacks}</span>` : '',
        !grid && currentSac && !burstSacDanger(e) ? `<span>사망 파열 ${BURST_SAC.radiusMeters} m 이내</span>` : '',
        e.ownerId ? '<span>새끼</span>' : '',
        e.wound || predictWound ? `<span ${woundTip}>${combatIcon('wound')} 상처 ${e.wound}${predictWound ? ' → ' + survivor.wound : ''}</span>` : '',
        e.vulnerable && e.id !== 'body' ? `<span>${combatIcon('vulnerability')} 취약 +${e.vulnerable.percent}% · ${e.vulnerable.remaining}턴</span>` : '',
        e.explosionStack ? `<span title="${blastHelp}">${combatIcon('explosive')} 폭발치 ${e.explosionStack}</span>` : '',
      ].filter(Boolean);
      const recovered = restoredShields.get(e.id);
      const shield = e.maxShield ? `<span class="enemy-shield">${combatIcon('shield')} 보호막 ${e.shield} / ${e.maxShield}</span>
        <i class="shield-bar" aria-hidden="true"><i style="width:${100 * e.shield / e.maxShield}%"></i></i>
        ${recovered ? `<span class="enemy-shield">↻ 보호막 +${recovered} 회복</span>` : ''}` : '';
      const projectedLoss = expedition && afterShot ? e.hp - afterShot.hp : 0;
      const aimed = aim?.targetId === e.id || (range && e.grid && e.grid.tile >= range.min && e.grid.tile <= range.max);
      const throwing = aimed ? (affected?.includes(e) ? '◇ ' : '× ') : '';
      const predictedLoss = part ? (afterThrow ? e.hp - afterThrow.hp : 0) + part.lost : projectedLoss;
      const card = `<button class="target-card" ${status ? 'data-form-info' : ''} ${aimed ? 'data-aimed' : ''} data-target="${html(e.id)}" aria-pressed="${selectedId === e.id}" ${secondary.has(e.id) ? 'data-in-blast-range aria-description="폭발·확산탄 범위 안"' : ''} ${state.phase === 'planning' ? '' : 'disabled'}>
        <strong>${throwing}${game.tactical && selectedId === e.id ? '◎ ' : ''}${e.order} · ${name}</strong><b>${format.format(e.hp)} / ${format.format(e.maxHp)} ${predictedLoss ? '−' + predictedLoss : '체력'}</b>
        <i><i style="width:${(100 * e.hp) / e.maxHp}%"></i></i>
        ${shield}<span>${grid ? `<b class="tile-distance">${distance}</b>` : distance}${intent ? ' · ' + intent : ''}${game.tactical && next && !next.unknown ? ' → ' + next.tile + '칸' : ''}</span>${warning}
        ${statuses.length ? `<em class="lab-target-statuses">${statuses.join('')}</em>` : ''}</button>`;
      return planning && e.cocoon ? `<div class="cocoon-slot">${card}${formButton(e, game)}</div>` : card;
    })
    .join('') + (state.divisionQueue.length ? `<span class="spawn-queue">분열 대기 ${state.divisionQueue.length}마리</span>` : '');
  bindFormPicker(strip, game);
  strip.scrollLeft = scroll;
  const selected = strip.querySelector<HTMLElement>('[aria-pressed=true]');
  if (planning && keepFocus) {
    const key = keepFocus.getAttribute('data-target');
    const focus = aim ? [...strip.querySelectorAll<HTMLButtonElement>('[data-target]')].find(b => b.dataset.target === key) : selected;
    focus?.focus({ preventScroll: true });
  }
  if (selected && previous !== selectedId && strip.scrollWidth > strip.clientWidth) {
    strip.scrollLeft += selected.getBoundingClientRect().left - strip.getBoundingClientRect().left
      - (strip.clientWidth - selected.offsetWidth) / 2;
  }
}
