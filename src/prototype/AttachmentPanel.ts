import { resolvedAttachment, canUpgrade, isCurrentAttachment, KNOWN_ATTACHMENTS as catalog, attachmentOrder, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import type { AttachmentId } from '../data/attachmentDefinitions';
import type { CombatController } from './CombatController';

export function mountAttachmentPanel(root: HTMLElement, game: CombatController) {
  root.innerHTML = `<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;
  const grid = root.querySelector('.lab-loadout-grid')!;
  const controls = ATTACHMENT_SLOT_ORDER.map(slot => {
    const label = document.createElement('div');
    label.className = 'lab-gear';
    label.innerHTML = `<b>${ATTACHMENT_SLOT_NAMES[slot]}</b><select aria-label="${ATTACHMENT_SLOT_NAMES[slot]}" data-equipment="${slot}"><option value="">미장착</option>
      ${attachmentOrder(game.era).filter(id => catalog[id].slot === slot && (isCurrentAttachment(id) || game.loadout[slot] === id)).map(id =>
        `<option value="${id}">${catalog[id].name}</option>`).join('')}</select>
      <div class="lab-level" hidden><span>강화 +</span><input aria-label="${ATTACHMENT_SLOT_NAMES[slot]} 강화 단계" min="0" step="1" type="number" inputmode="numeric">
      <button type="button" data-reset-level>초기화</button></div>
      <small hidden><span class="attachment-rarity"></span> · <span data-effect></span></small>`;
    grid.append(label);
    const select = label.querySelector('select')!;
    select.onchange = () => game.equip(slot, select.value as AttachmentId || undefined);
    const input = label.querySelector('input')!;
    const reset = label.querySelector('button')!;
    input.onchange = () => {
      const id = game.loadout[slot];
      if (id && !game.setLevel(id, input.valueAsNumber)) input.value = String(game.loadout.levels?.[id] ?? 0);
    };
    reset.onclick = () => {
      const id = game.loadout[slot];
      if (id) game.setLevel(id, 0);
    };
    return { slot, select, input, reset, detail: label.querySelector('small')!,
      rarity: label.querySelector<HTMLElement>('.attachment-rarity')!, effect: label.querySelector('[data-effect]')! };
  });
  const clear = root.querySelector<HTMLButtonElement>('[data-clear-equipment]')!;
  clear.onclick = () => game.clearAttachments();
  return () => {
    const count = controls.filter(({ slot }) => game.loadout[slot]).length;
    root.querySelector('[data-equipped-count]')!.textContent = `${count} / ${controls.length}`;
    const locked = game.state.phase !== 'planning';
    for (const { slot, select, input, reset, detail, rarity, effect } of controls) {
      const id = game.loadout[slot];
      select.value = id ?? '';
      select.disabled = locked;
      input.parentElement!.hidden = !canUpgrade(id, game.era);
      input.disabled = reset.disabled = locked;
      input.value = String(id && game.loadout.levels?.[id] || 0);
      detail.hidden = !id;
      if (!id) continue;
      const item = resolvedAttachment(id, game.loadout.levels, game.era)!;
      rarity.dataset.rarity = item.rarity;
      rarity.textContent = ATTACHMENT_RARITY_NAMES[item.rarity];
      effect.textContent = item.summary;
    }
    clear.disabled = locked || !count;
  };
}
