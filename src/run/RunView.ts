import { mountAmmoTooltips } from '../prototype/AmmoTooltips';
import { BUILD_ID, BUILD_LABEL } from '../buildInfo';
import { GamePresentation } from '../presentation/GamePresentation';
import { html } from '../prototype/labDom';
import { isRound } from '../prototype/rules';
import { canUseMysteriousInjector, createRun, currentNode, currentOffers, declinePending, enterNode, finishFight, leaveNode, offerPreview, readRun, removeOwnedAmmo, openPack, selectMaterials, setEquipment, takeOffer, transactionId, useInjector, useMap, useMysteriousInjector, useRope, writeRun,
  type RunState } from './campaign';
import { mountEquipment } from './RunEquipment';
import { ATTACHMENT_DEFINITIONS, isAttachmentCompatible } from '../data/attachmentDefinitions';
import { mountRunBattle } from './RunBattle';
import { mountAmmoTransaction } from './AmmoTransaction';
import { kit, offersScreen, outcomeMessage, routeScreen, statusStrip, summaryScreen, titleScreen } from './RunScreens';
import { itemInfo } from './economy';
import { RUN_SAVE_KEY } from './save';
import '../prototype/combat.css';
import '../prototype/laboratory.css';
import './run.css';

const playing = (run: RunState | null): run is RunState => !!run && run.phase !== 'death' && run.phase !== 'victory';

