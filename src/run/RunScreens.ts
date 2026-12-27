import { D, D_DEPTH, dLabel } from './dPlan';
import { nextBrief } from './dBrief';
import { mutationPanel, nextMutation, rosterLine } from './FloorMutations';
import { ELEVEN, FINAL_DEPTH } from './eleven';
import { encounterLabel, entryBrief } from './FloorScreens';
import { PERKS, modBadge } from '../prototype/tactics';
import { strikes } from '../prototype/finalBoss';
import { SIX_VERSION, SIX, SIX_DEPTH, operationAt } from './operation';
import { isD, isSix, isFiniteRun, isEleven, isFour } from './campaign';
import { HAND_SIZE, PREVIOUS_STANDARDS, OPENING_DRAW_BONUS } from '../prototype/ammoDeck';
import { AttachmentEffects } from '../prototype/attachmentEffects';
import { upgradePanel } from './RunUpgrade';
import { MUTATIONS } from '../prototype/mutations';
import { equipmentName, resolvedAttachment, KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS, ATTACHMENT_RARITY_NAMES, ATTACHMENT_SLOT_NAMES, ATTACHMENT_SLOT_ORDER } from '../data/attachmentDefinitions';
import { MONSTERS } from '../prototype/labArena';
import { THROWABLES } from '../prototype/throwables';
import { dVersion } from './dPlan';
import { elevenVersion, usesTileBlast, mutationOrder, floorSize, RUN_VERSION, positionAt, floorAt, positionLabel, branchLabel, RUN_TUNING, type AmmoMode } from './content';
import { combatCredits, paidRemoval, ammoOptions, isCurrentOffer, rerollCost, type RunOffer } from './economy';
import { combatIcon } from '../prototype/CombatIcons';
import { combatStats, damageReport } from './CombatResults';
import { stockSize, supportsAttachment } from './inventory';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { ammoStock, ammoStats } from '../prototype/AmmoStats';
import { html } from '../prototype/labDom';
import { knownAmmo as ammo, isRoundForEra } from '../prototype/rules';
import { firstAidPreview, hasRecovery, isFloorRun, hasCapacityGrowth, capacityExpansionPreview, runEra, encounterBalance, combatLoadout, ammoRemovalPreview, canManageAttachments, currentEncounter, mutationLimit, offerPreview, type RunState } from './campaign';
import type { RunRecord } from './save';

export const formatTime = (ms: number) => `${Math.floor(ms / 60000)}분 ${Math.floor(ms / 1000) % 60}초`;

function hudEncounter(run: RunState) {
  if (isD(run)) return '';
  if (run.phase === 'route') return '경로';
  if (!isFloorRun(run)) return '조우';
  const { branch, kind } = currentEncounter(run);
  return branch ? positionAt(run.depth, run.version) + '-' + branch : encounterLabel[kind].split(' ')[0];
}

export const progressLabel = (run: RunState) => isD(run) ? dLabel(run.depth) : isSix(run) && floorAt(run.depth, run.version) === 6
  ? '6층 · ' + (currentEncounter(run)?.finalBoss === 'origin' ? '최종 목표' : currentEncounter(run)?.stage.name)
  : isFloorRun(run)
  ? `${floorAt(run.depth, run.version)}${isEleven(run) ? '/11' : isSix(run) ? '/6' : ''}층 · ${positionAt(run.depth, run.version)}/${floorSize(run.version, run.depth)}` : `${run.depth} / ${run.schedule.length}`;
const location = (run: RunState) => isFloorRun(run) ? branchLabel(run.depth, run.version, currentEncounter(run)?.branch) : run.depth + '번째 조우';
const floorClear = (run: RunState) => !isD(run) && isFloorRun(run) && !currentEncounter(run).finalBoss && currentEncounter(run).kind === 'boss' && run.hp > 0;

const modeLabel = (mode: AmmoMode) => mode === 'deck' ? `${HAND_SIZE}발 뽑기` : '기존 재고 방식';

