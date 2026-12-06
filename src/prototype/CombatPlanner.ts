import { ATTACHMENT_DEFINITIONS } from '../data/attachmentDefinitions';
import { mountAttachmentPanel } from './AttachmentPanel';
import type { Activation } from './attachmentEffects';
import { EXPLOSION_BALANCE, heatDamageMultiplier } from './combatBalance';
import { mountAmmoSort } from './AmmoSort';
import type { CombatController } from './CombatController';
import { ammo, isRound, type DamageInstance, type EchoHit, type Round, type Shot } from './rules';
import { MONSTERS } from './labArena';
import { availableAmmo, canReserve } from './labStock';

const heatFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
const multiplierFormat = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const ammoNotes: Record<Round, string> = {
  standard: '기본 피해',
  reinforced: '직접 피해 20',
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
const damageFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 3 });

function shotNote(shot: Shot) {
  if (!shot.source) return '복제 대상 없음';
  const labels: Partial<Record<Round, string>> = {
    follow_up: '후속',
    finisher: '종결',
    execution: '처형',
    resonance: '동조',
    mixed: '혼합',
    convergence_round: '집속',
  };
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
  baseDamage: '기본 피해',
  capacity: '탄창 용량',
  setCapacity: '탄창 용량',
  cooling: '냉각량',
  openingHeat: '시작 열',
  heatOnShot: '발사 열',
  vulnerabilityPercent: '취약 증폭률',
  transferBps: '전이율',
  vulnerableTransferBps: '전이율',
  explosionConsumptionPercent: '폭발치 소모율',
  inheritancePercent: '직전 피해 계승률',
};
function activationText(event: Activation) {
  const unit = event.kind.endsWith('Bps') ? 100 : 1;
  const percent = unit === 100 || event.kind.endsWith('Percent') ? '%' : '';
  const hit = event.hit === undefined ? '' : `${event.hit + 1}타 · `;
  const delta = (event.after - event.before) / unit;
  return `${hit}${ATTACHMENT_DEFINITIONS[event.id].name} · ${eventNames[event.kind]} ${damageFormat.format(event.before / unit)}${percent} → ${damageFormat.format(event.after / unit)}${percent} (${delta > 0 ? '+' : ''}${damageFormat.format(delta)}${percent ? '%p' : ''})`;
}

function shotRecord(shot: Shot, target: string, labels: string[]): string {
  const health = Number.isFinite(shot.before)
    ? `체력 ${shot.before} → ${shot.after}${shot.damage !== shot.removed ? ` · 실제 감소 ${shot.removed}` : ''}`
    : '';
  const detail = [shotNote(shot), health].filter(Boolean).join(' · ');
  const blast =
    shot.explosion?.hits
      .map(
        ({ lane, hit }) =>
          `<span class="lab-hit lab-blast-hit">${labels[lane]} 폭발 <b data-blast-damage>${hit.modifiedDamage}</b>${hit.woundDamage ? ` <small>상처 +${hit.woundDamage}</small>` : ''}</span>`,
      )
      .join('') ?? '';
  const directDamage = shot.hits.reduce((sum, hit) => sum + hit.damage, 0);
  const hits =
    blast || shot.hits.length > 1 || shot.hits.some((hit) => hit.woundDamage || hit.impactBonus)
      ? `<div class="lab-hits">${shot.hits.map((hit) => damageIndicator(hit, `${hit.directIndex! + 1}타`)).join('')}${blast}</div>`
      : '';
  return `<li><strong class="lab-shot-name">${shot.index + 1} · ${ammo[shot.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${damageFormat.format(shot.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${damageFormat.format(shot.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${multiplierFormat.format(heatDamageMultiplier(shot.heatBefore))}</em></span><b data-final-damage>${damageFormat.format(directDamage)}</b></div>
    </div>
    ${detail ? `<small>${detail}</small>` : ''}${hits}
    <details class="lab-shot-detail"><summary>판정 상세 · ${target} · 열 ${heatFormat.format(shot.heatBefore)} → ${heatFormat.format(shot.heatAfter)}</summary>
    <div>${shot.directBases.map(({ original, adjusted }, i) => `<span>${i + 1}타 · 기본 ${original} → ${damageFormat.format(adjusted)} · 최종 ${shot.hits.find((h) => h.directIndex === i)?.damage ?? 0}</span>`).join('')}
    ${shot.activations.map((a) => `<span>${activationText(a)}</span>`).join('')}</div></details></li>`;
}

