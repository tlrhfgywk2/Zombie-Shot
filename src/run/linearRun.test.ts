import { describe, expect, it } from 'vitest';
import { ATTACHMENT_DEFINITIONS, ATTACHMENT_ORDER, isAttachmentCompatible } from '../data/attachmentDefinitions';
import { missionResult, type MissionResult } from '../prototype/combatMission';
import { resolveLabVolley, selectStartingTarget, setMissionParticipation, startLabEncounter } from '../prototype/labEncounter';
import { isSupport } from '../prototype/ammoCatalog';
import { advanceRun, cancelExchange, createRun, currentEncounter, finishFight, removeOwnedAmmo, rerollShop, setEquipment, takeOffer,
  type FightResult, type RunState } from './campaign';
import { generateEncounters } from './content';
import { offerPreview, shopOffers } from './economy';
import { stockSize } from './inventory';
import { kit, offersScreen, titleScreen } from './RunScreens';
import { hasLegacyRun, readRun, RUN_SAVE_KEY, BRANCHING_SAVE_KEY, writeRun } from './save';
import legacy from './fixtures/v5-baggage-shop.json';

const restore = (run: RunState) => readRun({ getItem: () => JSON.stringify(run) }, true);
const advance = (s: RunState) => advanceRun(s, s.revision);
function report(run: RunState, outcome: MissionResult['status'] = 'skipped', hp = run.hp): FightResult {
  const m = currentEncounter(run).mission;
  return { hp, turns: 2, shots: 5, hits: 6, ...(m && { mission: { id: m.id, status: outcome } }) };
}
const win = (s: RunState, status?: MissionResult['status']) => finishFight(s, currentEncounter(s).id, report(s, status), s.revision);
function buy(s: RunState, offer = s.offers[0]!) { return takeOffer(s, offer.id, s.revision); }

describe('동굴 탈출 작전', () => {
  it('시드별 단일 일정에 교습·일반·위험·성채수를 배치하고, 표본은 고정 다수 조우에만 제시한다', () => {
    const kinds = new Set<string>();
    const formations = new Set<string>();
    for (let seed = 0; seed < 32; seed++) {
      const schedule = generateEncounters('검증' + seed);
      expect(schedule).toEqual(generateEncounters('검증' + seed));
      expect(schedule).toHaveLength(7);
      formations.add(schedule.map(e => e.stage.id).join(','));
      expect(schedule[0]!.mission).toBeUndefined();
      expect(schedule.at(-1)).toMatchObject({ kind: 'boss', stage: { id: 'extraction-gate' } });
      expect(schedule.at(-1)!.mission).toBeUndefined();
      expect(schedule.slice(1, -1).some(e => !e.mission)).toBe(true);
      let previous;
      for (const e of schedule) {
        if (!e.mission) continue;
        kinds.add(e.mission.kind);
        expect(e.mission.kind).not.toBe(previous);
        previous = e.mission.kind;
        if (e.mission.kind !== 'specimen') continue;
        expect(e.stage.enemies.length).toBeGreaterThanOrEqual(2);
        expect(e.stage.enemies.some(enemy => enemy.archetype === 'broodmother')).toBe(false);
        expect(e.stage.enemies.map(enemy => enemy.id)).toContain(e.mission.markedId);
      }
    }
    expect(kinds).toEqual(new Set(['rescue', 'specimen', 'cache', 'device']));
    expect(formations.size).toBeGreaterThan(1);
  });

  it('모든 조우·보상·상점과 최종 탈출을 체크포인트에서 그대로 재개한다', () => {
    let run = createRun('선형일정');
    expect(run).not.toHaveProperty('route');
    for (const key of ['ropes', 'mapCharges', 'packs', 'injectors', 'activeEvent']) expect(run).not.toHaveProperty(key);
    expect(titleScreen(run) + kit(run)).not.toMatch(/갈림길|갈래길|우회|지도|로프|주사기|탄약팩/);
    for (let depth = 1; depth <= run.schedule.length; depth++) {
      expect(run).toMatchObject({ phase: 'combat', depth });
      expect(restore(run)).toEqual(run);
      const entry = run;
      run = win(run);
      expect(finishFight(run, currentEncounter(entry).id, report(entry), entry.revision)).toBe(run);
      expect(restore(run)).toEqual(run);
      if (depth === run.schedule.length) break;
      expect(run.phase).toBe('reward');
      const reward = run;
      if (depth === 2) expect(run.offers.filter(o => o.effect.kind === 'ammo' && isSupport(o.effect.round))).toHaveLength(1);
      run = depth % 2 ? buy(run) : advance(run);
      expect(run).toMatchObject({ phase: 'shop', depth, purchased: [], rerolls: 0 });
      expect(run.offers.map(o => o.effect.kind)).toEqual(['ammo', 'ammo', 'attachment']);
      expect(offersScreen(run)).not.toMatch(/탐색|약팩|지도|주사기|아이템|로프|준비 중/);
      expect(restore(run)).toEqual(run);
      expect(advanceRun(run, reward.revision)).toBe(run);
      run = advance(run);
    }
    expect(run).toMatchObject({ phase: 'victory', encounters: 7, offers: [] });
    expect(advance(run)).toBe(run);
  });

  it('일반 보상과 회복은 동일하고 성공한 조우의 보급권만 딱 한 번 더한다', () => {
    const run = advance(advance(win(createRun('결산'))));
    const id = currentEncounter(run).id;
    const results = (['skipped', 'failed', 'succeeded'] as const).map(status => finishFight(run, id, report(run, status, 83), run.revision));
    expect(results.map(s => s.hp)).toEqual([87, 87, 87]);
    expect(results.map(s => s.credits - run.credits)).toEqual([1, 1, 2]);
    expect(results[1]!.offers).toEqual(results[0]!.offers);
    expect(results[2]!.offers).toEqual(results[0]!.offers);
    expect(advance(advance(results[1]!)).ownedAmmo).toEqual(advance(advance(results[0]!)).ownedAmmo);
    for (const state of results) {
      expect(restore(state)).toEqual(state);
      expect(win(state)).toBe(state);
    }
    const dead = finishFight(run, id, { ...report(run, 'succeeded', 0), deathCause: 'artillery' }, run.revision);
    expect(dead).toMatchObject({ hp: 0, credits: run.credits, phase: 'death', offers: [] });
    expect(finishFight(run, id, { ...report(run), mission: { id: '이전 조우', status: 'succeeded' } }, run.revision)).toBe(run);
  });

  it('표본의 마지막 사망 프레임이 낸 성공을 같은 전투 보상 원장에 정산한다', () => {
    let run = createRun('표본-0');
    for (let i = 1; !run.schedule.some(e => e.mission?.kind === 'specimen') && i < 100; i++) run = createRun('표본-' + i);
    while (currentEncounter(run).mission?.kind !== 'specimen') run = advance(advance(win(run)));
    const encounter = currentEncounter(run);
    const def = encounter.mission!;
    if (def.kind !== 'specimen') throw new Error('표본 조우 없음');
    let state = setMissionParticipation(startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, def), true);
    // 별개 탄 두 발로 마지막 두 표적을 처치하기 직전의 전투 상태.
    const other = state.enemies.find(e => e.id !== def.markedId)!;
    for (const enemy of state.enemies) enemy.hp = enemy.id === other.id || enemy.id === def.markedId ? 1 : 0;
    state = selectStartingTarget(state, other.id);
    const end = [...resolveLabVolley(state, ['standard', 'standard', 'reinforced'])].at(-1)!.state;
    expect(end.phase).toBe('victory');
    const result = { hp: end.playerHp!, turns: end.turns, shots: end.stats.cartridges, hits: end.stats.hits, mission: missionResult(end.mission) };
    const paid = finishFight(run, encounter.id, result, run.revision);
    expect(result.mission?.status).toBe('succeeded');
    expect(paid.phase).toBe('reward');
    expect(paid.credits).toBe(win(run).credits + def.bonusCredits);
    expect(restore(paid)).toEqual(paid);
  });
});

