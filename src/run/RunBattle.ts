import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { GamePresentation } from '../presentation/GamePresentation';
import { CombatController } from '../prototype/CombatController';
import { combatField, renderCombatField } from '../prototype/CombatField';
import { mountCombatPlanner } from '../prototype/CombatPlanner';
import type { LabFrame } from '../prototype/labEncounter';
import type { LabSetup } from '../prototype/labPresets';
import { isRound, type Round } from '../prototype/rules';
import { currentNode, type FightResult, type RunState } from './campaign';
import { html } from '../prototype/labDom';

function entrySetup(run: RunState): LabSetup {
  const stage = currentNode(run)?.stage;
  if (!stage) throw new Error('조우 배치를 찾을 수 없습니다.');
  const capacity = getMagazineCapacity(run.attachments);
  // 상태를 먼저 부여하고 다단·후속·종결로 잇는 첫 탄창. 남은 탄은 플레이어가 배치한다.
  const priority: Round[] = ['vulnerability', 'serrated_round', 'wounding_round', 'dispersal', 'explosive',
    'highExplosive', 'stickyCharge', 'reinforced', 'conduit_round', 'pulse_round', 'split_round', 'follow_up'];
  const owned = Object.keys(run.ownedAmmo).filter(isRound);
  const magazine = [...new Set([...priority, ...owned])].filter(r => (run.ownedAmmo[r] ?? 0) > 0).slice(0, capacity);
  while (magazine.length < capacity) magazine.push('standard');
  if (owned.includes('finisher') && !magazine.includes('finisher')) magazine[capacity - 1] = 'finisher';
  return { version: 1, stage, build: { version: 1, weapon: 'p220', id: 'run', name: '탈출 장비', purpose: '',
    ownedAmmo: run.ownedAmmo, magazine, attachments: run.attachments } };
}

export function mountRunBattle(root: HTMLElement, canvas: HTMLElement, scene: GamePresentation, run: RunState,
  onHealth: (hp: number) => void, onEnd: (result: FightResult) => void) {
  const setup = entrySetup(run);
  root.innerHTML = `<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${html(setup.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${combatField}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`;
  root.querySelector('.run-scene-dock')!.append(canvas);
  let active = true;
  const game = new CombatController(setup, render, run.hp);
  const planner = mountCombatPlanner(root.querySelector('.lab-planner')!, game, () => active, false);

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
      onEnd({ hp: state.playerHp ?? 0, turns: state.turns, shots: state.stats.cartridges, hits: state.stats.hits });
      return;
    }
    planner.render();
  }
  function target(event: MouseEvent) {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-target]');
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
