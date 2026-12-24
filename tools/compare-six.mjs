import { createServer } from 'vite';
import { isDeepStrictEqual } from 'node:util';
import { writeFileSync } from 'node:fs';

const server = await createServer({ server: { middlewareMode: true, ws: false, hmr: false, watch: null } });
const load = path => server.ssrLoadModule('/src/' + path + '.ts');
const { sixFixture } = await load('run/debug/sixFixture');
const { bossVolley } = await load('simulation/BossPolicy');
const { enterEncounter, currentEncounter, encounterDeckSeed, combatLoadout, finishFight } = await load('run/campaign');
const { startLabEncounter, resolveLabVolley, selectStartingTarget } = await load('prototype/labEncounter');
const { strikes } = await load('prototype/finalBoss');
const count = Number(process.argv[2] || 160);
const capacities = (process.argv[3] || '3,4,5,6').split(',').map(Number);
const builds = ['direct','blast','wound','shock','heat'];
let mismatches = 0, volleys = 0;
const rows = [];
const increment = (obj, key) => obj[key] = (obj[key] ?? 0) + 1;
function fight(depth, seed, strategy, build, capacity) {
  let run = sixFixture(depth, seed, build, capacity);
  run = enterEncounter(run, currentEncounter(run).id, 0, run.revision);
  const { stage, id } = currentEncounter(run);
  const kit = combatLoadout(run);
  let state = startLabEncounter(stage, run.ownedAmmo, undefined, 5, [], 'current', kit, encounterDeckSeed(run));
  const inputs = [];
  while (state.phase === 'planning') {
    const input = bossVolley(state, strategy);
    const aim = selectStartingTarget(state, input.targetId);
    const resolve = forecast => [...resolveLabVolley(aim, input.magazine, kit, 'current', { ...input, forecast })].at(-1).state;
    const prediction = resolve(true);
    state = resolve(false);
    if (!isDeepStrictEqual(prediction, state)) mismatches++;
    volleys++;
    inputs.push(input);
  }
  const end = finishFight(run, id, inputs, run.revision);
  if (end.log.at(-1)?.result?.combatHp !== state.playerHp || end.phase !== (state.phase === 'defeat' ? 'death' : depth === 22 ? 'victory' : 'results')
    || !isDeepStrictEqual(state.boss.finish, end.log.at(-1)?.result?.finish)) mismatches++;
  return state;
}
try {
  for (const capacity of capacities) for (const build of builds) {
    const prior = new Set();
    const qualified = new Set();
    for (const [depth, policy] of [[20,'focus'],[20,'interrupt'],[21,'full'],[21,'order'],[22,'full'],[22,'partial'],[22,'adaptive']]) {
      const row = { capacity, build, depth, policy, count, wins: 0, turns: {}, deaths: {}, eligible: 0, conditionalWins: 0 };
      for (let i = 0; i < count; i++) {
        const state = fight(depth, 'six-smoke-' + i, policy, build, capacity);
        const won = state.phase === 'victory';
        if (won) row.wins++;
        else increment(row.deaths, strikes[state.deathCause]);
        increment(row.turns, state.turns);
        if (depth === 20 || (depth === 21 ? prior : qualified).has(i)) {
          row.eligible++;
          if (won) {
            row.conditionalWins++;
            if (policy === 'interrupt') prior.add(i);
            if (policy === 'order') qualified.add(i);
          }
        }
      }
      rows.push(row);
      console.log(capacity, build, depth, policy, row.wins, row.conditionalWins, '/', row.eligible);
    }
  }
  const result = { count, volleys, mismatches, rows };
  if (process.argv[4]) writeFileSync(process.argv[4], JSON.stringify(result, null, 2) + '\n');
  console.log({ volleys, mismatches });
  if (mismatches) process.exitCode = 1;
} finally { await server.close(); }
