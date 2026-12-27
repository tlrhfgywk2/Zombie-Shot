import { combatIcon, type CombatIcon } from './CombatIcons';

const statSelector = '[data-ammo-stat]';
const infoSelector = ':is([data-ammo-info], [data-form-info])';
const holdTime = 520;
const moveThreshold = 8;

export interface Inspection {
  lines: string[];
  charge?: string;
  clear?: () => void;
}
export const ammoInspectors = new WeakMap<HTMLElement, (button: HTMLElement) => Inspection | undefined>();

export function mountAmmoTooltips(root: HTMLElement) {
  const tip = document.createElement('div');
  tip.id = 'ammo-stat-tooltip';
  tip.className = 'ammo-stat-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  let anchor: HTMLElement | undefined;
  let inspection: Inspection | undefined;
  let previousDescription: string | null = null;
  let origin: 'mouse' | 'keyboard' | 'touch' | undefined;
  let hoverTimer: number | undefined;
  let lastTouch = -Infinity;
  let hold: { pointer: number; x: number; y: number; timer: number; fired: boolean } | undefined;
  let blockedClickAt = -Infinity;
  const listeners = new AbortController();

  function clearHover() {
    window.clearTimeout(hoverTimer);
    hoverTimer = undefined;
  }

  function hide() {
    clearHover();
    inspection?.clear?.();
    inspection = undefined;
    if (anchor) {
      if (previousDescription === null) anchor.removeAttribute('aria-describedby');
      else anchor.setAttribute('aria-describedby', previousDescription);
    }
    anchor = undefined;
    origin = undefined;
    tip.hidden = true;
    observer.disconnect();
  }

  function place() {
    if (!anchor?.isConnected || !anchor.getClientRects().length) {
      hide();
      return;
    }
    const rect = anchor.getBoundingClientRect();
    const scrollArea = anchor.closest('.lab-choices')?.getBoundingClientRect();
    if (rect.bottom <= Math.max(scrollArea?.top ?? 0, 0) || rect.top >= Math.min(scrollArea?.bottom ?? Infinity, window.innerHeight)) {
      hide();
      return;
    }
    const { offsetWidth: width, offsetHeight: height } = tip;
    const inset = 8;
    const slots = anchor.closest('.lab-slots');
    const group = slots?.getBoundingClientRect() ?? rect;
    const controls = slots?.parentElement?.querySelector('.lab-recipes')?.getBoundingClientRect();
    const afterControls = (controls?.bottom ?? group.bottom) + inset;
    const below = afterControls + height <= window.innerHeight ? afterControls : group.bottom + inset;
    const above = group.top - height - inset;
    const top = below + height <= window.innerHeight || above < inset ? below : above;
    tip.style.top = `${Math.max(inset, Math.min(top, window.innerHeight - height - inset))}px`;
    tip.style.left = `${Math.max(inset, Math.min(rect.left, window.innerWidth - width - inset))}px`;
  }

  const observer = new MutationObserver(records => {
    if (anchor && records.some(record => record.target === anchor &&
      Array.from(record.removedNodes).some(node => node instanceof Element && node.matches('.ammo-stats-row')))) {
      hide();
    } else place();
  });

  function show(target: HTMLElement, input: NonNullable<typeof origin>) {
    if (target === anchor && input === origin) return;
    hide();
    if (!target.isConnected) return;
    const button = target.closest<HTMLElement>(infoSelector);
    if (button) inspection = ammoInspectors.get(button)?.(button);
    const source = target.querySelector<HTMLTemplateElement>('[data-ammo-details]')?.content ?? target;
    const stats = target.matches(statSelector) ? [target] : Array.from(source.querySelectorAll<HTMLElement>(statSelector));
    const lines = stats.map(stat => {
      const line = document.createElement('span');
      line.innerHTML = combatIcon(stat.dataset.ammoStat as CombatIcon);
      const value = stat.dataset.ammoDescription ?? stat.textContent ?? '';
      line.append(value.trim());
      return line;
    });
    const help = button?.querySelector<HTMLElement>('[data-form-help]')?.dataset.formHelp;
    if (help) {
      const line = document.createElement('span');
      line.textContent = help;
      lines.push(line);
    }
    const mod = target.querySelector<HTMLElement>('.mod-badge');
    const exhaust = target.querySelector<HTMLElement>('.exhaust-mark');
    if (exhaust) {
      const line = document.createElement('span');
      line.textContent = exhaust.textContent + ' · ' + exhaust.title;
      lines.unshift(line);
    }
    if (mod) {
      const line = document.createElement('span');
      line.textContent = mod.textContent + ' · ' + mod.title;
      lines.unshift(line);
    }
    if (inspection) {
      const extra = inspection.lines.map(text => {
        const line = document.createElement('span');
        line.className = 'grip-detail';
        line.innerHTML = combatIcon('grip');
        line.append(text);
        return line;
      });
      lines.unshift(...extra);
      if (inspection.charge) {
        const line = document.createElement('span');
        line.innerHTML = combatIcon('shock');
        line.append(inspection.charge);
        lines.unshift(line);
      }
    }
    if (!lines.length) { hide(); return; }
    (target.closest('dialog[open]') ?? root).append(tip);
    tip.replaceChildren(...lines);
    tip.hidden = false;
    anchor = target;
    origin = input;
    previousDescription = anchor.getAttribute('aria-describedby');
    if (input === 'keyboard') {
      anchor.setAttribute('aria-describedby', [previousDescription, tip.id].filter(Boolean).join(' '));
    }
    place();
    if (anchor) observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] });
  }

  function targetAt(target: EventTarget | null, individual = false) {
    if (!(target instanceof Element) || tip.contains(target) || target.closest('input, textarea, select')) return null;
    const info = target.closest<HTMLElement>(infoSelector);
    if (info && (ammoInspectors.has(info) || info.querySelector('[data-ammo-details]'))) return info;
    return target.closest<HTMLElement>(individual ? `${statSelector}, ${infoSelector}` : infoSelector)
      ?? target.closest<HTMLElement>(statSelector);
  }

  function cancelHold() {
    if (hold) window.clearTimeout(hold.timer);
  }

  const { signal } = listeners;
  // Some browsers synthesize mouse hover after a tap, even when the tap hit another control.
  function mouseHover(event: PointerEvent) {
    return event.pointerType === 'mouse' && performance.now() - lastTouch > 700 && origin !== 'touch';
  }
  root.addEventListener('ammo-redraw', event => {
    if (event.target instanceof HTMLElement && anchor && event.target.contains(anchor)) hide();
    clearHover();
  }, { signal });
  window.addEventListener('blur', hide, { signal });
  tip.addEventListener('click', hide, { signal });
  // 키보드로 장전 칸을 다시 그리면 정지한 포인터 아래에서도 pointerover가 올 수 있다.
  // 실제 마우스 이동 전에는 키보드 설명을 유지한다.
  root.addEventListener('pointermove', event => {
    if (!mouseHover(event) || origin !== 'keyboard' || (!event.movementX && !event.movementY)) return;
    const target = targetAt(event.target, true);
    if (tip.contains(event.target as Node)) return;
    hide();
    if (target) hoverTimer = window.setTimeout(() => show(target, 'mouse'), 180);
  }, { signal });
  root.addEventListener('pointerover', event => {
    if (!mouseHover(event) || origin === 'keyboard') return;
    if (tip.contains(event.target as Node)) {
      clearHover();
      return;
    }
    const target = targetAt(event.target, true);
    if (target && targetAt(event.relatedTarget, true) !== target) {
      clearHover();
      hoverTimer = window.setTimeout(() => show(target, 'mouse'), 180);
    }
  }, { signal });
  root.addEventListener('pointerout', event => {
    if (!mouseHover(event) || tip.contains(event.relatedTarget as Node | null)) return;
    if (targetAt(event.target, true) === targetAt(event.relatedTarget, true) && !tip.contains(event.target as Node)) return;
    clearHover();
    if (origin === 'mouse') hoverTimer = window.setTimeout(hide, 180);
  }, { signal });

  root.addEventListener('focusin', event => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    // 선택창 뒤에 남은 도움말이 첫 Esc를 가로채지 않도록 한다.
    const dialog = target.closest('dialog[open]');
    if (dialog && !(event.relatedTarget instanceof Node && dialog.contains(event.relatedTarget))) {
      cancelHold();
      hold = undefined;
      hide();
    }
    if (target.matches(`${infoSelector}:focus-visible`)) show(target, 'keyboard');
  }, { signal });
  root.addEventListener('focusout', event => {
    if (origin === 'keyboard' && event.target === anchor) hide();
  }, { signal });

  document.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.pointerType !== 'mouse') lastTouch = performance.now();
    if (tip.contains(event.target as Node)) return;
    blockedClickAt = -Infinity;
    cancelHold();
    hold = undefined;
    hide();
    const target = root.contains(event.target as Node) ? targetAt(event.target) : null;
    if (event.pointerType === 'mouse' || !target) return;
    hold = {
      pointer: event.pointerId, x: event.clientX, y: event.clientY, fired: false,
      timer: window.setTimeout(() => {
        if (!hold) return;
        hold.fired = true;
        show(target, 'touch');
      }, holdTime),
    };
  }, { signal, capture: true });
  document.addEventListener('pointermove', event => {
    if (hold?.pointer !== event.pointerId || Math.hypot(event.clientX - hold.x, event.clientY - hold.y) < moveThreshold) return;
    cancelHold();
    if (hold.fired) hide();
  }, { signal, capture: true });
  function finishHold(event: PointerEvent) {
    if (event.pointerType !== 'mouse') lastTouch = performance.now();
    if (hold?.pointer !== event.pointerId) return;
    cancelHold();
    if (hold.fired) blockedClickAt = performance.now();
    hold = undefined;
    if (event.type === 'pointercancel') hide();
  }
  document.addEventListener('pointerup', finishHold, { signal, capture: true });
  document.addEventListener('pointercancel', finishHold, { signal, capture: true });
  document.addEventListener('click', event => {
    // Consume the compatibility click from the hold. A new press or a keyboard click keeps its normal action.
    if (event.detail === 0 || performance.now() - blockedClickAt > 750) return;
    blockedClickAt = -Infinity;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { signal, capture: true });
  // 장전 칸은 선택할 때 교체되므로 새 칸에서 최신 배치와 피해 내역을 읽는다.
  root.addEventListener('click', event => {
    if (performance.now() - lastTouch > 700 || !(event.target instanceof Element)) return;
    const target = event.target.closest<HTMLElement>('[data-slot], [data-grip-name], [data-chamber]');
    const planner = target?.closest('.planner-head, .lab-slots');
    if (!target || !planner) return;
    const selector = target.hasAttribute('data-slot') ? `[data-slot="${target.dataset.slot}"]` :
      target.hasAttribute('data-chamber') ? '[data-chamber]' : '[data-grip-name]';
    requestAnimationFrame(() => {
      const updated = planner.querySelector<HTMLElement>(selector);
      if (updated && !signal.aborted && !updated.matches(':disabled')) show(updated, 'touch');
    });
  }, { signal, capture: true });
  root.addEventListener('contextmenu', event => {
    if (hold) event.preventDefault();
  }, { signal });
  document.addEventListener('scroll', event => {
    if (tip.contains(event.target as Node)) return;
    cancelHold();
    if (origin === 'keyboard') place();
    else hide();
  }, { signal, capture: true });
  window.addEventListener('resize', hide, { signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelHold(); hide(); }
  }, { signal });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || (!anchor && !hold)) return;
    event.preventDefault();
    cancelHold();
    hide();
  }, { signal, capture: true });

  return () => {
    listeners.abort();
    cancelHold();
    hide();
    tip.remove();
  };
}
