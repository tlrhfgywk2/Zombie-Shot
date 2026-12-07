import { ammo, type Round } from './rules';

const icons = {
  damage: '⚔︎', heat: '♨', explosive: '✹', spread: '◉', consumption: '◔',
  wound: '✚', transfer: '⇄', vulnerability: '◇', turns: '◷', copy: '↶',
  bonus: '✦', echo: '⤴', stock: '▥',
} as const;

export function ammoStat(icon: keyof typeof icons, label: string, value: string | number, stock = false) {
  return `<span class="ammo-stat" data-ammo-stat="${icon}" title="${label}"><span class="sr-only">${label} </span><i aria-hidden="true">${icons[icon]}</i><b${stock ? ' data-stock' : ''}>${value}</b></span>`;
}

export function ammoDamage(round: Round) {
  const d = ammo[round];
  if (round === 'copy') return ammoStat('copy', '복제', '');
  const value = 'secondHit' in d ? `${d.base}+${d.secondHit}` : 'hits' in d ? `${d.base}×${d.hits}` : d.base;
  return ammoStat('damage', '기본 피해', value);
}

export function ammoStats(round: Round) {
  const d = ammo[round];
  const stats = [ammoDamage(round), ammoStat('heat', '발열', '+' + d.heat)];
  if ('stack' in d && d.stack) stats.push(ammoStat('explosive', '표적 폭발치', '+' + d.stack));
  if ('adjacentStack' in d) stats.push(ammoStat('spread', '주변 폭발치', '+' + d.adjacentStack));
  if ('consumption' in d) stats.push(ammoStat('consumption', '기폭 소모율', `${d.consumption * 100}%`));
  if ('wound' in d) stats.push(ammoStat('wound', '상처', '+' + d.wound));
  if ('transferBps' in d) stats.push(ammoStat('transfer', '충격 전이율', `${d.transferBps / 100}%`));
  if ('turns' in d) stats.push(ammoStat('vulnerability', '취약', `${d.percent}%`), ammoStat('turns', '지속 턴', d.turns));
  if ('previousRatio' in d) stats.push(ammoStat('bonus', '직전 직접 피해 계승률', `${d.previousRatio * 100}%`));
  if ('lastBonus' in d) stats.push(ammoStat('bonus', '마지막 탄 피해 배율', `×${1 + d.lastBonus}`));
  if ('threshold' in d) stats.push(ammoStat('bonus', `표적 체력 ${d.threshold}% 이하 피해 배율`, `×${1 + d.bonus}`));
  if ('bonusFactor' in d) stats.push(ammoStat('vulnerability', '취약 증폭률 배율', `×${d.bonusFactor}`));
  if ('perRound' in d) stats.push(ammoStat('bonus', '최다 탄종 한 발당 피해', '+' + d.perRound));
  if ('perType' in d) stats.push(ammoStat('bonus', '탄종당 피해', '+' + d.perType));
  if ('perPriorHit' in d) stats.push(ammoStat('bonus', '이번 턴 표적의 이전 타격당 피해', '+' + d.perPriorHit));
  if ('pursuitDamage' in d) stats.push(ammoStat('bonus', '다른 계열 직후 추가 타격', '+' + d.pursuitDamage));
  if ('echoDamage' in d) stats.push(ammoStat('echo', '반향 타격', '+' + d.echoDamage));
  return `<span class="ammo-stats-row">${stats.join('')}</span>`;
}
