import { isNewEnemy } from './metamorphosis';
import { BASE_STANDARDS } from './ammoDeck';
import { AttachmentEffects } from './attachmentEffects';
import { ammoStock, ammoStats } from './AmmoStats';
import { DEFAULT_ARENA } from './labArena';
import {
  V27_ATTACHMENTS as ATTACHMENT_DEFINITIONS,
  canUpgrade, isCurrentAttachment,
  V27_ATTACHMENT_ORDER as ATTACHMENT_ORDER,
  ATTACHMENT_SLOT_NAMES,
  ATTACHMENT_SLOT_ORDER,
  type AttachmentId,
} from '../data/attachmentDefinitions';
import type { AttachmentSlot } from '../combat/types';
import { mountArenaEditor } from './ArenaEditor';
import { html, downloadJson } from './labDom';
import { BUILDS, type BuildPreset, type LabSetup } from './labPresets';
import { isArchivedStage, listSavedSetups, loadSetup, parseSetup, saveSetup, serializeSetup, validateSetup } from './labStorage';
import { MagazinePlan } from './MagazinePlan';
import { ammo as activeAmmo, knownAmmo as ammo, isRound, type Round } from './rules';
import { availableAmmo } from './labStock';

const rounds = Object.keys(activeAmmo).filter(isRound);
export function customSetup(): LabSetup {
  return {
    version: 1,
    stage: {
      version: 1,
      id: 'custom-stage',
      name: '사용자 배치',
      purpose: '',
      seed: 1,
      arena: { ...DEFAULT_ARENA },
      enemies: [],
    },
    build: {
      ...structuredClone(BUILDS[0]!),
      id: 'custom-build',
      name: '사용자 빌드',
      ownedAmmo: Object.fromEntries(rounds.filter((r) => r !== 'standard').map((r) => [r, 5])),
    },
  };
}

