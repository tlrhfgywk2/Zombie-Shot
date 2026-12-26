import { mutationDescription, spawnVitals, type MutationId } from '../prototype/mutations';
import { MONSTERS, type EnemySetup } from '../prototype/labArena';
import { combatIcon } from '../prototype/CombatIcons';
import { isD, isFiniteRun, type RunState } from './campaign';
import { floorAt } from './content';
import { ELEVEN } from './eleven';
import { SIX, operationAt } from './operation';
import { PARTS, type Part } from '../prototype/finalParts';

const plan = (run: RunState, depth = run.depth) => operationAt(run.generation === SIX ? SIX : ELEVEN, depth, run.seed);

function effect(id: MutationId) {
  const { name, detail } = mutationDescription(id, 'current', true);
  return `<b>${name}</b> ${detail}`;
}

export function mutationPanel(run: RunState) {
  if (isD(run) || !isFiniteRun(run)) return '';
  const ids = plan(run).mutations;
  if (!ids.length) return '';
  return `<button type="button" class="floor-mutations" popovertarget="mutation-list">${combatIcon('mutation')} 돌연변이 ${ids.length}개 <span aria-hidden="true">▾</span></button>
    <section popover id="mutation-list" aria-label="적용 중인 돌연변이">
      <header><strong>${floorAt(run.depth, run.version)}층 · 돌연변이 ${ids.length}개</strong>
      <button type="button" popovertarget="mutation-list" popovertargetaction="hide">닫기</button></header>
      <ol>${ids.map(id => `<li>${effect(id)}</li>`).join('')}</ol>
    </section>`;
}

export function nextMutation(run: RunState) {
  if (isD(run) || !isFiniteRun(run) || plan(run).terminal || plan(run).finalBoss) return '';
  const id = plan(run, run.depth + 1).mutations.at(-1);
  if (!id) return '<aside class="next-mutation">6층에서는 돌연변이와 이상 지대가 사라집니다.</aside>';
  return `<aside class="next-mutation"><strong>${combatIcon('mutation')} ${floorAt(run.depth + 1, run.version)}층부터 추가되는 돌연변이</strong>
    <div>${effect(id)}</div></aside>`;
}

export function previewVitals(run: RunState, enemy: EnemySetup) {
  return spawnVitals(enemy, !isD(run) && isFiniteRun(run) ? plan(run).mutations : []);
}

export function rosterLine(run: RunState, enemy: EnemySetup) {
  const { hp, maxHp, shield } = previewVitals(run, enemy);
  const part = (isD(run) || run.generation === SIX) && (isD(run) ? run.depth >= 19 : plan(run).finalBoss) ? PARTS[enemy.id as Part] : undefined;
  return `${part?.name ?? MONSTERS[enemy.archetype].name} <b>체력 ${hp}${hp !== maxHp ? '/' + maxHp : ''}</b>${shield ? ` <b class="roster-shield">보호막 ${shield}</b>` : ''}
    ${enemy.grid ? `<b class="tile-distance">거리 ${enemy.grid.tile}칸</b>` : ''}`;
}
