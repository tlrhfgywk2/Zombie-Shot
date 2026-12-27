import { mobilityHelp } from './mobilityHelp';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { attachmentOrder, attachmentDefinition, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES,
  ATTACHMENT_SLOT_ORDER, isAttachmentCompatible } from '../data/attachmentDefinitions';
import { ammoStats } from '../prototype/AmmoStats';
import { MODS, modIds, modBadge } from '../prototype/tactics';
import { AttachmentEffects } from '../prototype/attachmentEffects';
import { deckRounds, knownAmmo } from '../prototype/ammoCatalog';
import { HAND_SIZE, OPENING_DRAW_BONUS } from '../prototype/ammoDeck';
import type { AmmoMode } from './content';

function ammoGroups(mode: AmmoMode, physical: boolean, tileBlast: boolean, historical: boolean, version: number) {
  const effects = new AttachmentEffects({}, historical ? 'v23' : version >= 28 ? 'v28' : 'current');
  const rounds = deckRounds(effects.era, version);
  return (['attack', 'support'] as const).map(role => ({
    title: role === 'attack' ? '공격탄' : '지원탄',
    cards: rounds.filter(r => knownAmmo[r].role === role).map(r =>
      `<article class="offer-card" data-guide-round="${r}" data-family="${knownAmmo[r].family}">
        <h3><i class="round-mark" aria-hidden="true"></i>${knownAmmo[r].name}</h3>
        ${ammoStats(r, true, effects, { deckMode: mode === 'deck', physical, tileBlast })}</article>`),
  }));
}

function gearGroups(mode: AmmoMode, grid: boolean, version: number) {
  const era = version >= 28 && mode === 'deck' ? 'v28' : 'current';
  return ATTACHMENT_SLOT_ORDER.map(slot => ({
    title: ATTACHMENT_SLOT_NAMES[slot],
    cards: attachmentOrder(era).filter(id => isAttachmentCompatible(id, 'p220', slot, era)).map(id => {
      const item = attachmentDefinition(id, era, grid)!;
      let extra: string;
      if ('step' in item) {
        const percent = item.modifiers[0]!.kind.endsWith('Percent');
        extra = `강화 1회당 효과 +${Math.abs(item.step)}${percent ? '%p' : ''}`;
        if (era === 'v28' && id === 'heavyBarrel') extra = '강화 시 1발 +10%p · 2발 +5%p';
        if (era === 'v28' && id === 'pistolScope') extra = '강화 시 기본·밀기 각각 +1';
      } else if (slot !== 'magazine') {
        extra = id === 'returnGrip' ? '고정형 · 약실 이월 필요' : '고정형';
      } else {
        const size = (turn: number) => getMagazineCapacity({ magazine: id }, undefined, 'p220', 'current', turn);
        const draw = (extra: number) => mode === 'deck' ? `${HAND_SIZE + extra}발 뽑기 · ` : '';
        extra = id === 'openingExtendedMagazine'
          ? `첫 턴 ${draw(OPENING_DRAW_BONUS)}${size(0)}칸 → 이후 ${draw(0)}${size(1)}칸`
          : `${draw(0)}${size(0)}칸`;
      }
      return `<article class="offer-card" data-guide-item="${id}" data-rarity="${item.rarity}">
        <span class="sector-label">${ATTACHMENT_RARITY_NAMES[item.rarity]}</span>
        <h3>${item.name}</h3><p>${item.summary}</p><strong>${extra}</strong></article>`;
    }),
  })).filter(group => group.cards.length);
}

export function guideMarkup(kind: 'ammo' | 'gear', mode: AmmoMode, physical = mode === 'deck', tileBlast = physical, historical = false, version = 28) {
  const groups = kind === 'ammo' ? ammoGroups(mode, physical, tileBlast, historical, version) : gearGroups(mode, physical, version);
  if (physical && kind === 'ammo') groups.push({ title: '탄약 개조', cards: modIds.filter(mod => mod !== 'overcharge').map(mod =>
    `<article class="offer-card"><h3>${modBadge(mod)}</h3><p>${MODS[mod].detail}</p></article>`) });
  return `<header><div><h2 id="guide-title">${kind === 'ammo' ? '탄약' : '부착물'}</h2>
    <button autofocus data-close-guide>시작 화면으로</button></div>
    <nav aria-label="분류">${groups.map(({ title, cards }, i) =>
      `<button data-group="${i}">${title} <b>${cards.length}</b></button>`).join('')}</nav></header>
    <div class="guide-body" tabindex="0">${groups.map(({ title, cards }, i) =>
      `<section><h2 tabindex="-1" id="group-${i}">${title}${physical && kind === 'gear' && title === ATTACHMENT_SLOT_NAMES.magazine ? mobilityHelp(tileBlast) : ''}</h2><div>${cards.join('')}</div></section>`).join('')}</div>`;
}

/** 읽기 전용 도감. 작전 상태나 저장소에 접근하지 않는다. */
export function showFieldGuide(host: HTMLElement, kind: 'ammo' | 'gear', mode: AmmoMode, physical = mode === 'deck', tileBlast = physical, historical = false, version = 28) {
  const dialog = document.createElement('dialog');
  dialog.className = 'ammo-transaction field-guide';
  dialog.setAttribute('aria-labelledby', 'guide-title');
  dialog.innerHTML = guideMarkup(kind, mode, physical, tileBlast, historical, version);
  // 전투의 능력치 툴팁을 길게 누르지 않아도 읽을 수 있게 펼친다.
  for (const card of dialog.querySelectorAll('[data-guide-round]')) {
    for (const stat of card.querySelectorAll<HTMLElement>('[data-ammo-description]')) {
      const text = document.createElement('p');
      text.textContent = stat.dataset.ammoDescription!;
      card.append(text);
    }
  }
  for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-group]')) button.onclick = () => {
    const heading = dialog.querySelector<HTMLElement>('#group-' + button.dataset.group)!;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  };
  dialog.querySelector<HTMLButtonElement>('[data-close-guide]')!.onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  host.append(dialog);
  dialog.showModal();
}
