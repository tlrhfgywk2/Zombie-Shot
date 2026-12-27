import { partName } from './BossForecast';
import type { CombatController } from './CombatController';
import { MONSTERS } from './labArena';
import { html } from './labDom';
import type { LabEnemy, LabFrame } from './labEncounter';
import { MAX_TILE, THROWABLES, throwBand, throwTargets, type ThrowableKind } from './throwables';
import './tactical.css';

const glyph = { flash: '✴', sticky: '◴', pressure: '↔', frag: '✹', decoy: '◎' };
const name = (e: LabEnemy) => e.part ? partName(e.id) : (e.origin === 'division' ? '소형 잔존자' : MONSTERS[e.archetype].name) + ' ' + e.order;

function throwIcon(kind: ThrowableKind) {
  return `<svg class="throw-icon" aria-hidden="true" viewBox="0 0 32 44" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M9 14h14l5 7v15l-5 5H9l-5-5V21zm3 0V8h8v6M9 7h14l6 9"/><circle cx="6" cy="6" r="4"/>
    <text x="16" y="33" text-anchor="middle" stroke="none" fill="currentColor">${glyph[kind]}</text></svg>`;
}

export function mountThrowablePanel(root: HTMLElement, game: CombatController) {
  const columns = root.querySelector<HTMLElement>('.lab-columns')!;
  const field = columns.querySelector<HTMLElement>('.lab-field')!;
  columns.classList.add('tactical');
  columns.dataset.view = 'field';
  columns.insertAdjacentHTML('afterbegin', `<nav class="battle-tabs" aria-label="교전 화면">
    <button data-view="field" aria-pressed="true">전장 · 투척 <span></span></button>
    <button data-view="load" aria-pressed="false">장전 · 발사 <span></span></button>
  </nav><div class="battle-summary"></div>`);
  field.insertAdjacentHTML('beforeend', '<div class="throw-panel" aria-label="투척물"></div>');
  const panel = field.querySelector<HTMLElement>('.throw-panel')!;
  const tabs = columns.querySelector<HTMLElement>('.battle-tabs')!;
  const main = columns.closest<HTMLElement>('.combat-lab')!;
  const offsets: Record<string, number> = {};
  const listeners = new AbortController();
  const { signal } = listeners;
  function switchView(view: string) {
    if (columns.dataset.view === view) return;
    offsets[columns.dataset.view!] = main.scrollTop;
    columns.dataset.view = view;
    for (const b of tabs.querySelectorAll('button')) b.setAttribute('aria-pressed', String(view === b.dataset.view));
    main.scrollTop = offsets[view] ?? 0;
  }
  tabs.addEventListener('click', event => {
    const view = (event.target as Element).closest('button')?.dataset.view;
    if (view) switchView(view);
  }, { signal });
  panel.addEventListener('click', event => {
    const button = (event.target as Element).closest('button');
    if (!button || button.disabled) return;
    event.stopPropagation();
    const { item, tile, adjust, confirm, cancel } = button.dataset;
    if (item !== undefined) game.beginThrow(item);
    else if (tile !== undefined) game.aimTile(Number(tile));
    else if (adjust !== undefined) game.adjustThrow(Number(adjust));
    else if (cancel !== undefined) game.cancelThrow();
    else if (confirm !== undefined) game.confirmThrow(confirm);
  }, { signal });

  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing || document.querySelector('dialog[open]') ||
        game.state.phase !== 'planning') return;
    if (!game.aim) {
      if (/^[1-6]$/.test(event.key) && matchMedia('(max-width: 900px)').matches) switchView('load');
      return;
    }
    const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (event.key === 'Escape') game.cancelThrow();
    else if (direction) game.adjustThrow(direction);
    else if (event.key === 'Enter' && !event.repeat && !(event.target instanceof Element &&
        event.target.closest('button:not([data-item][aria-pressed=true], [data-confirm], [data-tile]), summary, input, select'))) {
      game.confirmThrow(game.aim.itemId);
    } else return;
    event.preventDefault();
  }, { signal });

  function render(preview: LabFrame[]) {
    const { state, aim, forecastState } = game;
    const slots = state.throwables!;
    const item = game.aimingItem;
    const pending = state.decoys ?? [];
    const playing = state.phase === 'planning';
    const gun = state.enemies.find(e => e.id === state.targetId && e.hp > 0);
    const end = preview.at(-1)?.state ?? forecastState;
    const hp = state.playerHp!;
    const loss = hp - end.playerHp!;
    const danger = end.phase === 'defeat' ? '사망 예상' : loss ? '피격 −' + loss :
      end.phase === 'victory' ? '승리 예상' : preview.length && end.phase === 'planning' ? '피격 없음' : '피격 미정';
    const beacons = pending.map(d => d.center + '칸').join(' · ');
    tabs.querySelector(':scope > button[data-view="field"] span')!.textContent = slots.filter(Boolean).length + '/2';
    tabs.querySelector(':scope > button[data-view="load"] span')!.textContent = game.firingCells.length + '발';
    columns.querySelector('.battle-summary')!.innerHTML = [
      gun ? `<span>◎ ${name(gun)} · ${gun.grid!.tile}칸</span>` : '',
      playing && `<b class="${loss > 0 ? 'fatal-intent' : ''}">${danger}</b>`,
      beacons && `<span class="decoy-mark">◎ 디코이 ${beacons}</span>`,
      item && `<b class="throw-aiming">전장에서 ${THROWABLES[item.kind].name} 조준 중</b>`,
    ].filter(Boolean).join('');
    const buttons = slots.map((slot, i) => slot ? `
      <button data-item="${html(slot.id)}" data-kind="${slot.kind}" aria-pressed="${slot === item}"
        ${!playing || game.canAdvance ? 'disabled' : ''} title="별도로 조준합니다. 사용해도 턴이 끝나지 않습니다.">
        ${throwIcon(slot.kind)}<span>${THROWABLES[slot.kind].name}<small>${THROWABLES[slot.kind].summary}</small></span>
      </button>` : `<button class="throw-empty" disabled>투척 ${i + 1} · 빈칸</button>`).join('');
    const band = item && aim?.center !== undefined && throwBand(item.kind, aim.center);
    const range = band || beacons ? `<div class="throw-ruler" aria-label="투척 지점">${Array.from({ length: MAX_TILE + 1 }, (_, i) => {
      const markers = pending.filter(d => Math.abs(d.center - i) <= 1);
      return `<button data-tile="${i}" aria-label="${i}칸" aria-pressed="${aim?.center === i}" tabindex="-1"
        ${band && i >= band.min && i <= band.max ? 'data-band' : ''}
        ${markers.length ? 'data-decoy' : ''} ${markers.some(d => d.center === i) ? 'data-center' : ''}
        ${band ? '' : 'disabled'}>${i}</button>`;
    }).join('')}</div>` : '';
    let controls = '';
    if (aim && item) {
      const { targets, reason, valid } = throwTargets(state, aim);
      const profile = THROWABLES[item.kind];
      const focus = state.enemies.find(e => e.id === aim.targetId);
      const point = focus ? name(focus) : aim.center + '칸';
      const inside = band ? `${band.min}~${band.max}칸` : point;
      const decoy = item.kind === 'decoy';
      const affected = preview.filter(f => f.kind === 'approach' && f.action === 'decoy').length;
      const summary = reason || (decoy ? `턴 종료 · ${preview.length ? '전체 유인 예상 ' + affected + '기' : '현재 범위 ' + targets.length + '기'}`
        : '즉시 ' + targets.length + '기');
      controls = `<div class="throw-aiming" role="status">${profile.name} · ${inside} · ${summary}${loss > 0 && !end.playerHp ? ' · 사망 예상' : ''}</div>
        <div class="throw-command"><button data-adjust="-1" aria-label="${focus ? '이전 표적' : '한 칸 앞으로'}">−</button>
          <strong>${point}</strong><button data-adjust="1" aria-label="${focus ? '다음 표적' : '한 칸 뒤로'}">＋</button>
          <button data-cancel>취소</button><button data-confirm="${html(item.id)}" ${valid ? '' : 'disabled'}>투척 확정</button></div>`;
    }
    const active = panel.querySelector<HTMLButtonElement>('button:focus')?.dataset;
    const index = [...panel.querySelectorAll('button')].findIndex(b => b.matches(':focus'));
    panel.innerHTML = `<div class="throw-slots">${buttons}</div>${range}
      ${beacons ? `<div class="decoy-mark">◎ 디코이 ${beacons} · ${playing ? '턴 종료 발동' : '일반 접근 유인'}</div>` : ''}${controls}`;
    if (active) {
      const button = panel.querySelectorAll('button')[index];
      if (button && !button.disabled) button.focus({ preventScroll: true });
      else panel.querySelector<HTMLButtonElement>('button:enabled')?.focus({ preventScroll: true });
    }
  }
  return { render, destroy: () => listeners.abort() };
}
