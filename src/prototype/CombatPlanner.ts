import { drawForecast } from './DescentForecast';
import { tacticalForecast } from './TacticalForecast';
import type { CombatDraft } from '../run/campaign';
import { D } from '../run/operation';
import { isV19OrLater } from '../data/previousAttachmentBalance';
import { modBadge, overheated, ZONES, zoneDetail } from './tactics';
import { chainBonus, chargeForecast, placementFeedback, slotValue } from './PlacementFeedback';
import { formatCharge, formatGrant } from './weaponCharge';
import { KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS } from '../data/attachmentDefinitions';
import { mountAttachmentPanel } from './AttachmentPanel';
import { AttachmentEffects, type Activation } from './attachmentEffects';
import { heatMultiplierLabel } from './labDom';
import { blastRange } from './ammoCatalog';
import { ammoStock, ammoStats } from './AmmoStats';
import { combatIcon } from './CombatIcons';
import { exhaustBadge, handPanel, mountAmmoHand } from './AmmoHand';
import { mountAmmoSort } from './AmmoSort';
import type { LabFrame } from './labEncounter';
import type { CombatController } from './CombatController';
import { deckPreserve, knownAmmo as ammo, isRoundForEra, isSupport, type DamageInstance, type EchoHit, type Round, type SupportRound, type Shot } from './rules';
import type { DamageAllocation } from './shotImpact';
import { fixedLabel, partName } from './BossForecast';
import { heartbeat, strikes } from './finalBoss';
import { MONSTERS } from './labArena';
import { availableAmmo, canReserve } from './labStock';

const heatFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const familyNames = { SUPPORT: '지원', HEALTH: '체력', WOUND: '상처', IMPACT: '충격 전이', SHOCK: '충격', EXPLOSION: '폭발' };
const damageFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 3 });

function shotNote(shot: Shot) {
  if (!shot.source) return '복제 대상 없음';
  const labels: Partial<Record<Round, string>> = {
    follow_up: '후속', relay_round: '표적 전환',
    finisher: '종결',
    execution: '처형',
    resonance: '동조',
    mixed: '혼합',
    pain: '약점 직격',
    convergence_round: '연타 증폭',
  };
  const parts = [];
  if (shot.round === 'copy') parts.push(`${ammo[shot.source].name} 복제`);
  if (shot.bonus) parts.push(`${labels[shot.source]} +${shot.bonus}`);
  if (shot.applied) parts.push(`취약 ${shot.appliedVulnerability}% · ${shot.vulnerabilityTurns ?? ammo.vulnerability.turns}턴`);
  else if (shot.percent) parts.push(`취약 +${shot.percent}%`);
  return parts.join(' · ');
}

function resourceNote(shot: Shot, labels: string[], showDamageEffects = true, physical = false) {
  const parts = [];
  if (shot.source === 'vent_round' && !shot.spentHeat) parts.push('사용할 열 없음');
  if (shot.spentHeat) parts.push('열 ' + (shot.heatBefore + shot.spentHeat) + ' → ' + shot.heatBefore);
  if (shot.convertedWound) parts.push('상처 −' + shot.convertedWound + (showDamageEffects ? ' · 폭발치 +' + shot.convertedStack : ''));
  for (const lane of shot.woundCosts) parts.push(labels[lane] + ' 다단 타격 · 상처 −1');
  if (showDamageEffects && shot.woundApplied) parts.push('상처 +' + shot.woundApplied);
  if (shot.bankUsed) parts.push('축적 +' + shot.bankUsed + (shot.hits.length ? ' 사용' : ' · 타격 없이 소모'));
  if (shot.inheritance) {
    const { lane, wound, explosionStack } = shot.inheritance;
    parts.push(labels[lane] + ' 상태 전파 · 상처 +' + wound + ' · 폭발치 +' + explosionStack);
  }
  if (showDamageEffects && (shot.chargeGrant || shot.chargeEvents?.length)) parts.push('충격 ' + formatGrant(shot.chargeGrant ?? 0, shot.chargeEvents)
    + (shot.chargeEvents ? ' · 턴당 충격 +' + (shot.chargeRateGrant ?? shot.chargeEvents.length) : ''));
  if (showDamageEffects && shot.chargeSpent !== undefined) parts.push(`방출 ${formatCharge(shot.chargeSpent)} · 충격 ${formatCharge(shot.chargeBefore)} → ${formatCharge(shot.chargeAfter)} · 충격 피해 ${formatCharge(shot.shockDamage)}`);
  if (shot.preserved) parts.push(shot.retainedCopyId === undefined ? physical ? '+10 · 소진으로 복귀 없음' : '재고 보존' : '다음 턴 손패 유지');
  if (shot.movement) parts.push(shot.movement.from + ' → ' + shot.movement.to + '칸');
  return parts.join(' · ');
}

function loss(allocation: DamageAllocation) {
  const { absorbed, removed } = allocation;
  return [absorbed && `보호막 −${absorbed}`, removed && `체력 −${removed}`].filter(Boolean).join(' · ');
}

function allocationText(hit: DamageInstance, labels: string[], showHp = false) {
  if (!showHp && !hit.shared && !hit.absorbed) return '';
  const share = hit.shared;
  return `${labels[hit.lane ?? 0]} ${loss(hit)}` +
    (share ? ` · ${labels[share.lane]} 분담 ${share.assigned} (${loss(share)})` : '');
}

function damageIndicator(hit: DamageInstance, label: string): string {
  const wound = hit.woundDamage ? ` <small>${combatIcon('wound')} 상처 +${hit.woundDamage}</small>` : '';
  const impact = hit.impactBonus ? ` <small>${combatIcon('transfer')} 전이 +${hit.impactBonus}</small>` : '';
  return `<span class="lab-hit"><span>${label}${hit.directPercent ? ' · 직격 ' + hit.directPercent + '%' : ''}</span> <b data-hit-damage>${hit.modifiedDamage}</b>${wound}${impact}${hit.shockDamage ? ` <small>${combatIcon('shock')} 충격 피해 +${formatCharge(hit.shockDamage)}</small>` : ''}</span>`;
}

