import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const bundle = await build({
  absWorkingDir: root, entryPoints: ['src/simulation/DemoMeasurement.ts'], bundle: true, write: false,
  platform: 'node', format: 'esm', metafile: true, logLevel: 'silent',
});
const module = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const inputs = Object.keys(bundle.metafile.inputs).sort();
const hash = createHash('sha256');
for (const path of [...inputs, 'tools/measure-demo.mjs']) {
  hash.update(path + '\0' + (await readFile(new URL('../' + path, import.meta.url), 'utf8')).replace(/\r\n/g, '\n') + '\0');
}
const sourceHash = hash.digest('hex');
const developmentOnly = process.argv.includes('--development');
const sets = developmentOnly ? { development: module.developmentSeeds } : {
  development: module.developmentSeeds, heldOut: module.heldOutSeeds,
};
const sum = numbers => numbers.reduce((total, n) => total + n, 0);
function range(numbers) {
  if (!numbers.length) return null;
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  return { min: sorted[0], median, max: sorted.at(-1) };
}
const totals = (run, key) => sum(run.fights.map(f => f[key]));
// 가정은 실제 대기 시간을 포함하지 않는다. 전투 지시는 탄창 편집과 표적 선택, 거래 지시는 상점·사건·보상 확인이다.
const decisionSeconds = {
  familiar: { volley: [12, 22], fork: [4, 10], transaction: [5, 11] },
  firstRun: { volley: [18, 34], fork: [8, 16], transaction: [9, 18] },
};
function summarize(run) {
  const turns = totals(run, 'turns');
  const animationMs = totals(run, 'animationMs');
  const modeledMinutes = Object.fromEntries(Object.entries(decisionSeconds).map(([group, d]) => [
    group, [0, 1].map(i => (turns * d.volley[i] + run.depth * d.fork[i] + run.transactionChoices * d.transaction[i] + animationMs / 1000) / 60),
  ]));
  const boss = run.visits.at(-1) === 'boss' ? run.fights.at(-1) : null;
  return {
    seed: run.seed, policy: run.policy, outcome: run.outcome, depth: run.depth, encounters: run.encounters, hp: run.hp,
    credits: run.credits, turns, shots: totals(run, 'shots'), hits: totals(run, 'hits'), damageTaken: totals(run, 'damageTaken'),
    animationSeconds: animationMs / 1000, transactions: run.transactionChoices, standardOnly: totals(run, 'standardOnly'),
    outOfSpecials: totals(run, 'outOfSpecials'), firstGrowthAt: run.firstGrowthAt, firstUsedGrowthAt: run.firstUsedGrowthAt,
    firstComboAt: run.firstComboAt,
    noUsableRewards: run.noUsableRewards, unaffordableShopVisits: run.unaffordableShopVisits,
    maxLiving: Math.max(...run.fights.map(f => f.maxLiving)), maxTurns: Math.max(...run.fights.map(f => f.turns)),
    danger: run.visits.filter(kind => kind === 'danger').length,
    bossTurns: boss?.turns ?? null, bossStandardOnly: boss?.standardOnly ?? null, bossOutOfSpecials: boss?.outOfSpecials ?? null,
    death: run.outcome === 'death' ? {
      stage: run.fights.at(-1).stage, cause: run.fights.at(-1).deathCause, enemy: run.fights.at(-1).fatalEnemy,
      opportunities: run.fights.at(-1).reactionTurns,
    } : null,
    rangedDamage: totals(run, 'rangedDamage'), rangedHits: totals(run, 'rangedHits'), fightTurns: run.fights.map(f => f.turns),
    ledger: run.ledger, finalCapacity: run.finalCapacity, finalStock: run.finalStock, firstAttachmentDepth: run.firstAttachmentDepth,
    modeledMinutes,
  };
}
function aggregate(rows) {
  const wins = rows.filter(r => r.outcome === 'victory');
  const metric = (key, group = wins) => range(group.map(r => r[key]).filter(value => value != null));
  const milestones = rows.filter(r => r.firstComboAt !== null);
  return {
    attempts: rows.length, wins: wins.length, deaths: [1, 2, 3].map(segment => rows.filter(
      r => r.outcome === 'death' && Math.ceil(r.depth / 6) === segment).length),
    deathCauses: Object.fromEntries(['contact', 'artillery', 'shockwave'].map(cause => [cause, rows.filter(r => r.death?.cause === cause).length])),
    attemptedBoss: rows.filter(r => r.bossTurns !== null).length, rangedHits: metric('rangedHits', rows),
    winningEncounters: metric('encounters'), winningTurns: metric('turns'), winningShots: metric('shots'), winningHits: metric('hits'),
    winningDamageTaken: metric('damageTaken'), winningAnimationSeconds: metric('animationSeconds'), bossTurns: metric('bossTurns', rows),
    bossStandardOnly: metric('bossStandardOnly', rows), bossOutOfSpecials: metric('bossOutOfSpecials', rows),
    observedComboRuns: milestones.length, firstComboFight: metric('firstComboAt', milestones),
    firstGrowthAfterFights: metric('firstGrowthAt', rows), firstUsedGrowthFight: metric('firstUsedGrowthAt', rows),
    allStandardTurns: metric('standardOnly', rows),
    outOfSpecialsTurns: metric('outOfSpecials', rows), unusableRewards: sum(rows.map(r => r.noUsableRewards)),
    unaffordableShops: sum(rows.map(r => r.unaffordableShopVisits)), longestFight: Math.max(...rows.map(r => r.maxTurns)),
  };
}
const summary = {};
const results = [];
const traces = {};
const economyComparison = {};
const stageSamples = new Map();
function summarizeEconomy(rows) {
  const ledger = key => sum(rows.map(r => r.ledger[key]));
  const entrants = rows.filter(r => r.ledger.shopEntry.length);
  return {
    runs: rows.length, wins: rows.filter(r => r.outcome === 'victory').length,
    earned: ledger('earned'), spent: ledger('spent'), proceeds: ledger('proceeds'), ammoRewarded: ledger('ammoRewarded'),
    ammoBought: ledger('ammoBought'), ammoSold: ledger('ammoSold'), ammoDiscarded: ledger('ammoDiscarded'),
    ammoExchanged: ledger('ammoExchanged'), attachmentsBought: ledger('attachmentsBought'), attachmentsAwarded: ledger('attachmentsAwarded'),
    upgrades: ledger('upgrades'), firstAttachmentDepth: range(rows.map(r => r.firstAttachmentDepth).filter(v => v !== null)),
    firstShopCreditsBeforeSales: range(entrants.map(r => r.ledger.shopEntry[0].credits)),
    firstShopSale: range(entrants.map(r => r.ledger.shopEntry[0].sale)),
    finalCredits: range(rows.map(r => r.credits)), finalCapacity: range(rows.map(r => r.finalCapacity)), finalStock: range(rows.map(r => r.finalStock)),
  };
}
for (const [set, seeds] of Object.entries(sets)) {
  const economyRows = { keep: [], surplus: [], liquidate: [], discard: [] };
  for (const policy of Object.keys(module.policyNames)) {
    const rows = [];
    for (const seed of seeds) {
      const run = module.measureRun(seed, policy, revision);
      const row = summarize(run);
      assert.ok(row.maxLiving <= 4 && row.depth <= 18);
      if (row.outcome === 'victory') assert.ok(row.depth === 18 && row.bossTurns > 0);
      if (seed === seeds[0]) traces[set + '/' + policy] = run;
      for (const fight of run.fights) {
        const samples = stageSamples.get(fight.stage) ?? [];
        samples.push(fight);
        stageSamples.set(fight.stage, samples);
      }
      economyRows.surplus.push(row);
      for (const mode of ['keep', 'liquidate', 'discard']) {
        economyRows[mode].push(summarize(module.measureRun(seed, policy, revision, mode)));
      }
      rows.push(row);
      results.push({ set, ...row });
    }
    summary[set + '/' + policy] = aggregate(rows);
  }
  economyComparison[set] = Object.fromEntries(Object.entries(economyRows).map(([mode, rows]) => [mode, summarizeEconomy(rows)]));
}
const stages = module.measureDeadlines().map(probe => {
  const sample = stageSamples.get(probe.stage) ?? [];
  const deaths = sample.filter(fight => fight.deathCause);
  return { ...probe, attempts: sample.length, wins: sample.length - deaths.length, turns: range(sample.map(f => f.turns)),
    observedFatalOpportunities: range(deaths.map(fight => fight.reactionTurns)), rangedDamage: sum(sample.map(f => f.rangedDamage)) };
});
console.table(Object.entries(summary).map(([policy, group]) => ({
  '표본/정책': policy, '탈출': group.wins + '/' + group.attempts, '완주 턴 중앙값': group.winningTurns?.median,
  '받은 피해 중앙값': group.winningDamageTaken?.median, '첫 조합 조우': group.firstComboFight?.median,
  '조합 관찰 수': group.observedComboRuns, '최장 전투(턴)': group.longestFight, '사용 불가 보상': group.unusableRewards,
})));
if (process.argv.includes('--write')) {
  const dir = new URL('../docs/validation/demo-run/', import.meta.url);
  await mkdir(dir, { recursive: true });
  const report = { revision, sourceHash, sets, decisionSeconds, summary, economyComparison, stages, results };
  await writeFile(new URL('balance.json', dir), JSON.stringify(report, null, 2) + '\n');
}
const traceArg = process.argv.find(arg => arg.startsWith('--trace='));
if (traceArg) {
  const out = traceArg.slice('--trace='.length);
  await writeFile(out, JSON.stringify({ revision, sourceHash, traces }, null, 2) + '\n');
}
