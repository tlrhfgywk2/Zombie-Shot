import { isV19OrLater } from '../data/previousAttachmentBalance';
import { modBadge, overheated } from './tactics';
import { ammoInspectors, type Inspection } from './AmmoTooltips';
import { ammoDamage } from './AmmoStats';
import type { AttachmentEffects } from './attachmentEffects';
import { combatIcon } from './CombatIcons';
import type { CombatController } from './CombatController';
import type { Round, Shot } from './rules';
import type { LabFrame } from './labEncounter';
import { formatCharge, formatGrant } from './weaponCharge';
import { knownAmmo as ammo, isRoundForEra, isSupport } from './ammoCatalog';
import { duplicateCells, gripRule, placementBonuses, placementMatches, placementReasons } from './placement';

const ordinal = (index: number) => ['첫', '두 번째', '세 번째', '네 번째', '다섯 번째', '여섯 번째', '일곱 번째'][index] + ' 발';
const cellName = (cell: number) => cell === -1 ? '약실' : (cell + 1) + '번 칸';
const position = (cell: number, index: number) => cellName(cell) + ' · ' + ordinal(index);

export function chainBonus(shot?: Shot) {
  const event = shot?.activations.find(a => a.afterKill);
  return event && event.after - event.before;
}

export function chainBadge(shot: Shot | undefined, planning: boolean) {
  const bonus = chainBonus(shot);
  return bonus ? `<em class="chain-badge" data-chain="${planning ? 'preview' : 'applied'}"><span class="sr-only">경량 총열 </span>${planning ? '예상' : '적용'} +${bonus}</em>` : '';
}

export function slotValue(round: Round, effects: AttachmentEffects, shot: Shot | undefined, planning: boolean, deckMode = false) {
  const charge = shot?.chargeRateGrant !== undefined && shot.chargeRateGrant !== shot.chargeEvents?.length
    ? `<span class="slot-shock">충격 +${shot.chargeGrant} · 턴당 +${shot.chargeRateGrant}</span>`
    : shot?.chargeGrant ? `<span class="slot-shock">충격 ${formatGrant(shot.chargeGrant, shot.chargeEvents)}</span>`
    : shot?.chargeSpent !== undefined ? `<span class="slot-shock">충격 ${formatCharge(shot.chargeBefore)}→${formatCharge(shot.chargeAfter)}<br>충격 피해 ${formatCharge(shot.shockDamage)}</span>` : '';
  return ammoDamage(round, effects, shot, deckMode) + chainBadge(shot, planning) + charge;
}

export function chargeForecast(frames: readonly LabFrame[]) {
  const turn = frames.find(f => f.kind === 'turn')?.state;
  const outcome = frames.at(-1)?.state;
  if (!turn || !outcome || turn.weaponCharge === undefined) return '';
  const marked = frames.find(f => f.kind === 'shot' && f.shot.chargeSpent !== undefined);
  if (!marked && !turn.weaponCharge && !turn.weaponChargeRate) return '';
  const spent = marked?.kind === 'shot' ? `${marked.shot.chargeRateAfter !== undefined ? '전량 ' : ''}방출 ${formatCharge(marked.shot.chargeSpent)} · ` : '';
  const next = outcome.phase === 'planning' ? `다음 턴 ${formatCharge(outcome.weaponCharge)}` : '교전 종료 시 0';
  return `${spent}충격 잔량 ${formatCharge(turn.weaponCharge)} → ${next}`;
}