export function mountRun(root: HTMLElement) {
  root.innerHTML = `<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${html(BUILD_LABEL)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div>
    <dialog class="ammo-transaction" aria-labelledby="injector-title" data-injector-dialog>
      <h2 id="injector-title">${itemInfo.mysteriousInjector.name}</h2>
      <p>${html(itemInfo.mysteriousInjector.detail)} 체력이 다하면 사망합니다.</p>
      <div class="trade-actions"><button data-cancel-injector autofocus>취소</button><button class="primary" data-confirm-injector>1개 사용</button></div>
    </dialog></main>`;
  const destroyAmmoTooltips = mountAmmoTooltips(root);
  const el = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const main = el('main');
  const content = el('.run-content');
  const notice = el('.save-alert');
  const injectorDialog = el<HTMLDialogElement>('[data-injector-dialog]');
  let injectorRevision = -1;
  el('[data-cancel-injector]').onclick = () => injectorDialog.close();
  el('[data-confirm-injector]').onclick = () => {
    if (!injectorDialog.open) return;
    injectorDialog.close();
    if (!menu && save) commit(useMysteriousInjector(save, injectorRevision));
  };
  const canvas = document.createElement('div');
  canvas.className = 'lab-scene';
  let scene: GamePresentation | undefined;
  const getScene = () => scene ??= new GamePresentation(canvas);
  let save: RunState | null = null;
  let persist = true;
  let menu = true;
  let lastActive: number | null = null;
  let endBattle: (() => void) | undefined;
  let kitOpen = false;
  let targeting = false;
  let openingPack = false;
  let shopTab: 'buy' | 'sell' = 'buy';
  const transaction = mountAmmoTransaction(main, () => menu ? null : save, (revision, mode, round, quantity) => {
    if (save && !menu) commit(removeOwnedAmmo(save, revision, mode, round, quantity));
  });
  const equipment = mountEquipment(main, (revision, slot, item) => {
    if (save && !menu) commit(setEquipment(save, revision, slot, item));
  });
  let lastClick: { screen: string; x: number; y: number } | undefined;

  function storageError() {
    persist = false;
    notice.textContent = '이 브라우저에 작전을 저장할 수 없습니다. 창을 닫으면 진행 상황이 사라집니다.';
  }
  try {
    save = readRun(localStorage, true);
    if (save?.phase === 'death' && save.log.at(-1)?.outcome) menu = false;
    const raw = localStorage.getItem(RUN_SAVE_KEY);
    if (!save && raw) {
      let completed = false;
      try { completed = ['death', 'victory'].includes(JSON.parse(raw)?.phase); } catch { /* 원본은 보존한다. */ }
      if (!completed) notice.textContent = '저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.';
    }
  } catch { storageError(); }
  function store() {
    if (save && persist) {
      try { if (!writeRun(save, localStorage)) storageError(); } catch { storageError(); }
    }
  }
  function withSaveLock(action: () => void) {
    if (persist && navigator.locks) void navigator.locks.request(RUN_SAVE_KEY, action);
    else action();
  }
  function storeClock() {
    if (!persist || !playing(save)) return;
    const snapshot = save;
    withSaveLock(() => {
      try {
        const current = readRun(localStorage);
        if (current?.seed !== snapshot.seed || current.revision !== snapshot.revision || current.activeMs >= snapshot.activeMs) return;
        if (!writeRun({ ...current, activeMs: snapshot.activeMs }, localStorage)) storageError();
      } catch { storageError(); }
    });
  }
  function syncClock() {
    const now = performance.now();
    if (save && lastActive !== null) save = { ...save, activeMs: save.activeMs + Math.max(0, Math.round(now - lastActive)) };
    lastActive = !menu && playing(save) && !document.hidden ? now : null;
  }
  function render(keepPosition = false) {
    const scrollTop = keepPosition ? main.scrollTop : 0;
    transaction.close();
    if (injectorDialog.open) injectorDialog.close();
    endBattle?.();
    endBattle = undefined;
    kitOpen = el<HTMLDetailsElement>('.run-kit')?.open ?? kitOpen;
    const atHome = menu || !save;
    if (atHome) { targeting = false; openingPack = false; }
    equipment.refresh(atHome ? null : save);
    const phase = atHome ? 'title' : save!.pending?.kind ?? save!.phase;
    main.dataset.runPhase = phase;
    if (phase !== 'shop') shopTab = 'buy';
    main.scrollTop = 0;
    el('.run-hud').innerHTML = atHome ? '' : statusStrip(save!);
    const home = el<HTMLButtonElement>('[data-home]');
    home.hidden = atHome || !playing(save);
    home.disabled = false;
    home.textContent = phase === 'combat' ? '중단 · 조우 입구 저장' : '작전 중단';
    el('.kit-dock').innerHTML = atHome ? '' : kit(save!, openingPack);
    const kitDetails = el<HTMLDetailsElement>('.run-kit');
    if (kitDetails) kitDetails.open = kitOpen;
    delete content.dataset.phase;
    if (atHome) {
      content.innerHTML = titleScreen(playing(save) ? save : null);
      el('.cover-art').append(canvas);
      const stage = getScene();
      stage.resetLabScene();
      stage.setAttachments({});
      stage.setLabEnemies([
        { id: 'sentry', archetype: 'rambeast', x: 1.2, z: 6.7, hp: 1, maxHp: 1 },
        { id: 'guard', archetype: 'remnant', x: -2, z: 8, hp: 1, maxHp: 1 },
      ], null);
      return;
    }
    const run = save!;
    if (run.pending) content.innerHTML = offersScreen(run);
    else switch (run.phase) {
      case 'route': content.innerHTML = routeScreen(run, targeting); break;
      case 'combat': {
        const node = currentNode(run)!;
        const id = node.id;
        endBattle = mountRunBattle(content, canvas, getScene(), run, hp => {
          el('[data-hp]').textContent = String(hp);
          home.disabled = content.dataset.phase !== 'planning';
        }, result => {
          if (!menu && save) commit(finishFight(save, id, result, run.revision));
        });
        break;
      }
      case 'supply': case 'medical': case 'workshop': case 'lockedCache':
      case 'reward': case 'shop': case 'event': content.innerHTML = offersScreen(run, shopTab); break;
      default: content.innerHTML = summaryScreen(run);
    }
    const last = run.log.at(-1);
    const acquired = last?.item;
    const item = (last?.type === 'take' || last?.type === 'fight') && acquired && isAttachmentCompatible(acquired, 'p220')
      ? ATTACHMENT_DEFINITIONS[acquired] : null;
    const message = outcomeMessage(last);
    if (playing(run) && (item || message)) {
      const receipt = document.createElement('div');
      receipt.className = 'gear-receipt';
      receipt.setAttribute('role', 'status');
      receipt.textContent = message || (item && item.name + (run.attachments[item.slot] === acquired ? ' 장착' : ' 보관')) || '';
      if (item) {
        const manage = document.createElement('button');
        manage.dataset.manage = '';
        manage.textContent = '부착물 관리';
        receipt.append(manage);
      }
      content.querySelector('.panel-heading')?.after(receipt);
    }
    main.scrollTop = scrollTop;
  }

  function commit(next: RunState) {
    if (next === save || !save) return;
    const previous = save;
    withSaveLock(() => {
      if (menu || save?.seed !== previous.seed || save.revision !== previous.revision) return;
      let activeMs = save.activeMs;
      if (persist) {
        try {
          const checkpoint = readRun(localStorage);
          if (!checkpoint || checkpoint.seed !== save.seed || checkpoint.revision !== save.revision) {
            save = checkpoint;
            menu = true;
            lastActive = null;
            render();
            return;
          }
          activeMs = checkpoint.activeMs;
        } catch { storageError(); }
      }
      const keepPosition = !next.log.at(-1)?.outcome && previous.phase === next.phase && previous.depth === next.depth
        && previous.pending?.id === next.pending?.id;
      targeting = false;
      openingPack = false;
      syncClock();
      save = { ...next, activeMs: Math.max(activeMs, save?.activeMs ?? previous.activeMs) };
      syncClock();
      store();
      render(keepPosition);
    });
  }

  function start() {
    const previous = save;
    const fromMenu = menu;
    withSaveLock(() => {
      if (save !== previous || menu !== fromMenu) return;
      startLocked();
    });
  }
  function startLocked() {
    const seed = new URLSearchParams(location.search).get('seed')?.slice(0, 96) || crypto.getRandomValues(new Uint32Array(2)).join('-');
    save = createRun(seed, BUILD_ID);
    menu = false;
    kitOpen = false;
    targeting = false;
    openingPack = false;
    lastActive = null;
    notice.textContent = persist ? '' : notice.textContent;
    syncClock();
    store();
    render();
  }

  function click(event: MouseEvent) {
    const b = (event.target as Element).closest<HTMLButtonElement>('button');
    if (!b || b.disabled) return;
    if (b.closest('dialog')) return;
    const screen = menu ? 'title' : save?.phase + '/' + save?.depth + '/' + save?.revision + '/' + targeting + '/' + openingPack;
    // 직전 화면에서 시작한 연타가 같은 위치에 새로 나타난 선택지로 넘어가는 경우만 막는다.
    const togglesTool = b.matches('[data-prepare-pack],[data-cancel-pack],[data-target-rope]');
    if (!togglesTool && event.detail > 1 && lastClick && screen !== lastClick.screen &&
        Math.hypot(event.clientX - lastClick.x, event.clientY - lastClick.y) < 10) {
      event.stopPropagation();
      return;
    }
    lastClick = { screen, x: event.clientX, y: event.clientY };
    const d = b.dataset;
    if ('new' in d) {
      if (!menu || !playing(save)) start();
      else { el('.replace-save').hidden = false; el('.cover-actions').hidden = true; el('[data-cancel-new]').focus(); }
    } else if ('confirmNew' in d && menu) start();
    else if ('cancelNew' in d) { el('.replace-save').hidden = true; el('.cover-actions').hidden = false; el('[data-new]').focus(); }
    else if ('continue' in d && menu && playing(save)) { menu = false; syncClock(); render(); }
    else if ('home' in d && !menu) {
      syncClock();
      menu = true;
      lastActive = null;
      storeClock();
      render();
    } else if (save && !menu) {
      const shown = b.closest<HTMLElement>('[data-inventory-revision]')?.dataset.inventoryRevision;
      if (shown !== undefined && Number(shown) !== save.revision) return;
      if (d.shopTab === 'buy' || d.shopTab === 'sell') {
        if (save.phase === 'shop' && shopTab !== d.shopTab) {
          shopTab = d.shopTab;
          render(true);
          el(`[data-shop-tab="${shopTab}"]`).focus({ preventScroll: true });
        }
      } else if (isRound(d.openDiscard)) transaction.open('discard', d.openDiscard);
      else if (isRound(d.openSell)) transaction.open('sell', d.openSell);
      else if ('manage' in d) equipment.show(save);
      else if ('targetRope' in d) {
        targeting = !targeting;
        render(true);
      } else if (d.rope && targeting) commit(useRope(save, d.rope, Number(shown)));
      else if (d.enter && !targeting) commit(enterNode(save, d.enter, Number(shown)));
      else if ('map' in d) commit(useMap(save, Number(shown)));
      else if ('preparePack' in d || 'cancelPack' in d) { openingPack = 'preparePack' in d; render(true); }
      else if ('openPack' in d && openingPack) commit(openPack(save, Number(shown)));
      else if ('inject' in d) commit(useInjector(save, Number(shown)));
      else if ('injectMysterious' in d && canUseMysteriousInjector(save)) {
        injectorRevision = save.revision;
        injectorDialog.showModal();
      }
      else if (isRound(d.materialRound) && save.currentId) {
        commit(selectMaterials(save, save.currentId, { rounds: [...save.materials.rounds, d.materialRound], item: null }, Number(shown)));
      } else if ('clearMaterial' in d && save.currentId) {
        commit(selectMaterials(save, save.currentId, { rounds: [], item: null }, Number(shown)));
      } else if ('decline' in d && save.pending) commit(declinePending(save, save.pending.id, Number(shown)));
      else if (d.offer && transactionId(save)) {
        const discards = Array.from(content.querySelectorAll<HTMLSelectElement>(`[data-discard="${Number(d.index)}"]`), select => select.value).filter(isRound);
        commit(takeOffer(save, transactionId(save)!, d.offer, discards, Number(shown)));
      } else if ('leave' in d && save.currentId) commit(leaveNode(save, save.currentId, Number(shown)));
    }
  }
  function change(event: Event) {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement) || !save) return;
    const revision = Number(select.closest<HTMLElement>('[data-inventory-revision]')?.dataset.inventoryRevision);
    if ('materialItem' in select.dataset && save.currentId) {
      const item = save.ownedAttachments.find(id => id === select.value) ?? null;
      commit(selectMaterials(save, save.currentId, { rounds: [], item }, revision));
    }
    if (!('discard' in select.dataset) || revision !== save.revision) return;
    const index = Number(select.dataset.discard);
    const o = currentOffers(save)[index];
    if (!o) return;
    const preview = offerPreview(save, o);
    const values = Array.from(content.querySelectorAll<HTMLSelectElement>(`[data-discard="${index}"]`), s => s.value);
    el<HTMLButtonElement>(`[data-index="${index}"]`).disabled = preview.disabled || values.some(r =>
      !isRound(r) || !preview.discardOptions.includes(r) || values.filter(v => v === r).length > (preview.remaining[r] ?? 0));
  }
  function visibility() {
    syncClock();
    if (document.hidden && !menu) storeClock();
  }
  function pagehide() {
    syncClock();
    if (!menu) storeClock();
    lastActive = null;
  }
  function externalChange(event: StorageEvent) {
    if (!persist || event.storageArea !== localStorage || (event.key !== null && event.key !== RUN_SAVE_KEY)) return;
    const next = readRun(localStorage);
    if (next?.seed === save?.seed && next?.revision === save?.revision) return;
    save = next;
    menu = true;
    lastActive = null;
    render();
  }
  root.addEventListener('click', click, true);
  root.addEventListener('change', change);
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pagehide', pagehide);
  window.addEventListener('pageshow', visibility);
  window.addEventListener('storage', externalChange);
  render();
  return () => {
    pagehide();
    transaction.destroy();
    endBattle?.();
    scene?.destroy();
    root.removeEventListener('click', click, true);
    root.removeEventListener('change', change);
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pagehide', pagehide);
    window.removeEventListener('pageshow', visibility);
    window.removeEventListener('storage', externalChange);
    destroyAmmoTooltips();
    root.replaceChildren();
  };
}
