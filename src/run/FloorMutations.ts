import { mutationDescription, spawnVitals, type MutationId } from '../prototype/mutations';
import { MONSTERS, type EnemySetup } from '../prototype/labArena';
import { combatIcon } from '../prototype/CombatIcons';
import { isEleven, type RunState } from './campaign';
import { floorAt } from './content';
import { FINAL_DEPTH, floorMutations } from './eleven';

function effect(id: MutationId) {
  const { name, detail } = mutationDescription(id, 'current', true);
  return `<b>${name}</b> ${detail}`;
}

export function mutationPanel(run: RunState) {
  if (!isEleven(run)) return '';
  const ids = floorMutations(run.seed, run.depth);
  if (!ids.length) return '';
  return `<button type="button" class="floor-mutations" popovertarget="mutation-list">${combatIcon('mutation')} 돌연변이 ${ids.length}개 <span aria-hidden="true">▾</span></button>
    <section popover id="mutation-list" aria-label="적용 중인 돌연변이">
      <header><strong>${floorAt(run.depth, run.version)}층 · 돌연변이 ${ids.length}개</strong>
      <button type="button" popovertarget="mutation-list" popovertargetaction="hide">닫기</button></header>
      <ol>${ids.map(id => `<li>${effect(id)}</li>`).join('')}</ol>
    </section>`;
}

export function nextMutation(run: RunState) {
  if (!isEleven(run) || run.depth >= FINAL_DEPTH) return '';
  const id = floorMutations(run.seed, run.depth + 1).at(-1)!;
  return `<aside class="next-mutation"><strong>${combatIcon('mutation')} ${floorAt(run.depth + 1, run.version)}층부터 추가되는 돌연변이</strong>
    <div>${effect(id)}</div></aside>`;
}

export function previewVitals(run: RunState, enemy: EnemySetup) {
  return spawnVitals(enemy, isEleven(run) ? floorMutations(run.seed, run.depth) : []);
}

export function rosterLine(run: RunState, enemy: EnemySetup) {
  const { hp, maxHp, shield } = previewVitals(run, enemy);
  return `${MONSTERS[enemy.archetype].name} <b>체력 ${hp}${hp !== maxHp ? '/' + maxHp : ''}</b>${shield ? ` <b class="roster-shield">보호막 ${shield}</b>` : ''}
    ${enemy.grid ? `<b class="tile-distance">거리 ${enemy.grid.tile}칸</b>` : ''}`;
}
