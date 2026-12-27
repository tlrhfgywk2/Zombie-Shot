import { SIX_VERSION } from './operation';
import { hearingPair, newFlower } from '../prototype/descentBoss';
import { debugD } from './debug/dFixture';
import { combatLoadout, isD } from './campaign';
import { loadAudioPreferences } from '../presentation/AudioPreferences';
import { mountConclusion } from './Conclusion';
import { startBoss } from '../prototype/finalBoss';
import { debugFixture } from './debug/sixFixture';
import { verifyDeckLog } from './save';
import { parseRun } from './saveLog';
import { previewVitals } from './FloorMutations';
import { modScreen, perkScreen, routeScreen } from './FloorScreens';
import { buyThrowable, commitVolley, isFiniteRun, mutationLimit, selectCopy, selectMod, resolveModification, choosePerk, chooseRoute } from './campaign';
import type { Perk, Mod } from '../prototype/tactics';
import { DECK_VERSIONS, PREVIOUS_DECK_VERSIONS, RUN_VERSION, usesTileBlast } from './content';
import { mountAmmoTooltips } from '../prototype/AmmoTooltips';
import { Recorder } from './debug/recorder';
import { mountReportPanel } from './debug/panel';
import { BUILD_ID, BUILD_LABEL } from '../buildInfo';
import { GamePresentation } from '../presentation/GamePresentation';
import { html } from '../prototype/labDom';
import { isRoundForEra } from '../prototype/rules';
import { firstAid, runEra, expandCapacity, upgradeAttachment, acknowledgeResults, advanceRun, cancelExchange, createOperation, currentEncounter, enterEncounter, finishFight, removeOwnedAmmo, rerollShop, setEquipment, takeOffer,
  type RunState } from './campaign';
import { showFieldGuide } from './FieldGuide';
import { mountEquipment } from './RunEquipment';
import { mountRunBattle } from './RunBattle';
import { mountAmmoTransaction } from './AmmoTransaction';
import { entryCredits, entryScreen, kit, newOperationScreen, offersScreen, settlementScreen, statusStrip, summaryScreen, titleScreen, type ShopTab } from './RunScreens';
import { type AttachmentId, KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS } from '../data/attachmentDefinitions';
import { bestPosition, V18_SAVE_KEY, V17_SAVE_KEY, V16_SAVE_KEY, V15_SAVE_KEY, V14_SAVE_KEY, V13_SAVE_KEY, hasLegacyRun, PREVIOUS_AMMO_SAVE_KEY, PREVIOUS_LINEAR_SAVE_KEY, PREVIOUS_MUTATION_SAVE_KEY, V7_SAVE_KEY, V11_SAVE_KEY, V12_SAVE_KEY, readPlayableRun, readRunHistory, storageKeys, writeRun } from './save';
import '../prototype/combat.css';
import '../prototype/laboratory.css';
import './run.css';
import './ammoDeck.css';
import './floor.css';
import './final.css';

const playing = (run: RunState | null): run is RunState => !!run && run.phase !== 'death' && run.phase !== 'victory';

