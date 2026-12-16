import { AttachmentEffects } from '../prototype/attachmentEffects';
import { KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { MONSTERS } from '../prototype/labArena';
import { RUN_TUNING } from './content';
import { ammoOptions, isCurrentOffer, rerollCost, type RunOffer } from './economy';
import { combatIcon } from '../prototype/CombatIcons';
import { combatStats, damageReport } from './CombatResults';
import { stockSize } from './inventory';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ammoStock, ammoStats } from '../prototype/AmmoStats';
import { html } from '../prototype/labDom';
import { knownAmmo as ammo, isRound } from '../prototype/rules';
import { ammoRemovalPreview, canManageAttachments, currentEncounter, mutationLimit, offerPreview, type RunState } from './campaign';

export const formatTime = (ms: number) => `${Math.floor(ms / 60000)}분 ${Math.floor(ms / 1000) % 60}초`;

export function titleScreen(save: RunState | null) {
  return `<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>동굴<br><em>탈출</em></h1>
      <p>정체를 알 수 없는 동굴에 갇혔습니다. 탄창을 꾸려 탈출 수문까지 돌파하세요.</p>
      <div class="cover-actions">${save ? `<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${save.depth} / ${save.schedule.length}전 · 체력 ${save.hp}${save.phase === 'combat' ? ' · 조우 진입부터 재개' : ''}</small>` : ''}
        <button class="${save ? '' : 'primary'}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`;
}

export function statusStrip(run: RunState) {
  return `<div class="operation-status"><span>체력 <b><strong data-hp>${run.hp}</strong> / ${run.maxHp}</b></span>
    <span>보급권 <b data-credits>${run.credits}장</b></span><span>조우 <b>${run.depth} / ${run.schedule.length}</b></span></div>`;
}

const encounterLabel = { normal: '일반 교전', danger: '위험 교전', boss: '보스 교전' };

export function entryScreen(run: RunState) {
  const { stage, kind, id } = currentEncounter(run);
  const limit = mutationLimit(run);
  const options = Array.from({ length: limit + 1 }, (_, i) => `<option value="${i}">${i}개</option>`).join('');
  return `<div class="lab-columns entry-screen" data-inventory-revision="${run.revision}">
    <section class="lab-field"><div class="field-head"><h2>${html(stage.name)}</h2><strong>${encounterLabel[kind]}</strong></div>
      <div class="run-scene-dock"></div>
      <div class="entry-roster">${stage.enemies.map(e => MONSTERS[e.archetype].name).join(' · ')}</div>
    </section>
    <section class="run-panel entry-controls">
      <span class="sector-label">${combatIcon('mutation')} 변이 촉진제 ${run.catalysts}개</span>
      <label>변이 수 <select data-count ${!limit ? 'disabled' : ''}>${options}</select> / 최대 ${limit}개</label>
      <p>${limit ? '진입하면 변이가 공개되고 고정됩니다.' : '상점에서 촉진제를 사면 변이를 선택할 수 있습니다.'}</p>
      <div class="entry-credits">${combatIcon('credits')} 승리 보급권 <b>기본 ${RUN_TUNING.victoryCredits[kind]} + 변이 <output data-bonus>0</output>장</b></div>
      <button class="primary" data-enter="${id}">전투 진입 →</button>
    </section></div>`;
}

const carriedRounds = (run: RunState) => Object.keys(run.ownedAmmo).filter(isRound).filter(r => r !== 'standard' && (run.ownedAmmo[r] ?? 0) > 0);