export function titleScreen(save: RunState | null, best = 0, mode: AmmoMode = 'deck', otherSave = false, version = save?.version ?? RUN_VERSION) {
  const d = mode === 'deck' && dVersion(version);
  const six = mode === 'deck' && version === SIX_VERSION;
  const eleven = mode === 'deck' && elevenVersion(version);
  return `<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">${d ? '동굴 심부 탐사' : six ? '6층 작전' : eleven ? '11층 작전' : '무한 작전'} · P220 · ${modeLabel(mode)}</span>
      <h1>동굴<br><em>돌파</em></h1>
      <p>${d ? '동굴을 따라 진원지로 내려가 감염원을 제거하세요.' : six ? '5층의 수문을 돌파하고 동굴 깊은 곳의 감염원을 제거하세요.' : eleven ? '층마다 돌연변이가 하나씩 늘어납니다. 11층 성채수를 쓰러뜨리고 살아남으세요.' : '층마다 성채수를 쓰러뜨리고 더 깊이 내려가세요.'}</p>
      ${best && (!d || best < D_DEPTH || save?.depth === D_DEPTH) ? `<p class="sector-label">최고 도달 ${positionLabel(best, mode === 'deck' ? version : undefined)}</p>` : ''}
      <div class="cover-actions">${save ? `<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${progressLabel(save)} · 체력 ${save.hp}/${save.maxHp}${save.phase === 'combat' ? save.version >= 27 ? ' · 전투 계획부터 재개' : save.inFlight ? ' · 다음 턴부터 재개' : ' · 조우 진입부터 재개' : ''}</small>` : ''}
        <button class="${save ? '' : 'primary'}" data-new>새 작전${d ? ' · 심부 탐사' : six ? ' · 6층 돌파' : eleven ? ' · 11층 돌파' : ''} <span>↗</span></button>
        ${otherSave ? `<button data-resume-other>${mode === 'deck' ? '기존 재고 방식' : `${HAND_SIZE}발 뽑기`} 이어하기 <span>→</span></button>` : ''}
        <div class="guide-buttons"><button data-guide="ammo">탄약</button><button data-guide="gear">부착물</button></div>
      </div>
    </div></section>`;
}

function historyLabel(record: RunRecord) {
  if (!('clearedDepth' in record)) return record.floor + '층 도달';
  const depth = record.clearedDepth;
  if (record.generation === D) return depth === D_DEPTH ? '작전 성공' : depth + '전 완료';
  if (record.generation === SIX) return depth === SIX_DEPTH ? '작전 성공 · 22전' : depth + '전 완료';
  if (record.generation === ELEVEN) return depth === FINAL_DEPTH ? '작전 성공 · 44전' : depth + '전 완료';
  const progress = depth ? positionLabel(depth, record.version) : '1-0';
  return record.version === 20 ? '무한 · ' + progress : progress;
}

export function newOperationScreen(replacing: boolean, seed: string, history: readonly RunRecord[], mode: AmmoMode = 'deck') {
  return `<section class="operation-cover operation-setup">
    <div class="cover-art"></div>
    <div class="cover-brief">
      <span class="sector-label">${modeLabel(mode)}</span><h2>새 작전</h2>
      <form class="operation-form" data-operation-form>
        ${replacing ? '<p>현재 작전은 종료되고 이전 작전 목록에 기록됩니다.</p>' : ''}
        <label for="operation-seed">시드</label>
        <input id="operation-seed" name="seed" type="text" maxlength="96" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="공란이면 자동 생성" value="${html(seed)}">
        <div class="operation-form-actions"><button class="primary" type="submit" data-confirm-new>새 작전 시작</button><button type="button" data-cancel-new>취소</button></div>
      </form>
      <section class="operation-history" aria-label="이전 작전">
        <h3>이전 작전</h3>
        ${history.length ? `<div class="operation-history-heading"><span>최근순</span><span>시드</span><span>최종 클리어</span></div>
          <ol>${history.map((record, index) => `<li><button type="button" data-use-seed="${html(record.seed)}" title="이 시드 사용"><span class="history-order">${index + 1}</span><span>${html(record.seed)}</span><strong>${historyLabel(record)}</strong></button></li>`).join('')}</ol>` : '<p>기록된 작전이 없습니다.</p>'}
      </section>
    </div></section>`;
}

export function statusStrip(run: RunState) {
  return `<div class="operation-status"><span class="player-health">체력 <b><strong data-hp>${run.hp}</strong> / ${run.maxHp}</b><meter data-hp-bar min="0" max="${run.maxHp}" value="${run.hp}" aria-label="남은 체력"></meter></span>
    <span>보급권 <b data-credits>${run.credits}장</b></span><span class="floor-hud"><b>${progressLabel(run)}</b> ${hudEncounter(run)}</span></div>`;
}


function creditText({ baseVictoryCredits, mutationBonus, dangerBonus, totalCredits }: ReturnType<typeof combatCredits>) {
  return `${totalCredits}장 · 기본 ${baseVictoryCredits} + 변이 ${mutationBonus}` + (dangerBonus === undefined ? '' : ` + 위험 ${dangerBonus}`);
}

export function entryCredits(run: RunState, count: number) {
  const encounter = currentEncounter(run);
  const appliedMutationIds = mutationOrder(run.seed, encounter).slice(0, count);
  return creditText(combatCredits({ ...encounter, appliedMutationIds }, true, hasRecovery(run)));
}

