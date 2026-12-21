import { createServer } from 'vite';
import { loadGame } from './playtest-linear-run.mjs';
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const g = await loadGame(server);
  const samples = Number(process.argv[2] ?? 12);
  const rows = [];
  const examples = { oldDeck: g.createV19Operation('이전 덱') };
  for (let i = 0; i < samples; i++)
    for (const path of [
      [1, 1],
      [2, 1],
      [1, 2],
      [2, 2],
    ]) {
      const seed = 'v004-' + i;
      let run = g.createOperation(seed);
      const row = { seed, path: path.join(''), bosses: [] };
      rows.push(row);
      while (run.phase !== 'death' && run.depth <= 8) {
        const key = run.phase === 'route' ? 'route' + run.depth : run.phase;
        if (!examples[key]) examples[key] = run;
        if (run.phase === 'combat' && g.currentEncounter(run).kind === 'boss') {
          row.bosses.push({ floor: g.floorAt(run.depth, run.version), hp: run.hp, tickets: run.credits });
        }
        const next = g.playFourStep(run, path);
        assert.notEqual(next, run, '진행 정지 ' + key);
        const action = next.log.at(-1);
        if (action.type === 'fight' && action.kind === 'boss') {
          Object.assign(row.bosses.at(-1), {
            won: next.phase !== 'death',
            turns: action.result.turns,
            waves: action.result.details.waves,
          });
        }
        if (run.phase === 'combat' && g.currentEncounter(run).zone) {
          row.zone = g.currentEncounter(run).zone;
          examples[row.zone] ??= run;
        }
        run = next;
      }
      row.depth = run.depth;
      row.credits = run.credits;
      row.cause = run.phase === 'death' ? run.log.at(-1).result.deathCause : null;
      if (run.depth > 4) examples.second ??= run;
      assert.deepEqual(g.readRun({ getItem: () => JSON.stringify(run) }, true, 'deck'), run);
    }
  if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify({ samples, rows }, null, 2) + '\n');
  if (process.argv[4]) {
    // 별도 UI 점검용 분기. 본 표본에는 더하지 않는다.
    if (examples.mod) {
      let alt = examples.mod;
      alt = g.selectMod(alt, alt.modOffers[0], alt.revision);
      alt = g.selectCopy(alt, alt.copies.find((c) => c.round === 'standard').id, alt.revision);
      alt = g.resolveModification(alt, alt.revision);
      for (let n = 0; n < 4 && alt.phase !== 'shop'; n++) alt = g.playFourStep(alt);
      if (alt.phase === 'shop') examples.modifiedShop = alt;
    }
    writeFileSync(process.argv[4], JSON.stringify(examples));
  }
  if (process.argv[5]) {
    const { operationAmmo, deckPreserve } = await server.ssrLoadModule('/src/prototype/ammoCatalog.ts');
    const catalog = { ...operationAmmo, preserve_round: deckPreserve };
    const mods = Object.fromEntries(Object.keys(catalog).map((r) => [r, g.modIds.filter((m) => g.compatible(m, r))]));
    writeFileSync(
      process.argv[5],
      JSON.stringify({ version: g.RUN_VERSION, catalog, mods, effects: g.MODS, perks: g.PERKS, zones: g.ZONES }, null, 2) + '\n'
    );
  }
  for (const path of ['11', '21', '12', '22']) {
    const runs = rows.filter((r) => r.path === path);
    const average = (values) => (values.length ? +(values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : null);
    for (const floor of [1, 2]) {
      const bosses = runs.flatMap((r) => r.bosses).filter((b) => b.floor === floor);
      console.log({
        path,
        floor,
        samples,
        entered: bosses.length,
        hp: average(bosses.map((b) => b.hp)),
        tickets: average(bosses.map((b) => b.tickets)),
        waves: average(bosses.map((b) => b.waves)),
        wins: bosses.filter((b) => b.won).length,
      });
    }
    console.log(
      '경로별 도달',
      runs.map((r) => r.depth),
      '생존',
      runs.find((r) => r.depth > 4)?.seed
    );
  }
} finally {
  await server.close();
}
