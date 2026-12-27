// 기준 리비전과 현행 코드가 같은 판본 27 원장으로 동일한 다음 상태를 만드는지 확인한다.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';
import { hash, load, out, save } from './engine.mjs';

const revision = '12b58102a4fd5afae38f633d6568252554c98bf6';
async function resolver(directory) {
  const entries = ['campaign', 'save', 'saveLog'];
  const contents = entries.map(name => "export * from './src/run/" + name + "';").join('\n');
  const result = await build({
    stdin: { contents, resolveDir: directory }, nodePaths: [resolve('node_modules')],
    bundle: true, write: false, platform: 'node', format: 'esm',
  });
  return load(result.outputFiles[0].text);
}

function resume(game, raw) {
  const run = game.readRun({ getItem: () => raw }, false, 'deck', 27);
  assert.equal(run?.version, 27);
  assert.equal(game.serializeRun(run), raw);
  const { revision: rev, phase } = run;
  if (phase === 'shop') return game.rerollShop(run, rev);
  if (phase === 'results') return game.acknowledgeResults(run, rev);
  assert.equal(phase, 'combat');
  const id = game.currentEncounter(run).id;
  const { targetId, turns, deck } = game.replayFight(run, id, run.inFlight, rev).state;
  assert.equal(deck.chamber.id, 5);
  const { slots, reserveId } = run.draft;
  const cells = slots.flatMap((value, i) => value === null ? [] : [i]);
  const copyIds = cells.map(i => slots[i]);
  const magazine = copyIds.map(id => deck.hand.find(c => c.id === id).round);
  return game.commitVolley(run, id, { targetId, turn: turns, cells, copyIds, magazine, reserveId }, rev);
}

const directory = mkdtempSync(join(tmpdir(), 'zombie-shot-v27-'));
try {
  const archive = execFileSync('git', ['archive', revision, 'src'], { maxBuffer: 16 * 1024 ** 2 });
  execFileSync('tar', ['-xf', '-', '-C', directory], { input: archive });
  const original = await resolver(directory);
  const current = await resolver(process.cwd());
  assert.equal(original.createOperation('검증').version, 27);
  assert.equal(current.createOperation('검증').version, 28);
  const records = [];
  for (const name of ['heavyGrip', 'lightweightGrip', 'secondRoundGrip', 'postGrip', 'chamber']) {
    const path = 'src/run/fixtures/v27-' + name + '.json';
    const raw = readFileSync(path, 'utf8').trimEnd();
    const before = JSON.parse(raw);
    const expected = resume(original, raw);
    const resumed = resume(current, raw);
    assert.equal(resumed.revision, before.revision + 1);
    const next = current.serializeRun(resumed);
    assert.equal(next, original.serializeRun(expected));
    records.push({ path, seed: before.seed, revision: before.revision, sha256: hash(raw),
      action: resumed.log.at(-1).type, nextRevision: resumed.revision, nextSha256: hash(next) });
    console.log(name, before.seed, '저장과 다음 행동 일치', before.revision, '→', resumed.revision);
  }
  mkdirSync(out, { recursive: true });
  save(out + '/v27.json', JSON.stringify({ revision, records }, null, 2) + '\n');
} finally {
  rmSync(directory, { recursive: true, force: true });
}