export function entryScreen(run: RunState) {
  const { stage, kind, id } = currentEncounter(run);
  const limit = mutationLimit(run);
  const options = Array.from({ length: limit + 1 }, (_, i) => `<option value="${i}">${i}개</option>`).join('');
  return `<div class="lab-columns entry-screen" data-inventory-revision="${run.revision}">
    <section class="lab-field"><div class="field-head"><h2>${html(stage.name)}</h2><strong>${encounterLabel[kind]}</strong></div>
      <div class="run-scene-dock"></div>
      <div class="entry-roster">${stage.enemies.map(e => isFiniteRun(run) ? `<span>${rosterLine(run, e)}</span>` : e.grid
        ? `<span>${MONSTERS[e.archetype].name} <b class="tile-distance">거리 ${e.grid.tile}칸</b></span>` : MONSTERS[e.archetype].name).join(isFiniteRun(run) ? '' : ' · ')}</div>
    </section>
    <section class="run-panel entry-controls">
      ${isFour(run) ? entryBrief(run) : `${isFloorRun(run) ? `<div class="floor-route" aria-label="${floorAt(run.depth, run.version)}층 경로">${run.schedule.map((step, i) =>
        `<span data-kind="${step.kind}" aria-current="${i + 1 === positionAt(run.depth, run.version) ? 'step' : 'false'}" title="${encounterLabel[step.kind]}">${i + 1}</span>`).join('')}</div>` : ''}
      <span class="sector-label">${combatIcon('mutation')} 변이 촉진제 ${run.catalysts}개</span>
      <label>변이 수 <select data-count ${!limit ? 'disabled' : ''}>${options}</select> / 최대 ${limit}개</label>
      <p>${limit ? '진입하면 변이가 공개되고 고정됩니다.' : '상점에서 촉진제를 사면 변이를 선택할 수 있습니다.'}</p>
      <div class="entry-credits">${combatIcon('credits')} 승리 보급권 <b><output data-bonus>${entryCredits(run, 0)}</output></b>
        ${kind === 'danger' && hasRecovery(run) ? '<span>체력 +1 (최대 체력까지)</span>' : ''}</div>`}
      <button class="primary" data-enter="${id}">전투 진입 →</button>
    </section></div>`;
}

const deckCount = (run: RunState) => run.ammoMode ? `전체 ${(run.standardCount ?? PREVIOUS_STANDARDS) + stockSize(run.ownedAmmo)}발 · ` : '';
const capacityCount = (run: RunState) => `${stockSize(run.ownedAmmo)}${isFour(run) ? '' : '/' + run.capacity}발`;
const carriedRounds = (run: RunState) => Object.keys(run.ownedAmmo).filter(r => isRoundForEra(r, runEra(run))).filter(r => r !== 'standard' && (run.ownedAmmo[r] ?? 0) > 0);

export function kit(run: RunState) {
  const effects = new AttachmentEffects(combatLoadout(run), runEra(run));
  const stock = carriedRounds(run);
  const size = (turn: number) => getMagazineCapacity(run.attachments, undefined, 'p220', runEra(run), turn);
  const displaySize = run.phase !== 'combat' && size(0) !== size(1) ? size(0) + '→' + size(1) : size(0);
  return `<details class="run-kit" data-inventory-revision="${run.revision}"><summary>휴대 장비 <span>P220 · <span data-mag-capacity>${displaySize}</span>칸</span><span>${deckCount(run)}특수탄 ${capacityCount(run)}</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약 <span>${capacityCount(run)}</span></h3>
    <ul><li data-ammo-info><span class="kit-ammo">${ammo.standard.name}${ammoStats('standard', false, effects, { physical: isFour(run), standardCount: run.standardCount })}</span>${run.ammoMode ? ammoStock(run.standardCount ?? PREVIOUS_STANDARDS, { unit: '발' }) : ammoStock(Infinity)}</li>
    ${stock.map(r => `<li data-ammo-info><span class="kit-ammo">${ammo[r].name}${ammoStats(r, false, effects, { deckMode: !!run.ammoMode, ...encounterBalance(run), tileBlast: usesTileBlast(run.version) })}</span><span class="kit-quantity">${ammoStock(run.ownedAmmo[r] ?? 0, { unit: '발' })}
      ${ammoRemovalPreview(run, 'discard', r, 1, runEra(run)).valid ? `<button data-open-discard="${r}" aria-label="${ammo[r].name} 폐기">폐기</button>` : ''}</span></li>`).join('')}</ul></section>
    <section>${isFour(run) ? `${run.perks?.length ? '<h3>전술 특성</h3>' : ''}
      ${run.perks?.map(p => `<details><summary>${PERKS[p].name}${run.version >= 27 && p === 'reserve' ? ' · ▤ 손패 보존' : ''}</summary>${PERKS[p].detail}</details>`).join('')}
      ${run.copies?.filter(c => c.mod).map(c => `<p>${ammo[c.round].name} #${c.id + 1} ${modBadge(c.mod)}</p>`).join('')}`
      : `<h3>변이 촉진제 ${run.catalysts}개</h3>`}<h3>부착물</h3><ul>${ATTACHMENT_SLOT_ORDER.map(slot => {
      const item = run.attachments[slot];
      return `<li>${ATTACHMENT_SLOT_NAMES[slot]}<b title="${item ? html(resolvedAttachment(item, run.attachmentLevels, runEra(run), !!run.distanceRule)!.summary) : ''}">${item ? equipmentName(item, run.attachmentLevels, runEra(run)) : '빈 슬롯'}</b></li>`;
    }).join('')}</ul></section></div></details>
    <button data-manage ${isFour(run) || canManageAttachments(run.phase) ? '' : 'disabled'}>부착물 관리</button>`;
}