function echoRecord({ shotIndex, hit, activations }: EchoHit, target: string): string {
  return `<li data-echo><strong class="lab-shot-name">${shotIndex + 1} · 반향 · ${target}</strong>
    <div class="lab-hits">${damageIndicator(hit, '턴 종료 타격')}${activations.map(activationText).join(' · ')}</div>
    ${Number.isFinite(hit.before) ? `<small>체력 ${hit.before} → ${hit.after}</small>` : ''}</li>`;
}

export function mountCombatPlanner(root: HTMLElement, game: CombatController, active: () => boolean,
  mode: 'laboratory' | 'extraction' = 'laboratory') {
  const laboratory = mode === 'laboratory';
  const rounds = Object.keys(ammo).filter(isRound);
  root.innerHTML = `<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${laboratory ? '<details class="lab-equipment"></details>' : ''}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      ${laboratory ? '' : '<p class="ammo-refill">특수탄은 발사할 때 잔량이 줄고, 다음 조우에서 보유량까지 보충됩니다.</p>'}
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${rounds.map((id) => `<button data-round="${id}" data-family="${ammo[id].family}" title="${familyNames[ammo[id].family]} 계열"><i class="round-mark"></i><b class="lab-ammo-name">${ammo[id].name}</b><strong>${id === 'copy' ? '↶' : ammo[id].base}</strong><span class="lab-ammo-heat">열 <b>+${ammo[id].heat}</b></span><small>${ammoNotes[id]} · ${laboratory || id === 'standard' ? '잔량' : '잔량/보유'} <b data-stock></b>${!laboratory && id !== 'standard' ? '<span data-loaded></span>' : ''}</small></button>`).join('')}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>
    <details class="lab-preview"><summary>폭발치 · 충격 전이</summary><p>${explosionDescription}</p><p>충격은 같은 턴, 같은 적의 직전 타격에서 전이됩니다.</p></details>`;
  const el = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const refreshAmmoChoices = mountAmmoSort(el('.lab-sort-tabs'), el('.lab-choices'), (round) =>
    availableAmmo(game.state.ownedAmmo, round) > 0,
  );
  const refreshEquipment = laboratory ? mountAttachmentPanel(el('.lab-equipment'), game) : undefined;
  let selected = 0;
  let recipes: readonly (readonly Round[])[] = [];
  const message = el('.recipe-error');
  root.addEventListener('click', (e) => {
    const button = (e.target as Element).closest('button');
    if (!button || button.disabled || !active() || game.state.phase !== 'planning') return;
    const { slot, round, shift, recipe } = button.dataset;
    message.textContent = '';
    if (button.hasAttribute('data-fire')) {
      game.fire();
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
      selected = Number(slot);
    } else if (isRound(round)) {
      if (game.edit(selected, round)) selected = (selected + 1) % game.slots.length;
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
      e.defaultPrevented ||
      e.isComposing ||
      e.repeat ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      (e.target instanceof Element && e.target.closest('input, textarea, select, summary, [contenteditable]')) ||
      game.state.phase !== 'planning'
    )
      return;
    const slot = /^[1-5]$/.test(e.key) && root.querySelector<HTMLButtonElement>(`[data-slot="${Number(e.key) - 1}"]`);
    if (slot) {
      e.preventDefault();
      selected = Number(slot.dataset.slot);
      game.edit(selected, null);
      el(`[data-slot="${Number(e.key) - 1}"]`).focus();
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      game.fire();
    } else if (e.code === 'Space' && !(e.target instanceof Element && e.target.closest('button:not([data-slot])'))) {
      e.preventDefault();
      selected = 0;
      game.clearMagazine();
      el('[data-slot]').focus();
    }
  }
  window.addEventListener('keydown', keydown);
  function render() {
    const state = game.state;
    const planning = state.phase === 'planning';
    const snapshot = game.snapshot;
    const preview = game.preview();
    const predicted = preview.filter((f) => f.kind === 'shot');
    const targetName = (id: string) => {
      const enemy = state.enemies.find((e) => e.id === id) ?? snapshot.stage.enemies.find((e) => e.id === id);
      return enemy ? `${MONSTERS[enemy.archetype].name} ${enemy.order}` : '표적';
    };
    refreshEquipment?.();
    selected = Math.min(selected, game.slots.length - 1);
    el('[data-selected]').textContent = planning ? `${selected + 1}번 칸 편집` : '';
    el('.lab-slots').innerHTML = game.slots
      .map((r, i) => {
        const shotIndex = game.slots.slice(0, i).filter(isRound).length;
        const unfired = r !== null && (
          (state.phase === 'victory' && shotIndex >= game.shots.length) ||
          (planning && predicted.length > 0 && shotIndex >= predicted.length));
        return `<button data-slot="${i}" data-round-id="${r ?? ''}" data-family="${r ? ammo[r].family : ''}" aria-pressed="${i === selected}" ${planning ? '' : 'disabled'} title="${r && planning ? '편집할 칸 선택' : '빈 칸 선택'}"><small>${i + 1}</small><i class="round-mark"></i><b>${r ? ammo[r].name : '빈 칸'}</b><span>${unfired ? (planning ? '미발사 예상' : '미발사') : r ? `피해 ${r === 'copy' ? '↶' : ammo[r].base}` : '—'}</span></button>`;
      })
      .join('');
    root.querySelectorAll<HTMLButtonElement>('[data-round]').forEach((button) => {
      const r = button.dataset.round as Round;
      const otherSlots = game.slots.filter((_, i) => i !== selected);
      button.disabled = !planning || availableAmmo(state.remainingAmmo, r, otherSlots) <= 0;
      button.querySelector('[data-stock]')!.textContent =
        r === 'standard' ? '∞' : `${state.remainingAmmo[r] ?? 0}/${state.ownedAmmo[r] ?? 0}`;
      const loaded = button.querySelector('[data-loaded]');
      if (loaded) {
        const reserved = planning ? game.slots.filter(slot => slot === r).length : 0;
        loaded.textContent = reserved ? ` (장전 ${reserved})` : '';
      }
    });
    root.querySelectorAll<HTMLButtonElement>('[data-shift],[data-clear]').forEach((b) => {
      const dest = selected + Number(b.dataset.shift ?? 0);
      b.disabled = !planning || dest < 0 || dest >= game.slots.length;
    });
    el<HTMLButtonElement>('[data-fire]').disabled = !game.canFire;
    const options: { label: string; rounds: readonly Round[] }[] = [
      ...(laboratory ? [{ label: '추천 탄창', rounds: snapshot.build.magazine },
        ...(snapshot.build.recipes ?? []).map((rounds, i) => ({ label: `배열 ${i + 2}`, rounds }))] : []),
      ...(game.lastMagazine ? [{ label: '직전 탄창', rounds: game.lastMagazine }] : []),
      { label: '표준탄 채우기', rounds: Array<Round>(game.slots.length).fill('standard') },
    ];
    recipes = options.map((o) => o.rounds);
    el('.lab-recipes').innerHTML = options
      .map(
        ({ label, rounds }, i) =>
          `<button data-recipe="${i}" ${planning ? '' : 'disabled'}>${label}${rounds.length > game.slots.length ? ' · 용량 불일치' : canReserve(state.remainingAmmo, rounds) ? '' : ' · 부족'}</button>`,
      )
      .join('');
    el('[data-preview]').innerHTML = predicted.length
      ? `<ol>${preview
          .map((f) =>
            f.kind === 'shot'
              ? `<li>${ammo[f.shot.round].name} → ${targetName(f.targetId)} · 피해 ${f.shot.damage}${
                  f.shot.explosion?.hits
                    .filter((h) => h.lane !== f.shot.explosion?.origin)
                    .map((h) => ` · ${targetName(f.state.enemies[h.lane]!.id)} 폭발 ${h.hit.damage}`)
                    .join('') ?? ''
                }</li>`
              : f.kind === 'echo'
                ? `<li>반향 → ${targetName(f.targetId)} · 피해 ${f.echo.hit.damage}</li>`
                : '',
          )
          .join('')}</ol>`
      : planning
        ? '탄약을 한 발 이상 장전하세요.'
        : '사격 준비 중 확인할 수 있습니다.';
    el('[data-log]').innerHTML = game.frames.length
      ? `<ol>${game.frames
          .map((f) =>
            f.kind === 'shot'
              ? shotRecord(
                  f.shot,
                  targetName(f.targetId),
                  f.state.enemies.map((e) => targetName(e.id)),
                )
              : f.kind === 'echo'
                ? echoRecord(f.echo, targetName(f.targetId))
                : f.kind === 'turn'
                  ? `<li>냉각 −${heatFormat.format(f.cooling)} · 열 ${heatFormat.format(f.state.weaponHeat)} ${f.activations.map(activationText).join(' · ')}</li>`
                  : '',
          )
          .join('')}</ol>`
      : '<p>아직 발사한 탄이 없습니다.</p>';
  }
  return {
    render,
    reset() {
      selected = 0;
      message.textContent = '';
      refreshAmmoChoices();
    },
    destroy() {
      window.removeEventListener('keydown', keydown);
    },
  };
}
