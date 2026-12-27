import { isV24OrLater, isV17OrLater, type BalanceEra } from '../data/previousAttachmentBalance';
import { getEnabledAttachmentIds } from '../combat/AttachmentLoadout';
import type { AttachmentId } from '../data/attachmentDefinitions';
import { controlAmmo, v11Ammo, shockAmmo, isRoundForEra, isSupport, type Round } from '../prototype/ammoCatalog';
import { expandedRounds, roundsForEra } from './ammoGeneration';
import type { CarriedGear } from './inventory';

const ammo = { ...v11Ammo, ...shockAmmo, ...controlAmmo };
type Group = readonly Round[];
const wound = expandedRounds.filter(r => 'wound' in ammo[r]);
const charge = expandedRounds.filter(r => {
  const d = ammo[r];
  return 'stack' in d && d.stack > 0;
});
const support = expandedRounds.filter(isSupport);
const multi: Group = [...expandedRounds.filter(r => 'hits' in ammo[r] || 'secondHit' in ammo[r]), 'repeat_round'];
const high = expandedRounds.filter(r => ammo[r].base >= 10);
const transfer: Group = ['conduit_round', 'pulse_round', 'conduct_round'];
const inherit: Group = ['follow_up', 'relay_round'];
const spend: Group = ['vent_round', 'heat_charge_round'];
const heat: Group = ['overheat_round', 'insulate_round'];
const longMagazine: Group = ['lead_round', 'terminal_round', 'resonance', 'mixed', 'bank_round', 'convergence_round'];
const status: Group = [...wound, ...charge, 'vulnerability'];
const attacks = expandedRounds.filter(r => !isSupport(r));
const otherFamily = attacks.filter(r => ammo[r].family !== ammo.pursuit_round.family);

// 준비와 활용 중 어느 쪽을 먼저 얻어도 같은 관계다. 반향은 상처를 발동하지만 총열의 직접 타격 보정은 받지 않는다.
const links: [Group, Group, number][] = [
  [wound, [...multi, 'transmute_round', 'echo_round'], 1],
  [[...wound, ...charge], ['bequest_round'], .7],
  [charge, ['residual'], 1],
  [charge, charge, .65],
  [['vulnerability'], ['pain'], 1],
  [['vulnerability'], [...transfer, ...high, 'execution', 'finisher'], .75],
  [transfer, [...multi, ...high], .8],
  [transfer, transfer, .65],
  [multi, ['convergence_round'], 1],
  [otherFamily, ['pursuit_round'], .8],
  [heat, spend, 1],
  [['overheat_round'], ['insulate_round'], .8],
  [expandedRounds.filter(r => ammo[r].heat >= 9), [...spend, 'overheat_round'], .5],
  [['reinforced'], [...inherit, 'repeat_round', 'copy'], 1],
  [[...high, 'execution', 'resonance', 'mixed', 'split_round', 'wedge_round'], inherit, .65],
  [['copy'], [...wound, ...charge, ...inherit, 'resonance', 'mixed', 'execution', 'split_round'], .7],
  [support, ['linked_round'], 1],
  [['lead_round'], [...high, ...inherit, ...transfer], .55],
  [['terminal_round'], ['finisher'], 1],
  [['preserve_round'], [...high, ...wound, ...charge, 'split_round'], .6],
  [['resonance'], ['resonance'], .8],
];