function removalList(run: RunState) {
  const effects = new AttachmentEffects(combatLoadout(run), runEra(run));
  if (run.copies) {
    const p = ammoRemovalPreview(run, 'remove', 'standard', 1, runEra(run));
    const standards = run.copies.filter(c => c.round === 'standard');
    const n = standards.length;
    const threshold = n && run.ownedAttachments.includes('standardBarrel')
      ? ` · 제식 총열 +${Math.floor(n / 3)} · ${Math.floor(n / 3) * 3}발 미만이면 감소` : '';
    return `<p>표준탄 1발 · 보급권 ${p.cost}장 ${p.reason}${n >= 3 ? threshold : ''}</p>
      <div class="copy-picker">${standards.map(c => `<button data-open-remove="standard" data-physical="${c.id}" ${ammoRemovalPreview(run, 'remove', 'standard', 1, runEra(run), c.id).valid ? '' : 'disabled'}>
        <b>표준탄 #${c.id + 1}</b>${modBadge(c.mod)}</button>`).join('')}</div>`;
  }
  const rounds = ['standard' as const, ...carriedRounds(run)];
  return `<ul class="sale-list removal-list">${rounds.map(round => {
    const p = ammoRemovalPreview(run, 'remove', round, 1, runEra(run));
    const label = (round === 'standard' ? '표준탄' : '특수탄') + ' 1발 제거';
    return `<li data-family="${ammo[round].family}">
      <div><strong>${ammo[round].name}</strong>${ammoStock(p.owned, { unit: '발' })}</div>
      ${ammoStats(round, false, effects, { deckMode: true, ...encounterBalance(run) })}
      <div class="sale-terms">비용 · 보급권 ${p.cost}장${p.reason ? `<span>${p.reason}</span>` : ''}</div>
      <button data-open-remove="${round}" aria-label="${round === 'standard' ? '' : ammo[round].name + ' · '}${label}" ${p.valid ? '' : 'disabled'}>${label}</button></li>`;
  }).join('')}</ul>`;
}

function saleList(run: RunState) {
  const effects = new AttachmentEffects(combatLoadout(run), runEra(run));
  const stock = carriedRounds(run);
  if (!stock.length) return '<p class="sale-empty">판매할 특수탄이 없습니다.</p>';
  return `<ul class="sale-list">${stock.map(r => {
    const p = ammoRemovalPreview(run, 'sell', r, 1, runEra(run));
    return `<li data-ammo-info><div><strong>${ammo[r].name}</strong>${ammoStats(r, false, effects, { deckMode: !!run.ammoMode, ...encounterBalance(run), tileBlast: usesTileBlast(run.version) })}<span class="sale-terms">${ammoStock(p.owned, { unit: '발' })} · 보급권 ${p.unitPrice}장/발</span></div>
      <button data-open-sell="${r}" aria-label="${ammo[r].name} 판매">판매</button></li>`;
  }).join('')}</ul>`;
}

function offerCard(run: RunState, o: RunOffer) {
  const era = runEra(run);
  const p = offerPreview(run, o, era);
  const effect = o.effect;
  const bought = run.version >= 27 && effect.kind === 'attachment' && run.purchased.includes(o.id);
  const item = effect.kind === 'attachment' ? resolvedAttachment(effect.item, bought ? run.attachmentLevels : undefined, era, !!run.distanceRule) : undefined;
  const current = item && run.attachments[item.slot];
  const name = bought && item ? equipmentName(item.id, run.attachmentLevels, era) : o.name;
  const detail = bought && item ? item.summary + (current === item.id ? ' · 장착 중' : ' · 보관')
    + (supportsAttachment(run.ownedAmmo, item.id, era, run) ? '' : ' · 현재 덱에 발동 조건 없음') : p.detail;
  const comparison = run.version === 28 && !bought && current
    ? `<small>장착 중 · ${html(equipmentName(current, run.attachmentLevels, era))}</small>` : '';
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
      ${ammoStats(r, false, new AttachmentEffects(combatLoadout(run), runEra(run)), { deckMode: !!run.ammoMode, ...encounterBalance(run), tileBlast: usesTileBlast(run.version) })}<small>${run.ammoMode
        ? (done || run.purchased.includes(o.id) ? '덱에 추가 완료' : `덱에 ${effect.amount}발 추가`) : duplicate
        ? `조우당 보유량 ${owned}발${done ? '' : ` → ${owned + 1}발`}` : reward ? '' : `조우당 보유량 +${effect.amount}발`}</small>`
      : `${item ? `<span class="sector-label">${ATTACHMENT_SLOT_NAMES[item.slot]} · ${ATTACHMENT_RARITY_NAMES[item.rarity]}</span>` : effect.kind === 'catalyst'
        ? `<span class="sector-label">${combatIcon('mutation')} 방문당 1개 · 보유 ${run.catalysts}개</span>` : ''}
        <h2>${html(name)}</h2>${comparison}<p>${html(detail)}${!run.distanceRule && run.ammoMode && effect.kind === 'attachment' && effect.item === 'openingExtendedMagazine' ? ` · 첫 턴 뽑기 +${OPENING_DRAW_BONUS}발` : ''}</p>`}
    ${effect.kind === 'unavailable' ? '' : `<div class="offer-control">
      ${exchanging ? `<label>보유 한도 초과 · ${run.ammoMode ? '덱에서 제거할' : '폐기할'} 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${p.discardOptions.map(r => `<option value="${r}">${ammo[r].name} (${run.ownedAmmo[r]}발) −1발</option>`).join('')}</select></label>
        <button data-cancel-exchange>취소</button>` : ''}
      <small>${reward ? '무료 · 1발' : `보급권 ${o.price}장`}</small>
      <button class="primary" data-offer="${html(o.id)}" aria-label="${html(name)} ${label}" ${blocked || exchanging ? 'disabled' : ''}>${label}</button></div>`}</article>`;
}

