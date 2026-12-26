import type { CombatController } from './CombatController';
import { MONSTERS } from './labArena';
import type { LabEnemy } from './labMonsters';
import { ADULTS, drainThreshold, FORM_TUNING as F, type Adult } from './metamorphosis';

export function formStatus(enemy: LabEnemy, projected: LabEnemy, attacks: number, capacity: number, counter: boolean) {
  const tag = (label: string, help: string) => `<span class="form-status" data-form-help="${help}">${label}</span>`;
  if (!projected.hp && enemy.archetype !== 'cocoon') {
    return enemy.archetype === 'resonator' ? tag(`공격탄 ${attacks}/${capacity} · 반격 취소`, '사격과 반향으로 먼저 처치하면 반격하지 않습니다.') : '';
  }
  switch (enemy.archetype) {
    case 'bloomer':
      return tag(projected.directHitsThisTurn >= F.bloomHits ? `개화 · 직격 ×${F.bloomPercent / 100}` :
        projected.directHitsThisTurn === 1 ? '개화 1/2 · 다음 직격 후 개화' :
        `개화 ${enemy.directHitsThisTurn}/${F.bloomHits}`, '보호막에 막혀도 한 타로 셉니다. 세 번째 직격부터 턴이 끝날 때까지 강화됩니다.');
    case 'cocoon': {
      const max = enemy.cocoon!.adultMaxHp;
      return tag(`변태 후 체력 ${max}/${max}`, '변태하면 상태 효과와 위치를 유지하고 성체의 최대 체력으로 바뀝니다. 선풍체는 한 번 이동합니다.');
    }
    case 'dustwing':
      return tag(`인분 · 뽑기 −${F.drawPenalty}`, `다음 뽑기에서만 최대 ${F.drawPenalty}발 줄입니다. 뽑을 수가 ${F.drawFloor}발 이하면 그대로 뽑습니다. 보존한 탄은 유지됩니다.`);
    case 'resonator':
      return tag(`공격탄 ${attacks}/${capacity} · ${counter ? '반격 ' + F.counter : '반격 없음'}`,
        '탄창 용량만큼 공격탄을 발사하고 감응체가 살아남으면 접근 전에 반격합니다. 지원탄은 제외합니다.');
    case 'bloodsucker': {
      const limit = drainThreshold(enemy.maxHp);
      const progress = projected.drainLoss;
      const heals = `회복 ${F.heals - (enemy.drainsSpent ?? 0)}회 남음`;
      return tag(progress === undefined ? heals :
        `${progress >= limit ? '흡혈 차단' : '차단까지 ' + (limit - progress) + ' 피해'} · ${heals}`,
      `${F.drainRange}칸 안에서 흡혈을 준비합니다. 체력을 ${limit} 이상 깎으면 차단됩니다. 처음 ${F.heals}회는 최대 체력의 ${F.healPercent}%를 회복합니다.`);
    }
    case 'skydancer':
      return tag(`${enemy.flight === 'airborne' ? '↑ 공중' : enemy.flight === 'landed' ? '↓ 착지' : '지상'} · 직격 ×${F.flightPercent[enemy.flight ?? 'ground'] / 100}`,
        '비행 중에도 같은 칸에서 조준할 수 있습니다. 착지 직후 한 턴은 타격 피해가 증가합니다.');
    case 'galeWing':
      return tag('날갯짓 · 후방 견인', '세 번째 행동마다 뒤에 있는 감염체를 모두 자기 칸으로 당깁니다. 뒤에 아무도 없으면 기본 행동을 합니다.');
    case 'stinger':
      return tag(enemy.spikes === undefined ? '직격 1타당 가시 −1' :
        `가시 ${enemy.spikes}${projected.spikes !== undefined && projected.spikes !== enemy.spikes ? ' → ' + projected.spikes : ''}`, `직격 한 타마다 독침 하나를 부숩니다. 남은 독침 하나당 피해 ${F.spikeDamage}.`);
    default: return '';
  }
}

const name = (form?: Adult | null) => form ? MONSTERS[form].name : '무작위';

export function formButton(enemy: LabEnemy, game: CombatController) {
  const current = game.formChoice ? game.formChoice.form : enemy.cocoon?.forced;
  return `<button type="button" data-form-picker aria-haspopup="dialog">변태 지정 · ${name(current)}</button>`;
}

export function bindFormPicker(strip: HTMLElement, game: CombatController) {
  const button = strip.querySelector<HTMLButtonElement>('[data-form-picker]');
  const enemy = game.state.enemies.find(e => e.cocoon && e.hp);
  if (!button || !enemy) return;
  button.onclick = () => {
    const current = game.formChoice ? game.formChoice.form : enemy.cocoon?.forced ?? null;
    const dialog = document.createElement('dialog');
    dialog.className = 'form-picker';
    dialog.setAttribute('aria-label', '변태 지정');
    dialog.innerHTML = '<header><b>변태 지정</b><button type="button" aria-label="닫기">닫기</button></header>';
    const close = () => dialog.close();
    dialog.querySelector('button')!.onclick = close;
    dialog.onclose = () => {
      dialog.remove();
      strip.querySelector<HTMLButtonElement>('[data-form-picker]')?.focus({ preventScroll: true });
    };
    dialog.onclick = event => {
      if (event.target === dialog) {
        const b = dialog.getBoundingClientRect();
        if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) close();
      }
    };
    for (const form of [null, ...ADULTS]) {
      const option = document.createElement('button');
      option.type = 'button';
      option.dataset.form = form ?? 'random';
      option.textContent = name(form);
      option.setAttribute('aria-pressed', String(current === form));
      option.autofocus = current === form;
      option.onclick = () => {
        close();
        game.chooseForm({ enemyId: enemy.id, form });
      };
      dialog.append(option);
    }
    strip.parentElement!.append(dialog);
    dialog.showModal();
  };
}
