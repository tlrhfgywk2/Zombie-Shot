import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentSlot } from '../combat/types';
import { ATTACHMENT_DEFINITIONS as items, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER, isAttachmentCompatible, type AttachmentId } from '../data/attachmentDefinitions';
import { canManageAttachments, type RunState } from './campaign';

export function mountEquipment(host: HTMLElement, apply: (revision: number, slot: AttachmentSlot, item: AttachmentId | null) => void) {
  const dialog = document.createElement('dialog');
  dialog.className = 'ammo-transaction run-equipment';
  dialog.setAttribute('aria-labelledby', 'equipment-title');
  host.append(dialog);
  let selected: AttachmentSlot = 'barrel';

  function show(run: RunState) {
    if (!canManageAttachments(run.phase) || run.pending) return;
    const current = run.attachments[selected];
    const stored = run.ownedAttachments.filter(id => id !== current && isAttachmentCompatible(id, 'p220', selected));
    const owned = current ? [current, ...stored] : stored;
    const capacity = (item?: AttachmentId) => selected === 'magazine'
      ? ` · 탄창 ${getMagazineCapacity(run.attachments)} → ${getMagazineCapacity({ ...run.attachments, magazine: item })}칸` : '';
    dialog.innerHTML = `<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${ATTACHMENT_SLOT_ORDER.map(slot => {
        const equipped = run.attachments[slot];
        return `<button data-equipment-slot="${slot}" aria-pressed="${selected === slot}"><small>${ATTACHMENT_SLOT_NAMES[slot]}</small>${equipped ? items[equipped].name : '빈 슬롯'}</button>`;
      }).join('')}</div>
      <h3>${ATTACHMENT_SLOT_NAMES[selected]}</h3><ul>${owned.map(id =>
        `<li><strong>${items[id].name}</strong>
        <small><span class="attachment-rarity" data-rarity="${items[id].rarity}">${ATTACHMENT_RARITY_NAMES[items[id].rarity]}</span> · ${current === id ? '장착 중' : '보관'}</small>
        <p>${items[id].summary}</p><button data-item="${id}">${current === id ? '해제' + capacity() : '장착' + capacity(id)}</button></li>`).join('')}</ul>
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
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('[aria-pressed=true]')!.focus({ preventScroll: true });
  }
  return { show, refresh(run: RunState | null) {
    if (!dialog.open) return;
    if (run && !run.pending && canManageAttachments(run.phase)) show(run);
    else dialog.close();
  } };
}
