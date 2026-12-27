import { MODS, type Mod } from './tactics';
import { blastRange, deckPreserve, operationAmmo, shockProfile } from './ammoCatalog';
import { isV24OrLater, isV19OrLater, isV16OrLater } from '../data/previousAttachmentBalance';
import { combatIcon, combatIconLabel, type CombatIcon } from './CombatIcons';
import { heatMultiplierLabel, html } from './labDom';
import { AttachmentEffects, highestDirectHit } from './attachmentEffects';
import { explosionConsumptionPercent } from './combatBalance';
import { formatCharge, formatGrant, shockHelp } from './weaponCharge';
import { ammoForEra, knownAmmo as ammo, type DamageInstance, type Round, type Shot } from './rules';

export const woundHelp = '타격마다 상처 수치만큼 추가 피해를 받습니다. 한 발로 같은 대상에게 상처 피해를 2회 이상 주면 모든 직접 타격 후 상처를 1 소모합니다. 턴 종료 시 상처의 25%가 감소합니다. (올림, 최소 2)';

export function ammoStat(icon: CombatIcon, value: string | number, description?: string) {
  const label = combatIconLabel(icon);
  return `<span class="ammo-stat" data-ammo-stat="${icon}"${description ? ` data-ammo-description="${html(description)}"` : ''}>${combatIcon(icon)}<span class="sr-only">${label}${value === '' ? '' : ' '}</span>${value === '' ? '' : `<b>${html(value)}</b>`}</span>`;
}

export function ammoStock(count: number, { live = false, unit = '' } = {}) {
  const unlimited = count === Infinity;
  return `<span class="ammo-stat" data-ammo-stat="stock"${unlimited ? ' data-ammo-description="현재 탄약 무제한"' : ''}>${combatIcon('stock')}<span class="sr-only">${combatIconLabel('stock')} </span><b${live ? ' data-stock' : ''}${unlimited ? ' aria-hidden="true"' : ''}>${unlimited ? '∞' : count + unit}</b>${unlimited ? '<span class="sr-only">무제한</span>' : ''}</span>`;
}

const copy = (effects: AttachmentEffects) => ammoStat('copy', '', '같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음'
  + (isV19OrLater(effects.era) ? ' · 방출 예약은 복제하지 않음' : ''));
const number = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 3 }).format;

function damageHits(bases: readonly number[], label: string, detail?: string) {
  const value = bases.length > 1 && bases.every(base => base === bases[0])
    ? `${number(bases[0]!)}×${bases.length}` : bases.map(number).join('→');
  return ammoStat('damage', value, [label, ...bases.map((base, i) => `${i + 1}타 ${number(base)}`), detail].filter(Boolean).join(' · '));
}

export function ammoDamage(round: Round, effects = new AttachmentEffects(), shot?: Shot, deckMode = false, mod?: Mod, standardCount = 0) {
  const d = ammoForEra(effects.era)[shot?.source ?? round];
  const detail = d === ammo.relay_round ? d.detail.replace('75%', effects.adjust('inheritancePercent', 75, []) + '%')
    : 'detail' in d ? d.detail : undefined;
  if (shot?.hits.some(hit => hit.directPercent)) {
    return damageHits(shot.hits.map(hit => hit.modifiedDamage), '열·취약·개체 배율을 반영한 직격 피해', detail);
  }
  if (shot?.directBases.length) {
    const bases = shot.directBases.map(hit => hit.adjusted);
    return damageHits(bases, '보너스 반영 기본 피해', detail);
  }
  if (round === 'copy') return copy(effects);
  if (d.role === 'support') return ammoStat('support', d.scope, deckMode && round === 'preserve_round' ? deckPreserve.detail : d.detail);
  const bases = 'secondHit' in d ? [d.base, d.secondHit] : Array<number>('hits' in d ? d.hits : 1).fill(d.base);
  const printed = [...bases];
  if (mod === 'overcharge' && bases[0]) bases[0] += MODS.overcharge.value;
  if (d.base && mod === 'rapid') bases.push(MODS.rapid.value);
  if (d.base) {
    const highestHit = highestDirectHit(bases);
    const adjusted = bases.map((base, hit) => effects.direct(base, { hit, hits: bases.length, originalBase: base, printedBase: printed[hit] ?? base, highestHit }));
    if (round === 'standard') adjusted[0]! += effects.adjust('standardBonus', 0, []) * Math.floor(standardCount / 3);
    if (mod === 'rapid' || mod === 'overcharge' || adjusted.some((base, i) => base !== bases[i])) return damageHits(adjusted, '장착 효과 반영 기본 피해', detail);
  }
  if ('secondHit' in d) return ammoStat('damage', `${d.base}→${d.secondHit}`, `기본 피해 · 첫 타격 ${d.base}, 두 번째 타격 ${d.secondHit}`);
  if ('hits' in d) return ammoStat('damage', `${d.base}×${d.hits}`, `기본 피해 ${d.base}씩 ${d.hits}회 타격`);
  return ammoStat('damage', d.base, detail);
}

