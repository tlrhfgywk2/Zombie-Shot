import type { AttachmentSlots } from '../../data/attachmentDefinitions';
import type { CurrentRound } from '../../prototype/ammoCatalog';
import { countRounds } from '../../prototype/ammoDeck';
import { createV25Operation, type RunState } from '../campaign';
import { routeOptions, positionAt } from '../content';

export const builds = {
  direct: ['reinforced','reinforced','reinforced','follow_up','pain','finisher','execution','mixed'],
  blast: ['explosive','highExplosive','dispersal','highExplosive','explosive','dispersal','explosive','pain'],
  wound: ['serrated_round','wounding_round','split_round','serrated_round','split_round','split_round','wounding_round','split_round'],
  shock: ['pulse_shock_round','shock_round','reserve_shock_round','pulse_shock_round','shock_round','pain','finisher','reinforced'],
  heat: ['insulate_round','overheat_round','overheat_round','finisher','vent_round','finisher','execution','mixed'],
} as const satisfies Record<string, readonly CurrentRound[]>;
export type Build = keyof typeof builds;

export function sixFixture(depth: number, seed: string, build: Build = 'wound', capacity = 4): RunState {
  const run = createV25Operation(seed, 'LOCAL', '연습-' + seed);
  run.depth = depth;
  run.encounters = depth - 1;
  run.schedule = [];
  for (let d = depth - positionAt(depth, run.version) + 1; d <= depth; d++) {
    run.schedule.push(routeOptions(seed, d, run.schedule, 'grid-v1', run.version)[0]!);
  }
  return equipFixture(run, build, capacity);
}

export function equipFixture(run: RunState, build: Build, capacity: number) {
  const rounds: CurrentRound[] = [...builds[build], 'vulnerability','reinforced','reinforced','standard','standard','standard','standard'];
  run.copies = rounds.map((round, id) => ({ id, round, ...(id < 3 && { mod: 'rapid' as const }), ...(id === 3 && { mod: 'preheat' as const }) }));
  run.nextId = rounds.length;
  const { standard, ...owned } = countRounds(run.copies);
  run.standardCount = standard;
  run.ownedAmmo = owned;
  run.perks = ['quick', 'reload', 'confirm', 'reserve'];
  const kit: AttachmentSlots = {
    magazine: capacity === 3 ? 'lightweightMagazine' : capacity === 5 ? 'extendedMagazine'
      : capacity === 6 ? 'openingExtendedMagazine' : 'tacticalMagazine',
    muzzle: 'linearCompensator', rail: 'focusedFlashlight', optic: 'pistolScope', grip: 'lastRoundGrip',
    barrel: build === 'wound' || build === 'shock' ? 'matchBarrel' : 'extendedBarrel',
  };
  run.ownedAttachments = [...new Set([...Object.values(kit), 'lightweightMagazine', 'extendedMagazine', 'tacticalMagazine', 'openingExtendedMagazine'] as const)];
  run.attachments = kit;
  run.attachmentLevels = { lastRoundGrip: 2, linearCompensator: 1, [kit.barrel!]: 2 };
  return run;
}

export function debugFixture(params: URLSearchParams) {
  const depth = Number(params.get('encounter'));
  if (params.get('runDebug') !== '1' || !Number.isInteger(depth) || depth < 17 || depth > 22) return;
  const build = params.get('build') ?? '';
  return sixFixture(depth, params.get('seed')?.slice(0, 96) || '훈련-1',
    Object.hasOwn(builds, build) ? build as Build : 'wound', Number(params.get('capacity')));
}