const eventNames: Record<Activation['kind'], string> = {
  standardBonus: '표준탄', fractureStacks: '파쇄 폭발치', compressStacks: '중심 기폭 배율',
  rapidCharge: '즉시 충전 배율', chargeRate: '충전당 증가량', markStacks: '표적 폭발치',
  exhaustBonus: '소진 직격', returnChamber: '약실 보존', partialFlashPercent: '부분 장전 취약',
  baseDamage: '기본 피해',
  capacity: '탄창 용량', openingCapacity: '첫 턴 용량', soloAttackPercent: '단일 공격탄',
  openingFlashPercent: '교전 시작 취약', turnFlashPercent: '턴 시작 취약', deathFlashPercent: '사망 시 취약', reapplyPercent: '취약 재부여',
  cooling: '냉각량',
  openingHeat: '시작 열',
  heatOnShot: '발사 열',
  heatOnAttack: '공격탄 추가 열',
  coolingRateBps: '냉각률',
  woundLossRateBps: '상처 감소율',
  movementPercent: '기동력',
  openingVulnerability: '시작 취약', turnVulnerability: '매 턴 취약', preventWoundDecay: '상처 유지', vulnerableStacks: '폭발치',
  vulnerabilityTurns: '취약 지속시간',
  vulnerabilityPercent: '취약 증폭률',
  transferBps: '전이율',
  vulnerableTransferBps: '전이율',
  explosionConsumptionPercent: '폭발치 소모율',
  inheritancePercent: '직전 피해 계승률',
};
function activationText(event: Activation) {
  if (event.kind === 'movementPercent') return `${ATTACHMENT_DEFINITIONS[event.id].name} · 기동력 ${event.after > event.before ? '+' : ''}${event.after - event.before}%`;
  const unit = event.kind.endsWith('Bps') ? 100 : 1;
  const percent = unit === 100 || event.kind.endsWith('Percent') ? '%' : '';
  const hit = event.hit === undefined ? '' : `${event.hit + 1}타 · `;
  const delta = (event.after - event.before) / unit;
  return `${hit}${ATTACHMENT_DEFINITIONS[event.id].name} · ${eventNames[event.kind]} ${damageFormat.format(event.before / unit)}${percent} → ${damageFormat.format(event.after / unit)}${percent} (${delta > 0 ? '+' : ''}${damageFormat.format(delta)}${percent ? '%p' : ''})`;
}

function shotRecord(shot: Shot, target: string, labels: string[], physical = false): string {
  const health = Number.isFinite(shot.before)
    ? `체력 ${shot.before} → ${shot.after}${shot.damage !== shot.removed ? ` · 실제 감소 ${shot.removed}` : ''}`
    : '';
  const bonus = chainBonus(shot);
  const detail = [bonus && `경량 총열 +${bonus} 적용`, shotNote(shot), resourceNote(shot, labels, true, physical), health, ...shot.hits.map(hit => allocationText(hit, labels)), shot.shockAllocation && allocationText(shot.shockAllocation, labels, true)].filter(Boolean).join(' · ');
  const blast =
    shot.explosion?.hits
      .map(
        ({ lane, hit }) =>
          `<span class="lab-hit lab-blast-hit">${combatIcon('explosive')} ${labels[lane]} 폭발 <b data-blast-damage>${hit.modifiedDamage}</b>${hit.woundDamage ? ` <small>${combatIcon('wound')} 상처 +${hit.woundDamage}</small>` : ''}</span>`,
      )
      .join('') ?? '';
  const directDamage = shot.hits.reduce((sum, hit) => sum + hit.modifiedDamage, 0);
  const hits =
    blast || shot.hits.length > 1 || shot.hits.some((hit) => hit.woundDamage || hit.impactBonus || hit.directPercent)
      ? `<div class="lab-hits">${shot.hits.map((hit) => damageIndicator(hit, `${labels[hit.lane ?? 0]} · ${hit.directIndex! + 1}타`)).join('')}${blast}</div>`
      : '';
  return `<li><strong class="lab-shot-name">${shot.index + 1} · ${ammo[shot.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${damageFormat.format(shot.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${damageFormat.format(shot.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>${heatMultiplierLabel(shot.heatBefore)}</em></span><b data-final-damage>${damageFormat.format(directDamage)}</b></div>
    </div>
    ${detail ? `<small>${detail}</small>` : ''}${hits}
    <details class="lab-shot-detail"><summary>판정 상세 · ${target} · 열 ${heatFormat.format(shot.heatBefore)} → ${heatFormat.format(shot.heatAfter)}</summary>
    <div>${shot.directBases.map(({ original, adjusted }, i) => {
      const hit = shot.hits.find(h => h.directIndex === i);
      return `<span>${i + 1}타 · 기본 ${original} → ${damageFormat.format(adjusted)} · 최종 ${hit ? hit.modifiedDamage : 0}</span>`;
    }).join('')}
    ${shot.activations.map((a) => `<span>${activationText(a)}</span>`).join('')}</div></details></li>`;
}

