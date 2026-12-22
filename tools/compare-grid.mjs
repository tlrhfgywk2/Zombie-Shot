import assert from 'node:assert/strict';
import { createServer } from 'vite';

// 첫 번째 경로로 2층 수문까지만 비교한다. 미터 작전의 실제 발사 입력을 격자에서 재생한다.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { createV20Operation, finishFight } = await server.ssrLoadModule('/src/run/campaign.ts');
  const { playFourStep } = await server.ssrLoadModule('/src/simulation/FourEncounterPolicy.ts');
  const results = [];
  for (const rule of ['meters', 'grid-v1']) {
    const summary = { 판정: rule, 첫수문: 0, 둘째수문: 0, 접촉: 0, 충격파: 0, 포격: 0, 파열: 0, 독성: 0, 생존: 0 };
    const causes = { contact: '접촉', shockwave: '충격파', artillery: '포격', rupture: '파열', poison: '독성' };
    for (let i = 0; i < 32; i++) {
      const seed = 'v004-' + i;
      let run = createV20Operation(seed, 'LOCAL', seed, 'deck', rule);
      const inputs = results[i] ?? [];
      while (run.phase !== 'death' && !(run.depth === 8 && run.phase === 'results')) {
        if (run.phase === 'combat' && run.depth === 4) summary.첫수문++;
        if (run.phase === 'combat' && run.depth === 8) summary.둘째수문++;
        const index = run.revision;
        const source = inputs[index];
        run = source?.type === 'fight'
          ? finishFight(run, source.encounterId, source.volleys, index)
          : playFourStep(run);
        assert.equal(run.revision, index + 1, seed + ' 입력 거부 ' + index);
        const action = run.log.at(-1);
        const input = action.type === 'fight'
          ? { type: 'fight', encounterId: action.encounterId, volleys: action.volleys } : action;
        if (rule === 'meters') inputs.push(input);
        else assert.deepEqual(input, source, seed + ' 입력 불일치 ' + index);
      }
      results[i] = inputs;
      assert.equal(inputs.length, run.revision, seed);
      const cause = run.log.at(-1).result.deathCause;
      summary[cause ? causes[cause] : '생존']++;
    }
    console.table([summary]);
  }
} finally { await server.close(); }
