import type { GamePresentation } from '../presentation/GamePresentation';
import { CombatController } from '../prototype/CombatController';
import { combatField, renderCombatField } from '../prototype/CombatField';
import { mountCombatPlanner } from '../prototype/CombatPlanner';
import type { LabFrame } from '../prototype/labEncounter';
import type { LabSetup } from '../prototype/labPresets';
import { missionForecast, missionPanel } from './MissionPanel';
import { missionResult } from '../prototype/combatMission';
import { currentEncounter, type FightResult, type RunState } from './campaign';
import { html } from '../prototype/labDom';

function entrySetup(run: RunState): LabSetup {
  const stage = currentEncounter(run).stage;
  return { version: 1, stage, build: { version: 1, weapon: 'p220', id: 'run', name: '탈출 장비', purpose: '',
    ownedAmmo: run.ownedAmmo, magazine: [], attachments: run.attachments } };
}

export function mountRunBattle(root: HTMLElement, canvas: HTMLElement, scene: GamePresentation, run: RunState,
  onHealth: (hp: number) => void, onEnd: (result: FightResult) => void) {
  const setup = entrySetup(run);
  root.innerHTML = `<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${html(setup.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    <div data-mission-panel></div>${combatField}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`;
  root.querySelector('.run-scene-dock')!.append(canvas);
  let active = true;
  const game = new CombatController(setup, render, run.hp, currentEncounter(run).mission);
  const planner = mountCombatPlanner(root.querySelector('.lab-planner')!, game, () => active, 'extraction');

  const forecast = document.createElement('div');
  root.querySelector('[data-fire]')!.before(forecast);

  function render(kind?: LabFrame['kind'] | 'reset') {
    if (!active) return;
    const state = game.state;
    if (kind === 'reset') {
      scene.resetLabScene();
      planner.reset();
    }
    root.dataset.phase = state.phase;
    renderCombatField(root, scene, game, kind);
    onHealth(state.playerHp ?? run.hp);
    if (state.phase === 'defeat' || state.phase === 'victory') {
      const mission = missionResult(state.mission);
      onEnd({ ...(mission && { mission }), hp: state.playerHp ?? 0, damageTaken: state.stats.damageTaken,
        turns: state.turns, shots: state.stats.cartridges, hits: state.stats.hits,
        ...(state.deathCause ? { deathCause: state.deathCause } : {}) });
      return;
    }
    const preview = game.preview();
    root.querySelector<HTMLElement>('[data-mission-panel]')!.innerHTML = missionPanel(state);
    forecast.innerHTML = missionForecast(state, preview);
    planner.render(preview);
  }
  function target(event: MouseEvent) {
    const clicked = event.target as Element;
    if (clicked.closest('[data-participate]')) game.participate(game.state.mission?.status !== 'active');
    const button = clicked.closest<HTMLButtonElement>('button[data-target]');
    if (button && !button.disabled) game.selectTarget(button.dataset.target!);
  }
  root.addEventListener('click', target);
  scene.onSelectTarget = id => { if (active) game.selectTarget(id); };
  render('reset');
  return () => {
    active = false;
    game.cancel();
    planner.destroy();
    scene.onSelectTarget = undefined;
    root.removeEventListener('click', target);
  };
}
