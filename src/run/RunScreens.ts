import { AttachmentEffects } from '../prototype/attachmentEffects';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { itemCount, itemInfo, type ItemKind, type RunOffer } from './economy';
import { donationRounds, EVENT_NAMES, type NodeKind } from './content';
import { eventBriefs } from './events';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ammoStock, ammoStats } from '../prototype/AmmoStats';
import { html } from '../prototype/labDom';
import { ammo, isRound } from '../prototype/rules';
import { ammoRemovalPreview, canManageAttachments, canOpenPack, canUseInjector, canUseMysteriousInjector, currentNode, currentOffers, materialKind, KIND_NAMES, offerPreview, routeChoices, RUN_TUNING, stockSize, type RunRecord, type RunState } from './campaign';

export const formatTime = (ms: number) => `${Math.floor(ms / 60000)}분 ${Math.floor(ms / 1000) % 60}초`;

export function titleScreen(save: RunState | null) {
  return `<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>격리구역<br><em>탈출</em></h1>
      <p>탄창을 편성하고 갈림길을 골라 마지막 검문선을 돌파하세요.</p>
      <div class="cover-actions">${save ? `<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${save.depth} / ${save.route.length} 지점 · 체력 ${save.hp}${save.phase === 'combat' ? ' · 조우 진입부터 재개' : ''}</small>` : ''}
        <button class="${save ? '' : 'primary'}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`;
}

export function statusStrip(run: RunState) {
  return `<div class="operation-status"><span>체력 <b><strong data-hp>${run.hp}</strong> / ${run.maxHp}</b></span>
    <span>보급권 <b data-credits>${run.credits}장</b></span><span>진행 <b>${run.depth} / ${run.route.length}</b></span></div>`;
}

const carriedRounds = (run: RunState) => Object.keys(run.ownedAmmo).filter(isRound).filter(r => r !== 'standard' && (run.ownedAmmo[r] ?? 0) > 0);

export function kit(run: RunState, openingPack = false) {
  const effects = new AttachmentEffects(run.attachments);
  const stock = carriedRounds(run);
  const total = stockSize(run.ownedAmmo);
  return `<details class="run-kit" data-inventory-revision="${run.revision}"><summary>휴대 장비 <span>P220 · ${getMagazineCapacity(run.attachments)}칸</span><span>탄약 ${total}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${ammo.standard.name}${ammoStats('standard', false, effects)}</span>${ammoStock(Infinity)}</li>
    ${stock.map(r => `<li data-ammo-info><span class="kit-ammo">${ammo[r].name}${ammoStats(r, false, effects)}</span><span class="kit-quantity">${ammoStock(run.ownedAmmo[r] ?? 0, { unit: '발' })}
      ${ammoRemovalPreview(run, 'discard', r, 1).valid ? `<button data-open-discard="${r}" aria-label="${ammo[r].name} 폐기">폐기</button>` : ''}</span></li>`).join('')}</ul></section>
    <section><h3>부착물</h3><ul>${ATTACHMENT_SLOT_ORDER.map(slot => {
      const item = run.attachments[slot];
      return `<li>${ATTACHMENT_SLOT_NAMES[slot]}<b title="${item ? html(ATTACHMENT_DEFINITIONS[item].summary) : ''}">${item ? ATTACHMENT_DEFINITIONS[item].name : '빈 슬롯'}</b></li>`;
    }).join('')}</ul></section><section class="kit-items"><h3>탐색 물품</h3><ul>
    ${(Object.keys(itemInfo) as ItemKind[]).filter(k => k !== 'mysteriousInjector' || run.version === 6).map(k => {
      const count = itemCount(run, k);
      return `<li><span>${icon(k)} ${itemInfo[k].name} ×${count}</span>${k === 'pack' ? openingPack
        ? '<span><button data-open-pack>1개 개봉</button> <button data-cancel-pack>취소</button></span>'
        : `<button data-prepare-pack ${count && canOpenPack(run) ? '' : 'disabled'}>열기</button>`
        : k === 'injector' ? `<button data-inject ${canUseInjector(run) ? '' : 'disabled'}>체력 +${RUN_TUNING.injectorHeal}</button>`
        : k === 'mysteriousInjector' ? `<button data-inject-mysterious title="${html(itemInfo[k].detail)}" ${canUseMysteriousInjector(run) ? '' : 'disabled'}>사용</button>` : ''}</li>`;
    }).join('')}</ul></section></div></details>
    <button data-manage ${canManageAttachments(run.phase) && !run.pending ? '' : 'disabled'}>부착물 관리</button>`;
}

