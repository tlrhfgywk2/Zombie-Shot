import { ATTACHMENT_DEFINITIONS } from '../data/attachmentDefinitions';
import { mountAttachmentPanel } from './AttachmentPanel';
import type { Activation } from './attachmentEffects';
import { hasHeavyKick } from './visualRecoil';
import { BUILD_LABEL } from '../buildInfo';
import { GamePresentation } from '../presentation/GamePresentation';
import { EXPLOSION_BALANCE, heatDamageMultiplier } from './combatBalance';
import { mountAmmoSort } from './AmmoSort';
import { CombatController } from './CombatController';
import { ammo, defaultScenario, isRound, P220 } from './rules';
import type { DamageInstance, EchoHit, Frame, Round, Shot } from './rules';
import './combat.css';

const notes: Record<Round, string> = {
  standard: '기본 피해',
  reinforced: '실험용 고화력탄',
  follow_up: `직전 탄의 보정된 기본 피해 중 ${ammo.follow_up.previousRatio * 100}% 추가`,
  finisher: `마지막 칸에서 +${ammo.finisher.base * ammo.finisher.lastBonus}`,
  execution: `체력 ${ammo.execution.threshold}% 이하에서 +${ammo.execution.base * ammo.execution.bonus}`,
  vulnerability: `취약 ${ammo.vulnerability.percent}% · ${ammo.vulnerability.turns}턴 부여·갱신`,
  pain: `이 탄의 취약 보너스 ${ammo.pain.bonusFactor}배`,
  resonance: `최다 한 종류의 탄 수 × ${ammo.resonance.perRound} 추가`,
  mixed: `장전한 탄 종류 수 × ${ammo.mixed.perType} 추가`,
  copy: '직전 탄의 피해·효과 복제',
  wounding_round: `상처 ${ammo.wounding_round.wound} 부여`,
  serrated_round: `상처 ${ammo.serrated_round.wound} 부여`,
  split_round: `${ammo.split_round.hits}회 타격`,
  pursuit_round: `다른 계열 뒤 추가 타격 ${ammo.pursuit_round.pursuitDamage}`,
  echo_round: `턴 종료 시 추가 타격 ${ammo.echo_round.echoDamage}`,
  conduit_round: `충격 전이율 ${ammo.conduit_round.transferBps / 100}%`,
  pulse_round: `${ammo.pulse_round.hits}회 타격 · 매 타격 전이율 ${ammo.pulse_round.transferBps / 100}%`,
  wedge_round: `1타 ${ammo.wedge_round.base} → 2타 ${ammo.wedge_round.secondHit}`,
  convergence_round: `이번 턴 이 적에 준 타격당 +${ammo.convergence_round.perPriorHit}`,
  explosive: `폭발치 +${ammo.explosive.stack}`,
  highExplosive: `폭발치 +${ammo.highExplosive.stack}`,
  stickyCharge: `폭발치 +${ammo.stickyCharge.stack}`,
  dispersal: `폭발치 +${ammo.dispersal.stack} · 인접 +${ammo.dispersal.adjacentStack}`,
  residual: `폭발치 ${ammo.residual.consumption * 100}%만 소모`,
};
const familyNames = { HEALTH: '체력', WOUND: '상처', IMPACT: '충격', EXPLOSION: '폭발' };
const explosionDescription = `다음 명중에 기존 폭발치만큼 대상과 인접 감염체가 피해를 받습니다. 폭발치는 ${EXPLOSION_BALANCE.consumption * 100}% 소모한 뒤 새로 쌓입니다.`;
const woundDescription = '피해를 받을 때마다 상처 수치만큼 추가 피해를 받습니다. 턴이 끝나면 상처가 절반으로 줄고 소수점은 버립니다.';
const phases = { planning: '사격 준비', firing: '발사 중', approach: '접근 중', victory: '승리', defeat: '접촉 · 패배' };
const heatFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const multiplierFormat = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const damageFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 3 });

