import { combatIcon, combatIconLabel, type CombatIcon } from './CombatIcons';
import { html } from './labDom';
import { ammo, type Round } from './rules';

export function ammoStat(icon: CombatIcon, value: string | number, description?: string) {
  const label = combatIconLabel(icon);
  return `<span class="ammo-stat" data-ammo-stat="${icon}"${description ? ` data-ammo-description="${html(description)}"` : ''}>${combatIcon(icon)}<span class="sr-only">${label}${value === '' ? '' : ' '}</span>${value === '' ? '' : `<b>${html(value)}</b>`}</span>`;
}

export function ammoStock(count: number, { live = false, unit = '' } = {}) {
  const unlimited = count === Infinity;
  return `<span class="ammo-stat" data-ammo-stat="stock"${unlimited ? ' data-ammo-description="현재 탄약 무제한"' : ''}>${combatIcon('stock')}<span class="sr-only">${combatIconLabel('stock')} </span><b${live ? ' data-stock' : ''}${unlimited ? ' aria-hidden="true"' : ''}>${unlimited ? '∞' : count + unit}</b>${unlimited ? '<span class="sr-only">무제한</span>' : ''}</span>`;
}

const copy = () => ammoStat('copy', '', '같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음');
const percent = (ratio: number) => ratio * 100 + '%';

export function ammoDamage(round: Round) {
  if (round === 'copy') return copy();
  const d = ammo[round];
  if (d.role === 'support') return ammoStat('support', d.scope, d.detail);
  if ('secondHit' in d) return ammoStat('damage', `${d.base}→${d.secondHit}`, `기본 피해 · 첫 타격 ${d.base}, 두 번째 타격 ${d.secondHit}`);
  if ('hits' in d) return ammoStat('damage', `${d.base}×${d.hits}`, `기본 피해 ${d.base}씩 ${d.hits}회 타격`);
  return ammoStat('damage', d.base, 'detail' in d ? d.detail : undefined);
}

// Interactive cards provide their own focus target. Static rows get one stop for the entire stat group.
export function ammoStats(round: Round, insideButton = false) {
  const d = ammo[round];
  const stats: string[] = [];
  if (d.role === 'support') stats.push(ammoStat('support', d.scope + ' · ' + d.summary, d.detail));
  else {
    if (round !== 'copy') stats.push(ammoDamage(round));
    stats.push(ammoStat('heat', '+' + d.heat));
  }
  if (round === 'copy') stats.push(copy());
  if ('stack' in d && d.stack) stats.push(ammoStat('explosive', '+' + d.stack, `표적에 폭발치 +${d.stack}`));
  if ('adjacentStack' in d) stats.push(ammoStat('spread', '+' + d.adjacentStack, `인접한 적에게 폭발치 +${d.adjacentStack}`));
  if ('consumption' in d) stats.push(ammoStat('consumption', percent(d.consumption), `기폭할 때 표적의 폭발치 ${percent(d.consumption)} 소모`));
  if ('wound' in d) stats.push(ammoStat('wound', '+' + d.wound, `생존한 표적에 상처 +${d.wound}`));
  if ('transferBps' in d) stats.push(ammoStat('transfer', percent(d.transferBps / 10_000),
    `같은 표적의 이번 턴 직전 유효 타격 피해 중 ${percent(d.transferBps / 10_000)} 전이 · 두 타격 중 높은 전이율 적용`));
  if ('turns' in d) stats.push(ammoStat('vulnerability', `+${d.percent}%`, `취약 상태인 표적이 받는 피해 +${d.percent}%`),
    ammoStat('turns', `${d.turns}턴`, `취약 상태가 ${d.turns}턴 동안 지속`));
  if ('previousRatio' in d) stats.push(ammoStat('followUp', percent(d.previousRatio), `직전 탄의 직접 피해 중 ${percent(d.previousRatio)} 추가`));
  if ('lastBonus' in d) stats.push(ammoStat('finisher', `×${1 + d.lastBonus}`, `탄창의 마지막 탄일 때 기본 피해 ${1 + d.lastBonus}배`));
  if ('threshold' in d) stats.push(ammoStat('execution', `×${1 + d.bonus}`, `표적의 남은 체력이 ${d.threshold}% 이하일 때 기본 피해 ${1 + d.bonus}배`));
  if ('bonusFactor' in d) stats.push(ammoStat('vulnerability', `×${d.bonusFactor}`, `표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${d.bonusFactor}배`));
  if ('perRound' in d) stats.push(ammoStat('resonance', '+' + d.perRound, `탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${d.perRound}`));
  if ('perType' in d) stats.push(ammoStat('mixed', '+' + d.perType, `탄창에 장전된 서로 다른 탄종 하나당 피해 +${d.perType}`));
  if ('perPriorHit' in d) stats.push(ammoStat('convergence', '+' + d.perPriorHit, `이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${d.perPriorHit}`));
  if ('pursuitDamage' in d) stats.push(ammoStat('pursuit', '+' + d.pursuitDamage, `직전 탄의 계열이 다를 때 추가 타격 +${d.pursuitDamage}`));
  if ('echoDamage' in d) stats.push(ammoStat('echo', '+' + d.echoDamage, `표적이 살아 있으면 턴 종료 시 추가 타격 +${d.echoDamage}`));
  return `<span class="ammo-stats-row"${insideButton ? '' : ` data-ammo-info tabindex="0" role="group" aria-label="${ammo[round].name} 능력치"`}>${stats.join('')}</span>`;
}
