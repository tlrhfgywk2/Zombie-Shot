import { createServer } from 'vite';
import { loadGame, playFight } from './playtest-linear-run.mjs';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

// 정해진 우선순위로 상점의 실제 재고만 구매한다. 테스트 도중 시드, 전투 수치, 승패를 주입하지 않는다.
const preferred = ['reinforced', 'follow_up', 'finisher', 'wounding_round', 'serrated_round', 'split_round', 'shock_round', 'pulse_shock_round', 'reserve_shock_round'];

export function playStep(game, entry) {
  if (entry.copies) {
    let next = game.playFourStep(entry);
    while (next.phase !== 'entry' && next.phase !== 'death') {
      const prior = next;
      next = game.playFourStep(next);
      assert.notEqual(next, prior);
    }
    return { next };
  }
  const id = game.currentEncounter(entry).id;
  const active = game.enterEncounter(entry, id, 0, entry.revision);
  const fight = playFight(game, active);
  const result = game.finishFight(active, id, fight.volleys, active.revision);
  if (result.phase === 'death') return { result, next: result };
  assert.equal(result.phase, 'results');
  let run = game.acknowledgeResults(result, result.revision);
  if (run.phase === 'reward') {
    const offer = game.ammoOptions(run).find(o => preferred.includes(o.effect.round));
    run = offer && !game.offerPreview(run, offer).overflow
      ? game.takeOffer(run, offer.id, run.revision) : game.advanceRun(run, run.revision);
  }
  assert.equal(run.phase, 'shop');
  const shop = run;
  for (let attempt = 0; attempt < 2; attempt++) {
    const offer = run.offers[2];
    const item = offer.effect.item;
    if ((['lightweightBarrel', 'texturedGrip'].includes(item) && !run.attachments.barrel && !run.attachments.grip)
      || item === 'openingExtendedMagazine') {
      const shortfall = offer.price - run.credits;
      if (!run.ammoMode && shortfall > 0 && shortfall <= (run.ownedAmmo.reinforced ?? 0)) {
        run = game.removeOwnedAmmo(run, run.revision, 'sell', 'reinforced', shortfall);
      }
      run = game.takeOffer(run, offer.id, run.revision);
      if (run.ownedAttachments.includes(item)) break;
    }
    if (!attempt) run = game.rerollShop(run, run.revision);
  }
  const before = run;
  const target = run.attachments.barrel ?? run.attachments.grip;
  if (target) run = game.upgradeAttachment(run, target, run.revision);
  return { result, shop, before, after: run, next: game.advanceRun(run, run.revision) };
}

async function measure() {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
  try {
    const game = await loadGame(server);
    const seed = process.argv[2] ?? '무한-46';
    const count = Number(process.argv[3] ?? 100);
    assert.ok(Number.isSafeInteger(count) && count > 0);
    const mode = process.argv[4] === 'legacy' ? 'legacy' : 'deck';
    let run = game.createV20Operation(seed, 'LOCAL', seed, mode);
    const size = game.floorSize(run.version);
    for (let i = 1; i <= count * size && run.phase === 'entry'; i++) {
      run = playStep(game, run).next;
      if (![size, 10 * size, 50 * size, 100 * size, count * size].includes(i) && run.phase !== 'death') continue;
      const values = new Map();
      const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
      assert.ok(game.writeRun(run, storage));
      const raw = values.get(game.storageKeys(mode,run.version).save);
      const start = performance.now();
      const restored = game.readRun(storage, true, mode);
      const elapsed = Math.round(performance.now() - start);
      assert.deepEqual(restored, run);
      console.log({ 방식: mode, 시드: seed, 마지막교전: game.positionLabel(i, run.version), 승리: run.encounters, 상태: run.phase,
        강화: run.attachmentLevels, 체력: run.hp, 보급권: run.credits, 저장바이트: Buffer.byteLength(raw), 재생밀리초: elapsed });
    }
  } finally { await server.close(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await measure();