function shotNote(shot: Shot) {
  if (!shot.source) return '복제 대상 없음';
  const labels: Partial<Record<Round, string>> = { follow_up: '후속', finisher: '종결', execution: '처형', resonance: '동조', mixed: '혼합', convergence_round: '집속' };
  const parts = [];
  if (shot.round === 'copy') parts.push(`${ammo[shot.source].name} 복제`);
  if (shot.bonus) parts.push(`${labels[shot.source]} +${shot.bonus}`);
  if (shot.applied) parts.push(`취약 ${shot.appliedVulnerability}% · ${ammo.vulnerability.turns}턴`);
  else if (shot.percent) parts.push(`취약 +${shot.percent}%`);
  if (shot.woundApplied) parts.push(`상처 +${shot.woundApplied}`);
  return parts.join(' · ');
}

function damageIndicator(hit: DamageInstance, label: string): string {
  const wound = hit.woundDamage ? ` <small>상처 +${hit.woundDamage}</small>` : '';
  const impact = hit.impactBonus ? ` <small>전이 +${hit.impactBonus}</small>` : '';
  return `<span class="lab-hit"><span>${label}</span> <b data-hit-damage>${hit.damage}</b>${wound}${impact}</span>`;
}

const eventNames: Record<Activation['kind'], string> = {
  baseDamage: '기본 피해', capacity: '탄창 용량', setCapacity: '탄창 용량', cooling: '냉각량',
  openingHeat: '시작 열', heatOnShot: '발사 열', vulnerabilityPercent: '취약 증폭률',
  transferBps: '전이율', vulnerableTransferBps: '전이율', explosionConsumptionPercent: '폭발치 소모율',
  inheritancePercent: '직전 피해 계승률',
};
function activationText(event: Activation) {
  const unit = event.kind.endsWith('Bps') ? 100 : 1;
  const percent = unit === 100 || event.kind.endsWith('Percent') ? '%' : '';
  const hit = event.hit === undefined ? '' : `${event.hit + 1}타 · `;
  const delta = (event.after - event.before) / unit;
  return `${hit}${ATTACHMENT_DEFINITIONS[event.id].name} · ${eventNames[event.kind]} ${damageFormat.format(event.before / unit)}${percent} → ${damageFormat.format(event.after / unit)}${percent} (${delta > 0 ? '+' : ''}${damageFormat.format(delta)}${percent ? '%p' : ''})`;
}

function shotRecord(shot: Shot): string {
  const health = Number.isFinite(shot.before)
    ? `체력 ${shot.before} → ${shot.after}${shot.damage !== shot.removed ? ` · 실제 감소 ${shot.removed}` : ''}`
    : '';
  const detail = [shotNote(shot), health].filter(Boolean).join(' · ');
  const blast = shot.explosion?.hits.map(({ lane, hit }) =>
    `<span class="lab-hit lab-blast-hit">감염체 ${lane + 1} 폭발 <b data-blast-damage>${hit.modifiedDamage}</b>${hit.woundDamage ? ` <small>상처 +${hit.woundDamage}</small>` : ''}</span>`).join('') ?? '';
  const directDamage = shot.hits.reduce((sum, hit) => sum + hit.damage, 0);
  const hits = blast || shot.hits.length > 1 || shot.hits.some(hit => hit.woundDamage || hit.impactBonus)
    ? `<div class="lab-hits">${shot.hits.map(hit => damageIndicator(hit, `${hit.directIndex! + 1}타`)).join('')}${blast}</div>` : '';
  return `<li><strong class="lab-shot-name">${shot.index + 1} · ${ammo[shot.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${damageFormat.format(shot.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${damageFormat.format(shot.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${multiplierFormat.format(heatDamageMultiplier(shot.heatBefore))}</em></span><b data-final-damage>${damageFormat.format(directDamage)}</b></div>
    </div>
    ${detail ? `<small>${detail}</small>` : ''}${hits}
    <details class="lab-shot-detail"><summary>판정 상세 · 감염체 1 · 열 ${heatFormat.format(shot.heatBefore)} → ${heatFormat.format(shot.heatAfter)}</summary>
    <div>${shot.directBases.map(({original, adjusted}, i) => `<span>${i + 1}타 · 기본 ${original} → ${damageFormat.format(adjusted)} · 최종 ${shot.hits.find(h => h.directIndex === i)?.damage ?? 0}</span>`).join('')}
    ${shot.activations.map(a => `<span>${activationText(a)}</span>`).join('')}</div></details></li>`;
}

