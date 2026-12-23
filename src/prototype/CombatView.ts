import { labTrial } from './labTrial';
import { isArchivedStage } from './labStorage';
import { isNewEnemy } from './metamorphosis';
import { MONSTERS } from './labArena';
import { mountAmmoTooltips } from './AmmoTooltips';
import { BUILD_LABEL } from '../buildInfo';
import { GamePresentation } from '../presentation/GamePresentation';
import { combatField, renderCombatField } from './CombatField';
import { CombatController } from './CombatController';
import { mountCombatPlanner } from './CombatPlanner';
import { customSetup, mountSetupEditor } from './SetupEditor';
import { type LabFrame } from './labEncounter';
import {
  BUILDS,
  SCENARIOS,
  STAGES,
  matchesRecommendation,
  type BuildPreset,
  type LabSetup,
  type ScenarioPreset,
} from './labPresets';
import { downloadJson } from './labDom';
import { knownAmmo as ammo, isRound } from './rules';
import './combat.css';
import './laboratory.css';

const format = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
function pairing(scenario: ScenarioPreset, build?: BuildPreset): LabSetup {
  return structuredClone({
    version: 1,
    stage: STAGES.find((s) => s.id === scenario.stageId)!,
    build: build ?? BUILDS.find((b) => b.id === scenario.buildId)!,
  });
}
const buildOptions = () => BUILDS.map((b) => `<option value="${b.id}">${b.id} · ${b.name}</option>`).join('');
export function mountCombat(root: HTMLElement) {
  root.innerHTML = `<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${BUILD_LABEL}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${SCENARIOS.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${combatField}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${buildOptions()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;
  const destroyAmmoTooltips = mountAmmoTooltips(root);
  const el = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const main = el('main');
  let scenario = SCENARIOS[0]!;
  let screen: 'scenarios' | 'editor' | 'run' = 'scenarios';
  let previousBuild: BuildPreset | undefined = structuredClone(BUILDS[0]!);
  let hasCurrentBuild = false;
  let editor: ReturnType<typeof mountSetupEditor> | undefined;
  let savedDraft: LabSetup | undefined;
  const canvasHost = document.createElement('div');
  canvasHost.className = 'lab-scene';
  el('.scene-dock').append(canvasHost);
  const scene = new GamePresentation(canvasHost);
  let original = pairing(scenario);
  let game = new CombatController(original, renderCombat);
  let planner = mountCombatPlanner(el('.lab-planner'), game, () => screen === 'run');
  scene.onSelectTarget = (id) => {
    if (screen === 'run') game.selectTarget(id);
  };

  function switchScreen(next: typeof screen) {
    if (screen === 'run') {
      previousBuild = game.state.deck ? original.build : game.currentBuild();
      game.cancel();
    }
    if (screen === 'editor') {
      savedDraft = editor?.current();
      previousBuild = savedDraft?.build;
      hasCurrentBuild = true;
      editor?.destroy();
      editor = undefined;
    }
    screen = next;
    main.dataset.screen = next;
    main.dataset.phase = next === 'run' ? game.state.phase : next;
    el('.scenario-hub').hidden = next !== 'scenarios';
    el('.setup-screen').hidden = next !== 'editor';
    el('.run-screen').hidden = next !== 'run';
    root
      .querySelectorAll<HTMLElement>('[data-nav]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nav === next)));
    scene.resetLabScene();
    main.scrollTop = 0;
  }
  function openHub() {
    switchScreen('scenarios');
    el('.scene-dock').append(canvasHost);
    renderHub();
  }
  function openEditor(setup: LabSetup) {
    switchScreen('editor');
    editor = mountSetupEditor(el('.setup-screen'), setup, start);
  }
  function start(setup: LabSetup) {
    switchScreen('run');
    el('.run-scene-dock').append(canvasHost);
    hasCurrentBuild = true;
    original = structuredClone(setup);
    const trial = labTrial(original);
    const archived = isArchivedStage(original.stage);
    el('[data-edit-copy]').hidden = archived;
    el('.compare-build').hidden = archived;
    planner.destroy();
    const container = el('.lab-planner');
    const fresh = container.cloneNode(false) as HTMLElement;
    container.replaceWith(fresh);
    game = new CombatController(trial?.setup ?? original, renderCombat, trial?.hp, [], 'current', trial?.seed);
    planner = mountCombatPlanner(fresh, game, () => screen === 'run', trial ? 'extraction' : 'laboratory');
    renderCombat('reset');
  }
  function renderHub() {
    const { stage, build } = pairing(scenario);
    el('.stage-list').innerHTML = SCENARIOS.map(
      (s) =>
        `<button data-stage="${s.id}" aria-pressed="${s.id === scenario.id}"><small>${s.id}</small><b>${STAGES.find((t) => t.id === s.stageId)!.name}</b></button>`,
    ).join('');
    el('.scenario-caption').innerHTML =
      `<div class="section-title"><span class="stage-tag">${stage.id} · ${scenario.difficulty}</span><small>감염체 ${stage.enemies.length}마리</small></div><h2>${stage.name}</h2><p>${stage.purpose}</p>`;
    scene.resetLabScene();
    scene.setAttachments(build.attachments);
    scene.setLabEnemies(
      stage.enemies.map((e) => ({ ...e, ...e.position, maxHp: e.hp })),
      stage.enemies[0]!.id,
      stage.arena,
    );
    const alternatives = scenario.alternatives.map((id) => BUILDS.find((b) => b.id === id)!);
    el('.scenario-build').innerHTML =
      `<div class="section-title"><h3>${stage.enemies.some(e => isNewEnemy(e.archetype)) ? '작전 덱' : '추천 빌드'} · ${build.name}</h3><small>${build.id} / P220</small></div>
      <div class="recipe-strip">${build.magazine.map((r, i) => `<span data-family="${ammo[r].family}"><small>${i + 1}</small>${ammo[r].name}</span>`).join('')}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${hasCurrentBuild ? `<button data-current-build ${previousBuild ? '' : 'disabled'}>현재 빌드로 시작${previousBuild ? '' : ' · 빈 칸'}</button>` : ''}
      ${alternatives.map((b) => `<button data-alt="${b.id}">${b.id} 비교 · ${b.name}</button>`).join('')}</div>`;
  }
  function renderCombat(kind?: LabFrame['kind'] | 'reset') {
    if (screen !== 'run') return;
    const { state } = game;
    const setup = original;
    if (kind === 'reset') {
      scene.resetLabScene();
      planner.reset();
      el<HTMLSelectElement>('[data-run-build]').value =
        BUILDS.find((b) => b.id === setup.build.id)?.id ?? BUILDS[0]!.id;
    }
    const preview = game.preview();
    renderCombatField(root, scene, game, kind, state.deck ? preview : []);
    const recommended = (!!state.deck || !game.modified) && matchesRecommendation(setup, scenario);
    main.dataset.phase = state.phase;
    el('[data-stage-title]').textContent = setup.stage.name;
    el('.field-head h2').textContent = state.deck ? '내 체력 ' + state.playerHp : '전장';
    const stageLabel = isArchivedStage(setup.stage) ? '이전 판본' : STAGES.some(s => s.id === setup.stage.id) ? setup.stage.id : '사용자 전장';
    el('[data-run-id]').textContent = `${stageLabel} / ${setup.build.name} · ${recommended ? scenario.difficulty : '사용자 비교'}`;
    const ended = state.phase === 'victory' || state.phase === 'defeat';
    const result = el('.combat-result');
    result.hidden = !ended;
    if (ended) {
      const { stats } = state;
      const lastAction = game.frames.find((f) => f.kind === 'approach' && f.lethal);
      const outcome =
        state.phase === 'victory'
          ? '승리'
          : state.deck && lastAction?.kind === 'approach'
            ? MONSTERS[lastAction.state.enemies.find(e => e.id === lastAction.actorId)!.archetype].name + ' · 패배'
          : lastAction?.kind === 'approach' && lastAction.action === 'ranged'
            ? '포격 · 패배'
            : '접촉 · 패배';
      result.innerHTML = `<div class="section-title"><h2>${outcome}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${state.turns}회</b></span><span>활성화 <b>${stats.cartridges}발</b></span><span>체력 감소 <b>${format.format(stats.hpRemoved)}</b></span>${stats.damage.shock ? `<span>충격 피해 <b>${format.format(BigInt(stats.damage.shock))}</b></span>` : ''}<span>처치 <b>${stats.kills}</b></span><span>소환 <b>${stats.summons}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(stats.usedAmmo)
          .flatMap(([r, n]) => (isRound(r) ? [`${ammo[r].name} ${n}발`] : []))
          .join(' · ')}</p></details>`;
    }
    planner.render(preview);
  }
  root.addEventListener('click', click);
  function click(event: MouseEvent) {
    const b = (event.target as Element).closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.nav === 'scenarios') {
      if (screen !== 'scenarios') openHub();
    } else if (d.nav === 'editor') {
      if (screen !== 'editor') openEditor(screen === 'run' && !isArchivedStage(original.stage) ? structuredClone(original) : (savedDraft ?? customSetup()));
    } else if (d.stage) {
      scenario = SCENARIOS.find((s) => s.id === d.stage)!;
      renderHub();
    } else if (d.startRecommended !== undefined) start(pairing(scenario));
    else if (d.currentBuild !== undefined && previousBuild) start(pairing(scenario, previousBuild));
    else if (d.alt)
      start(
        pairing(
          scenario,
          BUILDS.find((b) => b.id === d.alt),
        ),
      );
    else if (d.editStage !== undefined) openEditor(pairing(scenario));
    else if (d.target) game.selectTarget(d.target);
    else if (d.retry !== undefined) game.reset();
    else if (d.restore !== undefined) start(pairing(scenario));
    else if (d.editCopy !== undefined) openEditor(structuredClone(original));
    else if (d.applyBuild !== undefined)
      start({ ...original, build: BUILDS.find((b) => b.id === el<HTMLSelectElement>('[data-run-build]').value)! });
    else if (d.resultJson !== undefined && (game.state.finalStock || game.state.deck)) {
      const { state } = game;
      downloadJson(
        'zombie-shot-result.json',
        JSON.stringify(
          {
            version: 1,
            revision: BUILD_LABEL,
            setup: original,
            outcome: state.phase,
            turns: state.turns,
            ...state.stats,
            remainingBeforeRestore: state.finalStock,
            ...(state.deck ? { deck: state.deck } : { restoredStock: state.remainingAmmo }),
            actions: game.history,
          },
          null,
          2,
        ),
      );
    }
  }
  openHub();
  return () => {
    game.cancel();
    editor?.destroy();
    planner.destroy();
    scene.destroy();
    root.removeEventListener('click', click);
    destroyAmmoTooltips();
    root.replaceChildren();
  };
}