export function kit(run: RunState) {
  const effects = new AttachmentEffects(run.attachments);
  const stock = carriedRounds(run);
  const total = stockSize(run.ownedAmmo);
  return `<details class="run-kit" data-inventory-revision="${run.revision}"><summary>휴대 장비 <span>P220 · ${getMagazineCapacity(run.attachments)}칸</span><span>탄약 ${total}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${ammo.standard.name}${ammoStats('standard', false, effects)}</span>${ammoStock(Infinity)}</li>
    ${stock.map(r => `<li data-ammo-info><span class="kit-ammo">${ammo[r].name}${ammoStats(r, false, effects)}</span><span class="kit-quantity">${ammoStock(run.ownedAmmo[r] ?? 0, { unit: '발' })}
      ${ammoRemovalPreview(run, 'discard', r, 1).valid ? `<button data-open-discard="${r}" aria-label="${ammo[r].name} 폐기">폐기</button>` : ''}</span></li>`).join('')}</ul></section>
    <section><h3>변이 촉진제 ${run.catalysts}개</h3><h3>부착물</h3><ul>${ATTACHMENT_SLOT_ORDER.map(slot => {
      const item = run.attachments[slot];
      return `<li>${ATTACHMENT_SLOT_NAMES[slot]}<b title="${item ? html(ATTACHMENT_DEFINITIONS[item].summary) : ''}">${item ? ATTACHMENT_DEFINITIONS[item].name : '빈 슬롯'}</b></li>`;
    }).join('')}</ul></section></div></details>
    <button data-manage ${canManageAttachments(run.phase) ? '' : 'disabled'}>부착물 관리</button>`;
}

function saleList(run: RunState) {
  const effects = new AttachmentEffects(run.attachments);
  const stock = carriedRounds(run);
  if (!stock.length) return '<p class="sale-empty">판매할 특수탄이 없습니다.</p>';
  return `<ul class="sale-list">${stock.map(r => {
    const p = ammoRemovalPreview(run, 'sell', r, 1);
    return `<li data-ammo-info><div><strong>${ammo[r].name}</strong>${ammoStats(r, false, effects)}<span class="sale-terms">${ammoStock(p.owned, { unit: '발' })} · 보급권 ${p.unitPrice}장/발</span></div>
      <button data-open-sell="${r}" aria-label="${ammo[r].name} 판매">판매</button></li>`;
  }).join('')}</ul>`;
}

function offerCard(run: RunState, o: RunOffer) {
  const p = offerPreview(run, o);
  const effect = o.effect;
  const item = effect.kind === 'attachment' ? ATTACHMENT_DEFINITIONS[effect.item] : undefined;
  const exchanging = run.pending?.offerId === o.id;
  const blocked = p.disabled || !!run.pending && !exchanging;
  const r = effect.kind === 'ammo' && effect.round;
  const reward = o.source === 'reward';
  const duplicate = o.source === 'duplicate';
  const done = duplicate && duplicationUsed(run);
  const action = exchanging ? '교환 확정' : p.overflow ? '교환할 탄 선택' : reward ? '선택' : duplicate ? '복제 확정' : '구매';
  const owned = r ? run.ownedAmmo[r] ?? 0 : 0;
  const label = html(p.reason || action);
  return `<article class="offer-card" data-offer-kind="${effect.kind}"${item ? ` data-rarity="${item.rarity}"` : ''}${r ? ` data-ammo-info` : ''}>
    ${r && effect.kind === 'ammo' ? `<span class="sector-label ammo-category">${ammo[r].role === 'support' ? '지원' : '공격'} · 특수탄</span>
      <div class="ammo-offer-head"><h2><i class="round-mark" aria-hidden="true"></i>${html(o.name)}</h2>${ammoStock(owned)}</div>
      ${ammoStats(r, false, new AttachmentEffects(run.attachments))}<small>${duplicate
        ? `조우당 보유량 ${owned}발${done ? '' : ` → ${owned + 1}발`}` : reward ? '' : `조우당 보유량 +${effect.amount}발`}</small>`
      : `${item ? `<span class="sector-label">${ATTACHMENT_SLOT_NAMES[item.slot]} · ${ATTACHMENT_RARITY_NAMES[item.rarity]}</span>` : effect.kind === 'catalyst'
        ? `<span class="sector-label">${combatIcon('mutation')} 방문당 1개 · 보유 ${run.catalysts}개</span>` : ''}
        <h2>${html(o.name)}</h2><p>${html(p.detail)}</p>`}
    ${effect.kind === 'unavailable' ? '' : `<div class="offer-control">
      ${exchanging ? `<label>보유 한도 초과 · 폐기할 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${p.discardOptions.map(r => `<option value="${r}">${ammo[r].name} (${run.ownedAmmo[r]}발) −1발</option>`).join('')}</select></label>
        <button data-cancel-exchange>취소</button>` : ''}
      <small>${reward ? '무료 · 1발' : `보급권 ${o.price}장`}</small>
      <button class="primary" data-offer="${html(o.id)}" aria-label="${html(o.name)} ${label}" ${blocked || exchanging ? 'disabled' : ''}>${label}</button></div>`}</article>`;
}

