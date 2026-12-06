import type { GamePresentation } from '../presentation/GamePresentation';
import type { CombatController } from './CombatController';
import { heatDamageMultiplier } from './combatBalance';
import { MONSTERS, arenaNeighbors } from './labArena';
import { enemyIntent, enemyPrepared, enemyThreat, type LabFrame } from './labEncounter';
import { html } from './labDom';
import { ammo } from './rules';
import { hasHeavyKick } from './visualRecoil';

const format = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
const phaseNames = {
  planning: '사격 준비',
  firing: '자동 사격 중',
  approach: '감염체 행동',
  victory: '승리',
  defeat: '패배',
};

export const combatField = `<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;

export function renderCombatField(root: HTMLElement, scene: GamePresentation, game: CombatController, kind?: LabFrame['kind'] | 'reset') {
  const el = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const { state } = game;
  const last = game.frames.at(-1);
  el('[data-phase-label]').textContent = phaseNames[state.phase];
  scene.setAttachments(game.loadout);
  if (kind === 'shot' && last?.kind === 'shot')
    scene.showLabShot(
      last.targetId,
      ammo[last.shot.round].name,
      hasHeavyKick(last.shot.round),
      last.shot.explosion?.power,
    );
  if (kind === 'approach' && last?.kind === 'approach') scene.showLabAction(last.actorId, last.action);
  if (kind && last?.kind === kind)
    for (const event of last.events) if (event.type === 'burst') scene.showLabBurst(event.enemyId);
  scene.setLabEnemies(
    state.enemies.map((e) => ({ ...e, ...e.position, prepared: enemyPrepared(e) })),
    state.targetId,
    state.arena,
  );
  scene.setWeaponHeat(state.weaponHeat, kind === 'reset' || kind === 'victory' || kind === 'defeat');
  el('[data-weapon-heat]').textContent = format.format(state.weaponHeat);
  el('[data-heat-multiplier]').textContent = '×' + heatDamageMultiplier(state.weaponHeat).toFixed(2);
  el('[data-turns]').textContent = String(state.turns);
  el('.lab-targets').innerHTML = state.enemies
    .filter((e) => e.hp > 0)
    .map((e) => {
      const neighbors = state.playerHp === undefined ? [] : arenaNeighbors(state.enemies.filter(other => other.hp > 0), e, state.arena.neighborRadius);
      const threat = state.playerHp === undefined ? undefined : enemyThreat(e);
      let warning = '';
      if (threat?.kind === 'contact') warning = ' · <strong class="fatal-intent">접촉 즉사</strong>';
      if (threat?.kind === 'ranged') {
        const fatal = state.playerHp! <= threat.damage;
        warning = ` · <strong${fatal ? ' class="fatal-intent"' : ''}>피해 ${threat.damage}${fatal ? ' · 치명' : ''}</strong>`;
      }
      const statuses = [
        neighbors.length ? '인접 ' + neighbors.map(n => n.order + '번').join('·') : '',
        e.ownerId ? '새끼' : '',
        e.wound ? `상처 ${e.wound}` : '',
        e.vulnerable ? `취약 ${e.vulnerable.percent}% · ${e.vulnerable.remaining}턴` : '',
        e.explosionStack ? `폭발치 ${e.explosionStack}` : '',
      ].filter(Boolean);
      return `<button class="target-card" data-target="${html(e.id)}" aria-pressed="${state.targetId === e.id}" ${state.phase === 'planning' ? '' : 'disabled'}><strong>${e.order} · ${MONSTERS[e.archetype].name}</strong><b>${format.format(e.hp)} / ${format.format(e.maxHp)} 체력</b><i><i style="width:${(100 * e.hp) / e.maxHp}%"></i></i><span>${format.format(Math.hypot(e.position.x, e.position.z))} m · ${enemyIntent(e)}${warning}</span>${statuses.length ? `<em>${statuses.join(' · ')}</em>` : ''}</button>`;
    })
    .join('');
}
