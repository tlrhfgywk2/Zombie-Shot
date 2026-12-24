import type { GamePresentation } from '../presentation/GamePresentation';
import { startBoss } from '../prototype/finalBoss';
import { finalStage, partSetup } from '../prototype/finalParts';
import { currentEncounter, type RunState } from './campaign';

const dialogue = {
  warden: [[0, '폐문 정지. 통로 확보.']],
  origin: [[0, ''], [.11, '감염원 반응 소실 확인.'], [.29, '작전 목표 달성. 복귀하라.'], [.49, ''],
    [.67, '감염 반응이…… 네 위치 전체에서 감지되고 있어.'], [.86, '기원체도 이 동굴이 키운 기관이었어.']],
  abyss: [[0, ''], [.23, '응답 바란다. 위치가 잡혔다.'], [.61, '……지금 나간다.']],
} as const;

// 전투 정산 후에만 재생한다. 건너뛰기와 자연 종료는 하나의 멱등한 출구를 쓴다.
export function mountConclusion(root: HTMLElement, canvas: HTMLElement, scene: GamePresentation, run: RunState, done: () => void) {
  const id = currentEncounter(run).finalBoss!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = { warden: 2200, origin: 13000, abyss: 6800 }[id];
  root.innerHTML = `<section class="conclusion"><div class="run-scene-dock"></div>
    <p role="status"></p><button type="button" data-skip>건너뛰기</button></section>`;
  root.querySelector('.run-scene-dock')!.append(canvas);
  const text = root.querySelector('p')!;
  const skip = root.querySelector('button')!;
  const last = [...run.log].reverse().find(a => a.type === 'fight');
  const boss = startBoss(id,4);
  boss.turn = last?.type === 'fight' ? last.result.turns : 1;
  boss.exposed = id === 'abyss';
  const stage = finalStage(id);
  const enemies = id === 'abyss' ? [partSetup('core',3)] : stage.enemies.filter(e => e.id !== 'hammer' && e.id !== 'claw');
  scene.resetLabScene();
  scene.setAttachments(run.attachments);
  scene.setLabEnemies(enemies.map(e => ({ ...e, ...e.position, maxHp: e.hp })),null,stage.arena,boss);
  const start = performance.now();
  let frame = 0, finished = false, revealed = false;
  function dispose() {
    finished = true;
    cancelAnimationFrame(frame);
    skip.removeEventListener('click', finish);
    document.removeEventListener('keydown', key);
    scene.resetLabScene();
  }
  function finish() {
    if (finished) return;
    dispose();
    done();
  }
  function key(e: KeyboardEvent) {
    if (e.key === 'Escape') finish();
  }
  function update(now: number) {
    if (finished) return;
    const progress = Math.min(1, (now - start) / duration);
    const message = [...dialogue[id]].reverse().find(([at]) => progress >= at)?.[1] ?? '';
    if (message !== text.textContent) text.textContent = message;
    if (id === 'origin' && progress >= .76 && !revealed) {
      revealed = true;
      const cavern = finalStage('abyss');
      scene.setLabEnemies(cavern.enemies.map(e => ({ ...e, ...e.position, maxHp:e.hp })), null, cavern.arena, startBoss('abyss',4));
    }
    if (revealed) scene.lowerWeapon(1);
    else scene.showConclusion(reduced ? (progress > .55 ? 1 : 0) : progress);
    if (progress === 1) finish();
    else frame = requestAnimationFrame(update);
  }
  skip.addEventListener('click', finish);
  document.addEventListener('keydown', key);
  skip.focus({ preventScroll: true });
  update(start);
  return dispose;
}