function encounterFight(run: RunState) {
  const encounter = currentEncounter(run);
  const fight = run.log.find(a => a.type === 'fight' && a.encounterId === encounter.id);
  return fight?.type === 'fight' ? fight : undefined;
}

function settlementCredits(run: RunState) {
  const fight = encounterFight(run);
  if (!fight) return '';
  const { baseVictoryCredits, mutationBonus, totalCredits } = fight.settlement;
  const row = (label: string, credits: number) => `<div><dt>${label}</dt><dd>+${credits}</dd></div>`;
  return `<dl class="settlement-credits">
    ${row(encounterLabel[fight.kind] + ' 승리', baseVictoryCredits)}
    ${row('변이 ' + mutationBonus + '개', mutationBonus)}
    <div class="settlement-total"><dt>합계</dt><dd>${combatIcon('credits')}+${totalCredits}</dd></div>
  </dl>`;
}

export function settlementScreen(run: RunState) {
  const rewards = ammoOptions(run);
  if (rewards.length) return `<section class="run-panel reward-panel" data-inventory-revision="${run.revision}">
    <div class="reward-heading"><div><span class="sector-label">${run.depth}번째 조우 · ${html(currentEncounter(run).stage.name)}</span>
      <h1>교전 보상</h1></div>${settlementCredits(run)}</div>
    <div class="panel-heading"><strong>탄약 선택 · 1종</strong><span>휴대 탄약 ${stockSize(run.ownedAmmo)} / ${run.capacity}발</span></div>
    <div class="offer-grid">${rewards.map(o => offerCard(run, o)).join('')}</div>
    <div class="trade-navigation"><button data-advance ${run.pending ? 'disabled' : ''}>건너뛰기 →</button></div>
  </section>`;
  // 개편 전에 이미 정산한 조우
  return `<section class="run-panel settlement-panel" data-inventory-revision="${run.revision}">
    <span class="sector-label">${run.depth}번째 조우 · ${html(currentEncounter(run).stage.name)}</span>
    <h1>보급권 정산</h1>${settlementCredits(run)}
    <button data-advance class="primary">상점으로 →</button>
  </section>`;
}

export type ShopTab = 'buy' | 'sell' | 'duplicate';

function duplicationUsed(run: RunState) {
  return (run.progression?.duplications ?? 0) >= RUN_TUNING.duplicationsPerShop;
}

function duplicationPanel(run: RunState, selection?: string) {
  const options = ammoOptions(run);
  const done = duplicationUsed(run);
  const selected = done ? options.find(o => run.log.some(a => a.type === 'duplicate' && a.offerId === o.id))
    : options.find(o => o.id === (run.pending?.offerId ?? selection)) ?? options[0];
  return `<div class="duplication-panel">
    <div><span class="sector-label">탄약 복제 · 방문당 ${RUN_TUNING.duplicationsPerShop}회</span>
      <p>복제 비용 ${combatIcon('credits')} 보급권 ${RUN_TUNING.prices.duplication}장 · 남은 공간 ${run.capacity - stockSize(run.ownedAmmo)}발</p>
      ${done ? '<strong role="status">이번 상점에서 복제 완료</strong>' : ''}
      ${selected ? `<label>${done ? '복제한 탄약' : '복제할 탄약 선택'}<select data-duplicate-choice ${run.pending || done ? 'disabled' : ''}>
        ${options.map(o => o.effect.kind === 'ammo' ? `<option value="${o.id}" ${o === selected ? 'selected' : ''}>${o.name} · ${run.ownedAmmo[o.effect.round]}발</option>` : '').join('')}
      </select></label>` : done ? '' : '<p>복제할 특수탄이 없습니다.</p>'}</div>
    ${selected ? offerCard(run, selected) : ''}
  </div>`;
}