const equipment: Partial<Record<AttachmentId, [Group, number]>> = {
  matchBarrel: [[...multi, 'fork_round', 'linked_round', 'pursuit_round'], 1],
  heavyBarrel: [high, .9],
  extendedMagazine: [longMagazine, .85], enhancedExtendedMagazine: [longMagazine, .85], openingExtendedMagazine: [longMagazine, .85],
  muzzleBrake: [spend, .7], linearCompensator: [spend, .8], compensator: [spend, .65],
  lightweightMagazine: [spend, .5],
  highPowerLaserSight: [['vulnerability'], 1],
  tacticalFlashlight: [['pain'], 1], highIntensityFlashlight: [['pain'], 1], focusedFlashlight: [['pain'], 1],
  uvFlashlight: [[...wound, 'vulnerability'], 1],
  irFlashlight: [[...charge, 'transmute_round', 'vulnerability'], 1],
  tacticalGrip: [support, .85], customGrip: [['mixed'], .8],
  laserSight: [['vulnerability'], 1], tacticalLight: [transfer, 1],
  laserLightModule: [['vulnerability'], 1],
  infraredAimingModule: [[...charge, 'residual'], 1],
  ergonomicGrip: [[...inherit, 'copy'], 1],
  slimGrip: [[...status, ...support], .85],
  reflexSight: [['fork_round'], .8], microRedDot: [['execution'], .5],
};

// 가장 강한 관계만 반영한다. 같은 탄을 여러 발 갖거나 여러 규칙에 걸려도 가중치가 누적되지 않는다.
const pairs = new Map<Round, Map<Round, number>>();
for (const [left, right, score] of links) {
  for (const [from, to] of [[left, right], [right, left]] as const) {
    for (const r of from) {
      const row = pairs.get(r) ?? new Map<Round, number>();
      for (const other of to) row.set(other, Math.max(row.get(other) ?? 0, score));
      pairs.set(r, row);
    }
  }
}

export function synergyScores({ ownedAmmo, attachments }: Pick<CarriedGear, 'ownedAmmo' | 'attachments'>, era: BalanceEra = 'current') {
  const scores = new Map<Round, number>();
  function boost(r: Round, value: number) {
    if (!isRoundForEra(r, era)) return;
    scores.set(r, Math.max(scores.get(r) ?? 0, Math.min(1, value)));
  }
  const owned = roundsForEra(era).filter(r => (ownedAmmo[r] ?? 0) > 0);
  // 퇴역 전 원장은 재료와 지원탄 중 어느 쪽을 먼저 보유했어도 가중치가 같았다.
  if (!isV24OrLater(era)) {
    const grants = [...wound, ...charge];
    if (owned.includes('amplify_round')) for (const r of grants) boost(r, 1);
    if (owned.some(r => grants.includes(r))) boost('amplify_round', 1);
  }
  if (isV17OrLater(era)) {
    const charging = Object.keys(shockAmmo) as Round[];
    const hasCharge = owned.some(r => charging.includes(r));
    if (hasCharge || ownedAmmo.copy || ownedAmmo.vulnerability || ownedAmmo.pain) for (const r of charging) boost(r, .7);
    if (hasCharge) for (const r of ['copy', 'vulnerability', 'pain', 'preserve_round', 'insulate_round'] as const) boost(r, .8);
    if (ownedAmmo.serrated_round || ownedAmmo.wounding_round || attachments.barrel === 'matchBarrel') boost('pulse_shock_round', 1);
  }
  for (const r of owned) {
    pairs.get(r)?.forEach((score, other) => boost(other, score));
    if (ownedAmmo[r]! >= 2) boost('resonance', .5);
  }
  if (owned.length >= 2) boost('mixed', .5);
  for (const id of getEnabledAttachmentIds(attachments, undefined, 'p220', era)) {
    const rule = equipment[id];
    if (rule) for (const r of rule[0]) boost(r, rule[1]);
    if (id === 'texturedGrip' || id === 'rubberGrip' || id === 'extraPowerSpringMagazine') {
      for (const r of owned) if (ammo[r].base > 0 && ownedAmmo[r] === 1) boost(r, .8);
    }
    if ((era === 'v13' || era === 'v12') && id === 'lightweightMagazine') boost('vulnerability', .5);
    if (id === 'laserLightModule' && ownedAmmo.vulnerability) for (const r of multi) boost(r, .8);
  }
  if (wound.some(r => ownedAmmo[r])) {
    if (attachments.rail === 'infraredAimingModule' || ownedAmmo.residual) boost('transmute_round', 1);
  }
  return scores;
}
