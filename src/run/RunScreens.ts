import { ATTACHMENT_ORDER, ATTACHMENT_DEFINITIONS, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { initialEnemies, enemyIntent } from '../prototype/labMonsters';
import { eligibleRunAttachment, fixedOffers } from './economy';
import type { RunNode } from './content';
import { MONSTERS, distanceLabel, arenaNeighbors } from '../prototype/labArena';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ammoStock, ammoStats } from '../prototype/AmmoStats';
import { html } from '../prototype/labDom';
import { ammo, isRound } from '../prototype/rules';
import { ammoRemovalPreview, canManageAttachments, mapWindow, kindKnown, currentNode, KIND_NAMES, offerPreview, routeChoices, RUN_TUNING, stockSize, type RunState } from './campaign';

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

export function kit(run: RunState) {
  const stock = carriedRounds(run);
  const total = stockSize(run.ownedAmmo);
  return `<details class="run-kit" data-inventory-revision="${run.revision}"><summary>휴대 장비 <span>P220 · ${getMagazineCapacity(run.attachments)}칸</span><span>탄약 ${total}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${ammo.standard.name}${ammoStats('standard')}</span>${ammoStock(Infinity)}</li>
    ${stock.map(r => `<li data-ammo-info><span class="kit-ammo">${ammo[r].name}${ammoStats(r)}</span><span class="kit-quantity">${ammoStock(run.ownedAmmo[r] ?? 0, { unit: '발' })}
      ${ammoRemovalPreview(run, 'discard', r, 1).valid ? `<button data-open-discard="${r}" aria-label="${ammo[r].name} 폐기">폐기</button>` : ''}</span></li>`).join('')}</ul></section>
    <section><h3>부착물</h3><ul>${ATTACHMENT_SLOT_ORDER.map(slot => {
      const item = run.attachments[slot];
      return `<li>${ATTACHMENT_SLOT_NAMES[slot]}<b title="${item ? html(ATTACHMENT_DEFINITIONS[item].summary) : ''}">${item ? ATTACHMENT_DEFINITIONS[item].name : '빈 슬롯'}</b></li>`;
    }).join('')}</ul></section></div></details>
    <button data-manage ${canManageAttachments(run.phase) ? '' : 'disabled'}>부착물 관리</button>`;
}

function reconnaissance(node: RunNode, run: RunState) {
  if (node.stage) {
    const radius = node.stage.arena.neighborRadius;
    const enemies = initialEnemies(node.stage.enemies, true).filter(e => e.hp > 0);
    return enemies.map(e => {
      const adjacent = arenaNeighbors(enemies, e, radius).map(n => n.order + '번');
      return `<li><b>${e.order} · ${MONSTERS[e.archetype].name}</b><span>체력 ${e.hp}/${e.maxHp} · ${distanceLabel(e.position)}</span>
        <span>${enemyIntent(e)}${adjacent.length ? ' · 인접 ' + adjacent.join('·') : ''}</span></li>`;
    }).join('');
  }
  const rows = fixedOffers(node).map(o => `<li${o.effect.kind === 'ammo' ? ' data-ammo-info' : ''}><b>${html(o.name)} · ${offerPreview(run, o).cost}</b>${o.effect.kind === 'ammo' ? ammoStats(o.effect.round) : `<span>${html(o.detail)}</span>`}</li>`);
  if (node.kind === 'shop' && ATTACHMENT_ORDER.some(id => eligibleRunAttachment(run, id))) {
    rows.push(`<li>호환 부착물 · 보급권 ${RUN_TUNING.prices.attachment}장</li>`);
  }
  return rows.join('');
}

