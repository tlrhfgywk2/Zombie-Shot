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
  const multi = run.version === 28 && (selected === 'heavyBarrel' || selected === 'pistolScope' || selected === 'targetDesignator');
  const effect = remaining ? item.summary + ' → ' + (multi ? next.summary : nextValue) : item.summary;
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
