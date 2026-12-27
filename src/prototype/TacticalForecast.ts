import { drawSchedule, exhausts } from './ammoDeck';
import { knownAmmo as ammo } from './ammoCatalog';
import type { CombatController } from './CombatController';
import { heartbeat } from './finalBoss';
import { canAdvance, extraDraws, type LabFrame } from './labEncounter';
import { overheated } from './tactics';

// 사격 예약과 이번 사격에서 실제로 일어날 일은 다를 수 있다. 예비 약실 추첨과 뽑기는 하지 않는다.
export function tacticalForecast(game: CombatController, preview: LabFrame[]) {
  const state = game.forecastState;
  const end = preview.at(-1)?.state ?? state;
  const turn = preview.find(f => f.kind === 'turn')?.state;
  const deck = turn?.deck;
  const events = preview.filter(f => f.kind === 'shot' || f.kind === 'support');
  const waiting = state.phase !== 'planning' || game.canCool || canAdvance(state);
  const count = waiting ? 0 : game.firingCells.length;
  const fatal = end.phase === 'defeat';
  const won = end.phase === 'victory';
  const warnings: string[] = [];
  if (fatal) warnings.push('사망 예상');
  if (!won && state.boss?.id === 'origin' && count) {
    const { weak, strong } = heartbeat(state.boss.turn, state.boss.capacity);
    const missing = [weak, strong].filter(cell => !events.some(f => f.entry?.cell === cell - 1));
    if (missing.length) warnings.push(missing.join('·') + '번 미발사 · 박동 실패');
  }
  const held = game.heldCell;
  const last = events.at(-1);
  const stopped = last && events.length < count && overheated(last.state);
  if (stopped) warnings.push((held !== undefined ? '이월 불발 예상 · ' : '') + events.length + '발 뒤 과열');
  if (game.notice) warnings.push(game.notice);
  if (events.some(f => f.kind === 'shot' && f.shot.round === 'copy' && !f.shot.source)) {
    warnings.push((events[0]?.entry?.copy.round === 'copy' ? '첫 발 ' : '') + '복제 대상 없음');
  }
  if (events.some(f => f.kind === 'support' && f.support.round === 'lead_round' && f.support.index > 0)) {
    warnings.push('선도탄 · 첫 탄 조건 불충족');
  }
  for (const f of events) {
    if (f.kind === 'support' && f.support.round === 'preserve_round' &&
      !events.some(next => next.kind === 'shot' && next.shot.supportUses.some(use => use.index === f.support.index && use.useful))) {
      warnings.push('이번 보존 대상 없음');
    }
    if (f.kind === 'shot' && f.entry && f.shot.preserved && (f.entry.exhausts || exhausts(state.deck!, f.entry.copy))) {
      warnings.push(ammo[f.entry.copy.round].name + ' +10 · 소진으로 복귀 없음');
    }
  }
  const parts = ['이번 ' + count + '발'];
  if (game.era === 'v28' && count) {
    const filled = game.slots.filter(Boolean).length;
    const partial = filled > 0 && filled < game.slots.length;
    parts.unshift(`${partial ? '부분' : '정규'} ${filled}/${game.slots.length}`);
    if (partial && events.length && game.loadout.rail === 'focusedFlashlight') parts.push('첫 표적 취약');
    const exhausted = events.filter(f => f.entry?.exhausts).length;
    if (exhausted) parts.push('소진 ' + exhausted);
  }
  if (fatal || won) parts.push(won ? '교전 승리 예상' : '교전 종료 예상');
  else if (deck) {
    if (game.hasChamber) parts.push('다음 약실 ' + (deck.chamber ? ammo[deck.chamber.round].name : '없음'));
    const bonus = extraDraws(state, waiting ? 0 : game.slots.filter(Boolean).length, game.slots.length);
    const { scheduled, reduction } = drawSchedule(deck, bonus + (turn?.redDotDraws ?? 0), preview.some(f => f.kind === 'approach' && f.action === 'scales'));
    const available = deck.draw.length + deck.discard.length;
    const fresh = Math.min(available, scheduled - reduction);
    const uncertain = end.phase !== 'planning';
    const light = available > fresh && [...deck.draw, ...deck.discard, ...deck.hand.filter(c => c.id === deck.randomRetention)]
      .some(c => c.mod === 'light');
    const saved = deck.hand.filter(c => c.id !== deck.randomRetention).map(c => ammo[c.round].name);
    const names: string[] = [...saved, ...(deck.randomRetention !== undefined ? ['무작위 1발'] : [])];
    parts.push((uncertain || light || fresh < scheduled - reduction ? '기본 예정 ' : '') +
      '새 ' + fresh + ' + 보존 ' + deck.retained + (names.length ? ' (' + names.join(' · ') + ')' : ''));
    if (reduction) parts.push('인분 −' + reduction);
    if (light) parts.push('경량 추가 가능');
    if (turn?.redDotDraws) parts.push('레드닷 +' + turn.redDotDraws);
    if (bonus) parts.push('전술적 재장전 +2');
  }
  return { summary: parts.join(' · '), warnings: [...new Set(warnings)] };
}
