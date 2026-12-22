import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';
import { loadGame } from './playtest-linear-run.mjs';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const g = await loadGame(server);
  const hpRows = [];
  for (let floor = 1; floor <= 11; floor++) {
    const seen = new Set();
    for (let n = 0; n < 120; n++) for (let slot = 1; slot <= 4; slot++) {
      const depth = 4 * (floor-1) + slot;
      const seed = '장소-' + n;
      const current = g.routeOptions(seed,depth,[],'grid-v1',g.RUN_VERSION);
      const prior = g.routeOptions(seed,depth,[],'grid-v1',20);
      for (const [i, e] of current.entries()) {
        const key = [slot, e.kind, e.stage.id].join('/');
        if (seen.has(key)) continue;
        seen.add(key);
        assert.equal(e.stage.id,prior[i].stage.id);
        const enemies = e.stage.enemies;
        const hp = enemies.map(m => m.hp);
        hpRows.push({ floor, slot, branch:e.branch, stage:e.stage.id, kind:e.kind, seed,
          old: prior[i].stage.enemies.map(m => m.hp), hp, total: hp.reduce((a,b) => a+b,0),
          grown: enemies.map(m => g.spawnVitals(m,['overgrowth']).maxHp) });
      }
    }
    assert.equal(seen.size,floor === 1 ? 15 : 32);
  }
  writeFileSync('docs/validation/eleven/hp.json', JSON.stringify(hpRows) + '\n');
  const rows = [], stress = [];
  const paths = [[1,1],[1,2],[2,1],[2,2]];
  // 모의 실행에서만 진행 불능과 비정상적인 대기열을 감시한다.
  function fight(run) {
    let peak = 0, queue = 0, nonDecreasing = 0, healed = 0, heals = 0;
    let previous = Infinity;
    const bosses = [];
    const { state, volleys } = g.playFourFight(run, (s, beforePlanning) => {
      assert.ok(s.turns < 100 && s.enemies.some(e => e.hp) && s.divisionQueue.length <= 4, run.seed + ' 진행 확인');
      peak = Math.max(peak, s.enemies.filter(e => e.hp).length);
      queue = Math.max(queue, s.divisionQueue.length);
      const boss = s.enemies.find(e => e.archetype === 'colossus');
      if (boss) {
        if (boss.hp >= previous) nonDecreasing++;
        // 직전 적 행동 직후부터 준비 시작까지의 순수 재생만 센다. 부활과 사격 중 흡수는 제외한다.
        const before = beforePlanning?.enemies.find(e => e.id === boss.id)?.hp;
        if (before && boss.hp > before) {
          heals++;
          healed += boss.hp - before;
        }
        previous = boss.hp;
        bosses.push(boss.hp);
      }
    });
    const next = g.finishFight(run, g.currentEncounter(run).id, volleys, run.revision);
    assert.notEqual(next, run);
    const { result } = next.log.at(-1);
    assert.equal(result.combatHp, state.playerHp);
    const row = { turns: result.turns, hp: result.combatHp, peak, queue,
      ...(bosses.length && { waves: result.details.waves, nonDecreasing, heals, healed, bosses }) };
    return { next, row };
  }
  for (let i = 0; i < 32; i++) for (const path of paths) for (const make of [g.createV20Operation, g.createOperation]) {
    let run = make('v004-' + i);
    const fights = [];
    while (!['death','victory'].includes(run.phase) && run.depth <= 44) {
      const prior = run;
      if (run.phase === 'combat') {
        const { next, row } = fight(run);
        fights.push(row);
        run = next;
      } else run = g.playFourStep(run, path);
      assert.equal(run.revision, prior.revision + 1);
      assert.ok(run.revision < 1000);
    }
    rows.push({ seed: run.seed, path: path.join(''), rules: run.generation, cleared: run.encounters, fights });
  }
  for (const n of [12,32]) for (const path of [...paths.map(p => p.join('')), '전체']) {
    for (const rules of [g.FOUR_GENERATION, 'eleven-v1']) {
      const group = rows.filter(r => +r.seed.slice(5) < n && (path === '전체' || r.path === path) && r.rules === rules);
      const reached = group.filter(r => r.fights[3]), cleared = reached.filter(r => r.cleared >= 4);
      const avg = a => a.length ? (a.reduce((x,y) => x+y,0)/a.length).toFixed(2) : '—';
      console.log(n, path, rules, group.length, [0,1,2,3].map(k => group.filter(r => r.cleared === k).length).join('/'),
        reached.length, cleared.length, avg(cleared.map(r => r.fights[3].hp)), avg(reached.map(r => r.fights[3].turns)),
        Math.max(...group.map(r => r.cleared)));
    }
  }
  // 별도 강제 배치. 시작 덱·체력을 그대로 두고 후반 수문을 검증한다.
  for (const depth of [8,24,40,44]) for (let i = 0; i < 12; i++) {
    const run = g.createOperation('v004-' + i);
    run.depth = depth;
    run.encounters = depth - 1;
    run.schedule[3] = g.routeOptions(run.seed, depth, [], run.distanceRule, run.version)[0];
    const active = g.playFourStep(run);
    const { row } = fight(active);
    stress.push({ seed: run.seed, depth, mutations: g.currentEncounter(active).appliedMutationIds, ...row });
  }
  writeFileSync('docs/validation/eleven/paired.json', JSON.stringify({ rows, stress }) + '\n');
} finally { await server.close(); }
