import { D } from '../run/operation';
import type { DeckSeed } from './ammoDeck';
import { matchesDStage } from './labEncounter';
import { isDescentBoss } from './descentBoss';
import { isAdult, isNewEnemy } from './metamorphosis';
import { tileCost } from './combatGrid';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { AttachmentSlot } from '../combat/types';
import { isV14OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { ATTACHMENT_SLOT_ORDER, canUpgrade, isAttachmentCompatible, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { MAX_LIVING, MONSTERS, usableArena, validPlacement, type EnemySetup, type MonsterStats } from './labArena';
import type { BuildPreset, LabSetup, StagePreset } from './labPresets';
import { canReserve } from './labStock';
import { isRoundForEra, lockMagazine } from './rules';

const namespace = 'zombie-shot.combat-lab.v1.setup.';
const record = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);
const fields = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).every(key => keys.includes(key));
const label = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const integer = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const positiveInt = (value: unknown): value is number => integer(value) && value > 0;
const finite = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const nonnegative = (value: unknown): value is number => finite(value) && value >= 0;
const positive = (value: unknown): value is number => finite(value) && value > 0;
const optionalInteger = (value: unknown) => value === undefined || integer(value);
const header = (v: Record<string, unknown>) => v.version === 1 && label(v.id) && label(v.name) && typeof v.purpose === 'string';
const tuningValidators: Record<keyof MonsterStats, (v: unknown) => boolean> = {
  approach: nonnegative, advance: nonnegative, preparation: positiveInt, summonHp: positiveInt, burstDamage: integer, burstRadius: nonnegative,
};
function validEnemy(value: unknown): value is EnemySetup {
  return record(value) && fields(value, ['id', 'floor', 'order', 'position', 'grid', 'hp', 'archetype', 'overrides', 'ownerId', 'initialHp', 'initialVulnerability', 'initialExplosion'])
    && label(value.id) && (value.floor === undefined || positiveInt(value.floor)) && integer(value.order) && label(value.archetype) && Object.hasOwn(MONSTERS, value.archetype)
    && record(value.position) && fields(value.position, ['x', 'z']) && finite(value.position.x) && finite(value.position.z)
    && (value.grid === undefined || (record(value.grid) && fields(value.grid, ['tile', 'credit'])
      && integer(value.grid.tile) && integer(value.grid.credit) && value.grid.credit < tileCost(value.archetype as EnemySetup['archetype'], value.grid.tile)
      && (value.grid.tile > 0 || value.grid.credit === 0)))
    && positiveInt(value.hp) && (value.initialHp === undefined || (positiveInt(value.initialHp) && value.initialHp <= value.hp))
    && optionalInteger(value.initialVulnerability) && optionalInteger(value.initialExplosion)
    && (value.ownerId === undefined || label(value.ownerId))
    && (value.overrides === undefined || (record(value.overrides) && Object.entries(value.overrides).every(([k, v]) =>
      Object.hasOwn(tuningValidators, k) && tuningValidators[k as keyof MonsterStats](v))));
}
export const isArchivedStage = (stage: StagePreset) =>
  stage.enemies.some(e => e.archetype === 'broodmother' || e.ownerId !== undefined);

export function validEditorStage(value: unknown): value is StagePreset {
  return validStage(value) && !isArchivedStage(value);
}

// 이전 판본은 원래의 소유 관계까지 검증하고, 새 감염체와 섞은 대형은 거부한다.
export function validStage(value: unknown): value is StagePreset {
  return checkStage(value);
}