function shotPreview(frame: Extract<LabFrame, { kind: 'shot' }>, targetName: (id: string) => string) {
  const { shot, state } = frame;
  const labels = state.enemies.map(e => targetName(e.id));
  const parts = [ammo[shot.round].name + ' → ' + targetName(frame.targetId), combatIcon('damage') + ' 피해 ' + formatCharge(shot.damage)];
  if (shot.explosion && state.enemies[0] && isV19OrLater(state.enemies[0].era)) parts.push(`${blastRange(state.tileBlast)}에 기폭 ${shot.explosion.power}`);
  if (shot.source === 'dispersal') {
    for (const grant of shot.stackGrants) parts.push(`${labels[grant.lane]} 폭발치 +${grant.amount}`);
  }
  const bonus = chainBonus(shot);
  if (bonus) parts.push(`경량 총열 +${bonus} 예상`);
  const shares = [...shot.hits, ...(shot.shockAllocation ? [shot.shockAllocation] : [])].map(hit => allocationText(hit, labels, !!state.enemies[hit.lane ?? 0]?.maxShield)).filter(Boolean);
  if (shot.source === 'fork_round' && !shot.hits.some(h => h.shared)) {
    parts.push(...shot.hits.map(h => labels[h.lane!] + ' 직접 ' + h.modifiedDamage));
  }
  for (const { lane, hit } of shot.explosion?.hits ?? []) {
    if (state.enemies[lane]?.maxShield) parts.push(labels[lane] + ' 폭발 ' + loss(hit));
    else if (lane !== shot.explosion?.origin) parts.push(combatIcon('explosive') + ' ' + labels[lane] + ' 폭발 ' + hit.damage);
  }
  const heater = shot.activations.find(a => a.kind === 'heatOnAttack');
  if (heater) parts.push(combatIcon('heat') + ' 연속 가열기 +' + (heater.after - heater.before));
  parts.push(resourceNote(shot, labels, true, !!frame.entry));
  return `<li>${parts.filter(Boolean).join(' · ')}${shares.map(line => `<span class="allocation">${line}</span>`).join('')}</li>`;
}

function echoRecord({ shotIndex, hit, activations }: EchoHit, target: string): string {
  return `<li data-echo><strong class="lab-shot-name">${shotIndex + 1} · 반향 · ${target}</strong>
    <div class="lab-hits">${damageIndicator(hit, '턴 종료 타격')}${activations.map(activationText).join(' · ')}</div>
    ${hit.absorbed ? `<small>${loss(hit)}</small>` : Number.isFinite(hit.before) ? `<small>체력 ${hit.before} → ${hit.after}</small>` : ''}</li>`;
}