export function routeScreen(run: RunState) {
  const choices = routeChoices(run);
  // Earlier battery cards also printed the generic reward for a revealed combat kind.
  const legacyScan = run.log.slice(0, run.legacyRecords).some(r => r.type === 'scout' && r.depth === run.depth);
  const rows = mapWindow(run);
  const hidden = rows.flat().filter(node => !kindKnown(run, node)).length;
  return `<section class="run-panel" data-inventory-revision="${run.revision}"><div class="panel-heading"><div><span class="sector-label">이동 · ${run.depth + 1}번째 지점</span>
    <h1>${choices.length === 1 ? '마지막 검문선' : '갈림길'}</h1></div>
    <button data-map="${html(choices[0]!.id)}" ${hidden && run.mapCharges ? '' : 'disabled'}>찢어진 지도 ×${run.mapCharges}<small>${run.depth + 1}–${run.depth + rows.length}지점 · 미확인 ${hidden}곳</small></button></div>
    ${rows.some(row => row.some(n => kindKnown(run, n))) ? `<ol class="map-window">${rows.map((row, i) =>
      `<li><b>${run.depth + i + 1}지점 · ${['현재', '다음', '그다음'][i]}</b> ${row.map(n => kindKnown(run, n) ? KIND_NAMES[n.kind] : '미확인').join(' / ')}</li>`).join('')}</ol>` : ''}
    <div class="fork-grid">${choices.map((c, i) => {
      const mapped = c.mapped ? run.route[run.depth]?.find(n => n.id === c.id) : undefined;
      const roster = mapped?.stage?.enemies.map(e => MONSTERS[e.archetype].name);
      const reward = c.kind === 'danger' ? `부착물 선택 · 보급권 +${RUN_TUNING.dangerCredits}`
        : c.kind === 'normal' ? `특수탄 선택 · 보급권 +${RUN_TUNING.normalCredits}` : '';
      const clue = [...(mapped ? [KIND_NAMES[mapped.kind], ...new Set(roster)] : []), mapped || legacyScan ? reward : ''].filter(Boolean).join(' · ');
      return `<article class="fork-card" data-kind="${c.kind ?? 'unknown'}">
      <div class="fork-glyph" aria-hidden="true">${choices.length === 1 ? '↑' : i === 0 ? '↖' : '↗'}</div>
      <span class="sector-label">${choices.length === 1 ? '탈출로' : i === 0 ? '왼쪽 통로' : '오른쪽 통로'}</span>
      <h2>${html(c.name)}</h2>${clue ? `<p class="map-clue">${clue}</p>` : ''}<div class="fork-actions"><button class="primary" data-enter="${html(c.id)}">진입 <span>→</span></button>
      ${!c.inspected ? `<button data-scan="${html(c.id)}" ${run.scoutCharges ? '' : 'disabled'}>야시경 정찰 ×${run.scoutCharges}</button>` : ''}
      </div>${c.inspected ? `<details class="recon" ${run.log.at(-1)?.type === 'scout' && run.log.at(-1)?.nodeId === c.id ? 'open' : ''}><summary>정찰 정보 · ${KIND_NAMES[c.kind!]}</summary><ul>${reconnaissance(run.route[run.depth]![i]!, run)}</ul></details>` : ''}</article>`;
    }).join('')}</div>
  </section>`;
}

function saleList(run: RunState) {
  const stock = carriedRounds(run);
  if (!stock.length) return '<p class="sale-empty">판매할 특수탄이 없습니다.</p>';
  return `<ul class="sale-list">${stock.map(r => {
    const p = ammoRemovalPreview(run, 'sell', r, 1);
    return `<li data-ammo-info><div><strong>${ammo[r].name}</strong>${ammoStats(r)}<span class="sale-terms">${ammoStock(p.owned, { unit: '발' })} · 보급권 ${p.unitPrice}장/발</span></div>
      <button data-open-sell="${r}" aria-label="${ammo[r].name} 판매">판매</button></li>`;
  }).join('')}</ul>`;
}

