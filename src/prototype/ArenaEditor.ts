import { EXPLOSION_BALANCE } from './combatBalance';
import { BURST_SAC } from './runEnemyTuning';
import {
  MONSTERS,
  MAX_LIVING,
  arenaNeighbors,
  enemyStats,
  nearbyPosition,
  nextTargetOrder,
  validPlacement,
  type Archetype,
  type MonsterStats,
  type Position,
} from './labArena';
import type { StagePreset } from './labPresets';
import { validStage } from './labStorage';
import { html } from './labDom';

const statLabels: Record<keyof MonsterStats, string> = {
  approach: '접근 거리',
  advance: '특수 접근 거리',
  preparation: '준비 행동 수',
  summonHp: '새끼 체력',
  burstDamage: '파열 피해',
  burstRadius: '파열 반경',
};
const relevant: Record<Archetype, (keyof MonsterStats)[]> = {
  remnant: ['approach'],
  pouncer: ['preparation', 'advance'],
  rambeast: ['approach', 'preparation', 'advance'],
  burstSac: ['approach'],
  artillery: ['preparation'],
  broodmother: ['approach', 'preparation', 'summonHp'],
  colossus: ['approach', 'preparation', 'advance'],
};
const symbol: Record<Archetype, string> = {
  remnant: '●',
  pouncer: '◆',
  rambeast: '⬟',
  burstSac: '✹',
  artillery: '▲',
  broodmother: '✦',
  colossus: '⬢',
};
const rounded = (n: number) => Math.round(n * 100) / 100;
function field(key: string, label: string, value: number, integer = false) {
  return `<label>${label}<input type="number" data-field="${key}" step="${integer ? '1' : 'any'}" value="${rounded(value)}"></label>`;
}