export function mountCombatPlanner(root: HTMLElement, game: CombatController, active: () => boolean,
  mode: 'laboratory' | 'extraction' = 'laboratory', initialCell = 0, onDraft?: (draft: CombatDraft) => void) {
  const laboratory = mode === 'laboratory';
  const deckMode = !!game.state.deck;
  const tactical = game.tactical;
  let exchanging = false;
  root.classList.toggle('deck-planner', deckMode);
  const rounds = Object.keys(ammo).filter(r => isRoundForEra(r, 'v17') && isRoundForEra(r, game.era));
  root.innerHTML = `<div class="planner-head"><h2>P220 <small>${deckMode ? '발사 순서' : '탄창'}</small>${deckMode ? ' <span data-fill></span>' : ''}</h2><span data-grip-name data-ammo-info tabindex="0" role="group" hidden></span><span data-selected></span>${game.state.perks?.includes('quick') ? '<button data-quick>빠른 손</button>' : ''}</div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    ${tactical ? '<output class="plan-summary"></output>' : ''}
    <output class="volley-effects" aria-live="polite"></output>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>${tactical ? '칸 삭제' : '칸 비우기'}</button>${tactical ? '<button data-empty aria-label="탄창 비우기">비우기</button>' : ''}${deckMode ? '<button data-undo>되돌리기</button>' : ''}</div>
    ${tactical ? `<button data-pass hidden>대기</button>
      <div class="playback-actions" hidden><button data-speed>빠른 재생</button><button data-skip>건너뛰기</button></div>` : ''}
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${laboratory ? '<details class="lab-equipment"></details>' : ''}
    ${deckMode ? handPanel : `<details class="ammo-drawer" open><summary>탄약 선택</summary>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${rounds.map((id) => `<button data-round="${id}" data-family="${ammo[id].family}" data-ammo-info>
        <i class="round-mark" aria-hidden="true"></i><b class="lab-ammo-name">${ammo[id].name} <small>${isSupport(id) ? '지원' : '공격'}</small></b>
        <span class="sr-only">${familyNames[ammo[id].family]} 계열 </span>${ammoStock(id === 'standard' ? Infinity : 0, { live: true })}${ammoStats(id, true)}</button>`).join('')}</div>
    </details>`}
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;
  const el = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  let allCards = [...root.querySelectorAll<HTMLButtonElement>('[data-round]')];
  const renderHand = deckMode ? mountAmmoHand(root, game) : undefined;
  const refreshAmmoChoices = deckMode ? undefined : mountAmmoSort(el('.lab-sort-tabs'), el('.lab-choices'), (round) =>
    availableAmmo(game.state.ownedAmmo, round) > 0, game.era,
  );
  const refreshEquipment = laboratory ? mountAttachmentPanel(el('.lab-equipment'), game) : undefined;
  let selected = initialCell;
  let explicit = false;
  let previousLast: number | undefined;
  let regularScroll = 0;
  let planningTurn = game.state.turns;
  let saved = JSON.stringify(game.draft(selected));
  let displayedLoadout: typeof game.loadout | undefined;
  let effects = new AttachmentEffects();
  let recipes: readonly (readonly Round[])[] = [];
  const message = el('.recipe-error');
  let drag: { pointer: number; from: number; button: HTMLElement } | undefined;
  function dragTarget(e: PointerEvent) {
    const button = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-slot]');
    return button && root.contains(button) ? button : undefined;
  }
  function stopDrag() {
    root.querySelector('[data-drop]')?.removeAttribute('data-drop');
    drag = undefined;
  }
  root.addEventListener('pointerdown', e => {
    const target = e.target as Element;
    if (target.closest('[data-discharge], [data-carry]')) e.stopPropagation();
    if (!deckMode || !e.isPrimary || e.button !== 0 || !game.canEdit) return;
    const button = target.closest<HTMLElement>('[data-slot]');
    if (!button?.dataset.roundId) return;
    button.setPointerCapture(e.pointerId);
    drag = { pointer: e.pointerId, from: Number(button.dataset.slot), button };
  });
  root.addEventListener('pointermove', e => {
    if (drag?.pointer !== e.pointerId) return;
    const target = dragTarget(e);
    root.querySelector('[data-drop]')?.removeAttribute('data-drop');
    if (target !== drag.button) target?.setAttribute('data-drop', '');
  });
  root.addEventListener('pointerup', e => {
    if (drag?.pointer !== e.pointerId) return;
    const { from } = drag;
    const to = Number(dragTarget(e)?.dataset.slot);
    stopDrag();
    if (active() && Number.isInteger(to) && from !== to && game.swap(from, to)) {
      selected = to;
      render();
    }
  });
  root.addEventListener('pointercancel', stopDrag);
  root.addEventListener('lostpointercapture', stopDrag);
  root.addEventListener('click', (e) => {
    const button = (e.target as Element).closest('button');
    if (!button || button.disabled || !active()) return;
    if (button.hasAttribute('data-speed') || button.hasAttribute('data-skip')) {
      game.accelerate(button.hasAttribute('data-skip'));
      return;
    }
    if (game.state.phase !== 'planning') return;
    const { slot, round, shift, recipe, discharge, carry } = button.dataset;
    if (carry !== undefined) {
      e.stopPropagation();
      game.toggleCarry(Number(carry));
      return;
    }
    if (discharge !== undefined) {
      e.stopPropagation();
      game.toggleDischarge(Number(discharge));
      return;
    }
    message.textContent = '';
    if (button.hasAttribute('data-fire')) {
      exchanging = false;
      if (game.canAdvance) game.advance();
      else if (game.canCool) game.cool();
      else if (!game.canFire && game.canPass) game.pass();
      else game.fire();
      return;
    }
    if (button.hasAttribute('data-pass')) { game.pass(); return; }
    if (button.hasAttribute('data-empty')) { selected = 0; explicit = false; game.clearMagazine(); return; }
    if (button.hasAttribute('data-quick')) {
      exchanging = !exchanging;
      render();
      return;
    }
    if (recipe !== undefined) {
      const r = recipes[Number(recipe)];
      if (r && !game.loadRecipe(r))
        message.textContent =
          r.length > game.slots.length ? '탄창 용량이 다릅니다.' : '이 배열에 필요한 탄약이 부족합니다.';
      return;
    }
    if (slot !== undefined) {
      if (tactical && explicit && selected === Number(slot) && game.slots[selected]) {
        explicit = false;
        game.edit(selected, null);
        return;
      }
      selected = Number(slot);
      explicit = true;
    } else if (button.hasAttribute('data-undo')) {
      game.undo();
    } else if (isRoundForEra(round, game.era)) {
      const copy = deckMode ? Number(button.dataset.copy) : undefined;
      const occupied = copy === undefined ? -1 : game.reservedCell(copy);
      if (exchanging && copy !== undefined && occupied < 0) {
        exchanging = false;
        game.exchange(copy);
        return;
      }
      if (tactical && occupied >= 0 && !explicit) game.edit(occupied, null);
      else if (occupied === selected) game.edit(selected, null);
      else if (occupied >= 0) game.moveReserved(occupied, selected);
      else if (game.edit(selected, round, copy)) {
        selected = (selected + 1) % game.slots.length;
        if (tactical && game.slots[selected] && game.slots.includes(null)) selected = game.slots.indexOf(null);
      }
      explicit = false;
    } else if (shift) {
      const dest = selected + Number(shift);
      if (game.swap(selected, dest)) selected = dest;
    } else if (button.hasAttribute('data-clear')) game.edit(selected, null);
    else return;
    render();
  });
  function keydown(e: KeyboardEvent) {
    if (
      !active() ||
      e.defaultPrevented || document.querySelector('dialog[open]') ||
      e.isComposing ||
      e.repeat ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      (e.target instanceof Element && e.target.closest('input, textarea, select, summary, [contenteditable]')) ||
      game.state.phase !== 'planning' || game.aim
    )
      return;
    const slot = /^[1-6]$/.test(e.key) && root.querySelector<HTMLButtonElement>(`[data-slot="${Number(e.key) - 1}"]`);
    if (slot && game.canEdit) {
      e.preventDefault();
      selected = Number(slot.dataset.slot);
      explicit = true;
      game.edit(selected, null);
      el(`[data-slot="${Number(e.key) - 1}"]`).focus();
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      if (game.canAdvance) game.advance();
      else if (game.state.rules === D && game.canCool) game.cool();
      else if (!game.canFire && game.state.enemies[0]?.hearing && game.canPass) game.pass();
      else game.fire();
    } else if (e.code === 'Space' && !(e.target instanceof Element && e.target.closest(tactical ? 'button' : 'button:not([data-slot])'))) {
      e.preventDefault();
      selected = 0;
      game.clearMagazine();
      el('[data-slot]').focus();
    }
  }
  window.addEventListener('keydown', keydown);
  function render(preview = game.preview()) {
    root.dispatchEvent(new Event('ammo-redraw', { bubbles: true }));
    if (deckMode && game.state.phase === 'planning' && planningTurn !== game.state.turns) {
      planningTurn = game.state.turns;
      exchanging = false;
      explicit = false;
      selected = 0;
    }
    selected = Math.min(selected, game.slots.length - 1);
    if (displayedLoadout !== game.loadout) {
      displayedLoadout = game.loadout;
      effects = new AttachmentEffects(displayedLoadout, game.era);
      allCards.forEach(button => {
        button.querySelector('.ammo-stats-row')!.outerHTML = ammoStats(button.dataset.round as Round, true, effects);
      });
    }
    const state = game.state;
    const planning = state.phase === 'planning';
    if (tactical && planning && onDraft) {
      const draft = game.draft(selected);
      const key = JSON.stringify(draft);
      if (key !== saved) {
        saved = key;
        onDraft(draft);
      }
    }
    if (renderHand) allCards = renderHand(effects, planning, selected);
    const quick = root.querySelector<HTMLButtonElement>('[data-quick]');
    if (quick) {
      if (!game.canExchange) exchanging = false;
      quick.disabled = !game.canExchange;
      quick.textContent = exchanging ? '교환 취소' : '빠른 손';
      quick.setAttribute('aria-pressed', String(exchanging));
      if (exchanging) allCards.forEach(button => {
        if (button.getAttribute('aria-pressed') === 'false') button.querySelector('.hand-action span')!.textContent = '교환';
      });
    }
    const snapshot = game.snapshot;
    const predicted = preview.filter(f => f.kind === 'shot' || f.kind === 'support');
    const fired = game.frames.filter(f => f.kind === 'shot' || f.kind === 'support');
    const activated = new Set(fired.map(f => f.kind === 'support' ? f.support.index : f.shot.index));
    const resolved = planning ? predicted : fired;
    const echoes = planning ? preview : game.frames;
    const last = game.frames.at(-1);
    const cells = game.firingCells;
    const selectedIndex = cells.indexOf(selected);
    const scope = (round: SupportRound) => deckMode && round === 'preserve_round' ? deckPreserve.scope : ammo[round].scope;
    function supportDetails(frames: typeof predicted, mapping: readonly number[], completed: boolean) {
      const details = new Map<number, { text: string; warning: boolean }>();
      for (const f of frames) {
        if (f.kind !== 'support') continue;
        const a = f.support;
        const d = ammo[a.round];
        const recipients = frames.flatMap(frame => {
          if (frame.kind !== 'shot') return [];
          const use = frame.shot.supportUses.find(u => u.index === a.index);
          return use ? [{ slot: mapping[frame.shot.index]! + 1, useful: use.useful }] : [];
        });
        const missing = (d.scope === '다음 탄' || d.scope === '남은 탄') && !recipients.length && a.applied && completed;
        const text = [d.name, scope(a.round), a.note, ...recipients.map(r => r.slot + '번 칸' + (r.useful ? '' : ' · 적용 효과 없음')),
          missing ? '남은 대상 없음' : '', a.heatBefore !== a.heatAfter ? '열 ' + a.heatBefore + ' → ' + a.heatAfter : ''];
        details.set(a.index, { text: text.filter(Boolean).join(' · '),
          warning: !a.applied || missing || recipients.length > 0 && recipients.every(r => !r.useful) });
      }
      return details;
    }
    const forecasts = supportDetails(predicted, cells, true);
    const records = supportDetails(fired, game.committedCells, state.phase !== 'firing');
    const notices = (state.effects ?? []).map(a => scope(a.round) + ' · ' + a.note);
    if (!planning && last?.kind === 'support' && !last.support.applied) notices.push(ammo[last.support.round].name + ' · ' + last.support.note);
    if (state.bank) notices.push('이번 턴 첫 공격 +' + state.bank);
    if (planning && cells.length && cells.every(i => isSupport(i < 0 ? game.chamber!.round : game.slots[i]!))) notices.push('지원탄만 장전 · 적 행동 진행');
    const outcome = preview.at(-1)?.state ?? (game.aim ? game.forecastState : undefined);
    if (tactical) {
      const plan = planning && tacticalForecast(game, preview);
      el('.plan-summary').textContent = plan ? plan.summary : '';
      if (plan) notices.unshift(...plan.warnings);
    } else if (state.rules === D && planning) {
      const draw = drawForecast(state, preview, game.canCool ? 0 : cells.length, game.slots.length);
      if (draw) notices.push(draw);
      if (game.canPass && state.enemies[0]?.hearing) notices.push('공격탄 0발 · 1턴 진행');
    }
    const forecast = chargeForecast(preview);
    if (planning && forecast) notices.push(forecast);
    if (!tactical && !laboratory && outcome?.phase === 'defeat') notices.unshift('사망 예상');
    const turn = preview.find(f => f.kind === 'turn');
    if (turn?.state.divisionQueue.length) notices.push('분열 대기 ' + turn.state.divisionQueue.length);
    if (outcome && turn && outcome.phase === 'planning') {
      const revivals = turn.state.enemies.filter(e => e.revivalPending).length;
      if (revivals) notices.push('다음 턴 부활 ' + revivals);
      const children = outcome.enemies.filter(e => e.origin === 'division' && e.hp > 0 && !state.enemies.some(o => o.id === e.id));
      if (children.length) notices.push('분열체 등장 ' + children.length);
    }
    if (planning && selectedIndex >= 0) {
      notices.push(forecasts.get(selectedIndex)?.text ?? '');
      const f = predicted[selectedIndex];
      if (game.era === 'v28' && f?.kind === 'shot') {
        const compression = f.shot.activations.some(a => a.kind === 'compressStacks');
        if (compression) notices.push(`중심 기폭 ×2 · 폭발치 ${f.shot.explosion!.power} → 0`);
        if (f.shot.stackGrants.length) notices.push('폭발치 ' + f.shot.stackGrants.map(g => '+' + g.amount).join('·'));
      }
      if (f?.kind === 'shot' && f.shot.movement) {
        const { id, from, to } = f.shot.movement;
        const enemy = state.enemies.find(e => e.id === id);
        if (enemy) notices.push(`${MONSTERS[enemy.archetype].name} ${enemy.order} · ${from} → ${to}칸`);
      }
    }
    el('.volley-effects').textContent = notices.filter(Boolean).join(' / ');
    const focused = document.activeElement as HTMLElement | null;
    const focusedSlot = focused?.dataset.slot;
    const focusedDischarge = focused?.dataset.discharge;
    const focusedCarry = focused?.dataset.carry;
    const focusedRecipe = focused?.dataset.recipe;
    const targetName = (id: string, at = state) => {
      if (at.boss) return partName(id, state);
      const enemy = at.enemies.find((e) => e.id === id) ?? outcome?.enemies.find(e => e.id === id) ?? snapshot.stage.enemies.find((e) => e.id === id);
      return enemy ? `${'origin' in enemy && enemy.origin === 'division' ? '소형 잔존자' : MONSTERS[enemy.archetype].name} ${enemy.order}` : '표적';
    };
    refreshEquipment?.();
    const mapping = planning ? cells : game.committedCells;
    const feedback = placementFeedback(root, game, selected, resolved, mapping, effects);
    el('[data-selected]').textContent = planning ? `${selected + 1}번 칸 편집` : '';
    const slots = el('.lab-slots');
    if (slots.clientWidth) regularScroll = slots.scrollLeft;
    const arrived = tactical && !planning && last?.kind === 'turn' && game.chamber && !game.skipping &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches && slots.querySelector('[data-held] .round-mark')?.getBoundingClientRect();
    const indices = game.slots.map((_, i) => i);
    if (game.hasChamber) indices.unshift(-1);
    const carried = game.heldCell;
    const lastCell = game.carryCell;
    const showOrder = !!game.chamber || state.boss?.id === 'origin' || mapping.some((cell, i) => cell !== i);
    slots.style.setProperty('--cells', String(indices.length));
    slots.innerHTML = indices.map(i => {
        const chamber = i === -1;
        const r = chamber ? game.chamber?.round ?? null : game.slots[i]!;
        const held = carried === i;
        const shotIndex = mapping.indexOf(i);
        const frame = resolved.find(f => (f.kind === 'shot' ? f.shot.index : f.support.index) === shotIndex);
        const shot = frame?.kind === 'shot' && frame.shot.round === r ? frame.shot : undefined;
        const echo = echoes.find(f => f.kind === 'echo' && f.echo.shotIndex === shotIndex);
        const supportDetail = (planning ? forecasts : records).get(shotIndex)?.text;
        const detail = r ? ammoStats(r, true, effects, {
          legacyFixedWounds: state.legacyFixedWounds, legacyShockCharge: state.legacyShockCharge, tileBlast: state.tileBlast, mod: game.copyAt(i)?.mod, physical: state.deck?.physical, standardCount: state.deck?.standardCount, deckMode, shot, labels: frame?.state.enemies.map(e => targetName(e.id)), supportDetail, chargeForecast: forecast,
          modifiers: shot?.activations.filter(a => a.kind === 'baseDamage' && a.id !== game.loadout.grip)
            .map(a => a.afterKill ? `경량 총열 · 처치 후 첫 타격 +${chainBonus(shot)} ${planning ? '예상' : '적용'}` : activationText(a)),
          echo: echo?.kind === 'echo' ? echo.echo.hit : undefined,
          resourceDetail: shot && frame ? resourceNote(shot, frame.state.enemies.map(enemy => targetName(enemy.id)), false, tactical) : undefined,
        }) : '';
        const blocked = planning && !held && r !== null && (game.canCool || (shotIndex >= predicted.length &&
          (!!predicted.length && overheated(predicted.at(-1)!.state) &&
            predicted.at(-1)!.state.enemies.some(e => e.hp > 0) && predicted.at(-1)!.state.playerHp !== 0)));
        const unfired = blocked || !held && r !== null && (
          (!planning && (state.phase !== 'firing' || !state.enemies.some(e => e.hp > 0)) && !activated.has(shotIndex)) ||
          (planning && (game.canAdvance || (!!game.aim && !game.forecastState.enemies.some(e => e.hp > 0)) ||
            predicted.length > 0 && shotIndex >= predicted.length)));
        const warning = planning && forecasts.get(shotIndex)?.warning;
        const selectedRound = game.slots[selected];
        const needsApplied = selectedRound && isSupport(selectedRound) && ammo[selectedRound].scope === '남은 탄';
        const recipient = predicted.some(f => f.kind === 'shot' && f.shot.index === shotIndex && f.shot.supportUses.some(u => u.index === selectedIndex && (!needsApplied || u.useful)));
        const activating = last?.kind === 'support' && last.support.index === shotIndex && !planning;
        const badge = !unfired && feedback.badge(i);
        const possible = !chamber && feedback.possible(i);
        const relationship = recipient && r
          ? '<span class="slot-recipient">' + combatIcon('support') + '<span class="sr-only">지원 대상</span></span>'
          : warning ? '<span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>' : '';
        const boss = state.boss;
        const marks = boss?.id === 'origin' && heartbeat(boss.turn, boss.capacity);
        const mark = marks && (marks.weak === i + 1 ? '약' : marks.strong === i + 1 ? '강' : '');
        const damage = frame?.kind === 'support' ? 0 : shot?.removed;
        const armed = game.dischargeCell === i;
        const label = chamber ? '약실' : (i + 1) + '번 칸';
        const release = r && game.showDischarge && !held && (!tactical || game.canDischarge(i)) ? `<button type="button" data-discharge="${i}" draggable="false"
          aria-label="${label} ${ammo[r].name} 충격 방출" aria-pressed="${armed}" ${game.canEdit && game.canDischarge(i) ? '' : 'disabled'}
          title="${armed ? '방출 예약 취소' : '이 탄이 발사될 때 보유 충격을 모두 소모합니다.'}"><span>${tactical ? 'ϟ ' : ''}방출</span></button>` : '';
        const carry = r && i === lastCell ? `<button type="button" data-carry="${i}" aria-pressed="${held}"
          aria-label="${label} ${ammo[r].name} ${held ? '이월 취소' : '이월'}" ${game.canEdit ? '' : 'disabled'}
          title="마지막 장전탄을 남겨 다음 사격에서 가장 먼저 쏩니다.">${held ? '이월 취소' : '↷ 이월'}</button>` : '';
        const final = game.era === 'v28' && !held && !!r && mapping.at(-1) === i;
        const number = final && !chamber ? '끝 발' : chamber ? '🔒 약실' : held ? '↷ 이월' :
          tactical && (showOrder || game.hasChamber) ? (shotIndex < 0 || (!showOrder && shotIndex === i) ? '' : '발사 ' + (shotIndex + 1))
            : (i + 1) + '<span class="sr-only">번 칸</span>';
        const destination = game.era === 'v28'
          ? frame?.entry?.exhausts ? '<span class="exhaust-mark">소진</span>'
          : frame?.entry?.returned && outcome?.phase === 'planning' ? '<span class="exhaust-mark">회송</span>' : ''
          : exhaustBadge(state.deck, game.copyAt(i));
        const blockedMove = shot && (shot.source === 'stop' || shot.source === 'lure') &&
          (!shot.movement || shot.movement.from === shot.movement.to);
        const value = held ? '다음 사격' : blocked ? '열 차단' : unfired ? (deckMode ? '미발사' : '') :
          boss && damage !== undefined ? '피해 ' + damage : r ?
            slotValue(r, effects, shot, planning, deckMode) + (blockedMove ? '<span>타격만</span>' : '') : '—';
        const cell = chamber ? 'data-chamber title="교체할 수 없습니다. 다음 사격에 먼저 발사합니다."' :
          `data-slot="${i}" aria-pressed="${i === selected}"`;
        const markText = mark ? `<strong class="beat-mark" data-beat="${mark}">${mark}</strong> ` : '';
        return `<div class="magazine-cell${chamber ? ' fixed-chamber' : ''}">${carry}${release}<button ${recipient && r ? 'data-recipient' : ''} ${activating && r ? 'data-activating' : ''}
          ${cell} ${final ? 'data-final-round' : ''} ${held ? 'data-held' : ''} data-round-id="${r ?? ''}" data-family="${r ? ammo[r].family : ''}"
          ${game.canEdit || chamber ? '' : 'disabled'} ${r || possible ? 'data-ammo-info' : ''} ${badge ? 'data-grip-bonus' : ''}
          ${blocked ? 'data-blocked' : ''} ${unfired ? 'data-unfired' : ''} ${possible ? 'data-grip-possible' : ''}>
          <small>${tactical ? '' : markText}${number}${relationship}</small>
          <i class="round-mark"></i><b>${r ? ammo[r].name : '빈 칸'}</b>
          <span class="slot-value">${value}</span>
          ${modBadge(game.copyAt(i)?.mod)}${destination}${badge || ''}${possible ? '<em class="grip-cue">' + combatIcon('grip') + '</em>' : ''}
          ${r ? `<template data-ammo-details>${unfired && !tactical ? '' : detail}</template>` : ''}</button>
          ${tactical && (showOrder || game.hasChamber) ? `<span class="physical-label">${markText}${chamber ? '첫 발 고정' : label}</span>` : ''}</div>`;
      })
      .join('');
    slots.scrollLeft = regularScroll;
    if (arrived && arrived.width) {
      const mark = el('[data-chamber] .round-mark');
      const dest = mark.getBoundingClientRect();
      mark.animate([
        { transform: `translate(${arrived.left - dest.left}px,${arrived.top - dest.top}px)` },
        { transform: 'translate(0,0)' },
      ], { duration: game.accelerated ? 100 : 285, easing: 'ease-out' });
    }
    if (tactical && planning && lastCell !== undefined && (selected === lastCell || previousLast !== lastCell)) {
      const item = slots.querySelector<HTMLElement>('[data-carry]');
      if (item && slots.clientWidth && item.getBoundingClientRect().right > slots.getBoundingClientRect().right)
        slots.scrollLeft = slots.scrollWidth - slots.clientWidth;
    }
    previousLast = lastCell;
    feedback.bind(allCards);
    if (focusedCarry !== undefined && planning) {
      slots.querySelector<HTMLElement>('[data-carry]:enabled')?.focus({ preventScroll: true });
    }
    if (focusedDischarge !== undefined && planning) {
      const cell = game.dischargeCell ?? Number(focusedDischarge);
      const control = root.querySelector<HTMLElement>(`[data-discharge="${cell}"]:enabled`);
      (control ?? el(cell < 0 ? '[data-chamber]' : `[data-slot="${Math.min(cell, game.slots.length - 1)}"]`)).focus({ preventScroll: true });
    }
    if (focusedSlot !== undefined && planning) {
      const cell = Math.min(Number(focusedSlot), game.slots.length - 1);
      el(`[data-slot="${cell}"]`).focus({ preventScroll: true });
    }
    if (!deckMode) allCards.forEach((button) => {
      const r = button.dataset.round as Round;
      const otherSlots = game.slots.filter((_, i) => i !== selected);
      button.disabled = !planning || availableAmmo(state.remainingAmmo, r, otherSlots) <= 0;
      button.querySelector('[data-stock]')!.textContent = r === 'standard' ? '∞' : String(state.remainingAmmo[r] ?? 0);
    });
    root.querySelectorAll<HTMLButtonElement>('[data-shift],[data-clear],[data-empty]').forEach((b) => {
      const dest = selected + Number(b.dataset.shift ?? 0);
      b.disabled = !game.canEdit || dest < 0 || dest >= game.slots.length;
    });
    const fire = el<HTMLButtonElement>('[data-fire]');
    fire.disabled = !!game.aim || (!game.canFire && !game.canCool && !game.canPass && !game.canAdvance);
    const waiting = !game.canFire && game.canPass && !!state.enemies[0]?.hearing;
    if (tactical) {
      const playback = el('.playback-actions');
      playback.hidden = planning;
      el<HTMLButtonElement>('[data-speed]').disabled = game.accelerated;
      const pass = el<HTMLButtonElement>('[data-pass]');
      pass.hidden = !game.canPass || !game.canFire;
      pass.disabled = !!game.aim;
    }
    fire.textContent = game.canAdvance ? '적 행동 진행' : game.canCool ? '강제 냉각' : waiting ? '사격 대기'
      : !game.canFire && game.canPass ? '턴 넘기기' : tactical && game.canFire
        ? game.chamber && !game.slots.some(Boolean) ? '약실 1발 발사' : '발사 ' + cells.length + '발' : '발사';
    if (waiting) fire.setAttribute('aria-description', '발사 없이 냉각과 손패 정산 후 적과 환경이 행동합니다. 추가 뽑기는 없습니다.');
    else fire.removeAttribute('aria-description');
    fire.toggleAttribute('data-cool', game.canCool);
    if ((game.canCool && state.rules !== D) || (!game.canFire && game.canPass && !waiting)) fire.removeAttribute('aria-keyshortcuts');
    else fire.setAttribute('aria-keyshortcuts', 'R');
    const options: { label: string; rounds: readonly Round[] }[] = deckMode ? [] : [
      ...(laboratory ? [{ label: '추천 탄창', rounds: snapshot.build.magazine },
        ...(snapshot.build.recipes ?? []).map((rounds, i) => ({ label: `배열 ${i + 2}`, rounds }))] : []),
      { label: '표준탄 채우기', rounds: Array<Round>(game.slots.length).fill('standard') },
    ];
    recipes = options.map((o) => o.rounds);
    el('.lab-recipes').innerHTML = options
      .map(
        ({ label, rounds }, i) =>
          `<button data-recipe="${i}" ${planning && rounds.length <= game.slots.length ? '' : 'disabled'}>${label}${rounds.length > game.slots.length ? ' · 용량 불일치' : canReserve(state.remainingAmmo, rounds, game.era) ? '' : ' · 부족'}</button>`,
      )
      .join('');
    if (focusedRecipe !== undefined && planning) root.querySelector<HTMLElement>(`[data-recipe="${focusedRecipe}"]`)?.focus({ preventScroll: true });
    const climate = state.zone ? '<p>' + ZONES[state.zone].name + ' · ' + zoneDetail(state.zone, !!state.enemies[0]?.grid) + '</p>' : '';
    const poison = state.zone === 'toxic' && (state.turns + 1) % 5 === 0
      && (outcome?.phase === 'planning' || outcome?.deathCause === 'poison');
    el('[data-preview]').innerHTML = climate + (predicted.length || game.canCool || game.canAdvance || (state.rules === D && game.canPass)
      ? `<ol>${game.canAdvance ? '<li>적 행동 진행</li>' : game.canCool ? '<li>강제 냉각 · 발사 없음</li>' : !game.canFire && game.canPass ? `<li>${waiting ? '사격 대기' : '턴 넘기기'} · 발사 없음</li>` : ''}${preview
          .map((f) => {
            const bursts = f.events.flatMap(event => event.type === 'burst' ? event.hits.map(({ targetId, hit }) =>
              `<li>파열 → ${targetName(targetId)} · ${loss(hit)}</li>`) : event.type === 'rupture' && event.damage
              ? [`<li>${targetName(event.enemyId)} 사망 파열 · 체력 −${event.damage}</li>`] : []).join('');
            const line = f.kind === 'fixed' ? fixedLabel(f.hit, state) : f.kind === 'shot'
              ? shotPreview(f, targetName)
              : f.kind === 'support' ? `<li>${forecasts.get(f.support.index)?.text}</li>`
              : f.kind === 'echo'
                ? `<li>${combatIcon('echo')} 반향 → ${targetName(f.targetId)} · 피해 ${f.echo.hit.damage}${f.state.enemies.some(e => e.id === f.targetId && e.maxShield) ? ' · ' + loss(f.echo.hit) : ''}</li>`
              : f.kind === 'turn' ? `<li>냉각 −${heatFormat.format(f.cooling)} · 열 ${heatFormat.format(f.state.weaponHeat)}${forecast ? ' · ' + forecast : ''}</li>`
              : f.kind === 'cleanup' ? f.events.map(event => {
                if (event.type === 'shieldRestore') return `<li>${combatIcon('shield')} ${targetName(event.enemyId)} · 보호막 +${event.amount} → ${event.max} / ${event.max}</li>`;
                if (event.type === 'revive') {
                  const enemy = f.state.enemies.find(e => e.id === event.enemyId);
                  return `<li>${targetName(event.enemyId)} 부활 · 체력 1${enemy?.maxShield ? ' · 보호막 0' : ''}</li>`;
                }
                return '';
              }).join('')
              : f.kind === 'approach' && f.damage ? `<li>${f.strike ? strikes[f.strike] : targetName(f.actorId)} → 체력 −${f.damage}${f.lethal ? ' · 사망' : ''}</li>`
              : '';
            return line + bursts;
          })
          .join('')}${poison ? '<li>독성지대 · 체력 −1</li>' : ''}</ol>`
      : planning
        ? game.canPass ? '빈 탄창으로 턴을 넘길 수 있습니다.' : '탄약을 한 발 이상 장전하세요.'
        : '사격 준비 중 확인할 수 있습니다.');
    el('[data-log]').innerHTML = game.frames.length
      ? `<ol>${game.frames
          .map((f) => {
            const line = f.kind === 'fixed' ? fixedLabel(f.hit, state) : f.kind === 'shot'
              ? shotRecord(
                  f.shot,
                  targetName(f.targetId, f.state),
                  f.state.enemies.map((e) => targetName(e.id, f.state)),
                  !!f.entry,
                )
              : f.kind === 'support' ? `<li>${records.get(f.support.index)?.text}</li>`
              : f.kind === 'echo'
                ? echoRecord(f.echo, targetName(f.targetId, f.state))
                : f.kind === 'turn'
                  ? `<li>냉각 −${heatFormat.format(f.cooling)} · 열 ${heatFormat.format(f.state.weaponHeat)} ${f.activations.map(activationText).join(' · ')}</li>`
                  : f.kind === 'approach' && f.intent
                    ? `<li>${targetName(f.actorId, f.state)} · ${f.intent}${f.damage ? ' · 피해 ' + f.damage : ''}</li>` : '';
            const ruptures = f.events.flatMap(event => event.type === 'rupture' && event.damage
              ? [`<li>${targetName(event.enemyId)} 사망 파열 · 체력 −${event.damage}</li>`] : []);
            return line + ruptures.join('');
          })
          .join('')}</ol>`
      : '<p>아직 발사한 탄이 없습니다.</p>';
  }
  return {
    render,
    reset() {
      selected = initialCell;
      message.textContent = '';
      refreshAmmoChoices?.();
    },
    destroy() {
      window.removeEventListener('keydown', keydown);
    },
  };
}