export function offersScreen(run: RunState, shopTab: 'buy' | 'sell' = 'buy') {
  const shop = run.phase === 'shop';
  const reward = run.phase === 'reward';
  const node = currentNode(run)!;
  return `<section class="run-panel" data-inventory-revision="${run.revision}"><div class="panel-heading"><div><span class="sector-label">${KIND_NAMES[node.kind]} · ${run.depth}번째 지점</span>
    <h1>${reward ? '전투 보급' : html(node.name)}</h1></div></div>
    ${shop ? `<div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      <button data-shop-tab="buy" aria-pressed="${shopTab === 'buy'}">구매</button>
      <button data-shop-tab="sell" aria-pressed="${shopTab === 'sell'}">판매</button></div>
      <span>휴대 탄약 <b>${stockSize(run.ownedAmmo)}발</b></span></div>` : ''}
    ${shop && shopTab === 'sell' ? saleList(run) : `
    <div class="offer-grid">${run.offers.map((o, index) => {
      const p = offerPreview(run, o);
      const sold = run.purchased.includes(o.id);
      const symbol = { ammo: '탄약', attachment: '부착물', heal: '치료', credits: '보급권', capacity: '휴대 용량', map: '지도', scout: '전지' }[o.effect.kind];
      const r = o.effect.kind === 'ammo' ? o.effect.round : undefined;
      const item = o.effect.kind === 'attachment' ? ATTACHMENT_DEFINITIONS[o.effect.item] : undefined;
      const label = item ? [ATTACHMENT_SLOT_NAMES[item.slot], item.rarity === 'common' ? '일반' : '고급'].join(' · ') : symbol;
      return `<article class="offer-card" data-offer-kind="${o.effect.kind}"${r ? ' data-ammo-info' : ''}>
      ${r ? `<div class="ammo-offer-head"><h2>${html(o.name)}</h2>${ammoStock(run.ownedAmmo[r] ?? 0)}</div>${ammoStats(r)}`
        : `<span class="sector-label">${label}</span><h2>${html(o.name)}</h2><p>${html(p.detail)}</p>`}
      <div class="offer-control">${p.discardOptions.length ? `<label>교환할 보유 탄약 1발<select data-discard="${index}">
        <option value="">탄종 선택</option>${p.discardOptions.map(r => `<option value="${r}">${ammo[r].name} −1발</option>`).join('')}</select></label>` : ''}
      <small>${html(p.cost)}</small><button class="primary" data-offer="${html(o.id)}" data-index="${index}" ${p.disabled || p.discardOptions.length ? 'disabled' : ''}>
      ${sold ? '구매 완료' : shop ? '구매' : '선택'} <span>→</span></button></div></article>`;
    }).join('')}</div>`}<button class="leave-node" data-leave>${shop ? '보급소 떠나기' : '건너뛰기'} →</button></section>`;
}

export function summaryScreen(run: RunState) {
  const victory = run.phase === 'victory';
  const cause = run.log.find(entry => entry.type === 'fight' && entry.result?.hp === 0)?.result?.deathCause;
  const causeText = cause && { contact: '근접 접촉 · 즉사', artillery: '포격체의 포격 · 체력 소진', shockwave: '성채수의 충격파 · 체력 소진' }[cause];
  const gear = Object.values(run.attachments).map(id => ATTACHMENT_DEFINITIONS[id].name);
  const rounds = Object.keys(run.ownedAmmo).filter(isRound).sort((a,b) => (run.ownedAmmo[b] ?? 0) - (run.ownedAmmo[a] ?? 0)).slice(0, 3);
  return `<section class="run-panel outcome ${victory ? 'extracted' : 'fallen'}"><span class="sector-label">작전 종료</span>
    <h1>${victory ? '탈출 성공' : '작전 중 사망'}</h1>
    ${!victory && causeText ? `<p class="death-cause">${causeText}</p>` : ''}
    <div class="summary-stats"><div>활동 시간<b>${formatTime(run.activeMs)}</b></div>
      <div>조우 승리<b>${run.encounters}회</b></div><div>도달 지점<b>${run.depth} / ${run.route.length}</b></div></div>
    <p>P220 · ${rounds.map(r => ammo[r].name + ' ' + run.ownedAmmo[r] + '발').join(' · ') || '표준탄'}</p>
    ${gear.length ? `<p>${gear.join(' · ')}</p>` : ''}<button class="primary" data-new>새 작전 →</button></section>`;
}
