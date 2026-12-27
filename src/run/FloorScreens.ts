import { dPrize, dThreat, recoveryHint, nextBrief } from './dBrief';
import { dLabel, dPosition } from './dPlan';
import { knownAmmo } from '../prototype/ammoCatalog';
import { mutationPanel, rosterLine } from './FloorMutations';
import { FINAL_DEPTH } from './eleven';
import { html } from '../prototype/labDom';
import { MODS, PERKS, ZONES, zoneDetail, modBadge } from '../prototype/tactics';
import { operationPosition, SIX } from './operation';
import { canModifyCopy, isD, isSix, isFiniteRun, isEleven, currentEncounter, remainingPerks, type RunState } from './campaign';
import { floorSize, floorAt, positionAt, type RunEncounter } from './content';

export const encounterLabel = { elite: '정예 교전', anomaly: '이상 구역', normal: '일반 교전', danger: '위험 교전', boss: '보스 교전' };

export function prize(run: RunState, kind: RunEncounter['kind']) {
  if (isD(run)) return dPrize(run,kind);
  switch (kind) {
    case 'normal': return '보급권 +2장';
    case 'danger': return isFiniteRun(run) ? '보급권 +2장 · 특수탄 3종 중 1발' : '보급권 +2장 · 체력 +1 · 특수탄 3종 중 1발';
    case 'anomaly': return isEleven(run) && run.depth === FINAL_DEPTH - 1 && remainingPerks(run).length ? '전술 교범 · 최종 층에서는 사용 불가' : remainingPerks(run).length ? '전술 교범 · 보스 처치 후 사용' : '획득 가능한 특성 없음';
    case 'boss': return isEleven(run) && run.depth === FINAL_DEPTH ? '성채수 최종 처치 · 작전 성공' : '보급권 +3장 · 체력 완전 회복 · 탄약 개조';
  }
}

function environment(e: RunEncounter) {
  if (!e.zone) return '';
  const zone = ZONES[e.zone];
  return `<p class="zone-info"><b>${zone.name}</b> ${zoneDetail(e.zone, !!e.stage.enemies[0]?.grid)}</p>`;
}

export function routeScreen(run: RunState) {
  const pos = isD(run) ? String(run.depth).padStart(2, '0') : positionAt(run.depth, run.version);
  return `<section class="run-panel floor-choice" data-inventory-revision="${run.revision}">
    <span class="sector-label">${isD(run) ? dLabel(run.depth) + ' · ' + recoveryHint(run) : floorAt(run.depth, run.version) + '층 · ' + pos + '번째 교전'}</span>
    <div class="route-heading"><h1>경로 선택</h1>${mutationPanel(run)}</div>
    <div class="routes">${run.routes!.map(e => `<article data-kind="${e.kind}">
      <span class="sector-label">${pos}-${e.branch} · ${encounterLabel[e.kind]}</span>
      <h2>${html(e.stage.name)}</h2>
      <ul>${e.stage.enemies.map(enemy => `<li>${rosterLine(run, enemy)}</li>`).join('')}</ul>
      ${environment(e)}${isD(run) ? `<span>${dThreat(run,e)}</span>` : ''}<strong>${prize(run, e.kind)}</strong>
      <button data-route="${e.id}">${pos}-${e.branch} 선택 →</button></article>`).join('')}</div>
    </section>`;
}

