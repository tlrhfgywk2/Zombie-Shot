import type { CombatController } from './CombatController';
import type { AttachmentEffects } from './attachmentEffects';
import { modBadge, modIds } from './tactics';
import { countRounds, HAND_SIZE, OPENING_DRAW_BONUS, type Cartridge } from './ammoDeck';
import { deckRounds, knownAmmo as ammo, isRoundForEra } from './ammoCatalog';
import { ammoStats } from './AmmoStats';

export const handPanel = `<section class="ammo-hand" aria-label="이번 턴 탄약">
  <div class="hand-head">
    <details name="supply"><summary>뽑기 규칙</summary>
      <p>기본 ${HAND_SIZE}발을 뽑습니다. 초동 확장 탄창은 교전 첫 턴에만 ${OPENING_DRAW_BONUS}발을 더 뽑습니다. 턴이 끝나면 보존한 탄만 손에 남고 나머지는 버립니다. 보존한 탄과 별도로 새 탄을 뽑습니다. 더 뽑아야 할 때 뽑을 더미가 비면 버린 탄약을 섞습니다.</p>
    </details>
    <details name="supply" data-pile="draw"><summary>뽑을 더미 <b></b></summary><ul></ul></details>
    <details name="supply" data-pile="discard"><summary>버린 더미 <b></b></summary><ul></ul></details>
  </div>
  <div class="lab-choices" aria-label="뽑은 탄약"></div>
  <output class="deal-note" role="status"></output>
</section>`;

function breakdown(pile: readonly Cartridge[], era: CombatController['era']) {
  if (!pile.length) return '<li>비어 있습니다.</li>';
  const counts = countRounds(pile.filter(c => !c.mod));
  const modified = modIds.map(mod => ({ mod, counts: countRounds(pile.filter(c => c.mod === mod)) }));
  // 목록은 항상 도감 순서다. 다음 탄을 추측할 수 있는 삽입 순서도 노출하지 않는다.
  return deckRounds(era).map(r =>
    (counts[r] ? `<li>${ammo[r].name}<b>${counts[r]}발</b></li>` : '') +
    modified.map(m => m.counts[r] ? `<li>${ammo[r].name} ${modBadge(m.mod)}<b>${m.counts[r]}발</b></li>` : '').join('')).join('');
}

export function mountAmmoHand(root: HTMLElement, game: CombatController) {
  const choices = root.querySelector<HTMLElement>('.lab-choices')!;
  const note = root.querySelector<HTMLElement>('.deal-note')!;
  const fill = root.querySelector<HTMLElement>('[data-fill]')!;
  const undo = root.querySelector<HTMLButtonElement>('[data-undo]')!;
  function closeDetails() {
    root.querySelectorAll<HTMLDetailsElement>('.hand-head details[open]').forEach(d => { d.open = false; });
  }
  root.addEventListener('click', e => {
    if (!(e.target as Element).closest('.hand-head details')) closeDetails();
  });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') closeDetails(); });
  let shownTurn = -1;
  let shownHand: Cartridge[] | undefined;
  let cards: HTMLButtonElement[] = [];
  return (effects: AttachmentEffects, planning: boolean, selected: number) => {
    const { deck, turns } = game.state;
    if (!deck) return [];
    const cells = game.slots.flatMap((r, i) => r ? [i] : []);
    fill.textContent = cells.length + '/' + game.slots.length;
    undo.disabled = !game.canUndo;
    if (!planning) closeDetails();
    if (turns !== shownTurn || cards.length !== deck.hand.length || (planning && shownHand !== deck.hand)) {
      shownHand = deck.hand;
      shownTurn = turns;
      for (const zone of ['draw', 'discard'] as const) {
        const details = root.querySelector<HTMLDetailsElement>(`[data-pile="${zone}"]`)!;
        details.querySelector('b')!.textContent = String(deck[zone].length);
        details.querySelector('ul')!.innerHTML = breakdown(deck[zone], game.era);
      }
      note.textContent = [
        deck.scalesReduction && `인분 · 뽑기 −${deck.scalesReduction}`,
        deck.lastDiscarded && `${deck.lastDiscarded}발 버림`,
        deck.reshuffled && deck.hand.length && `버린 탄약 ${deck.reshuffled}발 섞음`,
        deck.retained && `${deck.retained}발 보존`,
        deck.hand.length > deck.retained && `${deck.hand.length - deck.retained}발 뽑음`,
      ].filter(Boolean).join(' · ');
      choices.innerHTML = deck.hand.map(({ round, id, mod }) => {
        if (!isRoundForEra(round, game.era)) throw new Error('덱에 없는 탄약입니다.');
        const d = ammo[round];
        return `<button data-round="${round}" data-copy="${id}" data-family="${d.family}" data-ammo-info>
          <span class="hand-action"><i class="round-mark" aria-hidden="true"></i><span></span></span>
          <b class="lab-ammo-name">${d.name}</b>${ammoStats(round, true, effects, { legacyFixedWounds: game.state.legacyFixedWounds, legacyShockCharge: game.state.legacyShockCharge, tileBlast: game.state.tileBlast, deckMode: true, hand: true, physical: deck.physical, mod })}${modBadge(mod)}</button>`;
      }).join('');
      cards = [...choices.querySelectorAll('button')];
    }
    cards.forEach((button, i) => {
      const cell = game.reservedCell(deck.hand[i]!.id);
      button.disabled = !planning;
      button.setAttribute('aria-pressed', String(cell >= 0));
      const label = cell < 0 ? (i < deck.retained ? '보존' : '장전') : `✓ ${cell + 1}번`;
      button.querySelector('.hand-action span')!.textContent = label;
      button.setAttribute('aria-description', cell < 0 ? (i < deck.retained ? '지난 턴 보존한 탄약 장전' : '선택한 칸에 장전') :
        `${cell + 1}번 칸에서 ${cell === selected ? '해제' : `${selected + 1}번 칸으로 이동`} · 발사 순서 ${cells.indexOf(cell) + 1}`);
    });
    return cards;
  };
}
