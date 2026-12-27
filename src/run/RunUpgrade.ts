import { ATTACHMENT_SLOT_NAMES, canUpgrade, resolvedAttachment, type AttachmentId } from '../data/attachmentDefinitions';
import { runEra, upgradePreview, type RunState } from './campaign';
import { RUN_TUNING } from './content';

export function upgradePanel(run: RunState, choice?: string) {
  const eligible = run.ownedAttachments.filter(id => canUpgrade(id, runEra(run)));
  const equipped = (id: AttachmentId) => Object.values(run.attachments).includes(id);
  const selected = eligible.find(id => id === choice) ?? eligible.find(equipped) ?? eligible[0];
  const group = (active: boolean) => {
    const items = eligible.filter(id => equipped(id) === active);
    if (!items.length) return '';
    return `<optgroup label="${active ? '장착 중' : '보관'}">${items.map(id => {
      const item = resolvedAttachment(id, undefined, runEra(run))!;
      return `<option value="${id}" ${id === selected ? 'selected' : ''}>${item.name} +${run.attachmentLevels?.[id] ?? 0}</option>`;
    }).join('')}</optgroup>`;
  };
  const cost = selected ? upgradePreview(run, selected).cost : RUN_TUNING.prices.upgrade;
  const terms = `보급권 ${cost}장 · 보유 ${run.credits}장`;
  if (!selected) return `<section class="upgrade-panel"><div><span class="sector-label">${terms}</span>
    <h2>강화할 부착물 없음</h2>${run.ownedAttachments.length ? '<p>고정형은 강화할 수 없습니다.</p>' : ''}</div></section>`;
  const { level, reason, remaining } = upgradePreview(run, selected);
  const item = resolvedAttachment(selected, run.attachmentLevels, runEra(run))!;
  const next = resolvedAttachment(selected, { [selected]: level + 1 }, runEra(run))!;
  const source = equipped(selected) ? '장착 중' : '보관';
  const { kind, value } = next.modifiers[0]!;
  const nextValue = kind === 'cooling' ? -value + ' 감소' : kind.endsWith('FlashPercent') ? value + '% 1턴'
    : '+' + value + (kind === 'soloAttackPercent' ? '%' : kind.endsWith('Percent') ? '%p' : '');
  const chain = item.modifiers[0]!;
  const step = chain.kind === 'baseDamage' && chain.condition === 'afterKill'
    ? `<small>강화할 때마다 추가 피해 +${value - chain.value}</small>` : '';
  let effect = item.summary;
  if (remaining) {
    if (run.version === 28 && selected === 'heavyBarrel') {
      const percent = (n: number) => n / 2 - 25;
      effect = `첫 직격 · 공격탄 1발 +${chain.value}% → +${value}% · 2발 +${percent(chain.value)}% → +${percent(value)}%`;
    } else if (run.version === 28 && selected === 'microRedDot') {
      effect = `격발 전 체력 30% 이하인 주 표적에 첫 직격 +${chain.value} → +${value} · 그 발로 처치 시 다음 손 뽑기 +1 유지`;
    } else if (run.version === 28 && selected === 'pistolScope') {
      effect = `6칸 이상 첫 직격 +${chain.value} → +${value} · 이번 턴 밀어낸 적은 추가 +${chain.value + 1} → +${value + 1}`;
    } else if (selected === 'targetDesignator') {
      effect = `저지탄·유인탄 주 표적 폭발치 +${chain.value} → +${value} · 그 발로 적 이동 시 추가 +2 유지`;
    } else {
      effect += ' → ' + nextValue;
    }
  }
  return `<section class="upgrade-panel">
    <div><span class="sector-label">이번 상점 · ${remaining}회 남음</span>
      <label>부착물 선택<select data-upgrade-choice>${group(true)}${group(false)}</select></label>
      <p>${terms}</p></div>
    <article class="offer-card" data-rarity="${item.rarity}">
      <span class="sector-label">${ATTACHMENT_SLOT_NAMES[item.slot]} · ${source}</span>
      <h2>${item.name} <strong>+${level}${remaining ? ' → +' + (level + 1) : ''}</strong></h2>
      <p>${effect}</p>${step}
      <button class="primary" data-upgrade="${selected}" ${reason ? 'disabled' : ''}>${reason || '강화 확정 · 보급권 ' + cost + '장'}</button>
    </article>
  </section>`;
}
