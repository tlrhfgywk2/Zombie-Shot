import { ammoDetail } from './AmmoDescription';
import { isRound } from './rules';

// One reading panel for all screens. Only explicit information buttons open it.
export function mountAmmoInspector(root: HTMLElement) {
  const events = new AbortController();
  const options = { signal: events.signal };
  const panel = document.createElement('aside');
  panel.className = 'ammo-inspector';
  panel.id = 'ammo-inspector';
  panel.hidden = true;
  panel.setAttribute('aria-label', '탄약 상세 설명');
  document.body.append(panel);
  let anchor: HTMLButtonElement | undefined;
  let pinned = false;
  let timer: ReturnType<typeof setTimeout>;
  const trigger = (node: EventTarget | null) => node instanceof Element
    ? node.closest<HTMLButtonElement>('[data-ammo-info]') : null;

  const visibility = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.target === anchor && !entry.isIntersecting)) close();
  });
  function close() {
    visibility.disconnect();
    clearTimeout(timer);
    anchor?.setAttribute('aria-expanded', 'false');
    anchor?.removeAttribute('aria-controls');
    anchor = undefined;
    pinned = false;
    panel.hidden = true;
  }
  function position() {
    if (!anchor) return;
    if (!anchor.isConnected || !anchor.getClientRects().length) return close();
    const rect = anchor.getBoundingClientRect();
    const margin = 8;
    const above = rect.top - margin;
    const below = innerHeight - rect.bottom - margin;
    const up = below < Math.min(panel.scrollHeight + 2, innerHeight * 0.7) && above > below;
    panel.style.maxHeight = `min(70dvh, 34rem, ${Math.max(1, (up ? above : below) - 4)}px)`;
    panel.style.left = Math.max(margin, Math.min(rect.left, innerWidth - panel.offsetWidth - margin)) + 'px';
    panel.style.top = Math.max(margin, Math.min(up ? rect.top - panel.offsetHeight - 4 : rect.bottom + 4,
      innerHeight - panel.offsetHeight - margin)) + 'px';
  }
  function open(button: HTMLButtonElement, pin: boolean) {
    const id = button.dataset.ammoInfo;
    if (!isRound(id)) return;
    close();
    anchor = button;
    pinned = pin;
    visibility.observe(button);
    (button.closest('dialog') ?? document.body).append(panel);
    panel.innerHTML = `<button type="button" class="ammo-dismiss" aria-label="상세 설명 닫기">닫기</button>${ammoDetail(id, Number(button.dataset.radius))}`;
    panel.hidden = false;
    panel.scrollTop = 0;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-controls', panel.id);
    position();
  }
  function dismiss() {
    const button = anchor;
    close();
    button?.focus({ preventScroll: true });
  }
  panel.addEventListener('click', e => {
    if ((e.target as Element).closest('.ammo-dismiss')) dismiss();
  }, options);
  root.addEventListener('click', e => {
    const button = trigger(e.target);
    if (!button) return;
    if (pinned && anchor === button) close();
    else {
      open(button, true);
      panel.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
    }
  }, options);
  document.addEventListener('pointerdown', e => {
    if (!panel.contains(e.target as Node) && !trigger(e.target)) close();
  }, options);
  const later = () => { if (!pinned) timer = setTimeout(close, 180); };
  root.addEventListener('pointerover', e => {
    const button = trigger(e.target);
    if (button && e.pointerType === 'mouse' && !pinned) {
      clearTimeout(timer);
      if (button !== anchor) open(button, false);
    }
  }, options);
  root.addEventListener('pointerout', e => {
    if (trigger(e.target) && trigger(e.target) !== trigger(e.relatedTarget)) later();
  }, options);
  panel.addEventListener('pointerenter', () => clearTimeout(timer), options);
  panel.addEventListener('pointerleave', later, options);
  document.addEventListener('focusin', e => {
    if (anchor && e.target !== anchor && !panel.contains(e.target as Node)) close();
  }, options);
  document.addEventListener('keydown', e => {
    if (anchor && e.key === 'Escape') { e.preventDefault(); dismiss(); }
  }, options);
  document.addEventListener('scroll', e => {
    if (anchor && !panel.contains(e.target as Node)) position();
  }, { ...options, capture: true });
  window.addEventListener('resize', position, options);
  const observer = new MutationObserver(() => {
    if (anchor && (!anchor.isConnected || !anchor.getClientRects().length)) close();
  });
  observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] });
  return () => { close(); events.abort(); observer.disconnect(); panel.remove(); };
}