function encounterFight(run: RunState) {
  const encounter = currentEncounter(run);
  const fight = run.log.find(a => a.type === 'fight' && a.encounterId === encounter.id);
  return fight?.type === 'fight' ? fight : undefined;
}

function settlementCredits(run: RunState) {
  const fight = encounterFight(run);
  if (!fight) return '';
  const { baseVictoryCredits, mutationBonus, dangerBonus, totalCredits } = fight.settlement;
  const row = (label: string, credits: number) => `<div><dt>${label}</dt><dd>+${credits}</dd></div>`;
  return `<dl class="settlement-credits">
    ${fight.result.healing === undefined ? '' : `<div><dt>체력 +${fight.result.healing}</dt><dd>${fight.result.hp}/${run.maxHp}</dd></div>`}
    ${row(encounterLabel[fight.kind] + ' 승리', baseVictoryCredits)}
    ${isFour(run) ? '' : row('변이 ' + mutationBonus + '개', mutationBonus)}
    ${dangerBonus === undefined ? '' : row('위험 변이 추가', dangerBonus)}
    <div class="settlement-total"><dt>합계</dt><dd>${combatIcon('credits')}+${totalCredits}</dd></div>
  </dl>`;
}

export function settlementScreen(run: RunState) {
  const rewards = ammoOptions(run, runEra(run));
  if (rewards.length) return `<section class="run-panel reward-panel" data-inventory-revision="${run.revision}">
    <div class="reward-heading"><div><span class="sector-label">${location(run)}${isD(run) ? '' : ' · ' + html(currentEncounter(run).stage.name)}</span>
      <h1>교전 보상</h1></div>${settlementCredits(run)}</div>
    <div class="panel-heading"><strong>탄약 선택 · 1종</strong><span>${deckCount(run)}특수탄 ${capacityCount(run)}</span></div>
    <div class="offer-grid">${rewards.map(o => offerCard(run, o)).join('')}</div>
    <div class="trade-navigation"><button data-advance ${run.pending ? 'disabled' : ''}>건너뛰기 →</button></div>
  </section>`;
  // 개편 전에 이미 정산한 조우
  return `<section class="run-panel settlement-panel" data-inventory-revision="${run.revision}">
    <span class="sector-label">${location(run)}${isD(run) ? '' : ' · ' + html(currentEncounter(run).stage.name)}</span>
    <h1>보급권 정산</h1>${settlementCredits(run)}
    <button data-advance class="primary">상점으로 →</button>
  </section>`;
}

export type ShopTab = 'buy' | 'sell' | 'remove' | 'duplicate' | 'upgrade';

function duplicationUsed(run: RunState) {
  return (run.progression?.duplications ?? 0) >= RUN_TUNING.duplicationsPerShop;
}

function duplicationPanel(run: RunState, selection?: string) {
  const options = ammoOptions(run, runEra(run));
  const done = duplicationUsed(run);
  const selected = done ? options.find(o => run.log.some(a => a.type === 'duplicate' && a.offerId === o.id))
    : options.find(o => o.id === (run.pending?.offerId ?? selection)) ?? options[0];
  return `<div class="duplication-panel">
    <div><span class="sector-label">탄약 복제 · 방문당 ${RUN_TUNING.duplicationsPerShop}회</span>
      <p>복제 비용 ${combatIcon('credits')} 보급권 ${RUN_TUNING.prices.duplication}장 · 남은 공간 ${run.capacity! - stockSize(run.ownedAmmo)}발</p>
      ${done ? '<strong role="status">이번 상점에서 복제 완료</strong>' : ''}
      ${selected ? `<label>${done ? '복제한 탄약' : '복제할 탄약 선택'}<select data-duplicate-choice ${run.pending || done ? 'disabled' : ''}>
        ${options.map(o => o.effect.kind === 'ammo' ? `<option value="${o.id}" ${o === selected ? 'selected' : ''}>${o.name} · ${run.ownedAmmo[o.effect.round]}발</option>` : '').join('')}
      </select></label>` : done ? '' : '<p>복제할 특수탄이 없습니다.</p>'}</div>
    ${selected ? offerCard(run, selected) : ''}
  </div>`;
}

