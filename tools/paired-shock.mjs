// 같은 작전 시드와 구매·사격 정책에서 선호 탄약만 바꿔 1층 보스까지 비교한다.
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { loadGame } from './playtest-linear-run.mjs';
import { sample } from './paired-recovery.mjs';

const families = {
  충격: ['pulse_shock_round', 'reserve_shock_round', 'shock_round'],
  상처: ['serrated_round', 'wounding_round', 'split_round'],
  폭발: ['highExplosive', 'dispersal', 'explosive'],
};
const count = Number(process.argv[3] ?? 64);
async function measure(root) {
  const server = await createServer({ root, configFile: false, server: { middlewareMode: true, hmr: false, ws: false } });
  try {
    const game = await loadGame(server);
    for (const [family, rounds] of Object.entries(families)) {
      let fights = 0, boss = 0, wins = 0, bossTurns = 0, used = 0, bossUsed = 0;
      for (let i = 0; i < count; i++) {
        sample(game, '충격비교-' + i, run => {
          const action = run.log.at(-1);
          if (action.type !== 'fight') return;
          fights++;
          const fired = rounds.some(r => action.result.details.usedAmmo[r]);
          if (fired) used++;
          if (run.depth !== 8) return;
          boss++;
          if (fired) bossUsed++;
          if (run.phase === 'results') wins++;
          bossTurns += action.result.turns;
        }, [...rounds, 'reinforced', 'follow_up', 'finisher']);
      }
      console.log(family, { 작전: count, 교전: fights, 선호탄발사교전: used, 보스진입: boss,
        보스선호탄발사: bossUsed, 보스승리: wins, 보스평균턴: boss && +(bossTurns / boss).toFixed(2) });
    }
  } finally { await server.close(); }
}
if (process.argv[2]) {
  console.log('변경 전');
  await measure(resolve(process.argv[2]));
}
console.log('현행');
await measure(process.cwd());
