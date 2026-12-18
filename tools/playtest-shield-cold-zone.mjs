import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { loadGame, playFight } from './playtest-linear-run.mjs';

const variants = [
  [], ['carapace'], ['carapace', 'regeneration'], ['carapace', 'undying'], ['carapace', 'division'],
  ['carapace', 'symbiosis'], ['carapace', 'hiveMind'], ['lowTemperature', 'overgrowth'], ['carapace', 'lowTemperature'],
];
const builds = {
  '직접': { opening: [['reinforced', 'follow_up', 'reinforced', 'finisher']] },
  '다단': { opening: [['split_round', 'split_round', 'copy', 'follow_up']], gear: { barrel: 'matchBarrel' } },
  '상처': { opening: [['serrated_round', 'wounding_round', 'split_round', 'standard']] },
  '취약': { opening: [['vulnerability', 'reinforced', 'standard', 'finisher']] },
  '폭발': { opening: [['explosive', 'highExplosive', 'dispersal', 'standard']] },
  '인접 폭발치': { opening: [['vulnerability', 'amplify_round', 'dispersal', 'standard']], gear: { rail: 'irFlashlight' } },
  '열': { opening: [['overheat_round', 'standard', 'standard', 'standard'],
    ['vent_round', 'reinforced', 'follow_up', 'standard']] },
  '지원·다중 턴': { opening: [['wounding_round', 'vulnerability', 'standard', 'insulate_round'],
    ['preserve_round', 'reinforced', 'follow_up', 'standard']] },
};
const server = await createServer({ logLevel: 'error', server: { hmr: false } });
try {
  const g = await loadGame(server);
  const results = [];
  for (const id of ['tank', 'nest', 'furnace', 'extraction-gate']) {
    const stage = g.RUN_ENCOUNTERS.find(e => e.id === id);
    const late = id !== 'tank';
    for (const appliedMutationIds of variants) {
      assert.ok(g.compatibleMutations(stage.enemies, appliedMutationIds));
      for (const [build, { opening, gear }] of Object.entries(builds)) {
        const ownedAmmo = late ? { reinforced: 2, follow_up: 1 } : {};
        for (const round of opening.flat()) if (round !== 'standard') ownedAmmo[round] = (ownedAmmo[round] ?? 0) + 1;
        const attachments = { ...(late && { magazine: 'extendedMagazine', grip: 'texturedGrip' }), ...gear };
        const recipes = late ? opening.map(rounds => [...rounds, 'standard']) : opening;
        const { hp, shots, turns, cause, closest, volleys } = playFight(g,
          { schedule: [{ stage, appliedMutationIds }], depth: 1, hp: g.RUN_TUNING.hp, ownedAmmo, attachments }, recipes);
        results.push({ id, build, appliedMutationIds, hp, shots, turns, cause, closest, targets: volleys.map(v => v.targetId) });
      }
    }
  }
  const stage = g.RUN_ENCOUNTERS.find(e => e.id === 'furnace');
  const stock = { reinforced: 2, follow_up: 1 };
  const equipment = { magazine: 'extendedMagazine', grip: 'texturedGrip' };
  const focus = ['e3', 'e2'].map(first => {
    const targets = first === 'e3' ? ['e3', 'e3', 'e1'] : ['e2', 'e3', 'e2'];
    return { targets, ...playFight(g, { schedule: [{ stage, appliedMutationIds: ['carapace', 'hiveMind'] }],
      depth: 1, hp: g.RUN_TUNING.hp, ownedAmmo: stock, attachments: equipment }, [Array(5).fill('standard')], targets) };
  });
  const tank = g.RUN_ENCOUNTERS.find(e => e.id === 'tank');
  const concentration = [
    [['reinforced', 'reinforced'], ['insulate_round']],
    [['reinforced'], ['reinforced', 'insulate_round']],
  ].map(plan => {
    let encounter = g.startLabEncounter(tank, { reinforced: 2, insulate_round: 1 }, 'e2', g.RUN_TUNING.hp, ['carapace']);
    for (const magazine of plan) encounter = [...g.resolveLabVolley(encounter, magazine)].at(-1).state;
    return { plan, absorbed: encounter.stats.absorbed, removed: encounter.stats.hpRemoved, remaining: encounter.enemies[1].hp };
  });
  console.log(JSON.stringify({ results, focus, concentration }, null, 2));
} finally { await server.close(); }
