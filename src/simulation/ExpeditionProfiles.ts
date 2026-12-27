// 선호는 공개된 진열·작전 덱의 가치에만 반영한다. 사격은 모든 경로에서 같은 판정기로 비교한다.
import type { AttachmentId } from '../data/attachmentDefinitions';
import type { Round } from '../prototype/ammoCatalog';
import { supportsAttachment } from '../run/inventory';
import type { RunState } from '../run/campaign';

export const phaseBuilds = ['mixed','standard','retain','resonance','diverse','direct','solo','partial','multi',
  'wound','fracture','blast','lure','push','fast','scale','heat','vulnerability','chain','exhaust','chamber','throw'] as const;
export type PhaseBuild = typeof phaseBuilds[number];
export const styles = [...phaseBuilds,'shock'] as const;
export type BuildStyle = typeof styles[number];
export const wanted: Record<BuildStyle, Round[]> = {
  mixed: [], standard: [], retain: ['reinforced','finisher'],
  resonance: ['resonance','reinforced','split_round'],
  diverse: ['mixed','vulnerability','reinforced','finisher'],
  direct: ['reinforced','follow_up','finisher','lead_round'],
  solo: ['lead_round','preserve_round','reinforced','finisher','insulate_round'],
  partial: ['lead_round','pain','finisher','preserve_round'],
  multi: ['split_round','pulse_shock_round','serrated_round'],
  wound: ['wounding_round','serrated_round','split_round'],
  fracture: ['serrated_round','split_round','wounding_round','pulse_shock_round','transmute_round'],
  blast: ['highExplosive','explosive','dispersal','vulnerability','pain'],
  lure: ['lure','highExplosive','explosive','dispersal'],
  push: ['stop','reinforced','follow_up'],
  fast: ['shock_round','reserve_shock_round','vulnerability','pain'],
  scale: ['pulse_shock_round','copy','finisher','pain'],
  shock: ['pulse_shock_round','shock_round','reserve_shock_round'],
  heat: ['overheat_round','insulate_round','vent_round','reinforced'],
  vulnerability: ['vulnerability','copy','pain','finisher'],
  chain: ['execution','reinforced','follow_up','finisher'],
  exhaust: ['stop','split_round','reinforced'],
  chamber: ['lead_round','preserve_round','reinforced','split_round'],
  throw: ['stop','dispersal','explosive'],
};
export const preferred: Record<BuildStyle, AttachmentId[]> = {
  mixed: [], standard: ['standardBarrel','texturedGrip','muzzleBrake'],
  retain: ['standardBarrel','texturedGrip','muzzleBrake'],
  resonance: ['texturedGrip','extendedMagazine','linearCompensator'],
  diverse: ['customGrip','openingExtendedMagazine','tacticalFlashlight'],
  direct: ['extendedBarrel','lastRoundGrip','compensator'],
  solo: ['heavyBarrel','tacticalGrip','lightweightMagazine'],
  partial: ['focusedFlashlight','heavyBarrel','tacticalGrip'],
  multi: ['matchBarrel','openingSight','extendedMagazine'],
  wound: ['matchBarrel','microRedDot','lastRoundGrip'],
  fracture: ['fractureBarrel','compressionDetonator','lastRoundGrip'],
  blast: ['compressionDetonator','extendedMagazine','laserSight'],
  lure: ['targetDesignator','compressionDetonator','extendedMagazine'],
  push: ['pistolScope','targetDesignator','tacticalMagazine'],
  fast: ['rapidCharger','lastRoundGrip','laserSight'],
  scale: ['capacitorCoil','matchBarrel','tacticalMagazine'],
  shock: ['rapidCharger','capacitorCoil'],
  heat: ['compensator','tacticalMagazine','extendedBarrel'],
  vulnerability: ['highPowerLaserSight','extendedBarrel','lastRoundGrip'],
  chain: ['lightweightBarrel','microRedDot','highIntensityFlashlight'],
  exhaust: ['burnGrip','matchBarrel','extendedMagazine'],
  chamber: ['returnGrip','extendedMagazine','tacticalFlashlight'],
  throw: ['tacticalMagazine','pistolScope','lightweightBarrel'],
};

// 비교군에서는 은퇴한 손잡이도 원래 가치로 평가한다. 같은 측정 정책을 모든 실험군에 적용한다.
const grades: Partial<Record<AttachmentId,number>> = {
  standardBarrel:33, fractureBarrel:29, compressionDetonator:29, rapidCharger:30, capacitorCoil:31,
  targetDesignator:32, burnGrip:34, returnGrip:31, lightweightBarrel:24, heavyBarrel:24,
  openingExtendedMagazine:39, extendedMagazine:28, lightweightMagazine:17, tacticalMagazine:32,
  focusedFlashlight:36, tacticalFlashlight:28, extendedBarrel:37, matchBarrel:30,
  highPowerLaserSight:23, laserSight:24, heavyGrip:25, lightweightGrip:25, customGrip:39,
  secondRoundGrip:23, lastRoundGrip:28, linearCompensator:22, pistolScope:30, compensator:25,
  texturedGrip:30, tacticalGrip:26, highIntensityFlashlight:24, microRedDot:20,
  reflexSight:23, openingSight:19, muzzleBrake:22,
};
export function rankGear(item: AttachmentId | undefined, run: RunState, build: BuildStyle) {
  if (!item) return 0;
  const priority = preferred[build].indexOf(item);
  const active = supportsAttachment(run.ownedAmmo,item,'v28',run);
  const interest = priority < 0 ? 0 : 32 - priority * 5;
  const stack = item === 'standardBarrel' ? (Math.floor((run.standardCount ?? 0)/3)-3)*9 : 0;
  return (grades[item] ?? 9) + interest + stack + (active ? 0 : -18) + (run.attachmentLevels?.[item] ?? 0) * 6;
}