function checkStage(value: unknown, deckSeed?: DeckSeed): value is StagePreset {
  if (!record(value) || !fields(value, ['version', 'id', 'name', 'purpose', 'seed', 'arena', 'enemies', 'initialHeat']) || !header(value)
    || !integer(value.seed) || !optionalInteger(value.initialHeat) || !record(value.arena) || !fields(value.arena, ['halfWidth', 'depth', 'neighborRadius'])
    || !positive(value.arena.halfWidth) || !positive(value.arena.depth) || !nonnegative(value.arena.neighborRadius)
    || !Array.isArray(value.enemies) || value.enemies.length > MAX_LIVING || !value.enemies.every(validEnemy)) return false;
  const stage = value as unknown as StagePreset;
  const { enemies } = stage;
  // 고치 없이 출현하는 성체와 고정 보스는 작전 판본과 편성이 정확히 일치할 때만 허용한다.
  if (deckSeed?.rules === D) {
    if (!matchesDStage(stage, deckSeed)) return false;
  } else if (enemies.some(e => isAdult(e.archetype) || isDescentBoss(e.archetype))) return false;
  if (enemies.filter(e => e.archetype === 'cocoon').length > 1) return false;
  if (enemies.some(e => isNewEnemy(e.archetype)) && isArchivedStage(stage)) return false;
  return enemies.every(e => !!e.grid === !!enemies[0]?.grid) && usableArena(stage.arena) && new Set(enemies.map(e => e.id)).size === enemies.length && new Set(enemies.map(e => e.order)).size === enemies.length
    && enemies.every(e => validPlacement(stage.arena, enemies, e)
      && (e.ownerId === undefined || (e.archetype === 'remnant' && enemies.some(owner => owner.id === e.ownerId && owner.archetype === 'broodmother'))));
}
function checkBuild(value: unknown, manualEntry: boolean, era: BalanceEra = 'current'): value is BuildPreset {
  if (!record(value) || !fields(value, ['version', 'id', 'name', 'purpose', 'weapon', 'ownedAmmo', 'attachments', 'magazine', 'recipes'])
    || !header(value) || value.weapon !== 'p220' || !record(value.ownedAmmo) || !record(value.attachments)) return false;
  if (!Object.entries(value.ownedAmmo).every(([id, qty]) => isRoundForEra(id, era) && id !== 'standard' && integer(qty))
    || !Object.entries(value.attachments).every(([slot, id]) => slot === 'levels'
      ? isV14OrLater(era) && record(id) && Object.entries(id).every(([item, level]) => canUpgrade(item, era) && integer(level))
      : ATTACHMENT_SLOT_ORDER.includes(slot as AttachmentSlot)
      && typeof id === 'string' && isAttachmentCompatible(id as AttachmentId, 'p220', slot as AttachmentSlot, era))) return false;
  const capacity = getMagazineCapacity(value.attachments as LoadoutSnapshot, undefined, 'p220', era);
  const recipe = (v: unknown) => Array.isArray(v) && !!lockMagazine(v, capacity, era);
  return Array.isArray(value.magazine) && (manualEntry ? value.magazine.length === 0 : recipe(value.magazine))
    && canReserve(value.ownedAmmo as BuildPreset['ownedAmmo'], value.magazine, era)
    && (value.recipes === undefined || (Array.isArray(value.recipes) && value.recipes.every(recipe)));
}
export function validBuild(value: unknown): value is BuildPreset {
  return checkBuild(value, false);
}
export function validateSetup(value: unknown, manualEntry = false, era: BalanceEra = 'current', allowArchive = false, deckSeed?: DeckSeed): value is LabSetup {
  return record(value) && value.version === 1 && fields(value, ['version', 'stage', 'build', 'targetId'])
    && checkStage(value.stage, manualEntry ? deckSeed : undefined) && (allowArchive || !isArchivedStage(value.stage))
    && (manualEntry || !value.stage.enemies[0]?.grid) && checkBuild(value.build, manualEntry, era)
    && (value.targetId === undefined || value.stage.enemies.some(e => e.id === value.targetId));
}
export function parseSetup(text: string): LabSetup {
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new Error('설정 JSON을 읽을 수 없습니다.'); }
  if (!validateSetup(data, false, 'current', true)) throw new Error('설정 버전, 배치, 장비 또는 탄약을 확인하세요.');
  return data;
}
export function serializeSetup(setup: LabSetup): string {
  if (!validateSetup(setup)) throw new Error('배치와 탄창을 확인하세요.');
  return JSON.stringify(setup, null, 2);
}
export function saveSetup(name: string, setup: LabSetup, storage: Storage = localStorage): void {
  if (!label(name)) throw new Error('저장할 이름을 입력하세요.');
  storage.setItem(namespace + name.trim(), serializeSetup(setup));
}
export function loadSetup(name: string, storage: Storage = localStorage): LabSetup {
  const data = storage.getItem(namespace + name.trim());
  if (!data) throw new Error('저장된 설정이 없습니다.');
  return parseSetup(data);
}
export function listSavedSetups(storage: Storage = localStorage): string[] {
  const names: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(namespace)) names.push(key.slice(namespace.length));
  }
  return names.sort((a,b) => a.localeCompare(b, 'ko'));
}
