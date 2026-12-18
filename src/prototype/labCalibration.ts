import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { startLabEncounter, resolveLabVolley, selectStartingTarget } from './labEncounter';
import { canReserve } from './labStock';
import type { BuildPreset, StagePreset } from './labPresets';
import type { Round } from './rules';
import type { BalanceEra } from '../data/previousAttachmentBalance';

export type CalibratePolicy = 'recipe' | 'free-summon-slot';
export function calibrate(stage: StagePreset, build: BuildPreset, policy: CalibratePolicy = 'recipe', actionLimit = 40, era: BalanceEra = 'current') {
  let state = startLabEncounter(stage, build.ownedAmmo, undefined, undefined, [], era, build.attachments);
  const startingTarget = state.targetId;
  let actions = 0, fallbackActions = 0, firstFallbackAction: number | null = null, skippedSummons = 0;
  const actionTargets: string[][] = [];
  const enemyActions: Record<string, number> = {};
  const magazineKinds: ('recipe' | 'standard-fallback')[] = [];
  while (state.phase === 'planning' && actions < actionLimit) {
    if (policy === 'free-summon-slot' && actions === 1) {
      const child = state.enemies.find(e => e.hp > 0 && e.ownerId);
      if (child) state = selectStartingTarget(state, child.id);
    }
    if (policy === 'free-summon-slot' && actions === 2) {
      const mother = state.enemies.find(e => e.hp > 0 && e.archetype === 'broodmother');
      if (mother) state = selectStartingTarget(state, mother.id);
    }
    const count = getMagazineCapacity(build.attachments, undefined, 'p220', era, state.turns);
    const standard = Array<Round>(count).fill('standard');
    const useRecipe = build.magazine.length <= count && canReserve(state.remainingAmmo, build.magazine, era);
    const targetIds: string[] = [];
    const priorCartridges = state.stats.cartridges;
    for (const frame of resolveLabVolley(state, useRecipe ? build.magazine : standard, build.attachments, era)) {
      state = frame.state;
      if (frame.kind === 'shot') targetIds.push(frame.targetId);
      if (frame.kind === 'approach') {
        enemyActions[frame.action] = (enemyActions[frame.action] ?? 0) + 1;
        if (frame.action === 'skipSummon') skippedSummons++;
      }
    }
    if (state.stats.cartridges === priorCartridges) break;
    actions++;
    actionTargets.push(targetIds);
    magazineKinds.push(useRecipe ? 'recipe' : 'standard-fallback');
    if (!useRecipe) {
      firstFallbackAction ??= actions;
      fallbackActions++;
    }
  }
  const outcome = state.phase === 'victory' || state.phase === 'defeat' ? state.phase : actions >= actionLimit ? 'action-limit' : 'stalemate';
  const standardCartridges = state.stats.usedAmmo.standard ?? 0;
  return {
    stageId: stage.id, buildId: build.id, seed: stage.seed, policy, actionLimit, startingTarget, outcome, actions,
    ...state.stats, standardShare: standardCartridges / Math.max(1, state.stats.cartridges),
    firstFallbackAction, fallbackActions, longStandardCleanup: fallbackActions >= 3, skippedSummons,
    finalStock: state.finalStock ?? state.remainingAmmo, enemyActions, magazineKinds, actionTargets,
  };
}