export function mountArenaEditor(
  root: HTMLElement,
  stage: StagePreset,
  initialId: string | undefined,
  changed: (targetId?: string) => void,
) {
  let selected = initialId ?? stage.enemies[0]?.id;
  let placing: Archetype | null = selected ? null : 'remnant';
  let advanced = false;
  let message = '';
  const getEnemy = () => stage.enemies.find((e) => e.id === selected);
  const accepted = () => {
    stage.id = 'custom-stage';
    stage.name = '사용자 배치';
    stage.purpose = '';
    changed(selected);
  };
  function render() {
    const e = getEnemy();
    const { arena, enemies } = stage;
    const stats = e ? enemyStats(e) : null;
    const radius = EXPLOSION_BALANCE.radiusMeters;
    const neighbors = e ? arenaNeighbors(enemies, e, radius) : [];
    const sorted = [...enemies].sort((a, b) => a.order - b.order);
    root.innerHTML = `<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${enemies.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(MONSTERS)
        .map(
          ([id, m]) =>
            `<button data-place="${id}" aria-pressed="${placing === id}" ${enemies.length >= MAX_LIVING ? 'disabled' : ''}>${m.name}</button>`,
        )
        .join('')}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${arena.halfWidth * 2}/${arena.depth}">${sorted
        .map((v) => {
          const footprint = MONSTERS[v.archetype].footprint;
          return `<button data-marker="${html(v.id)}" class="floor-marker" data-near="${neighbors.includes(v)}" data-type="${v.archetype}" aria-label="${MONSTERS[v.archetype].name} ${v.order} 선택" aria-pressed="${v.id === selected}" style="left:${(v.position.x / arena.halfWidth + 1) * 50}%;bottom:${(v.position.z / arena.depth) * 100}%;width:${(footprint / arena.halfWidth) * 100}%;height:${((2 * footprint) / arena.depth) * 100}%"><b>${symbol[v.archetype]}</b><small>${v.order}</small></button>`;
        })
        .join('')}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${message || (placing ? `${MONSTERS[placing].name} · 놓을 위치를 누르세요.` : e ? '바닥을 누르거나 표식을 끌어 위치를 바꿉니다.' : '감염체를 고른 뒤 바닥을 누르세요.')}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${enemies.length ? '' : 'disabled'}>모두 비우기</button></div>
    <div class="edit-roster">${sorted.map((v) => `<button data-enemy="${html(v.id)}" aria-pressed="${v.id === selected}"><b>${v.order} · ${MONSTERS[v.archetype].name}</b><span>HP ${v.hp.toLocaleString('ko-KR')}</span></button>`).join('') || '<p>배치된 감염체가 없습니다.</p>'}</div>
    ${
      e && stats
        ? `<div class="section-title"><h3>${MONSTERS[e.archetype].name}</h3><div><button data-duplicate ${enemies.length >= MAX_LIVING ? 'disabled' : ''}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${field('x', '좌우 X', e.position.x)}${field('z', '앞뒤 Z', e.position.z)}${field('hp', '최대 체력', e.hp, true)}</div>
    <p class="neighbor-readout">인접 폭발 · 반경 ${rounded(radius)} m · ${neighbors.length ? neighbors.map(n => `${n.order}번 ${MONSTERS[n.archetype].name}`).join(', ') : '인접 표적 없음'}</p>
    ${e.archetype === 'burstSac' ? `<p class="neighbor-readout">사망 파열 · 플레이어 거리 ${BURST_SAC.radiusMeters} m 이내 · 체력 −${BURST_SAC.damage}</p>` : ''}
    <details data-advanced ${advanced ? 'open' : ''}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${field('distance', '시작 거리 (m)', Math.hypot(e.position.x, e.position.z))}
    ${relevant[e.archetype].map((k) => field(k, k === 'preparation' && e.archetype === 'broodmother' ? '소환 사이 이동 횟수' : statLabels[k], stats[k], ['preparation', 'summonHp', 'burstDamage'].includes(k))).join('')}
    ${field('initialHp', '시작 체력', e.initialHp ?? e.hp, true)}${field('initialVulnerability', '시작 취약 %', e.initialVulnerability ?? 0, true)}${field('initialExplosion', '시작 폭발치', e.initialExplosion ?? 0, true)}${field('initialHeat', '시작 열', stage.initialHeat ?? 0, true)}
    ${
      e.archetype === 'remnant'
        ? `<label>소환 주인<select data-owner><option value="">독립</option>${enemies
            .filter((v) => v.archetype === 'broodmother')
            .map(
              (m) =>
                `<option value="${html(m.id)}" ${e.ownerId === m.id ? 'selected' : ''}>무덤어미 ${m.order}</option>`,
            )
            .join('')}</select></label>`
        : ''
    }</div></details>`
        : ''
    }
    </section>`;
    root.querySelector('details')?.addEventListener('toggle', (e) => {
      advanced = (e.target as HTMLDetailsElement).open;
    });
  }
  function nextIdentity() {
    const order = stage.enemies.length + 1;
    let id = 'e' + order;
    while (stage.enemies.some((e) => e.id === id)) id += '-new';
    return { id, order };
  }
  function choose(id: string) {
    selected = id;
    placing = null;
    message = '';
    changed(id);
    render();
  }
  function locate(position: Position, movingId?: string) {
    const existing = stage.enemies.find((e) => e.id === movingId);
    const candidate = existing
      ? { ...existing, position }
      : placing && stage.enemies.length < MAX_LIVING
        ? { ...nextIdentity(), archetype: placing, hp: MONSTERS[placing].hp, position }
        : undefined;
    if (!candidate) return;
    if (!validPlacement(stage.arena, stage.enemies, candidate)) message = '경계 안의 겹치지 않는 위치를 선택하세요.';
    else {
      if (existing) existing.position = position;
        else {
          candidate.order = nextTargetOrder(stage.enemies);
          stage.enemies.push(candidate);
        }
      selected = candidate.id;
      placing = null;
      message = '';
      accepted();
    }
    render();
  }
  function point(floor: HTMLElement, x: number, y: number): Position {
    const r = floor.getBoundingClientRect();
    return {
      x: rounded((((x - r.left) / r.width) * 2 - 1) * stage.arena.halfWidth),
      z: rounded((1 - (y - r.top) / r.height) * stage.arena.depth),
    };
  }
  let drag: { id: string; startX: number; startY: number; pointer: number; marker: HTMLElement } | undefined;
  root.onpointerdown = (ev) => {
    const m = (ev.target as Element).closest<HTMLElement>('[data-marker]');
    if (!m || ev.button !== 0) return;
    m.setPointerCapture(ev.pointerId);
    drag = { id: m.dataset.marker!, startX: ev.clientX, startY: ev.clientY, pointer: ev.pointerId, marker: m };
  };
  root.onpointermove = (ev) => {
    if (!drag || drag.pointer !== ev.pointerId) return;
    const floor = drag.marker.parentElement!;
    const pos = point(floor, ev.clientX, ev.clientY);
    drag.marker.style.left = `${(pos.x / stage.arena.halfWidth + 1) * 50}%`;
    drag.marker.style.bottom = `${(pos.z / stage.arena.depth) * 100}%`;
  };
  root.onpointercancel = () => {
    drag = undefined;
    render();
  };
  root.onpointerup = (ev) => {
    if (!drag || drag.pointer !== ev.pointerId) return;
    const { id, startX, startY, marker } = drag;
    drag = undefined;
    if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 4)
      locate(point(marker.parentElement!, ev.clientX, ev.clientY), id);
    else choose(id);
  };
  root.onclick = (ev) => {
    const target = ev.target as Element;
    const floor = target.closest<HTMLElement>('.arena-floor');
    if (floor && !target.closest('[data-marker]')) {
      locate(point(floor, ev.clientX, ev.clientY), placing ? undefined : selected);
      return;
    }
    const b = target.closest('button');
    if (!b || b.disabled) return;
    const e = getEnemy();
    message = '';
    if (b.dataset.place) {
      placing = b.dataset.place as Archetype;
      selected = undefined;
    } else if (b.dataset.enemy || b.dataset.marker) {
      choose((b.dataset.enemy ?? b.dataset.marker)!);
      return;
    } else if (b.hasAttribute('data-empty')) {
      stage.enemies = [];
      selected = undefined;
      placing = 'remnant';
      accepted();
    } else if (e && b.hasAttribute('data-remove')) {
      stage.enemies = stage.enemies.filter((other) => other.id !== e.id && other.ownerId !== e.id);
      selected = stage.enemies[0]?.id;
      if (!selected) placing = 'remnant';
      accepted();
    } else if (e && b.hasAttribute('data-duplicate') && stage.enemies.length < MAX_LIVING) {
      const copy = { ...structuredClone(e), ...nextIdentity() };
      const pos = nearbyPosition(stage.arena, stage.enemies, copy);
      if (pos) {
        copy.position = pos;
          copy.order = nextTargetOrder(stage.enemies);
        stage.enemies.push(copy);
        selected = copy.id;
        accepted();
      } else message = '복제할 공간이 없습니다.';
    } else return;
    render();
  };
  root.onchange = (ev) => {
    const input = ev.target as HTMLInputElement;
    const key = input.dataset.field;
    const e = getEnemy();
    if (!e) return;
    const copy = structuredClone(e);
    const next = { ...stage, enemies: stage.enemies.map((v) => (v.id === e.id ? copy : v)) };
    if (input.hasAttribute('data-owner')) {
      if (input.value) copy.ownerId = input.value;
      else delete copy.ownerId;
    } else {
      const n = input.valueAsNumber;
      if (key === 'x' || key === 'z') copy.position[key] = n;
        else if (key === 'distance') {
          const scale = n / Math.hypot(copy.position.x, copy.position.z);
          copy.position = { x: copy.position.x * scale, z: copy.position.z * scale };
        }
      else if (key === 'hp' || key === 'initialHp' || key === 'initialExplosion' || key === 'initialVulnerability')
        copy[key] = n;
      else if (key === 'initialHeat') next.initialHeat = n;
      else if (key && Object.hasOwn(statLabels, key)) copy.overrides = { ...copy.overrides, [key]: n };
      else return;
    }
    if (validStage(next)) {
      Object.assign(stage, next);
      message = '';
      accepted();
    } else message = '좌표, 체력 또는 행동 수치를 확인하세요.';
    render();
  };
  render();
}