function capacityService(run: RunState) {
  if (!hasCapacityGrowth(run)) return '';
  const p = capacityExpansionPreview(run);
  return `<section class="capacity-service" aria-label="특수탄 소지 한도 확장">
    <div><h3>특수탄 소지 한도 확장</h3><p><b data-capacity-preview>한도 ${p.before}${Number.isSafeInteger(p.after) ? ` → ${p.after}` : ''}발</b>
      <span>${combatIcon('credits')} 보급권 ${p.cost}장${p.valid ? ` · 구매 후 ${p.creditsAfter}장` : ''}</span></p></div>
    <button data-expand-capacity ${p.valid ? '' : 'disabled'}>${p.reason || '확장'}</button></section>`;
}

function aidService(run: RunState) {
  if (!hasRecovery(run)) return '';
  const { visit, reason, cost, healing } = firstAidPreview(run);
  return `<section class="capacity-service aid-service" aria-label="응급처치">
    <div><h3>응급처치 · 방문당 1회</h3><p><b>체력 +${healing}</b><span>보급권 ${cost}장</span></p></div>
    <button data-first-aid="${visit}" ${reason ? 'disabled' : ''}>${reason || '치료'}</button></section>`;
}

function throwableShelf(run: RunState) {
  if (!run.throwables) return '';
  const offer = run.throwableOffer;
  const full = run.throwables.every(Boolean);
  const price = run.experiments?.price ?? 2;
  const bag = run.throwables.map(t => t ? THROWABLES[t.kind].name : '빈칸');
  const note = run.depth === 18 ? '<p>결전의 보스와 부위는 제어 면역입니다. 파편 수류탄만 피해를 줍니다.</p>' : '';
  if (!offer) return `<div class="throw-supply"><b>투척물</b><span>${bag.join(' · ')}</span>${note}</div>`;
  const { name, summary } = THROWABLES[offer.kind];
  const replacement = full ? `<select aria-label="교체할 투척물" data-replacement>
    <option value="">교체할 투척물 선택</option>
    ${run.throwables.map((item, i) => `<option value="${html(item!.id)}">${i+1}번 · ${bag[i]} 폐기</option>`).join('')}
    </select><button data-cancel-replacement hidden>취소</button>` : `<span>소지 · ${bag.join(' / ')}</span>`;
  return `<div class="throw-supply">
    <div><b>${name}</b><span>${summary}</span></div>
    ${replacement}<button data-buy-throwable="${html(offer.id)}" ${full || run.credits < price || run.pending ? 'disabled' : ''}>
      ${full ? '교체 확정' : '구매'} · 보급권 ${price}장</button>${note}</div>`;
}

export function offersScreen(run: RunState, shopTab: ShopTab = 'buy', selection?: string) {
  if (isFour(run) && (shopTab === 'duplicate' || shopTab === 'sell')) shopTab = 'buy';
  const price = rerollCost(run.rerolls);
  return `<section class="run-panel" data-inventory-revision="${run.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${location(run)}${isD(run) ? '' : ' · ' + html(currentEncounter(run).stage.name)}</span>
    <h1>${isD(run) ? run.depth === 18 ? '마지막 ' : '' : isSix(run) && floorClear(run) ? '마지막 ' : floorClear(run) ? floorAt(run.depth, run.version) + '층 클리어 · ' : ''}상점${!isD(run) && isFour(run) ? ' ' + positionAt(run.depth, run.version) + '/3' : ''}</h1></div></div>
    ${run.manual && isD(run) ? `<p class="floor-receipt">교범 예약 · ${run.depth + 1}교전 승리 후 사용</p>` : ''}
    ${nextBrief(run)}
    <div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      ${Object.entries({ buy: '구매', ...(paidRemoval(run) ? { remove: '탄약 제거' } : { sell: '판매' }), ...(!isFour(run) && { duplicate: '탄약 복제' }), ...(isFloorRun(run) && { upgrade: '부착물 강화' }) }).map(([tab, name]) =>
        `<button data-shop-tab="${tab}" aria-pressed="${shopTab === tab}" ${run.pending && shopTab !== tab ? 'disabled' : ''}>${name}</button>`).join('')}</div>
      <span>${deckCount(run)}특수탄 <b data-carry-count>${capacityCount(run)}</b></span></div>
    <div class="shop-services">${aidService(run)}${capacityService(run)}</div>
    ${shopTab === 'upgrade' ? upgradePanel(run, selection) : shopTab === 'duplicate' ? duplicationPanel(run, selection) : shopTab === 'remove' && paidRemoval(run) ? removalList(run) : shopTab === 'sell' && !run.ammoMode ? saleList(run) : `<div class="offer-grid shop-offers">${run.offers.filter(o => isCurrentOffer(o, runEra(run))).map(o => offerCard(run, o)).join('')}</div>`}
    ${shopTab === 'buy' ? throwableShelf(run) : ''}
    <div class="trade-navigation">
      ${shopTab === 'buy' ? `<button data-reroll ${run.credits < price || run.pending ? 'disabled' : ''}>진열 교체 · ${price ? `보급권 ${price}장` : '무료'}</button>` : ''}
      ${shopTab === 'duplicate' && !run.pending ? `<button data-close-duplicate>${duplicationUsed(run) ? '구매로 돌아가기' : '취소'}</button>` : ''}
      ${shopTab === 'upgrade' ? `<button data-close-upgrade>${run.upgradesUsed ? '구매로 돌아가기' : '취소'}</button>` : ''}
      <button data-advance class="primary" ${run.pending ? 'disabled' : ''}>${isD(run) ? run.depth === 18 ? '결전 준비' : '다음 교전' : floorClear(run) ? '다음 층으로' : '다음 조우'} →</button>
    </div></section>`;
}

