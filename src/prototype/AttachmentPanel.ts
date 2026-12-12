import { ATTACHMENT_DEFINITIONS as catalog, ATTACHMENT_ORDER, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import type { AttachmentId } from '../data/attachmentDefinitions';
import type { CombatController } from './CombatController';

export function mountAttachmentPanel(root: HTMLElement, game: CombatController) {
  root.innerHTML = `<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;
  const grid = root.querySelector('.lab-loadout-grid')!;
  const controls = ATTACHMENT_SLOT_ORDER.map(slot => {
    const label = document.createElement('label');
    label.innerHTML = `<b>${ATTACHMENT_SLOT_NAMES[slot]}</b><select data-equipment="${slot}"><option value="">미장착</option>
      ${ATTACHMENT_ORDER.filter(id => catalog[id].slot === slot).map(id =>
        `<option value="${id}">${catalog[id].name}</option>`).join('')}</select>
      <small hidden><span class="attachment-rarity"></span> · <span data-effect></span></small>`;
    grid.append(label);
    const select = label.querySelector('select')!;
    select.onchange = () => game.equip(slot, select.value as AttachmentId || undefined);
    return { slot, select, detail: label.querySelector('small')!,
      rarity: label.querySelector<HTMLElement>('.attachment-rarity')!, effect: label.querySelector('[data-effect]')! };
  });
  const clear = root.querySelector<HTMLButtonElement>('[data-clear-equipment]')!;
  clear.onclick = () => game.clearAttachments();
  return () => {
    const count = Object.keys(game.loadout).length;
    root.querySelector('[data-equipped-count]')!.textContent = `${count} / ${controls.length}`;
    const locked = game.state.phase !== 'planning';
    for (const { slot, select, detail, rarity, effect } of controls) {
      const id = game.loadout[slot];
      select.value = id ?? '';
      select.disabled = locked;
      detail.hidden = !id;
      if (!id) continue;
      const item = catalog[id];
      rarity.dataset.rarity = item.rarity;
      rarity.textContent = ATTACHMENT_RARITY_NAMES[item.rarity];
      effect.textContent = item.summary;
    }
    clear.disabled = locked || !count;
  };
}
