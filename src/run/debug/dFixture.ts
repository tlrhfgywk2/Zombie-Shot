import { compatible } from '../../prototype/tactics';
import { countRounds } from '../../prototype/ammoDeck';
import { THROWABLES, type ThrowableKind } from '../../prototype/throwables';
import { createOperation } from '../campaign';
import { routeOptions, positionAt } from '../content';
import { D_DEPTH } from '../operation';
import { builds, equipFixture, type Build } from './sixFixture';

export function dFixture(depth: number, seed: string, build: Build = 'direct', capacity = 4, branch = 1) {
  const run = createOperation(seed, 'LOCAL', '연습-' + seed);
  run.depth = depth;
  run.encounters = depth - 1;
  run.schedule = [];
  for (let d = depth - positionAt(depth, run.version) + 1; d <= depth; d++) {
    const choices = routeOptions(seed, d, run.schedule, 'grid-v1', run.version);
    run.schedule.push(choices[d === depth && choices.length > 1 ? branch - 1 : 0]!);
  }
  equipFixture(run, build, capacity);
  // 열 연습용 지원탄에는 속사를 달 수 없으므로 실제 허용되는 소이 개조를 사용한다.
  run.copies = run.copies!.map(c => c.mod && !compatible(c.mod, c.round) ? { ...c, mod: 'incendiary' } : c);
  return run;
}

export function debugD(params: URLSearchParams) {
  const depth = Number(params.get('encounter'));
  if (params.get('runDebug') !== '1' || params.get('operation') !== 'd' ||
      !Number.isInteger(depth) || depth < 1 || depth > D_DEPTH) return;
  const build = params.get('build') ?? '';
  const run = dFixture(depth, params.get('seed')?.slice(0,96) || '훈련-1',
    Object.hasOwn(builds, build) ? build as Build : 'direct', Number(params.get('capacity')), params.get('branch') === '2' ? 2 : 1);
  if (params.get('chamber') === '1' || build === 'control') run.perks = [...run.perks!, 'chamber'];
  if (build === 'control') {
    const rounds = ['stop', 'lure', 'preserve_round', 'copy', 'pulse_shock_round', 'pulse_shock_round', 'lead_round', 'highExplosive'] as const;
    run.copies = run.copies!.map((copy, id) => {
      const round = rounds[id];
      return round ? { id, round, ...(id < 2 && { mod: 'rapid' as const }) } : copy;
    });
    const { standard, ...owned } = countRounds(run.copies);
    run.standardCount = standard;
    run.ownedAmmo = owned;
  }
  const items = params.get('items')?.split(',') ?? [];
  if (items.length) run.throwables = [0, 1].map(index => {
    const kind = items[index] as ThrowableKind;
    return Object.hasOwn(THROWABLES, kind) ? { id: 'practice-' + index, kind } : null;
  });
  return run;
}