function campaignSummary(run: RunState, best: number) {
  const fights = run.log.filter(a => a.type === 'fight');
  const floor = fights.slice(-positionAt(run.depth, run.version));
  const fightDepth = new Map(fights.map((a, i) => [a.encounterId,run.depth - fights.length + i + 1]));
  const label = (id: string) => {
    const depth = fightDepth.get(id)!;
    const branch = isSix(run) ? operationAt(SIX,depth,run.seed).routes.find(r => r.id === id)?.branch
      : Number(id.split('-')[2]);
    return branchLabel(depth,run.version,branch);
  };
  const cleared = isSix(run) ? floorAt(run.depth, run.version) - 1 +
    Number(positionAt(run.depth, run.version) === floorSize(run.version, run.depth) && run.encounters === run.depth)
    : Math.floor(run.encounters / floorSize(run.version));
  const totals = (log: typeof fights) => {
    const dealt = log.reduce((sum, f) => sum + (f.result.details?.hpRemoved ?? 0), 0);
    const taken = log.reduce((sum, f) => sum + f.result.damageTaken, 0);
    return `체력 피해 ${dealt.toLocaleString('ko-KR')} · 받은 피해 ${taken}`;
  };
  const stock = carriedRounds(run).map(r => ammo[r].name + ' ' + run.ownedAmmo[r] + '발');
  if (run.ammoMode) stock.unshift('표준탄 ' + (run.standardCount ?? PREVIOUS_STANDARDS) + '발');
  const mutations = new Set(run.log.flatMap(a => a.type === 'enter' ? a.appliedMutationIds : []));
  if (isD(run)) return `<details class="mission-summary"><summary>작전 기록 · ${formatTime(run.activeMs)}</summary>
    <p>${totals(fights)}</p><p>${stock.join(' · ')}</p>
    ${fights.map(f => `<p>${label(f.encounterId)} · ${f.result.turns}턴 · 받은 피해 ${f.result.damageTaken}</p>`).join('')}
  </details>`;
  return `<p>도달 ${location(run)} · 최고 ${positionLabel(Math.max(run.depth, best), run.version)} · 성채수 처치 ${isSix(run) ? Math.min(5, cleared) : cleared}회</p>
    <details class="mission-summary"><summary>작전 기록 · ${formatTime(run.activeMs)}</summary>
    <p>완료한 층 ${cleared}개</p><p>이번 층 · ${totals(floor)}</p><p>누적 · ${totals(fights)}</p>
    <p>체력 ${run.hp}/${run.maxHp} · 보급권 ${run.credits}장${isFour(run) ? '' : ` · 변이 촉진제 ${run.catalysts}개`}</p>
    ${run.log.map(a => a.type === 'firstAid' ? `<p>${positionLabel(fightDepth.get(a.visit)!, run.version)} 응급처치 · 체력 +${a.healing} → ${a.hp} · 보급권 −${a.cost}장</p>`
      : a.type === 'fight' && a.result.healing !== undefined ? `<p>${label(a.encounterId)} ${encounterLabel[a.kind]} · 체력 +${a.result.healing} → ${a.result.hp} · 보급권 ${isFour(run) ? a.settlement.totalCredits + '장' : creditText(a.settlement)}</p>` : '').join('')}
    ${isFiniteRun(run) ? mutationPanel(run) : isFour(run) ? '' : `<p>선택 변이 · ${[...mutations].map(id => MUTATIONS[id].name).join(' · ') || '없음'}</p>`}
    <p>${stock.join(' · ') || '표준탄'}</p>
    <p>${run.ownedAttachments.map(id => equipmentName(id, run.attachmentLevels, runEra(run))
      + (Object.values(run.attachments).includes(id) ? '' : ' (보관)')).join(' · ') || '기본 장비'}</p></details>`;
}