function echoRecord({ shotIndex, hit, activations }: EchoHit): string {
  return `<li data-echo><strong class="lab-shot-name">${shotIndex + 1} · 반향</strong>
    <div class="lab-hits">${damageIndicator(hit, '턴 종료 타격')}${activations.map(activationText).join(' · ')}</div>
    ${Number.isFinite(hit.before) ? `<small>체력 ${hit.before} → ${hit.after}</small>` : ''}</li>`;
}

export function mountCombat(root: HTMLElement) {
  const choices = Object.keys(ammo).filter(isRound);
  root.innerHTML = `<main class="combat-lab">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${BUILD_LABEL}</small></header>
    <div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
      <div class="field-head"><h2>감염체</h2><strong data-phase-label role="status"></strong></div>
      <div class="lab-scene"></div>
      <div class="lab-meters"><div><span>체력</span><b data-hp></b></div><div><span>접촉까지</span><b data-distance></b></div>
        <div><span>취약</span><b data-status></b></div><div><span>완료 턴</span><b data-turns></b></div><div><span>적 행동</span><b data-actions></b></div>
        <div class="lab-wound" hidden title="${woundDescription}" role="group" aria-label="${woundDescription}"><span>상처</span><b data-wound></b></div>
        <div class="lab-explosion" hidden title="${explosionDescription}"><span>폭발치</span><b data-explosion-stack></b></div></div>
      <div class="lab-neighbor" data-neighbor hidden></div>
      <div class="lab-heat"><div>무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div></div>
    </section>
    <section class="lab-planner" aria-label="탄창 편집">
      <div class="planner-head"><h2>${P220.name} <small>탄창</small></h2><button type="button" data-reset>다시 시작</button></div>
      <details class="lab-equipment"></details>
      <div class="lab-slots" aria-label="발사 순서"></div>
      <div class="lab-edit"><span data-selected></span><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
      <h3>탄약 선택</h3>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${choices.map(id => `<button data-round="${id}" data-family="${ammo[id].family}" title="${familyNames[ammo[id].family]} 계열">
        <i class="round-mark"></i><b class="lab-ammo-name">${ammo[id].name}</b><small>${notes[id]}</small>
        <strong aria-label="${id === 'copy' ? '직전 탄 피해' : 'hits' in ammo[id] ? '타격당 기본 피해 ' + ammo[id].base : '기본 피해 ' + ammo[id].base}">${id === 'copy' ? '↶' : ammo[id].base}</strong>
        <span class="lab-ammo-heat">열 <b>+${ammo[id].heat}</b></span>
      </button>`).join('')}</div>
      <details class="lab-explosion-rule"><summary>폭발치란?</summary><p>${explosionDescription} 여러 번 타격해도 한 발에 한 번만 폭발합니다.
        </p></details>
      <details class="lab-impact-rule"><summary>충격 전이란?</summary>
        <p>같은 적에게 피해를 준 내 타격끼리 이어집니다. 직전 타격과 이번 타격 중 높은 전이율을 직전 최종 피해에 한 번 곱하고, 소수점을 버려 이번 피해에 더합니다.
        보너스를 받아도 타격 자체의 전이율은 그대로입니다. 턴 종료 피해까지 처리하면 기록을 비웁니다.</p></details>
      <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
      <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    </section></div>
    <section class="lab-record"><h2>사격 기록</h2><div data-log></div></section>
    <details class="lab-settings"><summary>전투 설정</summary><form>
      <label>최대 체력<input name="maxHp" type="number" min="1" step="1" placeholder="무한"></label>
      <label>시작 체력<input name="initialHp" type="number" min="1" step="1" placeholder="최대"></label>
      <label>시작 열<input name="initialHeat" type="number" min="0" step="1" value="0"></label>
      <label>시작 취약 (%)<input name="initialVulnerability" type="number" min="0" step="1" value="0"></label>
      <label>시작 폭발치<input name="initialExplosion" type="number" min="0" step="1" value="0"></label>
      <label>인접 폭발 표적 체력<input type="number" name="adjacentHp" min="1" step="1" placeholder="없음"></label>
      <label>시작 거리<input name="distance" type="number" min="1" step="1" required value="${defaultScenario.distance}"></label>
      <label>턴당 접근 거리<input name="approach" type="number" min="1" step="1" required value="${defaultScenario.approach}"></label>
      <button>적용 후 다시 시작</button></form></details>
  </main>`;
  const element = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  mountAmmoSort(element('.lab-sort-tabs'), element('.lab-choices'));
  const scene = new GamePresentation(element('.lab-scene'));
  let selected = 0;
  const game = new CombatController(render);
  const refreshAttachments = mountAttachmentPanel(element('.lab-equipment'), game);
  const slots: HTMLButtonElement[] = [];
  function resizeSlots() {
    while (slots.length > game.slots.length) slots.pop()!.remove();
    while (slots.length < game.slots.length) {
      const button = document.createElement('button');
      button.dataset.slot = String(slots.length);
      button.setAttribute('aria-keyshortcuts', String(slots.length + 1));
      element('.lab-slots').append(button);
      slots.push(button);
    }
    selected = Math.min(selected, slots.length - 1);
  }
  const form = element<HTMLFormElement>('form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const maxHp = form.elements.namedItem('maxHp') as HTMLInputElement;
    for (const input of form.querySelectorAll('input')) {
      if (!input.required && input.value === '') continue;
      if (!Number.isSafeInteger(input.valueAsNumber)) {
        input.setCustomValidity('입력 범위 안의 정수를 입력하세요.');
        input.reportValidity();
        return;
      }
    }
    const value = (key: string) => {
      const field = form.elements.namedItem(key) as HTMLInputElement;
      return field.value === '' ? 0 : field.valueAsNumber;
    };
    const initialHp = form.elements.namedItem('initialHp') as HTMLInputElement;
    const valid = game.reset({ initialHp: initialHp.value ? initialHp.valueAsNumber : undefined,
      adjacentHp: value('adjacentHp') || undefined, initialHeat: value('initialHeat'),
      initialVulnerability: value('initialVulnerability'), initialExplosion: value('initialExplosion'),
      maxHp: maxHp.value === '' ? defaultScenario.maxHp : maxHp.valueAsNumber,
      distance: value('distance'), approach: value('approach'),
    });
    if (!valid) { initialHp.setCustomValidity('시작 체력은 유한한 최대 체력 이하여야 합니다.'); initialHp.reportValidity(); }
  });
  form.addEventListener('input', () => form.querySelectorAll('input').forEach(input => input.setCustomValidity('')));
  root.addEventListener('click', e => {
    const button = (e.target as HTMLElement).closest('button');
    if (!button || button.disabled || button.getAttribute('role') === 'tab') return;
    const { slot, round, shift } = button.dataset;
    if (button.hasAttribute('data-reset')) { game.reset(); return; }
    if (button.hasAttribute('data-fire')) { game.fire(); return; }
    if (game.state.phase !== 'planning') return;
    if (slot !== undefined) {
      selected = Number(slot);
      if (game.slots[selected] !== null) {
        game.edit(selected, null);
        return;
      }
    } else if (isRound(round)) {
      game.edit(selected, round);
      selected = (selected + 1) % slots.length;
    } else if (shift) {
      const destination = selected + Number(shift);
      if (destination < 0 || destination >= slots.length) return;
      const current = game.slots[selected]!;
      game.edit(selected, game.slots[destination]!);
      game.edit(destination, current);
      selected = destination;
    } else if (button.hasAttribute('data-clear')) game.edit(selected, null);
    render();
  });

  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, summary, [contenteditable]')) return;
    const slot = /^[1-9]$/.test(event.key) ? slots[Number(event.key) - 1] : undefined;
    if (!slot && event.code !== 'Space' && event.code !== 'KeyR') return;
    event.preventDefault();
    if (event.repeat || game.state.phase !== 'planning') return;
    if (slot) {
      slot.click();
      slot.focus();
      return;
    }
    if (event.code === 'KeyR') {
      game.fire();
      return;
    }
    selected = 0;
    game.clearMagazine();
    slots[0]?.focus();
  });

  function render(kind?: Frame['kind'] | 'reset') {
    const { state, shots, echoes } = game;
    const planning = state.phase === 'planning';
    scene.setAttachments(game.loadout);
    resizeSlots();
    refreshAttachments();
    if (kind === 'reset') scene.resetTestScene(state.distance);
    if (kind === 'shot') {
      const shot = shots.at(-1)!;
      scene.showTestShot(ammo[shot.round].name, hasHeavyKick(shot.round), shot.explosion?.power);
    }
    if (kind === 'approach' || kind === 'cleanup' || kind === 'defeat') scene.setTestDistance(state.distance, kind !== 'approach');
    if (kind === 'victory') scene.showTestVictory();
    scene.setWeaponHeat(state.weaponHeat, kind === 'reset' || kind === 'victory' || kind === 'defeat');
    element('[data-phase-label]').textContent = phases[state.phase];
    element('.combat-lab').dataset.phase = state.phase;
    element('[data-hp]').textContent = state.maxHp === Infinity ? '∞' : `${state.hp} / ${state.maxHp}`;
    element('[data-distance]').textContent = String(state.distance);
    const neighbor = element('[data-neighbor]');
    neighbor.hidden = !state.adjacentTarget;
    if (state.adjacentTarget) neighbor.textContent = `인접 표적 · 체력 ${state.adjacentTarget.hp} / ${state.adjacentTarget.maxHp} · 폭발치 ${state.adjacentTarget.explosionStack}`;
    element('[data-status]').textContent = state.vulnerable ? `${state.vulnerable.percent}% · ${state.vulnerable.remaining}턴` : '없음';
    element('[data-wound]').textContent = String(state.wound);
    element('.lab-wound').hidden = state.wound === 0;
    element('[data-explosion-stack]').textContent = String(state.explosionStack);
    element('.lab-explosion').hidden = state.explosionStack === 0;
    element('[data-turns]').textContent = String(state.turns);
    element('[data-actions]').textContent = String(state.actions);
    element('[data-weapon-heat]').textContent = heatFormat.format(state.weaponHeat);
    element('[data-heat-multiplier]').textContent = `×${multiplierFormat.format(heatDamageMultiplier(state.weaponHeat))}`;
    slots.forEach((button, i) => {
      const round = game.slots[i];
      const unfired = state.phase === 'victory' && i >= shots.length;
      button.dataset.roundId = round ?? '';
      button.innerHTML = `<small>${i + 1} ${unfired ? '· 미발사' : ''}</small><b>${round ? ammo[round].name : '빈 칸'}</b>`;
      button.setAttribute('aria-pressed', String(selected === i));
      button.title = planning && round ? '탄 빼기' : '';
      button.disabled = !planning;
    });
    element('[data-selected]').textContent = `${selected + 1}번 칸 편집`;
    root.querySelectorAll<HTMLButtonElement>('[data-round],[data-shift],[data-clear]').forEach(button => {
      const dest = selected + Number(button.dataset.shift ?? 0);
      button.disabled = !planning || dest < 0 || dest >= slots.length;
    });
    element<HTMLButtonElement>('[data-fire]').disabled = !planning || game.slots.includes(null);
    const preview = game.preview();
    const predicted = preview.flatMap(frame => frame.kind === 'shot' ? [frame.shot] : []);
    const delayed = preview.flatMap(frame => frame.kind === 'echo' ? [frame.echo] : []);
    element('[data-preview]').innerHTML = predicted.length
      ? `<ol>${predicted.map(s => `<li>${ammo[s.round].name} · 피해 ${damageFormat.format(s.damage)}${s.explosion?.hits.filter(e => e.lane !== 0).map(e => ` · 인접 ${e.hit.damage}`).join('') ?? ''}</li>`).join('')}
        ${delayed.map(e => `<li>${e.shotIndex + 1}번 탄 반향 · 피해 ${e.hit.damage}</li>`).join('')}</ol>
        ${predicted.length < slots.length ? `미발사 ${slots.length - predicted.length}칸` : ''}`
      : planning ? '탄창을 모두 채우세요.' : '다음 사격 준비 시 표시됩니다.';
    element('[data-log]').innerHTML = shots.length ? `<ol>${shots.map(shotRecord).join('')}${echoes.map(echoRecord).join('')}</ol>
      ${game.turn ? `<p>턴 종료 냉각 −${heatFormat.format(game.turn.cooling)} · 열 ${heatFormat.format(game.turn.state.weaponHeat)} ${game.turn.activations.map(activationText).join(' · ')}</p>` : ''}` : '<p>아직 발사한 탄이 없습니다.</p>';
  }
  game.reset();
}
