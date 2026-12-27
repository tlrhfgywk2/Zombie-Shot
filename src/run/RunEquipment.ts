import { supportsAttachment } from './inventory';
import { OPENING_DRAW_BONUS } from '../prototype/ammoDeck';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentSlot } from '../combat/types';
import { equipmentName, resolvedAttachment, canUpgrade, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { isFiniteRun, canManageAttachments, isFloorRun, runEra, type RunState } from './campaign';

export function mountEquipment(host: HTMLElement, apply: (revision: number, slot: AttachmentSlot, item: AttachmentId | null) => void,
  preview: (item: AttachmentId) => void) {
  const dialog = document.createElement('dialog');
  dialog.className = 'ammo-transaction run-equipment';
  dialog.setAttribute('aria-labelledby', 'equipment-title');
  host.append(dialog);
  let selected: AttachmentSlot = 'barrel';

  function show(run: RunState) {
    const locked = !canManageAttachments(run.phase) || (isFiniteRun(run) && (run.phase === 'death' || run.phase === 'victory'));
    if (locked && !run.copies) return;
    dialog.toggleAttribute('data-inspection', locked);
    const current = run.attachments[selected];
    const stored = run.ownedAttachments.filter(id => id !== current && isAttachmentCompatible(id, 'p220', selected, runEra(run)));
    const owned = current ? [current, ...stored] : stored;
    const name = (id: AttachmentId) => equipmentName(id, run.attachmentLevels, runEra(run));
    const size = (magazine?: AttachmentId) => {
      const capacity = getMagazineCapacity({ ...run.attachments, magazine }, undefined, 'p220', runEra(run), 0);
      const opening = run.ammoMode ? `첫 턴 뽑기 +${OPENING_DRAW_BONUS}발 · ` : '첫 턴 ';
      return (magazine === 'openingExtendedMagazine' ? opening : '') + capacity + '칸';
    };
    const capacity = (item?: AttachmentId) => selected === 'magazine'
      ? ` · 탄창 ${size(run.attachments.magazine)} → ${size(item)}` : '';
    dialog.innerHTML = `<div class="panel-heading"><h2 id="equipment-title">부착물 관리${locked ? ' · 열람' : ''}</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${ATTACHMENT_SLOT_ORDER.map(slot => {
        const equipped = run.attachments[slot];
        return `<button data-equipment-slot="${slot}" aria-pressed="${selected === slot}"><small>${ATTACHMENT_SLOT_NAMES[slot]}</small>${equipped ? name(equipped) : '빈 슬롯'}</button>`;
      }).join('')}</div>
      <h3>${ATTACHMENT_SLOT_NAMES[selected]}</h3><ul>${owned.map(id => {
        const item = resolvedAttachment(id, run.attachmentLevels, runEra(run), !!run.distanceRule)!;
        return `<li><strong>${name(id)}</strong>
        <small><span class="attachment-rarity" data-rarity="${item.rarity}">${ATTACHMENT_RARITY_NAMES[item.rarity]}</span> · ${current === id ? '장착 중' : '보관'}</small>
        <p>${item.summary}${run.version === 28 && !supportsAttachment(run.ownedAmmo, id, 'v28', run) ? ' · 현재 덱에서 미발동' : ''}</p>${locked ? '' : `<button data-item="${id}">${current === id ? '해제' + capacity() : '장착' + capacity(id)}</button>`}
        ${isFloorRun(run) && canUpgrade(id, runEra(run)) && run.phase === 'shop' && !run.pending ? `<button data-preview-upgrade="${id}">강화 보기</button>` : ''}</li>`;
      }).join('')}</ul>
      ${owned.length ? '' : '<p>보유 부착물 없음</p>'}`;
    dialog.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => dialog.close();
    for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-equipment-slot]')) button.onclick = () => {
      selected = button.dataset.equipmentSlot as AttachmentSlot;
      show(run);
    };
    for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-item]')) button.onclick = () => {
      const id = button.dataset.item as AttachmentId;
      apply(run.revision, selected, current === id ? null : id);
    };
    for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-preview-upgrade]')) button.onclick = () => {
      dialog.close();
      preview(button.dataset.previewUpgrade as AttachmentId);
    };
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('[aria-pressed=true]')!.focus({ preventScroll: true });
  }
  return { show, refresh(run: RunState | null) {
    if (!dialog.open) return;
    if (run && canManageAttachments(run.phase) && !dialog.hasAttribute('data-inspection')) show(run);
    else dialog.close();
  } };
}
