import { mutationPanel } from './FloorMutations';
import { mobilityHelp } from './mobilityHelp';
import { zoneDetail } from '../prototype/tactics';
import type { Recorder } from './debug/recorder';
import { observedTurn } from './debug/report';
import type { GamePresentation } from '../presentation/GamePresentation';
import { CombatController } from '../prototype/CombatController';
import { combatField, renderCombatField } from '../prototype/CombatField';
import { mountCombatPlanner } from '../prototype/CombatPlanner';
import { mountThrowablePanel } from '../prototype/ThrowablePanel';
import type { LabFrame } from '../prototype/labEncounter';
import type { LabSetup } from '../prototype/labPresets';
import { mutationDescription } from '../prototype/mutations';
import { combatIcon } from '../prototype/CombatIcons';
import { isD, replayFight, isFiniteRun, combatLoadout, encounterDeckSeed, runEra, currentEncounter, type VolleyInput, type RunState, type CombatDraft } from './campaign';
import { html } from '../prototype/labDom';

function entrySetup(run: RunState): LabSetup {
  const stage = currentEncounter(run).stage;
  return { version: 1, stage, build: { version: 1, weapon: 'p220', id: 'run', name: '탈출 장비', purpose: '',
    ownedAmmo: run.ownedAmmo, magazine: [], attachments: combatLoadout(run) } };
}

export function mountRunBattle(root: HTMLElement, canvas: HTMLElement, scene: GamePresentation, run: RunState,
  onHealth: (hp: number, capacity: number) => void, onEnd: (volleys: VolleyInput[]) => void, recorder?: Recorder,
  onVolley?: (input: VolleyInput) => boolean | void, onDraft?: (draft: CombatDraft) => void) {
  const setup = entrySetup(run);
  const deckSeed = encounterDeckSeed(run);
  const ids = currentEncounter(run).appliedMutationIds!;
  const rules = isFiniteRun(run) ? [] : ids.map(id => mutationDescription(id, runEra(run), !!run.distanceRule));
  const { zone, kind } = currentEncounter(run);
  const conditions = zone ? `<details class="zone-strip"><summary data-conditions></summary><p>${zoneDetail(zone, !!run.distanceRule)}</p></details>`
    : !isD(run) && run.copies && !deckSeed?.finalBoss && kind === 'boss' && run.depth > 4 ? '<div class="zone-strip" data-conditions></div>' : '';
  const mutations = isFiniteRun(run) ? mutationPanel(run) : rules.length ? `<details class="mutation-strip">
    <summary>${combatIcon('mutation')} 변이 ${rules.length} · ${rules.map(m => m.name).join(' · ')}</summary>
    ${rules.map(m => `<p><b>${m.name}</b> ${m.detail}</p>`).join('')}</details>` : '';
  const strip = isFiniteRun(run) && (mutations || conditions)
    ? `<div class="combat-conditions">${conditions}${mutations}</div>` : conditions + mutations;
  root.innerHTML = `<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${html(setup.stage.name)}</h2>${run.distanceRule && !deckSeed?.finalBoss ? mobilityHelp(deckSeed?.tileBlast) : ''}<strong data-phase-label role="status"></strong></div>
    ${strip}${combatField}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`;
  root.querySelector('.run-scene-dock')!.append(canvas);
  let active = true;
  let throwFinish: ReturnType<typeof setTimeout> | undefined;
  const game = new CombatController(setup, render, run.hp, ids, runEra(run), deckSeed, input => {
    if (!active || onVolley?.(input) === false) return false;
    const aim = input.throwAim;
    if (aim) scene.showThrow(game.aimingItem!.kind, aim.center, aim.targetId);
  });
  recorder?.attempt(run);
  if (run.inFlight) {
    const replay = replayFight(run, currentEncounter(run).id, run.inFlight, run.revision, runEra(run),
      game.tactical ? undefined : (before, input, frames) => recorder?.turn(run, observedTurn(before, input, frames, input.cells ?? input.magazine.map((_, i) => i))));
    game.resumeBoss(replay!.state);
  }
  let start = game.state;
  const selected = game.restoreDraft(run.draft);
  const tactics = game.tactical && mountThrowablePanel(root, game);
  const planner = mountCombatPlanner(root.querySelector('.lab-planner')!, game, () => active, 'extraction', selected, onDraft);

  function render(kind?: LabFrame['kind'] | 'reset') {
    if (!active) return;
    const state = game.state;
    if (!game.tactical && (isD(run) || state.boss) && kind && game.frames.length === 1) onVolley?.(game.history.at(-1)!);
    if (recorder && !game.tactical) {
      if (kind && kind !== 'reset' && game.frames.length) {
        // 미리보기는 game.frames를 쓰지 않는다. 연출 중 이탈한 경우에도 실제 발사까지만 남긴다.
        try { recorder.turn(run, observedTurn(start, game.history.at(-1)!, game.frames, game.committedCells)); }
        catch { recorder.warning = '일부 턴 기록이 누락되었습니다.'; }
      }
      if (state.phase === 'planning') start = state;
    }
    if (kind === 'reset') {
      scene.resetLabScene();
      planner.reset();
    }
    root.dataset.phase = state.phase;
    const preview = game.preview();
    renderCombatField(root, scene, game, kind, preview);
    if (tactics) tactics.render(preview);
    onHealth(state.playerHp ?? run.hp, game.slots.length);
    if (state.phase === 'defeat' || state.phase === 'victory') {
      // 투척으로 즉시 교전이 끝나도 투사체가 닿은 뒤 화면만 전환한다. 정산과 저장은 이미 끝났다.
      if (game.history.at(-1)?.throwAim) {
        throwFinish ??= setTimeout(() => { if (active) onEnd(game.history); }, 520);
      } else onEnd(game.history);
      return;
    }
    planner.render(preview);
  }
  function target(event: MouseEvent) {
    const clicked = event.target as Element;
    const button = clicked.closest<HTMLButtonElement>('button[data-target]');
    if (button && !button.disabled) game.selectTarget(button.dataset.target!);
  }
  root.addEventListener('click', target);
  scene.onSelectTarget = id => { if (active) game.selectTarget(id); };
  if (tactics) scene.onSelectTile = tile => { if (active) game.aimTile(tile); };
  render('reset');
  return () => {
    active = false;
    clearTimeout(throwFinish);
    game.cancel();
    planner.destroy();
    if (tactics) tactics.destroy();
    scene.onSelectTile = undefined;
    scene.onSelectTarget = undefined;
    scene.resetLabScene();
    root.removeEventListener('click', target);
  };
}
