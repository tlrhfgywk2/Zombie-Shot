import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const bundle = await build({
  stdin: { contents: "export * from './src/prototype/labPresets'; export * from './src/prototype/labCalibration'; export { ammo } from './src/prototype/rules';",
    resolveDir: root, sourcefile: 'calibrate-fixtures.ts', loader: 'ts' },
  bundle: true, write: false, platform: 'node', format: 'esm', metafile: true,
});
const { calibrate, STAGES, BUILDS, SCENARIOS, ammo } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
function run(stageId, buildId, policy) {
  const stage = STAGES.find(s => s.id === stageId), build = BUILDS.find(b => b.id === buildId);
  if (!stage || !build) throw new Error('Unknown stage/build: ' + stageId + '/' + buildId);
  return calibrate(stage, build, policy);
}
const recommended = SCENARIOS.map(s => run(s.stageId, s.buildId));
const comparisons = [
  ...SCENARIOS.flatMap(s => s.alternatives.map(id => run(s.stageId, id))),
  run('T11', 'B0'), run('T12', 'B2', 'free-summon-slot'),
];
const sources = {};
for (const path of Object.keys(bundle.metafile.inputs).filter(path => path.startsWith('src/')).sort()) {
  const content = (await readFile(new URL('../' + path, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
  sources[path] = createHash('sha256').update(content).digest('hex');
}
const report = {
  version: 1, checkedOutRevision: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  sourceModifiedSinceRevision: Boolean(execFileSync('git', ['status', '--porcelain', '--', ...Object.keys(sources)], { cwd: root, encoding: 'utf8' }).trim()),
  sourceHashes: sources, catalog: Object.keys(ammo),
  policy: 'First visible target, then normal retargeting. Repeat complete build magazine while available; otherwise explicitly switch to an all-standard magazine. Action limit 40; three or more fallback magazines count as long cleanup. No RNG draws.',
  comparisonPolicy: 'free-summon-slot targets the first living child on action two, then the first living mother on action three.',
  fixtures: { stages: STAGES, builds: BUILDS, scenarios: SCENARIOS }, recommended, comparisons,
};
console.table([...recommended, ...comparisons].map(r => ({
  stage: r.stageId, build: r.buildId, policy: r.policy, outcome: r.outcome, actions: r.actions, fired: r.cartridges,
  removed: r.hpRemoved, kills: r.kills, spawned: r.summons, collapsed: r.collapses, skipped: r.skippedSummons, fallback: r.fallbackActions,
})));
if (process.argv.includes('--write')) {
  const dir = new URL('../docs/validation/combat-lab/', import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('calibration.json', dir), JSON.stringify(report, null, 2) + '\n');
}