export function offersScreen(run: RunState, shopTab: ShopTab = 'buy', selection?: string) {
  const price = rerollCost(run.rerolls);
  return `<section class="run-panel" data-inventory-revision="${run.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${run.depth}번째 조우 · ${html(currentEncounter(run).stage.name)}</span>
    <h1>상점</h1></div></div>
    <div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      ${Object.entries({ buy: '구매', sell: '판매', duplicate: '탄약 복제' }).map(([tab, name]) =>
        `<button data-shop-tab="${tab}" aria-pressed="${shopTab === tab}" ${run.pending && shopTab !== tab ? 'disabled' : ''}>${name}</button>`).join('')}</div>
      <span>휴대 탄약 <b>${stockSize(run.ownedAmmo)} / ${run.capacity}발</b></span></div>
    ${shopTab === 'duplicate' ? duplicationPanel(run, selection) : shopTab === 'sell' ? saleList(run) : `<div class="offer-grid shop-offers">${run.offers.filter(o => isCurrentOffer(o)).map(o => offerCard(run, o)).join('')}</div>`}
    <div class="trade-navigation">
      ${shopTab === 'buy' ? `<button data-reroll ${run.credits < price || run.pending ? 'disabled' : ''}>진열 교체 · ${price ? `보급권 ${price}장` : '무료'}</button>` : ''}
      ${shopTab === 'duplicate' && !run.pending ? `<button data-close-duplicate>${duplicationUsed(run) ? '구매로 돌아가기' : '취소'}</button>` : ''}
      <button data-advance class="primary" ${run.pending ? 'disabled' : ''}>다음 조우 →</button>
    </div></section>`;
}

export function summaryScreen(run: RunState, compact = false) {
  const victory = run.phase === 'victory';
  const { stage, kind } = currentEncounter(run);
  const result = encounterFight(run)!.result;
  const terminal = victory || run.phase === 'death';
  const cause = result.deathCause;
  const causeText = cause && { contact: '근접 접촉 · 즉사', artillery: '포격체의 포격 · 체력 소진', shockwave: '성채수의 충격파 · 체력 소진' }[cause];
  const gear = Object.values(run.attachments).map(id => ATTACHMENT_DEFINITIONS[id].name);
  const rounds = Object.keys(run.ownedAmmo).filter(isRound).sort((a,b) => (run.ownedAmmo[b] ?? 0) - (run.ownedAmmo[a] ?? 0)).slice(0, 3);
  const status = run.phase === 'death' ? '교전 패배' : '교전 승리';
  return `<section class="run-panel outcome ${run.phase === 'death' ? 'fallen' : 'extracted'}" data-inventory-revision="${run.revision}" aria-label="교전 결과">
    <div class="outcome-grid"><div class="fight-summary">
      <span class="sector-label">${run.depth} / ${run.schedule.length} · ${encounterLabel[kind]}${terminal ? ' · ' + status : ''}</span>
      <h1>${terminal ? victory ? '탈출 성공' : '작전 중 사망' : status}</h1>
      <h2>${html(stage.name)}</h2>
      ${causeText ? `<p class="death-cause">${causeText}</p>` : ''}
      ${combatStats(result)}
      ${terminal ? `<details class="mission-summary" ${compact ? '' : 'open'}>
        <summary><strong>작전 기록</strong> · ${formatTime(run.activeMs)} · 조우 승리 ${run.encounters}회</summary>
        ${victory ? settlementCredits(run) : ''}
        <p>P220 · ${rounds.map(r => ammo[r].name + ' ' + run.ownedAmmo[r] + '발').join(' · ') || '표준탄'}</p>
        ${gear.length ? `<p>${gear.join(' · ')}</p>` : ''}</details>` : ''}
    </div>${damageReport(result)}</div>
    <div class="trade-navigation">${terminal ? '<button class="primary" data-new>새 작전 →</button>'
      : '<button class="primary" data-results>보상 확인 →</button>'}</div>
  </section>`;
}