export function placementFeedback(root: HTMLElement, game: CombatController, selected: number,
  frames: readonly LabFrame[], cells: readonly number[], effects: AttachmentEffects) {
  const rule = gripRule(game.loadout.grip, game.loadout.levels, game.era);
  const bonuses = placementBonuses(frames, cells, rule?.id);
  const planning = game.state.phase === 'planning';
  const header = root.querySelector<HTMLElement>('[data-grip-name]')!;
  const at = (cell: number, slots = game.slots) => cell === -1 ? game.chamber?.round : slots[cell];
  const compact = cells.map(cell => at(cell));
  const count = frames.filter(f => f.kind === 'shot' || f.kind === 'support').length;
  const reason = rule && placementReasons[rule.condition];
  header.hidden = !rule;
  header.innerHTML = rule ? combatIcon('grip') + rule.name : '';

  function possible(cell: number) {
    if (cell < 0 || !rule || !planning || game.slots[cell] || (game.state.deck && game.slots.filter(Boolean).length >= game.state.deck.hand.length)) return false;
    const index = cells.filter(i => i < cell).length;
    if (index >= count && (count < cells.length || frames.some(f => f.kind === 'shot' && !f.state.enemies.some(e => e.hp)))) return false;
    const released = game.heldCell !== undefined && cell > game.heldCell;
    return placementMatches(rule.condition, index + Number(released), cells.length + 1 + Number(released),
      (released ? game.slots[game.heldCell!] : compact[index - 1]) ?? undefined);
  }

  function badge(cell: number) {
    const bonus = bonuses.get(cell);
    if (!bonus || !rule) return '';
    return `<em class="grip-badge">${combatIcon('grip')}<span class="sr-only">${rule.name} · ${reason} · 첫 타격 </span>+${bonus}</em>`;
  }

  function bind(cards: HTMLElement[]) {
    const buttons = [...root.querySelectorAll<HTMLElement>('[data-slot]')];
    const chamber = root.querySelector<HTMLElement>('[data-chamber]');
    const magazine = chamber ? [...buttons, chamber] : buttons;
    const controls = [...magazine, ...cards, header];
    const editing = root.querySelector<HTMLElement>('[data-selected]')!;
    const mark = (index: number, value: string) => {
      const button = index === -1 ? chamber : buttons[index];
      if (button) button.dataset.link = value;
    };

    function inspect(button: HTMLElement): Inspection | undefined {
      const round = button.dataset.round;
      const candidate = isRoundForEra(round, game.era) && planning && !button.matches(':disabled, [data-copy][aria-pressed="true"]') ? game.previewEdit(selected, round, button.dataset.copy === undefined ? undefined : Number(button.dataset.copy)) : undefined;
      if (round && !candidate) return;
      const charge = candidate && isV19OrLater(game.era) ? chargeForecast(candidate.frames) : '';
      if (!rule) return charge ? { lines: [], charge } : undefined;
      const cell = candidate ? selected : button === chamber ? -1 : Number(button.dataset.slot);
      const slots = candidate?.slots ?? game.slots;
      const order = candidate?.order ?? cells;
      const index = order.indexOf(cell);
      const shown = candidate ? placementBonuses(candidate.frames, order, rule.id) : bonuses;
      const conflicts = rule.condition === 'distinct' ? duplicateCells(order.map(i => at(i, slots) ?? null)).map(i => order[i]!) : [];
      const linked = rule.condition === 'afterSupport' || rule.condition === 'consecutive' || rule.condition === 'streak';
      const lines: string[] = [];
      const restore: (() => void)[] = [];
      const label = candidate ? ammo[candidate.slots[cell]!].name + ' 배치 시 · ' : '';
      const skipped = candidate ? !candidate.frames.some(f =>
        (f.kind === 'shot' && f.shot.index === index) || (f.kind === 'support' && f.support.index === index))
        : button.hasAttribute('data-unfired');

      if (index >= 0) lines.push(label + position(cell, index));
      if (conflicts.length) {
        const names = [...new Set(conflicts.map(i => ammo[at(i, slots)!].name))];
        lines.push(rule.name + ' · ' + names.join('·') + ' 중복');
        conflicts.forEach(i => mark(i, 'duplicate'));
      } else if (button === header) {
        lines.push(rule.name + ' · ' + reason + ' · 첫 타격 +' + rule.value);
        shown.forEach((_, i) => mark(i, 'receiver'));
      } else if (index < 0) {
        if (!possible(cell)) return;
        const insertion = cells.filter(i => i < cell).length;
        lines.push(position(cell, insertion) + ' · ' + rule.name + ' · 타격 시 적용 가능');
        mark(cell, 'possible');
        if (linked) mark(cells[insertion - 1]!, 'source');
      } else if (shown.has(cell)) {
        lines.push(rule.name + ' · ' + reason + ' · 첫 타격 +' + shown.get(cell));
        mark(cell, 'receiver');
        if (linked) mark(order[index - 1]!, 'source');
        if (rule.condition === 'distinct') shown.forEach((_, i) => mark(i, 'receiver'));
      } else if (!skipped && !isSupport(at(cell, slots)!)) {
        const shot = (candidate?.frames ?? frames).find(f => f.kind === 'shot' && f.shot.index === index);
        lines.push(rule.name + ' · ' + (shot?.kind === 'shot' && !shot.shot.hits.length ? '직접 타격 없음' : reason + ' 조건 불충족'));
      }
      const next = order[index + 1];
      if (linked && index >= 0 && next !== undefined && shown.has(next)) {
        lines.push(rule.name + ' · ' + cellName(next) + ' 첫 타격 +' + shown.get(next));
        mark(next, 'receiver');
        if (!shown.has(cell)) mark(cell, 'source');
      }
      if (candidate) {
        editing.textContent = cellName(cell) + ' 미리보기';
        const changes: string[] = [];
        magazine.forEach((slot, n) => {
          const i = slot === chamber ? -1 : n;
          const id = at(i, slots);
          if (!id) return;
          const ordinal = order.indexOf(i);
          if (ordinal === -1) return;
          const frame = candidate.frames.find(f => (f.kind === 'shot' && f.shot.index === ordinal)
            || (f.kind === 'support' && f.support.index === ordinal));
          const value = slot.querySelector<HTMLElement>('.slot-value')!;
          const title = slot.querySelector<HTMLElement>(':scope > b')!;
          const mod = slot.querySelector('.mod-badge');
          const previous = { value: value.innerHTML, blocked: slot.hasAttribute('data-blocked'), title: title.textContent, family: slot.dataset.family!,
            unfired: slot.hasAttribute('data-unfired'), recipient: slot.hasAttribute('data-recipient') };
          restore.push(() => {
            slot.querySelector('.mod-badge')?.remove();
            if (mod) slot.append(mod);
            slot.toggleAttribute('data-blocked', previous.blocked);
            value.innerHTML = previous.value;
            title.textContent = previous.title;
            slot.dataset.family = previous.family;
            slot.toggleAttribute('data-unfired', previous.unfired);
            slot.toggleAttribute('data-recipient', previous.recipient);
            delete slot.dataset.trial;
          });
          if (i === selected) {
            mod?.remove();
            const copy = game.state.deck?.hand.find(c => c.id === Number(button.dataset.copy));
            slot.insertAdjacentHTML('beforeend', modBadge(copy?.mod));
          }
          slot.dataset.trial = id;
          slot.dataset.family = ammo[id].family;
          title.textContent = ammo[id].name;
          slot.toggleAttribute('data-recipient', false);
          slot.toggleAttribute('data-unfired', !frame);
          const shot = frame?.kind === 'shot' ? frame.shot : undefined;
          const last = candidate.frames.filter(f => f.kind === 'shot' || f.kind === 'support').at(-1);
          const blocked = !frame && last && overheated(last.state) && last.state.enemies.some(e => e.hp) && last.state.playerHp !== 0;
          slot.toggleAttribute('data-blocked', !!blocked);
          value.innerHTML = blocked ? '열 차단' : frame ? slotValue(id, effects, shot, true, !!game.state.deck) : game.state.deck ? '미발사' : '';
          if (bonuses.has(i) === shown.has(i)) return;
          const gain = shown.has(i);
          slot.dataset.change = gain ? 'gain' : 'loss';
          changes.push(cellName(i) + (gain ? ' 획득' : ' 해제'));
        });
        if (changes.length) lines.push((shown.has(cell) ? '' : rule.name + ' · 첫 타격 +' + rule.value + ' · ') + changes.join(' · '));
      }
      if (!lines.length) return;
      header.classList.add('inspecting');
      return { lines, charge, clear() {
        header.classList.remove('inspecting');
        if (candidate) editing.textContent = cellName(selected) + ' 편집';
        for (const undo of restore) undo();
        for (const slot of controls) {
          delete slot.dataset.link;
          delete slot.dataset.change;
        }
      } };
    }

    for (const control of controls) {
      if (planning && (rule || (isV19OrLater(game.era) && control.dataset.round))) ammoInspectors.set(control, inspect);
      else ammoInspectors.delete(control);
    }
  }

  return { badge, possible, bind };
}
