import { combatIcon, type CombatIcon } from '../prototype/CombatIcons';
import type { LabStats } from '../prototype/labEncounter';
import type { FightResult } from './campaign';
import { isV16OrLater, type BalanceEra } from '../data/previousAttachmentBalance';

const channels = [
  ['direct', '직접', 'damage'],
  ['echo', '반향', 'echo'],
  ['wound', '상처', 'wound'],
  ['impact', '충격 전이', 'transfer'],
  ['explosion', '폭발', 'explosive'],
  ['burst', '파열', 'spread'],
  ['shock', '충격', 'shock'],
] as const satisfies readonly [keyof LabStats['damage'], string, CombatIcon][];

function shareLabel(percent: number) {
  if (percent > 0 && percent < .1) return '&lt;0.1%';
  if (percent > 99.9 && percent < 100) return '&gt;99.9%';
  return Number(percent.toFixed(1)) + '%';
}

const number = new Intl.NumberFormat('ko-KR');
const stat = (id: string, label: string, value: number) =>
  `<div><dt>${label}</dt><dd data-stat="${id}">${number.format(value)}</dd></div>`;

export function combatStats(result: FightResult, deckMode = false) {
  const { turns, shots, hits, damageTaken, hp, details } = result;
  return `<dl class="fight-stats">
    ${stat('turns', '전투 턴', turns)}${stat('shots', '사용 탄약', shots)}${stat('hits', '타격 횟수', hits)}
    ${stat('damageTaken', '받은 피해', damageTaken)}${stat('hp', '남은 체력', hp)}
    ${details ? stat('kills', '처치 수', details.kills) : ''}
  </dl>${details ? `<div class="special-usage">${combatIcon('stock')} 특수탄 사용 ${shots - (details.usedAmmo.standard ?? 0)}발${deckMode ? '' : ` · 소모 ${details.consumedSpecial}발`}</div>` : ''}`;
}

export function damageReport({ details }: FightResult, era: BalanceEra = 'current') {
  if (!details) return '<p>이전 교전의 세부 피해 기록이 없습니다.</p>';
  const { damage, hpRemoved, absorbed, overkill } = details;
  const total = Object.values(damage).reduce((sum, n) => sum + n, 0);
  return `<section class="damage-report${total >= 10000 ? ' wide-values' : ''}" aria-label="피해 유형별 비중">
    <div class="damage-heading"><h2>총 피해량</h2><strong data-stat="total">${number.format(total)}</strong></div>
    <div class="damage-basis">보호막 흡수·초과 피해 포함</div>
    <ul>${channels.filter(([key]) => damage[key] || (key !== 'impact' && key !== 'echo' && key !== 'shock' && (key !== 'burst' || !isV16OrLater(era)))).map(([key, label, icon]) => {
      const value = damage[key] ?? 0;
      const percent = total ? value / total * 100 : 0;
      return `<li data-channel="${key}">
        <span>${combatIcon(icon)} ${label} 피해</span>
        <i aria-hidden="true"><i style="width:${percent}%"></i></i>
        <b>${number.format(value)}</b><span class="damage-share">${shareLabel(percent)}</span></li>`;
    }).join('')}</ul>
    <dl class="damage-allocation">
      ${stat('hpRemoved', '실제 체력 감소량', hpRemoved)}
      ${stat('absorbed', '보호막 흡수량', absorbed)}
      ${stat('overkill', '초과 피해량', overkill)}
    </dl></section>`;
}
