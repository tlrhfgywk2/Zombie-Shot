import { ATTACHMENT_DEFINITIONS, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { MONSTERS } from '../prototype/labArena';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ammoNotes } from '../prototype/CombatPlanner';
import { html } from '../prototype/labDom';
import { ammo, isRound } from '../prototype/rules';
import { currentNode, KIND_NAMES, offerPreview, routeChoices, RUN_TUNING, type RunState } from './campaign';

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
    <span>보급권 <b>${run.credits}장</b></span><span>진행 <b>${run.depth} / ${run.route.length}</b></span></div>`;
}

export function kit(run: RunState) {
  const stock = Object.keys(run.ownedAmmo).filter(isRound).filter(r => (run.ownedAmmo[r] ?? 0) > 0);
  const total = stock.reduce((n, r) => n + run.ownedAmmo[r]!, 0);
  return `<details class="run-kit"><summary>휴대 장비 <span>P220 · ${getMagazineCapacity(run.attachments)}칸</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약 <small>${total} / ${run.capacity}발</small></h3>
    <p>특수탄은 조우마다 보유량까지 보충됩니다.</p><ul><li>표준탄 <b>∞</b></li>
    ${stock.map(r => `<li>${ammo[r].name}<b>${run.ownedAmmo[r]}발</b></li>`).join('')}</ul></section>
    <section><h3>부착물</h3><ul>${ATTACHMENT_SLOT_ORDER.map(slot => {
      const item = run.attachments[slot];
      return `<li>${ATTACHMENT_SLOT_NAMES[slot]}<b title="${item ? html(ATTACHMENT_DEFINITIONS[item].summary) : ''}">${item ? ATTACHMENT_DEFINITIONS[item].name : '빈 슬롯'}</b></li>`;
    }).join('')}</ul></section></div></details>`;
}

export function routeScreen(run: RunState) {
  const choices = routeChoices(run);
  const scanReady = run.scoutCharges > 0 && choices.some(c => !c.known);
  return `<section class="run-panel"><div class="panel-heading"><div><span class="sector-label">이동 · ${run.depth + 1}번째 지점</span>
    <h1>${choices.length === 1 ? '마지막 검문선' : '갈림길'}</h1></div>
    <button data-scan="${html(choices[0]?.id ?? '')}" ${scanReady ? '' : 'disabled'}>야시경 <b>×${run.scoutCharges}</b></button></div>
    ${run.depth === 0 ? '<p class="context-line">미확인 통로는 진입해야 목적지가 드러납니다. 야시경 전지 하나로 양쪽의 위험을 살피거나, 지도 한 장으로 한쪽 목적지를 확인하세요.</p>' : ''}
    <div class="fork-grid">${choices.map((c, i) => {
      const mapped = c.mapped ? run.route[run.depth]?.find(n => n.id === c.id) : undefined;
      const roster = mapped?.stage?.enemies.map(e => MONSTERS[e.archetype].name);
      const reward = c.kind === 'danger' ? `부착물 선택 · 보급권 +${RUN_TUNING.dangerCredits}`
        : c.kind === 'normal' ? `특수탄 선택 · 보급권 +${RUN_TUNING.normalCredits}` : '';
      const clue = [...(mapped ? [KIND_NAMES[mapped.kind], ...new Set(roster)] : []), reward].filter(Boolean).join(' · ');
      return `<article class="fork-card" data-kind="${c.kind ?? 'unknown'}">
      <div class="fork-glyph" aria-hidden="true">${choices.length === 1 ? '↑' : i === 0 ? '↖' : '↗'}</div>
      <span class="sector-label">${choices.length === 1 ? '탈출로' : i === 0 ? '왼쪽 통로' : '오른쪽 통로'}</span>
      <h2>${html(c.name)}</h2>${clue ? `<p class="map-clue">${clue}</p>` : ''}<div class="fork-actions"><button class="primary" data-enter="${html(c.id)}">진입 <span>→</span></button>
      ${!c.mapped ? `<button data-map="${html(c.id)}" ${run.mapCharges ? '' : 'disabled'}>지도 ×${run.mapCharges}</button>` : ''}</div></article>`;
    }).join('')}</div>
  </section>`;
}

export function offersScreen(run: RunState) {
  const shop = run.phase === 'shop';
  const reward = run.phase === 'reward';
  const node = currentNode(run)!;
  return `<section class="run-panel"><div class="panel-heading"><div><span class="sector-label">${KIND_NAMES[node.kind]} · ${run.depth}번째 지점</span>
    <h1>${reward ? '전투 보급' : html(node.name)}</h1></div></div>
    ${reward ? '<p class="context-line">보급품 하나를 선택하세요. 획득한 특수탄은 이후 조우마다 보충됩니다.</p>' : ''}
    <div class="offer-grid">${run.offers.map((o, index) => {
      const p = offerPreview(run, o);
      const sold = run.purchased.includes(o.id);
      const symbol = { ammo: '탄약', attachment: '부착물', heal: '치료', credits: '보급권', capacity: '휴대 용량', map: '지도', scout: '전지' }[o.effect.kind];
      const r = o.effect.kind === 'ammo' ? o.effect.round : undefined;
      const extra = r ? [r === 'copy' ? '직전 탄 복제' : `기본 피해 ${ammo[r].base}`, `열 +${ammo[r].heat}`,
        ...(r === 'copy' || r === 'reinforced' ? [] : [ammoNotes[r]])].join(' · ') : '';
      const item = o.effect.kind === 'attachment' ? ATTACHMENT_DEFINITIONS[o.effect.item] : undefined;
      const label = item ? [ATTACHMENT_SLOT_NAMES[item.slot], item.rarity === 'common' ? '일반' : '고급'].join(' · ') : symbol;
      return `<article class="offer-card" data-offer-kind="${o.effect.kind}"><span class="sector-label">${label}</span>
      <h2>${html(o.name)}</h2>${extra ? `<p>${html(extra)}</p>` : ''}<p>${html(p.detail)}</p>
      <div class="offer-control">${p.discardOptions.length ? `<label>교환할 보유 탄약 1발<select data-discard="${index}">
        <option value="">탄종 선택</option>${p.discardOptions.map(r => `<option value="${r}">${ammo[r].name} −1발</option>`).join('')}</select></label>` : ''}
      <small>${html(p.cost)}</small><button class="primary" data-offer="${html(o.id)}" data-index="${index}" ${p.disabled || p.discardOptions.length ? 'disabled' : ''}>
      ${sold ? '구매 완료' : shop ? '구매' : '선택'} <span>→</span></button></div></article>`;
    }).join('')}</div><button class="leave-node" data-leave>${shop ? '보급소 떠나기' : '건너뛰기'} →</button></section>`;
}

export function summaryScreen(run: RunState) {
  const victory = run.phase === 'victory';
  const gear = Object.values(run.attachments).map(id => ATTACHMENT_DEFINITIONS[id].name);
  const rounds = Object.keys(run.ownedAmmo).filter(isRound).sort((a,b) => (run.ownedAmmo[b] ?? 0) - (run.ownedAmmo[a] ?? 0)).slice(0, 3);
  return `<section class="run-panel outcome ${victory ? 'extracted' : 'fallen'}"><span class="sector-label">작전 종료</span>
    <h1>${victory ? '탈출 성공' : '작전 중 사망'}</h1>
    <div class="summary-stats"><div>활동 시간<b>${formatTime(run.activeMs)}</b></div>
      <div>조우 승리<b>${run.encounters}회</b></div><div>도달 지점<b>${run.depth} / ${run.route.length}</b></div></div>
    <p>P220 · ${rounds.map(r => ammo[r].name + ' ' + run.ownedAmmo[r] + '발').join(' · ') || '표준탄'}</p>
    ${gear.length ? `<p>${gear.join(' · ')}</p>` : ''}<button class="primary" data-new>새 작전 →</button></section>`;
}