export function mountRun(root: HTMLElement) {
  root.innerHTML = `<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${html(BUILD_LABEL)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;
  const destroyAmmoTooltips = mountAmmoTooltips(root);
  const el = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const main = el('main');
  const content = el('.run-content');
  const notice = el('.save-alert');
  const canvas = document.createElement('div');
  canvas.className = 'lab-scene';
  let scene: GamePresentation | undefined;
  const getScene = () => {
    if (!scene) {
      scene = new GamePresentation(canvas);
      scene.setAudioPreferences(loadAudioPreferences());
    }
    return scene;
  };
  const mode = new URLSearchParams(location.search).get('ammoMode') === 'legacy' ? 'legacy' : 'deck';
  const practice = import.meta.env.DEV && mode === 'deck' && !new URLSearchParams(location.search).has('rules')
    ? debugD(new URLSearchParams(location.search)) ?? debugFixture(new URLSearchParams(location.search)) : undefined;
  const recorder = !practice && new URLSearchParams(location.search).get('runDebug') === '1' ? new Recorder(BUILD_ID, mode) : undefined;
  if (recorder) mountReportPanel(main, recorder);
  const otherMode = mode === 'legacy' ? 'deck' : 'legacy';
  const rules = mode === 'deck' && new URLSearchParams(location.search).get('rules');
  const version = PREVIOUS_DECK_VERSIONS.find(v => rules === 'v' + v) ?? RUN_VERSION;
  const historical = mode === 'legacy' || version !== RUN_VERSION;
  // 6층은 새 작전 선택과 분리해도 기존 25종 도감 및 격자 장비 설명을 유지한다.
  const historicalGuide = mode === 'legacy' || version < SIX_VERSION;
  const resumableDeck = () => DECK_VERSIONS.find(v => readPlayableRun(localStorage, false, 'deck', v));
  const saveKey = practice ? 'six.practice.' + location.search : storageKeys(mode, version).save;
  const currentSave = () => {
    if (practice) {
      const raw = sessionStorage.getItem(saveKey);
      return raw ? verifyDeckLog(practice, parseRun(raw)) : practice;
    }
    return readPlayableRun(localStorage, true, mode, mode === 'deck' ? version : undefined);
  };
  const checkpointBytes = () => (practice ? sessionStorage : localStorage).getItem(saveKey);
  function persistRun(next: RunState) {
    if (!practice) return writeRun(next, localStorage);
    sessionStorage.setItem(saveKey, JSON.stringify(next));
    return true;
  }
  let save: RunState | null = null;
  let best = 0;
  let stored: string | null = null;
  let persistedMs = 0;
  // 같은 탭에서 검증·기록한 바이트가 그대로면 전체 전투를 거래마다 재생할 필요가 없다.
  function readCheckpoint() {
    const bytes = checkpointBytes();
    if (save && bytes !== null && bytes === stored) return { ...save, activeMs: persistedMs };
    return currentSave();
  }
  let persist = true;
  let menu = !practice;
  let configuring = false;
  let lastActive: number | null = null;
  let showEnding = false;
  let endBattle: (() => void) | undefined;
  let kitOpen = false;
  let shopTab: ShopTab = 'buy';
  let duplicateChoice: string | undefined;
  let upgradeChoice: string | undefined;
  const transaction = mountAmmoTransaction(main, () => menu ? null : save, (revision, mode, round, quantity, copyId) => {
    if (save && !menu) commit(removeOwnedAmmo(save, revision, mode, round, quantity, undefined, copyId));
  }, revision => {
    if (save && !menu) commit(expandCapacity(save, revision));
  });
  const equipment = mountEquipment(main, (revision, slot, item) => {
    if (save && !menu) commit(setEquipment(save, revision, slot, item));
  }, item => {
    upgradeChoice = item;
    shopTab = 'upgrade';
    render();
    el('[data-upgrade-choice]').focus();
  });
  let lastClick: { screen: string; x: number; y: number; time: number } | undefined;

  function storageError() {
    persist = false;
    endBattle?.();
    transaction.close();
    equipment.refresh(null);
    main.scrollTop = 0;
    for (const child of main.children) if (child instanceof HTMLElement && child !== notice) child.inert = true;
    notice.innerHTML = '저장 실패로 작전을 중단했습니다. 저장 공간과 권한을 확인한 뒤 마지막 저장에서 재개하세요. <button data-reload>다시 불러오기</button>';
  }
  try {
    save = currentSave();
    if (save && playing(save)) recorder?.attach(save, true);
    if (save?.phase === 'death' || save?.phase === 'victory') menu = false;
    if (location.hash === '#continue') {
      history.replaceState(null, '', location.pathname + location.search);
      if (playing(save)) menu = false;
    }
    best = practice ? 0 : bestPosition(localStorage, mode, version);
    persistedMs = save?.activeMs ?? 0;
    const raw = stored = checkpointBytes();
    if (!save && raw) notice.textContent = '저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.';
    else if (mode === 'legacy' && !save && (hasLegacyRun(localStorage, V18_SAVE_KEY) || hasLegacyRun(localStorage, V17_SAVE_KEY) || hasLegacyRun(localStorage, V16_SAVE_KEY) || hasLegacyRun(localStorage, V15_SAVE_KEY) || hasLegacyRun(localStorage, V14_SAVE_KEY) || hasLegacyRun(localStorage, V13_SAVE_KEY) || hasLegacyRun(localStorage, V12_SAVE_KEY) || hasLegacyRun(localStorage, V11_SAVE_KEY)))
      notice.textContent = '이전 작전은 탄약·부착물 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.';
    else if (mode === 'legacy' && !save && hasLegacyRun(localStorage, PREVIOUS_AMMO_SAVE_KEY))
      notice.textContent = '탄약 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.';
    else if (mode === 'legacy' && !save && hasLegacyRun(localStorage, PREVIOUS_MUTATION_SAVE_KEY))
      notice.textContent = '변이 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.';
    else if (mode === 'legacy' && !save && (hasLegacyRun(localStorage, PREVIOUS_LINEAR_SAVE_KEY) || hasLegacyRun(localStorage, V7_SAVE_KEY))) notice.textContent = '이전 작전은 보급 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.';
    else if (mode === 'legacy' && !save && hasLegacyRun(localStorage)) notice.textContent = '이전 갈래길 작전 기록은 보관되어 있습니다. 새 작전으로 동굴 탈출을 시작하세요.';
  } catch { storageError(); }
  function checkpointUnchanged() {
    try { return stored === checkpointBytes(); }
    catch { storageError(); return false; }
  }
  function store(next: RunState) {
    try {
      if (persistRun(next)) {
        save = next;
        persistedMs = next.activeMs;
        stored = checkpointBytes();
        best = practice ? 0 : bestPosition(localStorage, mode, version);
        return true;
      }
    } catch { /* 저장소 자체 접근이 거절될 수 있다. */ }
    storageError();
    return false;
  }
  function withSaveLock(action: () => void) {
    if (!persist) return;
    if (navigator.locks) void navigator.locks.request(saveKey, () => { if (persist) action(); }).catch(storageError);
    else action();
  }
  function storeClock() {
    if (!persist || !playing(save)) return;
    const snapshot = save;
    withSaveLock(() => {
      try {
        const current = readCheckpoint();
        if (current?.instanceId !== snapshot.instanceId || current.revision !== snapshot.revision || current.activeMs >= snapshot.activeMs) return;
        if (!persistRun({ ...current, activeMs: snapshot.activeMs })) storageError();
        else {
          if (JSON.stringify(save?.draft) === JSON.stringify(current.draft)) stored = checkpointBytes();
          persistedMs = snapshot.activeMs;
        }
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
    const selection = keepPosition && content.querySelector<HTMLSelectElement>('[data-count],[data-exchange]')?.value;
    transaction.close();
    endBattle?.();
    endBattle = undefined;
    kitOpen = el<HTMLDetailsElement>('.run-kit')?.open ?? kitOpen;
    const atHome = configuring || menu || !save;
    equipment.refresh(atHome ? null : save);
    const phase = atHome ? 'title' : save!.phase;
    main.dataset.runPhase = phase;
    if (phase !== 'shop') {
      shopTab = 'buy';
      duplicateChoice = upgradeChoice = undefined;
    } else if (save?.pending && !save.offers.some(o => o.id === save?.pending?.offerId)) {
      shopTab = 'duplicate';
      duplicateChoice = save.pending.offerId;
    }
    main.scrollTop = 0;
    el('.run-hud').innerHTML = atHome ? '' : statusStrip(save!);
    const home = el<HTMLButtonElement>('[data-home]');
    home.hidden = atHome;
    home.disabled = false;
    home.textContent = !playing(save) ? '시작 화면' : phase === 'combat' ? save?.inFlight || (save && (isD(save) || currentEncounter(save)?.finalBoss)) ? '중단 · 턴 저장' : '중단 · 조우 입구 저장' : '작전 중단';
    if (practice) {
      el('.mission-brand').textContent = '연습 · 기록 제외';
      home.textContent = '연습 종료';
    }
    el('.kit-dock').innerHTML = atHome ? '' : kit(save!);
    const kitDetails = el<HTMLDetailsElement>('.run-kit');
    if (kitDetails) kitDetails.open = kitOpen;
    delete content.dataset.phase;
    if (atHome) {
      content.innerHTML = configuring
        ? newOperationScreen(playing(save), new URLSearchParams(location.search).get('seed')?.slice(0, 96) ?? '', readRunHistory(save, localStorage, mode), mode)
        : titleScreen(playing(save) ? save : null, best, mode, otherMode === 'deck' ? !!resumableDeck() : !!readPlayableRun(localStorage, false, otherMode), version);
      if (!configuring && historical) el('[data-new]').textContent = '심부 탐사로 →';
      if (!configuring && mode === 'deck') {
        for (const old of PREVIOUS_DECK_VERSIONS) {
          if (old === version || !readPlayableRun(localStorage, false, mode, old)) continue;
          const button = document.createElement('button');
          button.dataset.resumeOld = 'v' + old;
          button.textContent = old === 26 ? '이전 심부 탐사 이어하기 · v26 →' : old === SIX_VERSION ? '이전 6층 작전 이어하기 · v25 →' : old >= 21 ? '이전 11층 작전 이어하기 · v' + old + ' →' : old === 20 ? '이전 4교전 무한 작전 이어하기 →' : '이전 8교전 작전 이어하기 →';
          el('.cover-actions').append(button);
        }
      }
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
    switch (run.phase) {
      case 'route': content.innerHTML = routeScreen(run); break;
      case 'perk': content.innerHTML = perkScreen(run); break;
      case 'mod': content.innerHTML = modScreen(run); break;
      case 'entry': {
        const { stage, finalBoss } = currentEncounter(run);
        content.innerHTML = entryScreen(run);
        el('.run-scene-dock').append(canvas);
        const presentation = getScene();
        presentation.resetLabScene();
        presentation.setAttachments(run.attachments);
        presentation.setLabEnemies(stage.enemies.map(e => ({ ...e, ...e.position, ...previewVitals(run, e),
          ...(e.archetype === 'listener' && { hearing: hearingPair(1, combatLoadout(run)) }),
          ...(e.archetype === 'bloomLord' && { flower: newFlower() }) })), null, stage.arena, finalBoss && startBoss(finalBoss, 4));
        break;
      }
      case 'combat': {
        let expected = run.revision;
        const { id, finalBoss } = currentEncounter(run);
        endBattle = mountRunBattle(content, canvas, getScene(), run, (hp, capacity) => {
          el('[data-mag-capacity]').textContent = String(capacity);
          el('[data-hp]').textContent = String(hp);
          el<HTMLMeterElement>('[data-hp-bar]').value = hp;
          home.disabled = content.dataset.phase !== 'planning';
        }, volleys => {
          if (finalBoss || isD(run)) {
            // 마지막 입력의 정산은 첫 프레임에서 시작했다. 같은 잠금 뒤에 결과만 표시한다.
            withSaveLock(() => {
              if (!menu && save?.instanceId === run.instanceId && save.phase !== 'combat') {
                if (previousBattle) recorder?.commit(previousBattle, save);
                previousBattle = undefined;
                showEnding = !!finalBoss && (save.phase === 'victory' || save.phase === 'results');
                render();
              }
            });
          } else if (!menu && save) commit(finishFight(save, id, volleys, run.revision));
        }, recorder, input => {
          if (menu || save?.instanceId !== run.instanceId || save.depth !== run.depth || save.phase !== 'combat') return false;
          if (run.version !== RUN_VERSION) {
            commit(commitVolley(save, id, input, save.revision), true);
            return;
          }
          if (!persist || expected !== save.revision || !checkpointUnchanged()) return false;
          const previous = save;
          const next = commitVolley(previous, id, input, expected);
          if (next === previous) return false;
          // 한 저장 키에 소비·상태·원장을 함께 교체한 뒤에만 제어기가 다음 입력과 연출을 허용한다.
          syncClock();
          if (!store({ ...next, activeMs: save.activeMs })) return false;
          expected = next.revision;
          if (next.phase !== 'combat') previousBattle = previous;
          else recorder?.commit(previous, next);
          return true;
        }, draft => {
          if (!persist || menu || run.version !== RUN_VERSION || save?.instanceId !== run.instanceId ||
              save.phase !== 'combat' || expected !== save.revision || !checkpointUnchanged() ||
              JSON.stringify(save.draft) === JSON.stringify(draft)) return;
          store({ ...save, draft });
        });
        break;
      }
      case 'reward': content.innerHTML = settlementScreen(run); break;
      case 'shop': content.innerHTML = offersScreen(run, shopTab, shopTab === 'upgrade' ? upgradeChoice : duplicateChoice); break;
      case 'death': case 'victory': case 'results': {
        const reveal = run.phase === 'results' && currentEncounter(run).finalBoss === 'origin';
        if (reveal || showEnding) {
          showEnding = false;
          home.disabled = true;
          main.dataset.runPhase = 'cinema';
          endBattle = mountConclusion(content, canvas, getScene(), run, () => {
            if (menu || save?.instanceId !== run.instanceId || save.revision !== run.revision) return;
            if (reveal) commit(acknowledgeResults(save, run.revision));
            else render();
          });
          break;
        }
        content.innerHTML = summaryScreen(run, window.matchMedia('(max-width: 900px)').matches, best);
        break;
      }
    }
    if (selection) {
      const select = content.querySelector<HTMLSelectElement>('[data-count],[data-exchange]');
      if (select && [...select.options].some(o => o.value === selection)) {
        select.value = selection;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    const last = run.log.at(-1);
    const acquired = last?.type === 'take' && run.ownedAttachments.find(id => last.offerId.endsWith('/' + id));
    if (acquired) {
      const item = ATTACHMENT_DEFINITIONS[acquired];
      const receipt = document.createElement('div');
      receipt.className = 'gear-receipt';
      receipt.setAttribute('role', 'status');
      receipt.textContent = item.name + (run.attachments[item.slot] === acquired ? ' 장착' : ' 보관');
      const manage = document.createElement('button');
      manage.dataset.manage = '';
      manage.textContent = '부착물 관리';
      receipt.append(manage);
      content.querySelector('.panel-heading')?.after(receipt);
    }
    main.scrollTop = scrollTop;
  }

  let previousBattle: RunState | undefined;
  function commit(next: RunState, keepBattle = false) {
    if (next === save || !save) return;
    const previous = save;
    withSaveLock(() => {
      if (menu || save?.instanceId !== previous.instanceId || save.revision !== previous.revision) return;
      let activeMs = save.activeMs;
      if (persist) {
        try {
          const checkpoint = readCheckpoint();
          if (!checkpoint || checkpoint.instanceId !== save.instanceId || checkpoint.revision !== save.revision) {
            save = checkpoint;
            menu = true;
            lastActive = null;
            render();
            return;
          }
          activeMs = checkpoint.activeMs;
        } catch { return storageError(); }
      }
      const keepPosition = previous.phase === next.phase && previous.depth === next.depth;
      syncClock();
      if (!store({ ...next, activeMs: Math.max(activeMs, save?.activeMs ?? previous.activeMs) })) return;
      if (keepBattle && next.phase !== 'combat') previousBattle = previous;
      else recorder?.commit(previous, next);
      syncClock();
      if (!keepBattle) render(keepPosition);
    });
  }

  function start(seed: string, form: HTMLFormElement) {
    const previous = save;
    const fromMenu = menu;
    withSaveLock(() => {
      if (!configuring || !form.isConnected || save !== previous || menu !== fromMenu) return;
      if (persist) {
        const checkpoint = readCheckpoint();
        if (checkpoint?.instanceId !== previous?.instanceId || checkpoint?.revision !== previous?.revision) {
          save = checkpoint;
          menu = true;
          configuring = false;
          lastActive = null;
          render();
          return;
        }
      }
      startLocked(seed);
    });
  }
  function startLocked(seed: string) {
    const instanceId = crypto.getRandomValues(new Uint32Array(3)).join('-');
    if (!store(createOperation(seed.trim() ? seed : instanceId, BUILD_ID, instanceId, mode))) return;
    recorder?.attach(save!, false);
    configuring = false;
    menu = false;
    kitOpen = false;
    lastActive = null;
    notice.textContent = persist ? '' : notice.textContent;
    syncClock();
    render();
  }

  function click(event: MouseEvent) {
    const b = (event.target as Element).closest<HTMLButtonElement>('button');
    if (!b || b.disabled || b.closest('.report-panel, .report-button')) return;
    if (!persist) {
      if (b.matches('[data-reload]')) location.reload();
      return;
    }
    if (b.closest('dialog')) return;
    const screen = configuring ? 'new-operation' : menu ? 'title' : save?.phase + '/' + save?.depth + '/' + save?.revision;
    // 터치 기기는 연타도 detail=1로 보내는 경우가 있다.
    if (event.detail > 0 && lastClick && screen !== lastClick.screen &&
        (event.detail > 1 || event.timeStamp - lastClick.time < 360) &&
        Math.hypot(event.clientX - lastClick.x, event.clientY - lastClick.y) < 10) {
      event.stopPropagation();
      event.preventDefault();
      return;
    }
    lastClick = { screen, x: event.clientX, y: event.clientY, time: event.timeStamp };
    const d = b.dataset;
    if (practice && ('home' in d || 'new' in d)) {
      sessionStorage.removeItem(saveKey);
      location.assign(location.pathname);
      return;
    }
    if ((d.guide === 'ammo' || d.guide === 'gear') && menu && !configuring) {
      showFieldGuide(main, d.guide, mode, mode === 'deck' && (!historicalGuide || !!save?.distanceRule), mode === 'deck' && usesTileBlast(version), historicalGuide, version);
    } else if (('resumeOld' in d && menu) || (historical && 'new' in d)) {
      const url = new URL(location.href);
      if (!d.resumeOld) { url.searchParams.delete('rules'); url.searchParams.delete('ammoMode'); }
      else { url.searchParams.set('rules', d.resumeOld); url.hash = 'continue'; }
      location.assign(url);
    } else if ('resumeOther' in d && menu) {
      const url = new URL(location.href);
      url.searchParams.delete('rules');
      if (otherMode === 'legacy') url.searchParams.set('ammoMode', 'legacy');
      else {
        url.searchParams.delete('ammoMode');
        const target = resumableDeck();
        if (target && target !== RUN_VERSION) url.searchParams.set('rules', 'v' + target);
      }
      url.hash = 'continue';
      location.assign(url);
    } else if ('new' in d) {
      configuring = true;
      render();
      el('[data-confirm-new]').focus({ preventScroll: true });
    } else if ('cancelNew' in d && configuring) {
      configuring = false;
      render();
      el('[data-new]').focus({ preventScroll: true });
    } else if (d.useSeed !== undefined && configuring) {
      el<HTMLInputElement>('#operation-seed').value = d.useSeed;
    } else if ('continue' in d && menu && playing(save)) { menu = false; syncClock(); render(); }
    else if ('home' in d && !menu) {
      syncClock();
      menu = true;
      lastActive = null;
      storeClock();
      render();
    } else if (save && !menu) {
      const shown = b.closest<HTMLElement>('[data-inventory-revision]')?.dataset.inventoryRevision;
      if (shown !== undefined && Number(shown) !== save.revision) return;
      const tab = 'closeDuplicate' in d || 'closeUpgrade' in d ? 'buy' : d.shopTab;
      if (d.route) commit(chooseRoute(save, d.route, Number(shown)));
      else if (d.perk) commit(choosePerk(save, d.perk as Perk, Number(shown)));
      else if (d.mod) commit(selectMod(save, d.mod as Mod, Number(shown)));
      else if ('modCopy' in d) commit(selectCopy(save, Number(d.modCopy), Number(shown)));
      else if ('modBack' in d) commit(save.selectedCopy == null ? selectMod(save, null, Number(shown)) : selectCopy(save, null, Number(shown)));
      else if ('modConfirm' in d || 'modSkip' in d) commit(resolveModification(save, Number(shown), 'modSkip' in d));
      else if (d.enter) {
        const count = isFiniteRun(save) ? mutationLimit(save) : Number(el<HTMLSelectElement>('[data-count]')?.value ?? 0);
        commit(enterEncounter(save, d.enter, count, Number(shown)));
      } else if (tab === 'buy' || tab === 'sell' || tab === 'remove' || tab === 'duplicate' || tab === 'upgrade') {
        if (save.phase === 'shop' && !save.pending && shopTab !== tab) {
          shopTab = tab;
          render(true);
          el(`[data-shop-tab="${shopTab}"]`).focus({ preventScroll: true });
        }
      } else if (d.upgrade && shopTab === 'upgrade') {
        commit(upgradeAttachment(save, d.upgrade as AttachmentId, Number(shown)));
      } else if (d.firstAid) commit(firstAid(save, d.firstAid, Number(shown)));
      else if ('expandCapacity' in d) transaction.openExpansion();
      else if (isRoundForEra(d.openRemove, runEra(save))) transaction.open('remove', d.openRemove, d.physical === undefined ? undefined : Number(d.physical));
      else if (isRoundForEra(d.openDiscard, runEra(save))) transaction.open('discard', d.openDiscard);
      else if (isRoundForEra(d.openSell, runEra(save))) transaction.open('sell', d.openSell);
      else if ('manage' in d) equipment.show(save);
      else if (d.buyThrowable && save.phase === 'shop') {
        const supply = b.closest<HTMLElement>('.throw-supply')!;
        if (save.throwables?.every(Boolean) && !supply.querySelector('select')) return;
        const replacement = supply.querySelector<HTMLSelectElement>('select')?.value;
        if (replacement === '') return;
        commit(buyThrowable(save, d.buyThrowable, Number(shown), replacement));
      } else if ('cancelReplacement' in d) {
        const supply = b.closest<HTMLElement>('.throw-supply')!;
        const select = supply.querySelector('select')!;
        select.value = '';
        select.dispatchEvent(new Event('change', { bubbles: true }));
        select.focus();
      } else if (d.offer) {
        const round = content.querySelector<HTMLSelectElement>('[data-exchange]')?.value;
        commit(takeOffer(save, d.offer, Number(shown), isRoundForEra(round, runEra(save)) ? [round] : []));
      } else if ('cancelExchange' in d && save.pending) commit(cancelExchange(save, save.pending.offerId, Number(shown)));
      else if ('results' in d) commit(acknowledgeResults(save, Number(shown)));
      else if ('advance' in d) commit(advanceRun(save, Number(shown)));
      else if ('reroll' in d) commit(rerollShop(save, Number(shown)));
    }
  }
  function submit(event: SubmitEvent) {
    if (!(event.target instanceof HTMLFormElement) || !event.target.matches('[data-operation-form]')) return;
    event.preventDefault();
    if (configuring && persist) start(el<HTMLInputElement>('#operation-seed').value.slice(0, 96), event.target);
  }
  function change(event: Event) {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement)) return;
    if (select.matches('[data-replacement]') && save?.phase === 'shop') {
      const supply = select.closest<HTMLElement>('.throw-supply')!;
      supply.querySelector<HTMLButtonElement>('[data-buy-throwable]')!.disabled = !select.value || save.credits < (save.experiments?.price ?? 2);
      supply.querySelector<HTMLButtonElement>('[data-cancel-replacement]')!.hidden = !select.value;
      return;
    }
    if (select.matches('[data-count]') && save?.phase === 'entry') {
      el('[data-bonus]').textContent = entryCredits(save, Number(select.value));
      return;
    }
    if (select.matches('[data-upgrade-choice]') && save?.phase === 'shop' && !save.pending && !menu) {
      upgradeChoice = select.value;
      render(true);
      el('[data-upgrade-choice]').focus({ preventScroll: true });
      return;
    }
    if (select.matches('[data-duplicate-choice]') && save?.phase === 'shop' && !save.pending && !menu) {
      duplicateChoice = select.value;
      render(true);
      el('[data-duplicate-choice]').focus({ preventScroll: true });
      return;
    }
    if (!select.matches('[data-exchange]') || !save?.pending) return;
    const card = select.closest('.offer-card');
    const button = card?.querySelector<HTMLButtonElement>('[data-offer]');
    if (button && button.dataset.offer === save.pending.offerId) button.disabled = !isRoundForEra(select.value, runEra(save));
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
    if (practice || !persist || event.storageArea !== localStorage) return;
    if (event.key !== null && event.key !== saveKey) {
      if (menu && !configuring && (event.key === storageKeys(otherMode).save || DECK_VERSIONS.some(v => event.key === storageKeys('deck', v).save))) render();
      return;
    }
    const next = currentSave();
    best = practice ? 0 : bestPosition(localStorage, mode, version);
    stored = checkpointBytes();
    persistedMs = next?.activeMs ?? 0;
    if (next?.instanceId === save?.instanceId && next?.revision === save?.revision &&
        JSON.stringify(next?.draft) === JSON.stringify(save?.draft)) {
      if (save) save.activeMs = Math.max(save.activeMs, persistedMs);
      return;
    }
    save = next;
    menu = true;
    configuring = false;
    lastActive = null;
    render();
  }
  root.addEventListener('click', click, true);
  root.addEventListener('submit', submit);
  root.addEventListener('change', change);
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pagehide', pagehide);
  window.addEventListener('pageshow', visibility);
  window.addEventListener('storage', externalChange);
  syncClock();
  render();
  return () => {
    pagehide();
    transaction.destroy();
    endBattle?.();
    scene?.destroy();
    root.removeEventListener('click', click, true);
    root.removeEventListener('submit', submit);
    root.removeEventListener('change', change);
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pagehide', pagehide);
    window.removeEventListener('pageshow', visibility);
    window.removeEventListener('storage', externalChange);
    destroyAmmoTooltips();
    root.replaceChildren();
  };
}