export function mountSetupEditor(root: HTMLElement, initial: LabSetup, start: (setup: LabSetup) => void) {
  let draft = structuredClone(initial);
  const newPlan = () => new MagazinePlan(draft.build.attachments, draft.build.magazine, draft.build.ownedAmmo);
  let plan = newPlan();
  let alive = true;
  let generation = 0;
  root.innerHTML = `<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <p data-trial-hint hidden></p><div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small data-standard-stock></small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-archived hidden>이전 설정으로 재생</button><button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;
  const el = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const msg = (message: string) => {
    el('.editor-message').textContent = message;
  };
  const prepared = (): LabSetup | undefined => {
    const locked = plan.locked;
    if (!locked) return;
    const snapshot = { ...draft, build: { ...draft.build, attachments: { ...plan.loadout }, magazine: [...locked] } };
    return validateSetup(snapshot) ? structuredClone(snapshot) : undefined;
  };
  function refresh() {
    const effects = new AttachmentEffects(plan.loadout);
    const ready = !!prepared();
    const trial = draft.stage.enemies.some(e => isNewEnemy(e.archetype));
    el('[data-standard-stock]').textContent = '표준탄 ' + (trial ? BASE_STANDARDS + '발' : ammoStock(Infinity));
    el('[data-trial-hint]').hidden = !trial;
    if (trial) el('[data-trial-hint]').textContent = '작전식 시험 · 보유 탄약에서 뽑아 직접 장전합니다. 아래 탄창은 저장용입니다.';
    el<HTMLButtonElement>('[data-start-custom]').disabled = !draft.stage.enemies.length || !ready;
    el('[data-draft-title]').textContent = draft.stage.name;
    el<HTMLButtonElement>('[data-export]').disabled = el<HTMLButtonElement>('[data-save]').disabled = !ready;
    const opts = BUILDS.map(
      (b) => `<option value="${b.id}" ${draft.build.id === b.id ? 'selected' : ''}>${b.id} · ${b.name}</option>`,
    ).join('');
    el('[data-editor-build]').innerHTML =
      (!BUILDS.some((b) => b.id === draft.build.id) ? '<option selected value="">사용자 빌드</option>' : '') + opts;
    el('.editor-magazine').innerHTML = plan.slots
      .map(
        (r, i) =>
          `<label>${i + 1}번 칸<select data-editor-slot="${i}"><option value="">빈 칸</option>${rounds
            .map(
              (id) =>
                `<option value="${id}" ${r === id ? 'selected' : ''} ${
                  availableAmmo(
                    draft.build.ownedAmmo,
                    id,
                    plan.slots.filter((_, n) => n !== i),
                  ) > 0
                    ? ''
                    : 'disabled'
                }>${ammo[id].name} · ${ammo[id].role === 'support' ? '지원' : '공격'}</option>`,
            )
            .join('')}</select></label>`,
      )
      .join('');
    el('.editor-equipment').innerHTML = ATTACHMENT_SLOT_ORDER.map(
      (s) => {
        const item = plan.loadout[s];
        const level = canUpgrade(item, 'current') ? `<div class="lab-level"><span>강화 +</span><input type="number"
          min="0" step="1" inputmode="numeric" data-editor-level="${item}" aria-label="${ATTACHMENT_SLOT_NAMES[s]} 강화 단계"
          value="${plan.loadout.levels?.[item] ?? 0}"><button data-clear-level="${item}">초기화</button></div>` : '';
        return `<div><label>${ATTACHMENT_SLOT_NAMES[s]}<select data-gear="${s}"><option value="">미장착</option>${ATTACHMENT_ORDER.filter(
          (a) => ATTACHMENT_DEFINITIONS[a].slot === s && (isCurrentAttachment(a) || item === a),
        )
          .map(
            (a) =>
              `<option value="${a}" ${plan.loadout[s] === a ? 'selected' : ''}>${ATTACHMENT_DEFINITIONS[a].name}</option>`,
          )
          .join('')}</select></label>${level}</div>`;
      },
    ).join('');
    el('.editor-stock').innerHTML = rounds
      .filter((r) => r !== 'standard')
      .map(
        (r) =>
          `<label>${ammo[r].name}${ammoStats(r, false, effects)}<input data-owned="${r}" type="number" min="0" step="1" value="${draft.build.ownedAmmo[r] ?? 0}"></label>`,
      )
      .join('');
  }
  function arena() {
    mountArenaEditor(el('.arena-editor'), draft.stage, draft.targetId, (id) => {
      if (id) draft.targetId = id;
      else delete draft.targetId;
      refresh();
    });
  }
  function saves() {
    try {
      el('[data-saved]').innerHTML = listSavedSetups()
        .map((name) => `<option value="${html(name)}">${html(name)}</option>`)
        .join('');
    } catch {
      msg('이 브라우저에서 로컬 저장소를 읽을 수 없습니다.');
    }
    el<HTMLButtonElement>('[data-load]').disabled = !el<HTMLSelectElement>('[data-saved]').options.length;
  }
  function replace(next: LabSetup, message: string) {
    ++generation;
    const archived = el<HTMLButtonElement>('[data-archived]');
    archived.hidden = !isArchivedStage(next.stage);
    archived.onclick = null;
    if (!archived.hidden) {
      msg('이전 판본 전장입니다. 원래 설정으로 재생할 수 있습니다.');
      archived.onclick = () => start(next);
      return;
    }
    msg(message);
    draft = structuredClone(next);
    plan = newPlan();
    arena();
    refresh();
  }
  function changeBuild(build: BuildPreset) {
    draft.build = structuredClone(build);
    plan = newPlan();
    refresh();
  }
  function markBuild() {
    Object.assign(draft.build, { id: 'custom-build', name: '사용자 빌드', purpose: '', recipes: [] });
    refresh();
  }
  root.onchange = async (ev) => {
    const input = ev.target as HTMLInputElement;
    const d = input.dataset;
    if (input.closest('.arena-editor')) return;
    if (d.import !== undefined && input.files?.[0]) {
      const ticket = ++generation;
      try {
        const imported = parseSetup(await input.files[0].text());
        if (alive && generation === ticket) {
          replace(imported, '설정을 가져왔습니다.');
        }
      } catch (err) {
        if (alive && generation === ticket) msg((err as Error).message);
      }
      input.value = '';
      return;
    }
    if (d.editorBuild !== undefined) {
      const b = BUILDS.find((b) => b.id === input.value);
      if (b) changeBuild(b);
    } else if (d.editorSlot !== undefined) {
      if (plan.edit(Number(d.editorSlot), (input.value as Round) || null, draft.build.ownedAmmo)) markBuild();
    } else if (d.editorLevel) {
      if (plan.setLevel(d.editorLevel as AttachmentId, input.valueAsNumber)) markBuild();
      else refresh();
    } else if (d.gear) {
      if (plan.equip(d.gear as AttachmentSlot, (input.value as AttachmentId) || undefined, draft.build.ownedAmmo))
        markBuild();
    } else if (isRound(d.owned) && d.owned !== 'standard') {
      const n = input.valueAsNumber;
      if (!Number.isSafeInteger(n) || n < 0) {
        msg('보유량은 0 이상의 정수입니다.');
        refresh();
        return;
      }
      draft.build.ownedAmmo[d.owned] = n;
      plan.fit(draft.build.ownedAmmo);
      markBuild();
    }
  };
  root.onclick = (e) => {
    const b = (e.target as Element).closest('button');
    if (!b || b.disabled || b.closest('.arena-editor')) return;
    if (b.dataset.clearLevel && plan.setLevel(b.dataset.clearLevel as AttachmentId, 0)) {
      markBuild();
      return;
    }
    const setup = prepared();
    try {
      if (b.hasAttribute('data-start-custom') && setup && setup.stage.enemies.length) start(setup);
      else if (b.hasAttribute('data-save') && setup) {
        const name = el<HTMLInputElement>('[data-save-name]').value;
        saveSetup(name, setup);
        saves();
        el<HTMLSelectElement>('[data-saved]').value = name.trim();
        msg('설정을 저장했습니다.');
      } else if (b.hasAttribute('data-load')) {
        replace(loadSetup(el<HTMLSelectElement>('[data-saved]').value), '설정을 불러왔습니다.');
      } else if (b.hasAttribute('data-export') && setup) downloadJson('zombie-shot-setup.json', serializeSetup(setup));
    } catch (err) {
      msg((err as Error).message);
    }
  };
  arena();
  refresh();
  saves();
  return {
    current: prepared,
    destroy() {
      alive = false;
      root.onclick = root.onchange = null;
    },
  };
}
