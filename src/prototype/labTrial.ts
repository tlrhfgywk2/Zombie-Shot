import { BASE_STANDARDS, type DeckSeed } from './ammoDeck';
import { alternateGrid } from '../run/gridSpawns';
import { isNewEnemy } from './metamorphosis';
import type { LabSetup } from './labPresets';
import { isRound, type Round } from './ammoCatalog';
import { PLAYER_MAX_HP } from './runEnemyTuning';

// 편집용 원본과 과거 시험은 그대로 두고 새 감염체가 있는 전장만 작전식 실탄 전투로 시작한다.
export function labTrial(original: LabSetup) {
  if (!original.stage.enemies.some(e => isNewEnemy(e.archetype))) return;
  const setup = structuredClone(original);
  const { stage, build } = setup;
  for (const e of stage.enemies) e.grid = alternateGrid(e.position, e.archetype);
  const rounds = Array<Round>(BASE_STANDARDS).fill('standard');
  for (const round of Object.keys(build.ownedAmmo).filter(isRound).sort()) {
    for (let i = 0; i < build.ownedAmmo[round]!; i++) rounds.push(round);
  }
  build.magazine = [];
  const seed: DeckSeed = { seed: 'lab:' + stage.seed, depth: 1, encounterId: 'lab-' + stage.id, stageId: stage.id,
    copies: rounds.map((round, id) => ({ id, round })), tileBlast: true, hpGroup: 1 };
  return { setup, seed, hp: PLAYER_MAX_HP };
}
