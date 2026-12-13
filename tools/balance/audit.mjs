import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { relative } from 'node:path';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { builds, policies } from './plans.mjs';
import { controls } from './controls.mjs';
import { simulate } from './runs.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
async function bundle(ref, variant) {
  // 같은 평가기로 과거 소스를 읽는다. 현재 작업 트리와 의존성은 건드리지 않는다.
  const modules = ['run/campaign','run/content','run/inventory','run/encounters','run/save','prototype/labEncounter',
    'prototype/mutations','prototype/rules','data/attachmentDefinitions','combat/AttachmentLoadout'];
  if (variant) modules.push('run/economy');
  const contents = modules.map(path => "export * from './src/" + path + "';").join('\n')
    + "export { seededRandom } from './src/exploration/ExplorationRun';"
    + "export { decisionTarget } from './src/simulation/DecisionPolicy';";
  const plugins = ref ? [{ name: 'revision', setup(b) {
    b.onLoad({ filter: /\.ts$/ }, ({ path }) => {
      const file = relative(process.cwd(), path).replaceAll('\\','/');
      if (file.startsWith('src/')) return { contents: git('show', ref + ':' + file), loader: 'ts' };
    });
  } }] : [];
  const result = await build({ stdin: { contents, loader: 'ts', resolveDir: process.cwd() },
    bundle: true, platform: 'node', format: 'esm', write: false, plugins });
  return result.outputFiles[0].text;
}

// 같은 실험 설정을 기록용 카탈로그와 실행 워커에 적용한다. 이전 감사는 원래 설정을 그대로 쓴다.
function configure(g, variant) {
  if (variant === 'uniform') g.RUN_TUNING.rewardStrength = { normal: 0, danger: 0 };
  if (['uniform', 'weighted', 'duplicate'].includes(variant)) g.RUN_TUNING.firstReroll = 1;
}

if (!isMainThread) {
  const g = await import('data:text/javascript;base64,' + Buffer.from(workerData.code).toString('base64'));
  configure(g, workerData.variant);
  parentPort.on('message', job => {
    try {
      parentPort.postMessage({ result: job.seed ? simulate(g,job) : controls(g,job) });
    } catch (e) {
      parentPort.postMessage({ error: JSON.stringify(job) + ' ' + e.stack.replaceAll(/data:.*?base64,[a-zA-Z0-9+/=]+/g,'game') });
    }
  });
} else {
  const [dest, set = 'dev', countArg, version = 'working', mode = 'all', variant] = process.argv.slice(2);
  const settings = { dev: [11000, 48], regression: [51000, 12], holdout: [91000, 64] };
  if (!dest || !(set in settings)) throw Error('출력 폴더, dev/regression/holdout, 시드 수, 리비전, 실행 종류를 확인하세요.');
  const [first, defaultCount] = settings[set];
  const count = Number(countArg ?? defaultCount);
  if (!Number.isSafeInteger(count) || count < 1 || count > 10000) throw Error('시드 수 오류');
  if (!['all','runs','controls','goals',...policies].includes(mode)) throw Error('정책 이름 오류');
  if (variant && !['base','uniform','weighted','duplicate','free','combined','length'].includes(variant)) throw Error('획득 실험 이름 오류');
  const ref = version === 'working' ? undefined : git('rev-parse','--verify',version + '^{commit}');
  const code = await bundle(ref, variant);
  const g = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
  configure(g, variant);
  const selected = variant ? ['threat','synergy','resource','adaptive','search'] : policies;
  const tasks = [];
  const seed = i => 'audit-p220-' + (first + i);
  if (mode === 'all' || mode === 'controls') g.RUN_ENCOUNTERS.forEach((_,index) => tasks.push({ index }));
  for (let i = 0; i < count; i++) {
    for (const policy of selected) if (['all','runs',policy].includes(mode))
      tasks.push({ variant, policy, seed: seed(i), goal: 'adaptive' });
    if (['all','goals'].includes(mode) && i < Math.ceil(count / 3)) for (const goal of Object.keys(builds))
      if (goal !== 'adaptive') tasks.push({ variant, policy: 'adaptive', seed: seed(i), goal });
  }
  mkdirSync(dest,{ recursive:true });
  const info = { variant, source: ref ?? '작업본', hash: createHash('sha256').update(code).digest('hex'), set, count, first, mode,
    ammo: g.ammo, attachments: g.ATTACHMENT_DEFINITIONS, tuning: g.RUN_TUNING, stages: g.RUN_ENCOUNTERS.map(x => [x.id,x.name]), builds };
  writeFileSync(dest + '/catalog.json', JSON.stringify(info, null, 2));
  const rows = [];
  let n = 0;
  const threads = Math.min(8, availableParallelism(), tasks.length);
  const start = Date.now();
  await Promise.all(Array.from({ length: threads }, () => new Promise((done, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { code, variant } });
    worker.on('error',reject);
    let idx;
    function dispatch() {
      idx = n++;
      if (idx < tasks.length) worker.postMessage(tasks[idx]);
      else worker.terminate().then(done);
    }
    worker.on('message', ({ result, error }) => {
      if (error) return reject(Error(error));
      rows[idx] = result;
      dispatch();
    });
    dispatch();
  })));
  for (const [name, result] of [['runs',rows.filter(r => r.seed)],['controls',rows.filter(Array.isArray).flat()]]) {
    writeFileSync(dest + '/' + name + '.json', JSON.stringify(result));
    console.log(name, result.length);
  }
  console.log('경과', (Date.now() - start) / 1000, '초');
}