// Interactive cards provide their own focus target. Static rows get one stop for the entire stat group.
export function ammoStats(round: Round, insideButton = false, effects = new AttachmentEffects(),
  context?: { standardCount?: number; legacyFixedWounds?: boolean; legacyShockCharge?: boolean; tileBlast?: boolean; mod?: Mod; physical?: boolean; deckMode?: boolean; hand?: boolean; shot?: Shot; labels?: string[]; modifiers?: string[]; supportDetail?: string; resourceDetail?: string; chargeForecast?: string; echo?: DamageInstance }) {
  const shot = context?.shot;
  const d = context?.deckMode && round === 'preserve_round' ? deckPreserve : ammoForEra(effects.era)[shot?.source ?? round];
  const stats: string[] = [];
  if (d.role === 'support') stats.push(ammoStat('support', context?.hand ? d.summary : d.scope + ' · ' + d.summary,
    context?.supportDetail ? `${context.supportDetail} · ${d.detail}` : d.detail));
  else {
    if (round !== 'copy' || shot?.directBases.length) stats.push(ammoDamage(round, effects, shot, context?.deckMode, context?.mod, context?.standardCount));
    const intrinsic = context?.physical && round === 'standard' ? operationAmmo.standard.heat : ammo[round].heat;
    const heat = shot ? shot.heatAfter - shot.heatBefore : intrinsic + (context?.mod === 'incendiary' ? MODS.incendiary.value : 0);
    stats.push(ammoStat('heat', '+' + number(heat), shot
      ? `발열 +${number(heat)} · 타격 시 열 ${number(shot.heatBefore)} (타격 피해 ${heatMultiplierLabel(shot.heatBefore)})`
      : undefined));
  }
  if (!shot && effects.killChain && (d.base || round === 'copy')) {
    const condition = effects.killChain.name + ' · ' + effects.killChain.summary;
    stats.push(`<span hidden data-ammo-stat="damage" data-ammo-description="${html(condition)}"></span>`);
  }
  if (shot && (shot.chargeGrant || shot.chargeEvents?.length)) {
    const grant = shot.chargeGrant ? formatGrant(shot.chargeGrant, shot.chargeEvents) : '+0';
    const rate = shot.chargeEvents ? ` · 턴당 충격 +${shot.chargeRateGrant ?? shot.chargeEvents.length}` : '';
    stats.push(ammoStat('shock', grant, `충격 ${grant}${rate} · 발사 후 충격 ${formatCharge(shot.chargeAfter)} 저장`));
  } else if (!shot && 'charge' in d) {
    const profile = isV24OrLater(effects.era)
      ? shockProfile(round, context?.legacyShockCharge ? 'v24' : 'encounter', context?.mod === 'rapid')! : d;
    const count = 'chargeCount' in profile ? profile.chargeCount : 1;
    const { chargeEvents, chargeRateGrant } = effects.charge(Array(count).fill(profile.charge));
    const grant = chargeEvents[0] ? formatGrant(chargeEvents[0], chargeEvents) : '+0';
    const end = 'lastCharge' in profile && chargeEvents[0] ? effects.charge([profile.lastCharge]).chargeEvents[0] : undefined;
    const last = end !== undefined ? ` · 끝 발 +${end}` : '';
    const help = isV19OrLater(effects.era) ? `턴당 충격 +${chargeRateGrant} · ${count === chargeRateGrant ? shockHelp : '턴 시작 시 충격이 있으면 비충격 공격탄에 전량 방출 예약 가능'}` : '다른 공격탄에서 자동으로 전량 방출합니다.';
    stats.push(ammoStat('shock', !chargeEvents[0] ? '턴당 +' + chargeRateGrant : end !== undefined ? grant + '/' + end : grant, `충격 ${grant}${last} · ${help}`));
  }
  if (shot?.chargeSpent !== undefined) {
    const before = formatCharge(shot.chargeBefore), after = formatCharge(shot.chargeAfter);
    stats.push(ammoStat('shock', `${before}→${after}`, `충격 ${before} → ${after} · 방출 ${formatCharge(shot.chargeSpent)}`),
      ammoStat('shock', formatCharge(shot.shockDamage), `충격 피해 ${formatCharge(shot.shockDamage)}`));
  }
  if (context?.chargeForecast) stats.push(ammoStat('shock', '', context.chargeForecast));
  if (round === 'copy') stats.push(shot?.source
    ? ammoStat('copy', '', `${ammo[shot.source].name} 복제`) : copy(effects));
  if (shot) {
    for (const { lane, amount } of shot.stackGrants) {
      const bonus = shot.activations.find(a => a.kind === 'vulnerableStacks' && a.lane === lane);
      const source = bonus ? ' · 적외선 손전등 +' + (bonus.after - bonus.before) + ' 포함' : '';
      stats.push(ammoStat('explosive', '+' + amount, (context?.labels?.[lane] ?? '표적') + ' 폭발치 +' + amount + source));
    }
    if (shot.stackGrants.length === 0 && 'stack' in d && d.stack) stats.push(ammoStat('explosive', '', '폭발치 부여 대상 없음'));
    const heater = shot.activations.find(a => a.kind === 'heatOnAttack');
    if (heater) stats.push(ammoStat('heat', '', '연속 가열기 · 추가 열 +' + (heater.after - heater.before) + ' 포함'));
  } else {
    if ('stack' in d && d.stack) stats.push(ammoStat('explosive', '+' + d.stack, '생존한 주 표적에 폭발치 +' + d.stack +
      (isV19OrLater(effects.era) ? ` · 기폭 시 ${blastRange(context?.tileBlast)}에 기존 폭발치만큼 피해` : '')));
    if ('adjacentStack' in d) stats.push(ammoStat('spread', '+' + d.adjacentStack,
      (context?.tileBlast ? '같은 칸과 앞뒤 1칸의 다른 생존 감염체마다 폭발치 +'
        : isV19OrLater(effects.era) ? '주 표적을 제외한 전장의 모든 생존 감염체에 각각 폭발치 +' : '인접한 적에게 폭발치 +') + d.adjacentStack));
  }
  if (d.role === 'attack' && (round !== 'copy' || shot?.source)) {
    if (isV16OrLater(effects.era)) {
      const retained = context?.mod === 'sustain' || ('stackCost' in d && d.stackCost === 0);
      if (shot?.activations.some(a => a.kind === 'compressStacks')) {
        stats.push(ammoStat('consumption', '전부', '압축 기폭 · 기존 폭발치를 모두 써서 중심만 2배 피해'));
      } else if (retained || shot?.explosion) stats.push(ammoStat('consumption', retained ? '0' : '1',
        `기폭 시 중심 폭발치 ${retained ? '유지' : '1 소모'} · ${isV19OrLater(effects.era) ? blastRange(context?.tileBlast) + '에' : '3 m 이내에'} 기존 폭발치만큼 피해 · 상처 피해 없음`));
    } else {
      const base = explosionConsumptionPercent('consumptionMultiplier' in d || 'consumption' in d ? d : undefined);
      const consumption = effects.adjust('explosionConsumptionPercent', base, [], { max: 100 });
      if ('consumptionMultiplier' in d || consumption !== base) stats.push(ammoStat('consumption', number(consumption) + '%',
        `기폭할 때 표적의 폭발치 ${number(consumption)}% 소모`));
    }
  }
  if ('wound' in d) {
    const wound = shot?.woundApplied ?? d.wound;
    const help = isV24OrLater(effects.era) && !context?.legacyFixedWounds ? ' · ' + woundHelp
      : (isV16OrLater(effects.era) ? ' · 직접 타격마다 상처만큼 추가 피해' : '')
        + (isV19OrLater(effects.era) ? ' · 턴 종료 시 상처 2 감소' : '');
    stats.push(ammoStat('wound', '+' + wound, (shot ? `표적에 적용된 상처 +${wound}` : `생존한 표적에 상처 +${wound}`) + help));
  }
  if ('transferBps' in d) {
    const own = shot?.hits[0]?.ownTransferBps ?? d.transferBps;
    const rate = effects.transferRate(own, false, []) / 100;
    const vulnerableRate = effects.transferRate(own, true, []) / 100;
    stats.push(ammoStat('transfer', number(rate) + '%',
      `같은 표적의 이번 턴 직전 유효 타격 피해 중 ${number(rate)}% 전이 · 두 타격 중 높은 고유 전이율 적용`
      + (rate !== vulnerableRate ? ` · 취약한 표적에게는 ${number(vulnerableRate)}%` : '')));
  }
  if (!('transferBps' in d) && shot?.hits[0]?.ownTransferBps) {
    const rate = shot.hits[0].ownTransferBps / 100;
    stats.push(ammoStat('transfer', number(rate) + '%', '지원 반영 고유 충격 전이율 ' + number(rate) + '%'));
  }
  const transfers = shot?.hits.filter(hit => hit.appliedTransferBps);
  if (transfers?.length) stats.push(ammoStat('transfer', '', transfers.map(hit =>
    `${hit.directIndex! + 1}타 전이율 ${number(hit.appliedTransferBps / 100)}% · 전이 피해 +${hit.impactBonus}`).join(' · ')));
  if ('turns' in d) {
    const vulnerability = shot ? shot.appliedVulnerability : effects.adjust('vulnerabilityPercent', d.percent, []);
    const turns = shot?.vulnerabilityTurns ?? effects.adjust('vulnerabilityTurns', d.turns, []);
    stats.push(ammoStat('vulnerability', `+${vulnerability}%`, `취약 상태인 표적이 받는 피해 +${vulnerability}%`),
      ammoStat('turns', `${turns}턴`, `취약 상태가 ${turns}턴 동안 지속 · 기존 폭발치 기폭 가능`));
  }
  if ('previousRatio' in d) {
    const ratio = effects.adjust('inheritancePercent', d.previousRatio * 100, []);
    stats.push(ammoStat('followUp', number(ratio) + '%',
      `직전 공격탄의 보정 직접 피해 중 ${number(ratio)}% 추가`
      + (shot ? ` · ${round === 'copy' ? '복제한' : '이번'} 추가 피해 +${number(shot.bonus)}` : '')));
  }
  if ('lastBonus' in d) stats.push(ammoStat('finisher', `×${1 + d.lastBonus}`, `탄창의 마지막 탄일 때 기본 피해 ${1 + d.lastBonus}배`));
  if ('threshold' in d) stats.push(ammoStat('execution', `×${1 + d.bonus}`, `표적의 남은 체력이 ${d.threshold}% 이하일 때 기본 피해 ${1 + d.bonus}배`));
  if ('bonusFactor' in d) {
    const condition = 'vulnerableBaseBonus' in d
      ? `취약 표적에 첫 직격 기본 피해 +${d.vulnerableBaseBonus} · 직격·기폭·충격 방출의 `
      : '표적이 취약 상태일 때 이 탄에 적용되는 ';
    stats.push(ammoStat('vulnerability', `×${d.bonusFactor}`, condition + `취약 추가 피해율 ${d.bonusFactor}배`));
  }
  if ('perRound' in d) stats.push(ammoStat('resonance', '+' + d.perRound, `탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${d.perRound}`));
  if ('perType' in d) stats.push(ammoStat('mixed', '+' + d.perType, `탄창에 장전된 서로 다른 탄종 하나당 피해 +${d.perType}`
    + ('distinctThreshold' in d ? ` · 지원탄 포함 ${ammo.mixed.distinctThreshold}종 이상이면 추가 +${ammo.mixed.distinctBonus}` : '')));
  if ('perPriorHit' in d) stats.push(ammoStat('convergence', '+' + d.perPriorHit, `이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${d.perPriorHit}`));
  if ('pursuitDamage' in d) stats.push(ammoStat('pursuit', '+' + d.pursuitDamage, `직전 탄의 계열이 다를 때 추가 타격 +${d.pursuitDamage}`));
  if ('echoDamage' in d) stats.push(ammoStat('echo', '+' + d.echoDamage, `표적이 살아 있으면 턴 종료 시 추가 타격 +${d.echoDamage}`));
  if (shot?.bonus && !('previousRatio' in d)) stats.push(ammoStat('damage', '', `탄 고유 조건으로 기본 피해 +${number(shot.bonus)}`));
  for (const text of context?.modifiers ?? []) stats.push(ammoStat('damage', '', text));
  if (context?.resourceDetail) stats.push(ammoStat('support', '', context.resourceDetail));
  if (shot?.hits.length) stats.push(ammoStat('damage', '', `직접 타격 피해 · ${shot.hits.map(hit => `${hit.directIndex! + 1}타 ${hit.modifiedDamage}`).join(' · ')}`));
  if (shot?.hits.some(hit => hit.woundDamage)) stats.push(ammoStat('wound', '', `상처 피해 · ${shot.hits.map(hit => `${hit.directIndex! + 1}타 ${hit.woundDamage}`).join(' · ')}`));
  if (shot?.explosion?.hits.length) stats.push(ammoStat('explosive', '', `기폭 피해 · ${shot.explosion.hits.map(({ hit }) => hit.damage).join(' / ')}`));
  if (context?.echo) {
    const hit = context.echo;
    const transfer = hit.appliedTransferBps ? ` · 전이율 ${number(hit.appliedTransferBps / 100)}% · 전이 피해 +${hit.impactBonus}` : '';
    stats.push(ammoStat('echo', '', `턴 종료 반향 피해 ${hit.damage}${transfer}`));
  }
  return `<span class="ammo-stats-row"${insideButton ? '' : ` data-ammo-info tabindex="0" role="group" aria-label="${ammo[round].name} 능력치"`}>${stats.join('')}</span>`;
}
