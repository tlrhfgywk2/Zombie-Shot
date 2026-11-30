import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { BUILDS, STAGES, type LabSetup } from './labPresets';
import type { AmmoStock } from './labStock';
import type { Round } from './rules';

/** Finite, authored single-target fixture for the interactive controller regressions. */
export function labTestSetup(options: {
  hp?: number; distance?: number; ownedAmmo?: AmmoStock; magazine?: Round[]; attachments?: LoadoutSnapshot;
} = {}): LabSetup {
  const stage = structuredClone(STAGES[0]!);
  const build = structuredClone(BUILDS[0]!);
  stage.enemies[0]!.hp = options.hp ?? 500;
  stage.enemies[0]!.position = { x: 0, z: options.distance ?? 3 };
  build.ownedAmmo = options.ownedAmmo ?? {};
  if (options.magazine) build.magazine = options.magazine;
  if (options.attachments) build.attachments = options.attachments;
  return { version: 1, stage, build };
}