export function entryBrief(run: RunState) {
  const encounter = currentEncounter(run);
  const position = positionAt(run.depth, run.version);
  if (encounter.finalBoss) {
    const brief = {
      warden: '본체를 파괴하세요. 다리를 부수면 본체가 3턴간 취약해집니다. 폐문은 막을 수 없습니다.',
      origin: '두 심장이 한 몸을 공유합니다. 약과 강 칸의 피해 차이를 맞추면 심장이 파열되고 반격이 약해집니다.',
      abyss: '두 기관을 모두 파괴하세요. 마지막 탄의 피해가 메아리로 돌아옵니다. 한 칸이라도 비우면 즉시 돌아옵니다.',
    };
    const title = isD(run) && encounter.finalBoss === 'origin' ? '최종 목표 · 기원체 · ' : '';
    return `<div class="entry-credits"><b>${title}${brief[encounter.finalBoss]}</b></div><p>전투 진입 전 부착물을 변경할 수 있습니다.</p>`;
  }
  const last = run.log.at(-1);
  const modified = last?.type === 'modify' && run.copies?.find(c => c.id === last.copyId);
  const perk = (last?.type === 'modify' || last?.type === 'skipMod') && run.perks?.length &&
    [...run.log].reverse().find(a => a.type === 'perk' || a.type === 'fight');
  if (isD(run)) return `${environment(encounter)}
    <p class="d-advice">${dThreat(run, encounter)}</p>
    <div class="entry-credits"><b>${dPrize(run, encounter.kind)}</b></div>
    ${dPosition(run.depth).milestone !== run.depth ? `<span>${recoveryHint(run)}</span>` : ''}
    ${modified ? `<span class="floor-receipt">${knownAmmo[modified.round].name} #${modified.id + 1} ${modBadge(modified.mod)} 개조 완료</span>` : ''}`;
  return `<div class="floor-route four-route">${Array.from({ length: floorSize(run.version, run.depth) }, (_, i) => i + 1).map((n,i) => {
    const step = run.schedule[i];
    return `<span data-kind="${step?.kind ?? ''}" aria-current="${position === n ? 'step' : 'false'}">${n}${step?.branch ? '-' + step.branch : ''}</span>`;
  }).join('')}</div>
  ${perk && perk.type === 'perk' ? `<p class="floor-receipt">특성 획득 · ${PERKS[perk.perk].name}</p>` : ''}
  ${modified ? `<p class="floor-receipt">${knownAmmo[modified.round].name} #${modified.id + 1} ${modBadge(modified.mod)} 개조 완료</p>` : ''}
  ${mutationPanel(run)}
  ${environment(encounter)}
  ${encounter.kind === 'boss' ? `<p>성채수 최종 처치 시 승리${run.depth > 4 ? ' · 2턴 종료부터 3턴마다 호위 2기 증원' : ''}</p>` : ''}
  <div class="entry-credits"><b>${prize(run, encounter.kind)}</b></div>`;
}

export function perkScreen(run: RunState) {
  return `<section class="run-panel floor-choice" data-inventory-revision="${run.revision}">
    <span class="sector-label">전술 교범 · 장전</span><h1>전술 특성 선택</h1>${nextBrief(run)}
    <div class="floor-offers">${run.perkOffers!.map(p => `<button data-perk="${p}">
      <strong>${PERKS[p].name}${run.version >= 27 && p === 'reserve' ? ' · ▤ 손패 보존' : ''}</strong><span>${PERKS[p].detail}</span></button>`).join('')}</div></section>`;
}

export function modScreen(run: RunState) {
  const next = isD(run) ? run.depth === 18 ? '마지막 상점으로' : dPosition(run.depth).shop ? '상점으로' : '다음 교전으로'
    : isSix(run) && operationPosition(SIX, run.depth).floor === 5 ? '마지막 상점으로' : '다음 층으로';
  const mod = run.selectedMod;
  const target = run.copies!.find(c => c.id === run.selectedCopy);
  const perk = run.log.at(-1);
  const choice = !mod ? `<div class="floor-offers">${run.modOffers!.map(m =>
    `<button data-mod="${m}"><strong>${modBadge(m)}</strong><span>${MODS[m].detail}</span></button>`).join('')}</div>`
    : !target ? `<div class="copy-picker">${run.copies!.filter(c => canModifyCopy(run, mod, c)).map(c =>
      `<button data-mod-copy="${c.id}"><b>${knownAmmo[c.round].name} #${c.id + 1}</b>${modBadge(c.mod)}</button>`).join('')}</div>`
    : `<div class="mod-confirm"><h2>${knownAmmo[target.round].name} #${target.id + 1}</h2>
       <p>${modBadge(target.mod) || '개조 없음'} → ${modBadge(mod)}</p>
       ${target.mod ? `<p class="overwrite">사라지는 효과 · ${MODS[target.mod].detail}</p>` : ''}
       <button class="primary" data-mod-confirm>개조 확정 · ${next} →</button></div>`;
  return `<section class="run-panel floor-choice" data-inventory-revision="${run.revision}">
    <span class="sector-label">${isD(run) ? dLabel(run.depth) : floorAt(run.depth, run.version) + '층 클리어'} · 무료 1회</span>
    <h1>탄약 개조</h1>${nextBrief(run)}
    ${perk?.type === 'perk' ? `<p class="floor-receipt">특성 획득 · ${PERKS[perk.perk].name}</p>` : ''}
    ${mod ? `<p>${modBadge(mod)} · ${MODS[mod].detail}</p>` : ''}
    ${choice}
    <div class="trade-navigation">${mod ? '<button data-mod-back>← 뒤로</button>' : ''}
      <button data-mod-skip>개조 포기 · ${next} →</button></div>
  </section>`;
}