describe('진열과 안전 지점 거래', () => {
  it('서로 다른 유료 특수탄 두 종과 한 부착물을 시드·방문·진열 회차에 고정한다', () => {
    const s = advance(win(createRun('진열')));
    const types = s.offers.flatMap(o => o.effect.kind === 'ammo' ? [o.effect.round] : []);
    expect(new Set(types).size).toBe(2);
    expect(types).not.toContain('standard');
    expect(s.offers.map(o => o.price)).toEqual([2, 2, 4]);
    const attachment = s.offers[2]!.effect;
    expect(attachment.kind === 'attachment' && isAttachmentCompatible(attachment.item, 'p220')).toBe(true);
    const same = shopOffers(s.seed, currentEncounter(s).id, 0, s);
    expect(same).toEqual(s.offers);
    const exhausted = shopOffers(s.seed, currentEncounter(s).id, 3, { ...s, ownedAttachments: [...ATTACHMENT_ORDER] });
    expect(exhausted.map(o => o.effect.kind)).toEqual(['ammo', 'ammo', 'unavailable']);
    expect(offerPreview(s, exhausted[2]!).disabled).toBe(true);
  });

  it('판매·매입·재추첨은 각각 한 번만 결제한다. 이전 진열의 ID로 새 상품을 사지 못한다', () => {
    let s = advance(win(createRun('상점 거래')));
    s = removeOwnedAmmo(s, s.revision, 'sell', 'reinforced', 2);
    const sold = s.offers[0]!;
    const purchase = buy(s, sold);
    expect(purchase.credits).toBe(s.credits - 2);
    expect(takeOffer(purchase, sold.id, s.revision)).toBe(purchase);
    expect(buy(purchase, sold)).toBe(purchase);
    const again = rerollShop(purchase, purchase.revision);
    expect(again).toMatchObject({ rerolls: 1, credits: purchase.credits - 1, purchased: [] });
    expect(again.ownedAmmo).toEqual(purchase.ownedAmmo);
    expect(again.offers).toHaveLength(3);
    expect(takeOffer(again, sold.id, again.revision)).toBe(again);
    expect(rerollShop(again, purchase.revision)).toBe(again);
    expect(restore(again)).toEqual(again);
    expect(rerollShop(again, again.revision)).toBe(again); // 1장 보유, 다음 교체는 2장
    const next = advance(win(advance(again)));
    expect(next.rerolls).toBe(0);
    const replaced = rerollShop(next, next.revision);
    expect(replaced.credits).toBe(next.credits - 1);
    expect(replaced.offers.map(o => o.id)).not.toEqual(again.offers.map(o => o.id));
  });

  it('초과 구매를 보류하고 교환·취소 시점까지 진열과 현금을 보존한다. 저장 재생 뒤에도 한 번만 교환한다', () => {
    let run = createRun('가득 찬 주머니');
    while (run.depth < 6) {
      run = win(run, 'succeeded');
      run = buy(run);
      if (run.credits >= 2 && stockSize(run.ownedAmmo) < run.capacity) run = buy(run);
      if (stockSize(run.ownedAmmo) === run.capacity && run.credits >= 2) break;
      run = advance(run);
    }
    if (run.phase === 'combat') run = advance(win(run, 'succeeded'));
    expect(stockSize(run.ownedAmmo)).toBe(run.capacity);
    const offer = run.offers.find(o => o.effect.kind === 'ammo' && !run.purchased.includes(o.id))!;
    const staged = buy(run, offer);
    expect(staged.pending?.offerId).toBe(offer.id);
    expect(staged.credits).toBe(run.credits);
    const saved = restore(staged)!;
    expect(saved).toEqual(staged);
    expect(advance(saved)).toBe(saved);
    expect(rerollShop(saved, saved.revision)).toBe(saved);
    expect(removeOwnedAmmo(saved, saved.revision, 'sell', 'reinforced', 1)).toBe(saved);
    expect(buy(saved, saved.offers[2]!)).toBe(saved);
    const cancelled = cancelExchange(saved, offer.id, saved.revision);
    expect(cancelled.pending).toBeNull();
    expect(cancelled.ownedAmmo).toEqual(run.ownedAmmo);
    expect(cancelled.credits).toBe(run.credits);
    const resumed = buy(cancelled, offer);
    expect(takeOffer(resumed, offer.id, resumed.revision, ['standard'])).toBe(resumed);
    const round = offerPreview(resumed, offer).discardOptions[0]!;
    const paid = takeOffer(resumed, offer.id, resumed.revision, [round]);
    expect(stockSize(paid.ownedAmmo)).toBe(run.capacity);
    expect(paid.credits).toBe(run.credits - 2);
    expect(paid.ownedAmmo[round] ?? 0).toBe(run.ownedAmmo[round]! - 1);
    expect(takeOffer(paid, offer.id, resumed.revision, [round])).toBe(paid);
    expect(restore(paid)).toEqual(paid);
  });

  it('부착물 장착은 안전 지점과 소유권을 따르고 상점 재방문으로 상품이 바뀌지 않는다', () => {
    let s = advance(win(createRun('장비')));
    s = removeOwnedAmmo(s, s.revision, 'sell', 'reinforced', 2);
    const offer = s.offers[2]!;
    if (offer.effect.kind !== 'attachment') throw new Error('부착물 슬롯 없음');
    const purchase = buy(s, offer);
    const slot = ATTACHMENT_DEFINITIONS[offer.effect.item].slot;
    expect(purchase.attachments[slot]).toBe(offer.effect.item);
    const cleared = setEquipment(purchase, purchase.revision, slot, null);
    expect(cleared.offers).toEqual(s.offers);
    expect(restore(cleared)).toEqual(cleared);
    const battle = advance(cleared);
    expect(setEquipment(battle, battle.revision, slot, offer.effect.item)).toBe(battle);
  });

  it('이전 갈래길 원문·환경 설정과 영구 데이터를 유지하고, 새 저장 원장에 없는 재화·진열·임무를 거절한다', () => {
    const raw = JSON.stringify(legacy, null, 1);
    const values = new Map([[BRANCHING_SAVE_KEY, raw], ['settings', '음량'], ['unlocks', '보존']]);
    const storage = { getItem: (k: string) => values.get(k) ?? null, setItem: (k: string, v: string) => { values.set(k, v); } };
    expect(hasLegacyRun(storage)).toBe(true);
    expect(readRun(storage)).toBeNull();
    const r = advance(win(createRun('복구')));
    writeRun(r, storage);
    expect(readRun(storage)).toEqual(r);
    expect(values.get(BRANCHING_SAVE_KEY)).toBe(raw);
    expect(values.get('settings')).toBe('음량');
    expect(values.get('unlocks')).toBe('보존');
    for (const changed of [{ credits: r.credits + 1 }, { offers: [] }, { rerolls: 1 }, { purchased: [r.offers[0]!.id] }, { schedule: [] }]) {
      storage.setItem(RUN_SAVE_KEY, JSON.stringify({ ...r, ...changed }));
      expect(readRun(storage)).toBeNull();
    }
  });
});