export function summaryScreen(run: RunState, compact = false, best = 0) {
  const victory = run.phase === 'victory';
  const { stage, kind } = currentEncounter(run);
  const result = encounterFight(run)!.result;
  const terminal = victory || run.phase === 'death';
  const cause = result.deathCause;
  const causeText = cause && { ...strikes, root: '만개수의 뿌리 관통', slam: result.collapse ? '청음실 지반 붕괴' : '청음수의 지면 강타', counter: '감응체의 반격 · 체력 소진', drain: '흡혈체의 흡혈 · 체력 소진',
    fireSpikes: '산란침체의 독침 · 체력 소진', poison: '독성지대 · 체력 소진', contact: '근접 접촉 · 체력 소진', artillery: '포격체의 포격 · 체력 소진', shockwave: '성채수의 충격파 · 체력 소진', rupture: '파열낭의 사망 파열 · 체력 소진' }[cause];
  const gear = Object.values(run.attachments).map(id => ATTACHMENT_DEFINITIONS[id].name);
  const rounds = Object.keys(run.ownedAmmo).filter(r => isRoundForEra(r, runEra(run))).sort((a,b) => (run.ownedAmmo[b] ?? 0) - (run.ownedAmmo[a] ?? 0)).slice(0, 3);
  const status = run.phase === 'death' ? '교전 패배' : '교전 승리';
  return `<section class="run-panel outcome ${run.phase === 'death' ? 'fallen' : 'extracted'}" data-inventory-revision="${run.revision}" aria-label="교전 결과">
    <div class="outcome-grid"><div class="fight-summary">
      <span class="sector-label">${progressLabel(run)} · ${encounterLabel[kind]}${terminal ? ' · ' + status : ''}</span>
      <h1>${terminal ? victory ? isFiniteRun(run) ? '작전 성공' : '탈출 성공' : '작전 중 사망' : floorClear(run) ? floorAt(run.depth, run.version) + '층 클리어' : status}</h1>
      ${!isD(run) || currentEncounter(run).finalBoss ? `<h2>${html(stage.name)}</h2>` : ''}
      ${terminal && isFiniteRun(run) ? `<p class="cleared-count">${victory && !isD(run) ? isSix(run) ? '6층 클리어 · ' : '11층 클리어 · ' : ''}교전 ${run.encounters}회 완료</p>` : ''}
      ${result.throwableKill ? '<div class="floor-payout">파편 수류탄으로 처치</div>' : ''}
      ${victory && result.finish ? `<div class="floor-payout">P220 · ${ammo[result.finish.round].name} #${result.finish.copyId + 1} · ${{ shot: '사격', instant: '즉시 메아리', delayed: '지연 메아리' }[result.finish.method]}</div>` : ''}
      ${victory && isEleven(run) ? `<div class="floor-payout">전투 종료 체력 ${result.combatHp} → 정산 ${result.hp}/${run.maxHp} · 보급권 +${encounterFight(run)!.settlement.totalCredits}장</div>` : ''}
      ${!terminal && kind === 'boss' ? nextMutation(run) : ''}
      ${causeText ? `<p class="death-cause">${causeText}</p>` : ''}
      ${!terminal && currentEncounter(run).finalBoss ? '<div class="floor-payout">체력 완전 회복</div>' : !terminal ? `<div class="floor-payout">${result.healing === undefined ? '' : `체력 +${result.healing} → ${result.hp}/${run.maxHp} · `}${isFour(run) ? kind === 'anomaly' ? run.manual ? isD(run) ? '교범 예약 · 다음 교전 승리 후 사용' : '전술 교범 획득' : '획득 가능한 특성 없음' : `보급권 +${encounterFight(run)!.settlement.totalCredits}장` : `보급권 +${creditText(encounterFight(run)!.settlement)}`}</div>` : ''}
      ${result.capacityGrowth ? `<div class="floor-payout capacity-payout" data-capacity-payout>특수탄 소지 한도 +${result.capacityGrowth.amount} · ${result.capacityGrowth.before} → ${result.capacityGrowth.after}발</div>` : ''}
      ${combatStats(isFiniteRun(run) ? { ...result, hp: result.combatHp ?? result.hp } : result, !!run.ammoMode)}
      ${isFloorRun(run) && (terminal || floorClear(run)) ? campaignSummary(run, best) : terminal ? `<details class="mission-summary" ${compact ? '' : 'open'}>
        <summary><strong>작전 기록</strong> · ${formatTime(run.activeMs)} · 조우 승리 ${run.encounters}회</summary>
        ${victory ? settlementCredits(run) : ''}
        <p>P220 · ${rounds.map(r => ammo[r].name + ' ' + run.ownedAmmo[r] + '발').join(' · ') || '표준탄'}</p>
        ${gear.length ? `<p>${gear.join(' · ')}</p>` : ''}</details>` : ''}
    </div>${damageReport(result, runEra(run))}</div>
    <div class="trade-navigation">${terminal ? '<button class="primary" data-new>새 작전 →</button>'
      : `<button class="primary" data-results>${currentEncounter(run).finalBoss ? '다음 교전 준비' : isFour(run) ? kind === 'boss' || kind === 'elite' ? run.manual ? '전술 교범 사용' : '탄약 개조' : kind === 'danger' ? '탄약 선택' : '상점으로' : floorClear(run) ? '상점으로' : '보상 확인'} →</button>`}</div>
  </section>`;
}
