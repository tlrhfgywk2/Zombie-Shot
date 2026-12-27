import { MODS } from '../prototype/tactics';
import { AttachmentEffects } from '../prototype/attachmentEffects';
import { usesTileBlast } from './content';
import { ammoStats } from '../prototype/AmmoStats';
import { combatIcon } from '../prototype/CombatIcons';
import { stockSize } from './inventory';
import { knownAmmo as ammo, type Round } from '../prototype/rules';
import { encounterBalance, combatLoadout, runEra, ammoRemovalPreview, capacityExpansionPreview, type AmmoRemovalMode, type RunState } from './campaign';

/** 화면에 표시한 재고와 가격을 확인한 뒤 해당 판본에만 적용한다. */
export function mountAmmoTransaction(host: HTMLElement, current: () => RunState | null,
  settle: (revision: number, mode: AmmoRemovalMode, round: Round, quantity: number, copyId?: number) => void,
  settleExpansion: (revision: number) => void) {
  const dialog = document.createElement('dialog');
  dialog.className = 'ammo-transaction';
  dialog.setAttribute('aria-labelledby', 'ammo-transaction-title');
  dialog.innerHTML = `<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`;
  host.append(dialog);
  const find = <T extends HTMLElement>(selector: string) => dialog.querySelector<T>(selector)!;
  const field = find<HTMLInputElement>('input');
  const confirm = find<HTMLButtonElement>('[data-confirm-ammo]');
  const less = find<HTMLButtonElement>('[data-less]');
  const more = find<HTMLButtonElement>('[data-more]');
  let pending: { run: RunState; mode: AmmoRemovalMode; round: Round; copyId?: number } | { run: RunState; mode: 'expandCapacity' } | undefined;
  const line = (label: string, value: string) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;

  function update() {
    if (!pending) return;
    if (pending.mode === 'expandCapacity') {
      const p = capacityExpansionPreview(pending.run);
      const used = stockSize(pending.run.ownedAmmo);
      confirm.disabled = !p.valid;
      find('dl').innerHTML = line('특수탄 소지', `${used}/${p.before}발 → ${used}/${p.after}발`) + line('비용', `보급권 ${p.cost}장`)
        + line('구매 후 보급권', `${p.creditsAfter}장`);
      confirm.textContent = '확장 확정';
      return;
    }
    const { run, mode, round } = pending;
    const qty = mode === 'remove' ? 1 : field.valueAsNumber;
    const p = ammoRemovalPreview(run, mode, round, qty, runEra(run), pending.copyId);
    if (mode === 'remove') {
      confirm.disabled = !p.valid;
      find('dl').innerHTML = line('남는 수량', `${p.owned}발 → ${p.remaining}발`)
        + (round === 'standard' && run.ownedAttachments.includes('standardBarrel') && p.valid
          ? line('제식 총열', `+${Math.floor(p.owned / 3)} → +${Math.floor(p.remaining / 3)}`) : '')
        + (run.copies ? '' : line('특수탄 소지', `${p.usedAfter}/${run.capacity}발`))
        + line('비용', `보급권 ${p.cost}장`) + line('보급권 잔액', `${run.credits}장 → ${p.creditsAfter}장`);
      confirm.textContent = '1발 제거 확정';
      return;
    }
    less.disabled = !Number.isInteger(qty) || qty <= 1;
    more.disabled = !Number.isInteger(qty) || qty >= p.owned;
    confirm.disabled = !p.valid;
    find('dl').innerHTML = p.valid
      ? line('거래 후 남는 탄약', `${combatIcon('stock')}${p.remaining}발`) +
        line(run.ammoMode ? '특수탄 소지' : '전체 소지', `${p.usedAfter}/${run.capacity}발`) + (mode === 'sell' ? line('받을 보급권', `+${p.creditsGain}장`) : '')
      : line('선택 가능 수량', `1~${p.owned}발`);
    confirm.textContent = (p.valid ? qty + '발 ' : '') + (mode === 'sell' ? '판매 확정' : '영구 폐기');
  }
  function close() {
    pending = undefined;
    if (dialog.open) dialog.close();
  }
  less.onclick = () => { field.stepDown(); update(); };
  more.onclick = () => { field.stepUp(); update(); };
  field.oninput = update;
  find<HTMLButtonElement>('[data-cancel]').onclick = close;
  dialog.addEventListener('cancel', close);
  find<HTMLFormElement>('form').onsubmit = event => {
    event.preventDefault();
    if (!pending || !dialog.open || confirm.disabled) return;
    if (pending.mode === 'expandCapacity') {
      const revision = pending.run.revision;
      close();
      settleExpansion(revision);
      return;
    }
    const { run, mode, round } = pending;
    const qty = mode === 'remove' ? 1 : field.valueAsNumber;
    const copyId = pending.copyId;
    close();
    settle(run.revision, mode, round, qty, copyId);
  };
  return {
    open(mode: AmmoRemovalMode, round: Round, copyId?: number) {
      const run = current();
      if (!run || dialog.open) return;
      const preview = ammoRemovalPreview(run, mode, round, 1, runEra(run), copyId);
      if (!preview.valid) return;
      const copy = run.copies?.find(c => c.id === copyId && c.round === round);
      if (run.copies && !copy) return;
      pending = { run, mode, round, copyId };
      find('.quantity-row').hidden = mode === 'remove';
      field.disabled = mode === 'remove';
      confirm.removeAttribute('data-confirm-capacity');
      confirm.setAttribute('data-confirm-ammo', '');
      find('[data-operation]').textContent = mode === 'remove' ? '이번 작전의 덱에서 영구 제거' : mode === 'sell' ? '상점 판매' : '휴대 탄약 폐기';
      find('h2').textContent = ammo[round].name + (copy ? ' #' + (copy.id + 1) : '');
      find('[data-transaction-stats]').innerHTML = ammoStats(round, false, new AttachmentEffects(combatLoadout(run), runEra(run)), { ...encounterBalance(run), tileBlast: usesTileBlast(run.version), deckMode: !!run.ammoMode, physical: !!run.copies, standardCount: run.standardCount, mod: copy?.mod });
      const terms = find('[data-terms]');
      terms.hidden = mode !== 'sell' && !copy?.mod;
      terms.textContent = copy?.mod ? MODS[copy.mod].name + ' 개조도 함께 사라집니다.' : `1발당 보급권 ${preview.unitPrice}장`;
      field.max = String(preview.owned);
      field.value = '1';
      update();
      dialog.showModal();
      find('[data-cancel]').focus({ preventScroll: true });
    },
    openExpansion() {
      const run = current();
      if (!run || dialog.open || !capacityExpansionPreview(run).valid) return;
      pending = { run, mode: 'expandCapacity' };
      find('[data-operation]').textContent = '상점 서비스';
      find('h2').textContent = '특수탄 소지 한도 확장';
      find('[data-transaction-stats]').replaceChildren();
      find('[data-terms]').hidden = true;
      find('.quantity-row').hidden = true;
      field.disabled = true;
      confirm.removeAttribute('data-confirm-ammo');
      confirm.setAttribute('data-confirm-capacity', '');
      update();
      dialog.showModal();
      find('[data-cancel]').focus({ preventScroll: true });
    },
    close,
    destroy() { close(); dialog.remove(); },
  };
}