const glyphs: Record<NodeKind | Exclude<ItemKind, 'mysteriousInjector'> | 'unknown', string> = {
  normal: 'M3 12h5m8 0h5M12 3v5m0 8v5M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  danger: 'm12 3 10 17H2Zm0 5v6m0 2v1', boss: 'M4 9a8 8 0 0 1 16 0v6l-4 2v4H8v-4l-4-2Zm3 2 3 1m4 0 3-1',
  shop: 'm3 9 2-5h14l2 5v3H3Zm2 3v8h14v-8m-10 8v-6h5v6',
  supply: 'm3 7 9-4 9 4-9 4Zm0 0v10l9 4 9-4V7m-9 4v10',
  medical: 'M8 3h8v5h5v8h-5v5H8v-5H3V8h5Z',
  workshop: 'M15 3a6 6 0 0 0-7 8L3 17a2.5 2.5 0 0 0 4 4l6-7a6 6 0 0 0 8-7l-4 4-4-4Z',
  lockedCache: 'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3m-4 5v2',
  event: 'M5 21V3m0 1q4-3 8 0t7 0v9q-4 3-8 0t-7 0', unknown: 'M8 8a4 4 0 1 1 7 3c-2 1-3 2-3 5m0 3v1',
  map: 'm2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3Zm7-3v15m6-12v15',
  rope: 'M8 15c-7-1-5-11 2-12 7-2 12 3 11 9s-8 8-12 4C5 12 7 6 12 6s7 6 4 9c-3 2-6 0-6-3s3-4 4-2M8 15l-3 6',
  pack: 'M3 7h18v13H3Zm2-3h14v3M8 11v5m4-5v5m4-5v5',
  injector: 'm4 20 4-4m-2-3 7-7 5 5-7 7Zm6-9 8 8m-5-5 3-3m-2-2 5 5',
};
function icon(kind: keyof typeof glyphs | 'mysteriousInjector') {
  return `<svg class="route-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[kind === 'mysteriousInjector' ? 'injector' : kind]}"/></svg>`;
}
export function routeScreen(run: RunState, targeting = false) {
  const choices = routeChoices(run);
  const ordinary = choices.length > 1;
  return `<section class="run-panel" data-inventory-revision="${run.revision}"><div class="panel-heading"><div><span class="sector-label">이동 · ${run.depth + 1}번째 지점</span>
    <h1>${ordinary ? '갈래길' : '마지막 검문선'}</h1></div></div>
    ${ordinary ? `<div class="route-tools"><button data-map title="${itemInfo.map.detail}" ${!targeting && run.mapCharges && choices.some(c => !c.known) ? '' : 'disabled'}>
      ${icon('map')} 지도 ×${run.mapCharges}<small>${run.fork.mapUsed ? '확인 완료' : '모든 장소 확인'}</small></button>
      <button data-target-rope title="${itemInfo.rope.detail}" aria-pressed="${targeting}" ${run.ropes ? '' : 'disabled'}>
      ${icon('rope')} 로프 ×${run.ropes}<small>${targeting ? '선택 취소' : '우회로 확보'}</small></button></div>` : ''}
    <div class="fork-grid">${choices.map((c, i) => `<article class="fork-card" data-kind="${c.kind ?? 'unknown'}">
      <div class="fork-glyph">${icon(c.kind ?? 'unknown')}</div><div class="fork-title"><span class="sector-label">${ordinary ? '경로 ' + (i + 1) : '탈출로'}</span><h2>${html(c.name)}</h2></div>
      <div class="fork-actions">${targeting ? `<button data-rope="${html(c.id)}">이 경로 우회</button>` :
        `<button class="primary" data-enter="${html(c.id)}">진입 <span>→</span></button>`}</div></article>`).join('')}</div></section>`;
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

function materialControls(run: RunState) {
  const kind = materialKind(run);
  if (!kind) return '';
  if (kind === 'attachment') return `<label class="material-picker">반납할 부착물<select data-material-item ${run.ownedAttachments.length ? '' : 'disabled'}><option value="">부착물 선택</option>
    ${run.ownedAttachments.map(id => `<option value="${id}" ${id === run.materials.item ? 'selected' : ''}>${ATTACHMENT_DEFINITIONS[id].name}${Object.values(run.attachments).includes(id) ? ' · 장착 중' : ''}</option>`).join('')}</select></label>`;
  const selected = run.materials.rounds;
  const limit = donationRounds(run.version);
  const action = run.version === 6 ? '기부할' : '반납할';
  return `<div class="material-picker"><b>${action} 보유 특수탄 · ${selected.length} / ${limit}발</b>
    <div>${carriedRounds(run).map(r => {
      const remaining = run.ownedAmmo[r]! - selected.filter(s => s === r).length;
      return `<button data-material-round="${r}" ${remaining && selected.length < limit ? '' : 'disabled'}>${ammo[r].name} ×${remaining}</button>`;
    }).join(' ') || '보유 특수탄 없음'}</div>${selected.length ? `<span>${selected.map(r => ammo[r].name).join(' + ')} <button data-clear-material>선택 초기화</button></span>` : ''}</div>`;
}

function offerCard(run: RunState, o: RunOffer, index: number) {
  const effects = new AttachmentEffects(run.attachments);
  const p = offerPreview(run, o);
  const k = o.effect.kind;
  if (k === 'unavailable') return `<article class="offer-card" data-offer-kind="unavailable"><h2>${html(o.name)}</h2>
    <div class="offer-control"><button disabled data-offer="${html(o.id)}">${html(p.reason)}</button></div></article>`;
  const r = o.effect.kind === 'ammo' ? o.effect.round : undefined;
  const item = o.effect.kind === 'attachment' ? ATTACHMENT_DEFINITIONS[o.effect.item] : undefined;
  const labels = { ammo: '탄약', attachment: '부착물', heal: '치료', credits: '보급권', capacity: '휴대 용량',
    map: '지도', rope: '로프', pack: '탄약팩', injector: '주사기', mysteriousInjector: '주사기', unlock: '기부', search: '수색', gamble: '도박', fight: '위험 교전', unavailable: '이용 불가' };
  const label = item ? ATTACHMENT_SLOT_NAMES[item.slot] + ' · ' + ATTACHMENT_RARITY_NAMES[item.rarity] : labels[k];
  const mark = k in itemInfo ? icon(k as ItemKind) : '';
  const action = k === 'unlock' ? '기부하기' : k === 'search' ? '수색하기' :
    o.roundCost || o.itemCost ? '교환 확정' : run.phase === 'shop' && !run.pending ? '구매' :
      run.phase === 'medical' && run.version === 6 ? '치료받기' : '선택';
  const count = o.effect.kind === 'ammo' ? o.effect.amount ?? 1 : 0;
  const family = r && run.activeEvent === 'lab' ? { SUPPORT: '지원', HEALTH: '체력', WOUND: '상처', IMPACT: '충격', EXPLOSION: '폭발' }[ammo[r].family] + ' 계열 · ' : '';
  return `<article class="offer-card" data-offer-kind="${k}"${r ? ` data-ammo-info data-reward-round="${r}"` : ''}>
    ${r ? `<div class="ammo-offer-head"><h2>${html(o.name)}</h2>${ammoStock(run.ownedAmmo[r] ?? 0)}</div>${ammoStats(r, false, effects)}<small>${family}획득 +${count}발</small>`
      : `<span class="sector-label">${mark}${label}</span><h2>${html(o.name)}</h2><p>${html(p.detail)}</p>`}
    <div class="offer-control">${p.overflow && p.discardOptions.length ? Array.from({ length: p.overflow }, (_, i) => `<label>교환할 보유 탄약 1발${p.overflow > 1 ? ' (' + (i + 1) + '/' + p.overflow + ')' : ''}<select data-discard="${index}">
      <option value="">탄종 선택</option>${p.discardOptions.map(r => `<option value="${r}">${ammo[r].name} −1발</option>`).join('')}</select></label>`).join('') : ''}
    <small>${html(p.cost)}</small><button class="primary" data-offer="${html(o.id)}" data-index="${index}" ${p.disabled || p.overflow ? 'disabled' : ''}>
    ${html(p.reason || action)}</button></div></article>`;
}

export function offersScreen(run: RunState, shopTab: 'buy' | 'sell' = 'buy') {
  const pending = run.pending;
  const shop = !pending && run.phase === 'shop';
  const node = currentNode(run);
  const brief = run.version === 6 && !pending && run.activeEvent && eventBriefs[run.activeEvent];
  const title = pending ? (pending.kind === 'pack' ? '개봉한 비상 탄약팩' : '군용 상자 개봉 결과') :
    run.phase === 'reward' ? '전투 보급' : run.activeEvent ? EVENT_NAMES[run.activeEvent] : node!.name;
  return `<section class="run-panel" data-inventory-revision="${run.revision}"><div class="panel-heading"><div><span class="sector-label">
    ${pending?.kind === 'pack' ? '휴대 장비' : KIND_NAMES[node!.kind] + ' · ' + run.depth + '번째 지점'}</span><h1>${html(title)}</h1></div></div>
    ${brief ? `<p class="event-brief">${html(brief)}</p>` : ''}
    ${pending ? '' : materialControls(run)}
    ${shop ? `<div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      <button data-shop-tab="buy" aria-pressed="${shopTab === 'buy'}">구매</button><button data-shop-tab="sell" aria-pressed="${shopTab === 'sell'}">판매</button></div>
      <span>휴대 탄약 <b>${stockSize(run.ownedAmmo)}발</b></span></div>` : ''}
    ${shop && shopTab === 'sell' ? saleList(run) : `<div class="offer-grid${shop && run.version === 6 ? ' shop-offers' : ''}">${currentOffers(run).map((o, index) => offerCard(run, o, index)).join('')}</div>`}
    ${pending && !pending.offers.length ? '<p>빈 상자입니다.</p>' : ''}
    <button class="leave-node" ${pending ? 'data-decline' : 'data-leave'}>${pending ? (pending.offers.length ? '보상 포기' : '떠나기') : shop ? '상점 떠나기' : run.phase === 'medical' && run.version === 6 ? '치료 없이 떠나기' : '건너뛰기'} →</button></section>`;
}

export function outcomeMessage(entry?: RunRecord) {
  if (entry?.unlock === 'helpedSurvivor') return '생존자에게 물품을 건넸습니다.';
  const result = entry?.outcome;
  if (!result) return '';
  const change = result.hpChange;
  const hp = change === 0 ? '체력 변화 없음' : change > 0 ? `체력 ${change} 회복` : `체력 ${-change} 감소`;
  if (result.kind === 'injector') return '의문의 주사기 사용 · ' + hp;
  const found = entry.item ? ATTACHMENT_DEFINITIONS[entry.item].name + ' 발견' : '부착물을 찾지 못했습니다.';
  return [found, result.injury ? '추가 부상' : '', change ? hp : ''].filter(Boolean).join(' · ');
}

export function summaryScreen(run: RunState) {
  const victory = run.phase === 'victory';
  const cause = run.log.find(entry => entry.type === 'fight' && entry.result?.hp === 0)?.result?.deathCause;
  const last = run.log.at(-1);
  const nonCombat = last?.outcome;
  const causeText = nonCombat ? (nonCombat.kind === 'injector' ? '의문의 주사기 · 체력 소진' : '건물 수색 중 부상 · 체력 소진') : cause && { contact: '근접 접촉 · 즉사', artillery: '포격체의 포격 · 체력 소진', shockwave: '성채수의 충격파 · 체력 소진' }[cause];
  const gear = Object.values(run.attachments).map(id => ATTACHMENT_DEFINITIONS[id].name);
  const rounds = Object.keys(run.ownedAmmo).filter(isRound).sort((a,b) => (run.ownedAmmo[b] ?? 0) - (run.ownedAmmo[a] ?? 0)).slice(0, 3);
  return `<section class="run-panel outcome ${victory ? 'extracted' : 'fallen'}"><span class="sector-label">작전 종료</span>
    <h1>${victory ? '탈출 성공' : '작전 중 사망'}</h1>
    ${!victory && causeText ? `<p class="death-cause">${causeText}</p>` : ''}
    ${!victory && nonCombat ? `<p>${html(outcomeMessage(last))}</p>` : ''}
    <div class="summary-stats"><div>활동 시간<b>${formatTime(run.activeMs)}</b></div>
      <div>조우 승리<b>${run.encounters}회</b></div><div>도달 지점<b>${run.depth} / ${run.route.length}</b></div></div>
    <p>P220 · ${rounds.map(r => ammo[r].name + ' ' + run.ownedAmmo[r] + '발').join(' · ') || '표준탄'}</p>
    ${gear.length ? `<p>${gear.join(' · ')}</p>` : ''}<button class="primary" data-new>새 작전 →</button></section>`;
}
