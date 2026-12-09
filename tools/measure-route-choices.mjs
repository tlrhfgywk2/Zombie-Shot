import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ logLevel: 'error', server: { hmr: false } });
try {
  const { createRun, routeChoices, RUN_TUNING } = await server.ssrLoadModule('/src/run/legacy/branching/campaign.ts');
  const { measureRun } = await server.ssrLoadModule('/src/simulation/DemoMeasurement.ts');
  const seeds = 512;
  const mix = Object.fromEntries(Object.keys(RUN_TUNING.weights).map(k => [k, 0]));
  const forks = { two: 0, three: 0, noncombat: 0 };
  const free = [0, 0, 0];
  for (let i = 0; i < seeds; i++) {
    const run = createRun('갈래길-표본-' + i);
    free[routeChoices(run).findIndex(c => c.known)]++;
    for (const row of run.route.slice(0, -1)) {
      forks[row.length === 2 ? 'two' : 'three']++;
      if (row.every(n => !n.stage)) forks.noncombat++;
      assert.equal(new Set(row.map(n => n.kind)).size, row.length);
      row.forEach(n => mix[n.kind]++);
    }
  }
  const policies = {};
  for (const policy of ['direct', 'wound']) {
    const stats = { runs: 32, victories: 0, deaths: 0, growth: 0, heal: 0, shops: 0, supply: 0, medical: 0 };
    for (let i = 0; i < stats.runs; i++) {
      const run = measureRun('갈래길-플레이-' + i, policy, '표본', 'surplus');
      stats[run.outcome === 'victory' ? 'victories' : 'deaths']++;
      stats.growth += Number(run.firstGrowthAt !== null);
      stats.heal += Number(run.selections.some(s => s.chosen === 'heal'));
      stats.shops += run.visits.filter(k => k === 'shop').length;
      stats.supply += run.visits.filter(k => k === 'supply').length;
      stats.medical += run.visits.filter(k => k === 'medical').length;
    }
    policies[policy] = stats;
  }
  console.log(JSON.stringify({ seeds, initialWeights: RUN_TUNING.weights, forks, offeredSlots: mix, firstFreePosition: free, policies }, null, 2));
} finally { await server.close(); }
