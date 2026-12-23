import { physicalVolley } from '../simulation/FourEncounterPolicy';
import { labTrial } from './labTrial';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { startLabEncounter, resolveLabVolley, selectStartingTarget } from './labEncounter';
import { canReserve } from './labStock';
import type { BuildPreset, StagePreset } from './labPresets';
import type { Round } from './rules';
import type { BalanceEra } from '../data/previousAttachmentBalance';

export type CalibratePolicy = 'recipe';
export function calibrate(stage: StagePreset, build: BuildPreset, policy: CalibratePolicy = 'recipe', actionLimit = 40, era: BalanceEra = 'current') {
  const trial = era === 'current' ? labTrial({ version: 1, stage, build }) : undefined;
  let state = startLabEncounter(trial?.setup.stage ?? stage, build.ownedAmmo, undefined, trial?.hp, [], era, build.attachments, trial?.seed);
  const startingTarget = state.targetId;
  let actions = 0, fallbackActions = 0, firstFallbackAction: number | null = null, skippedSummons = 0;
  const actionTargets: string[][] = [];
  const enemyActions: Record<string, number> = {};
  const magazineKinds: ('recipe' | 'standard-fallback' | 'deck')[] = [];
  while (state.phase === 'planning' && actions < actionLimit) {
    const count = getMagazineCapacity(build.attachments, undefined, 'p220', era, state.turns);
    const standard = Array<Round>(count).fill('standard');
    const useRecipe = build.magazine.length <= count && canReserve(state.remainingAmmo, build.magazine, era);
    const targetIds: string[] = [];
    const priorTurns = state.turns;
    const input = trial && physicalVolley(state, build.attachments);
    if (input) state = selectStartingTarget(state, input.targetId);
    for (const frame of resolveLabVolley(state, input?.magazine ?? (useRecipe ? build.magazine : standard), build.attachments, era, input)) {
      state = frame.state;
      if (frame.kind === 'shot') targetIds.push(frame.targetId);
      if (frame.kind === 'approach') {
        enemyActions[frame.action] = (enemyActions[frame.action] ?? 0) + 1;
        if (frame.action === 'skipSummon') skippedSummons++;
      }
    }
    if (state.turns === priorTurns) break;
    actions++;
    actionTargets.push(targetIds);
    magazineKinds.push(input ? 'deck' : useRecipe ? 'recipe' : 'standard-fallback');
    if (!input && !useRecipe) {
      firstFallbackAction ??= actions;
      fallbackActions++;
    }
  }
  const outcome = state.phase === 'victory' || state.phase === 'defeat' ? state.phase : actions >= actionLimit ? 'action-limit' : 'stalemate';
  const standardCartridges = state.stats.usedAmmo.standard ?? 0;
  return {
    stageId: stage.id, buildId: build.id, seed: stage.seed, policy: trial ? 'deck' : policy, actionLimit, startingTarget, outcome, actions,
    ...state.stats, standardShare: standardCartridges / Math.max(1, state.stats.cartridges),
    firstFallbackAction, fallbackActions, longStandardCleanup: fallbackActions >= 3, skippedSummons,
    finalStock: state.finalStock ?? state.remainingAmmo, enemyActions, magazineKinds, actionTargets,
  };
}
