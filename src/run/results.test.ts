import { describe, expect, it } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { resolveLabVolley, selectStartingTarget, startLabEncounter, type LabStats } from '../prototype/labEncounter';
import type { AmmoStock } from '../prototype/labStock';
import { isRound, type Round } from '../prototype/rules';
import { decisionMagazine, decisionTarget } from '../simulation/DecisionPolicy';
import { runEra, acknowledgeResults, advanceRun, canManageAttachments, createRun, currentEncounter, enterEncounter, finishFight,
  removeOwnedAmmo, rerollShop, setEquipment, takeOffer, type RunState, type VolleyInput } from './campaign';
import { ammoOptions } from './economy';
import { historicalStage, introductions, middle, singles } from './encounters';
import { readRun, readV11Record, V11_SAVE_KEY, RUN_SAVE_KEY, writeRun } from './save';
import { damageReport } from './CombatResults';
import { kit, summaryScreen } from './RunScreens';
import pending from './fixtures/v11-seven-pending.json';
import type { BalanceEra } from '../data/previousAttachmentBalance';
import { playerMaxHp } from '../prototype/runEnemyTuning';

const restore = (data: unknown) => readRun({ getItem: () => JSON.stringify(data) }, true);
const enter = (r: RunState) => enterEncounter(r, currentEncounter(r).id, 0, r.revision);
const next = (r: RunState) => advanceRun(r, r.revision);
const confirm = (r: RunState) => acknowledgeResults(r, r.revision);
const empty = { direct:0, echo:0, wound:0, impact:0, explosion:0, burst:0 };

function accounting(stats: LabStats) {
  expect(Object.values(stats.damage).reduce((sum, value) => sum + BigInt(value), 0n)).toBe(BigInt(stats.hpRemoved + stats.absorbed) + BigInt(stats.overkill));
  expect(stats.overkill).toBeGreaterThanOrEqual(0);
  expect(Object.values(stats.usedAmmo).reduce((a,b) => a+b, 0)).toBe(stats.cartridges);
}

function fire(magazine: Round[], gear: LoadoutSnapshot = {}, stage = singles[0]!, era: BalanceEra = magazine.every(isRound) ? 'current' : 'v11') {
  const owned: AmmoStock = {};
  for (const r of magazine) if (r !== 'standard') owned[r] = (owned[r] ?? 0) + 1;
  const frames = [...resolveLabVolley(startLabEncounter(stage, owned, undefined, playerMaxHp(era), [], era), magazine, gear, era)];
  const { stats } = frames.at(-1)!.state;
  accounting(stats);
  return stats;
}

describe('판정한 타격만 여섯 유형으로 한 번씩 집계', () => {
  it.each<[Round[], number, Partial<LabStats['damage']>]>([
    [['standard'], 1, { direct:6 }],
    [['split_round'], 3, { direct:9 }],
    [['echo_round'], 2, { direct:5, echo:5 }],
    [['wounding_round','conduit_round','echo_round'], 4, { direct:19, echo:6, wound:9, impact:7 }],
    [['stickyCharge','standard'], 3, { direct:9, explosion:8 }],
    [['vulnerability','reinforced'], 1, { direct:21 }],
    [['standard','standard'], 2, { direct:13 }],
    [['reinforced','copy','follow_up'], 3, { direct:48 }],
    [['repeat_round','reinforced'], 2, { direct:32 }],
    [['lead_round'], 0, {}],
  ])('%j의 실제 타격 수 및 피해', (magazine,hits,damage) => {
    expect(fire(magazine)).toMatchObject({ hits, damage:{ ...empty,...damage } });
  });

  it('장비 보정과 상속량 자체를 별도 피해로 더하지 않는다', () => {
    expect(fire(['standard'], { barrel:'lightweightBarrel' }).damage.direct).toBe(6);
    expect(fire(['serrated_round','bequest_round','standard'],{},introductions[0]!).damage)
      .toEqual({ ...empty,direct:23,wound:12 });
  });

  it('파열낭 연쇄의 각 실제 대상, 초과 피해와 처치 수를 보존한다', () => {
    const stage = structuredClone(introductions[0]!);
    const sac = stage.enemies[0]!;
    sac.hp = 1;
    stage.enemies.push({ ...sac, id:'e3', order:3, position:{x:0,z:6} });
    expect(fire(['standard'],{},stage, 'v15')).toMatchObject({ damage:{ ...empty,direct:6,burst:96 },
      hpRemoved:66, overkill:36, kills:2, hits:4 });
  });

  it('공생 분담은 타격을 늘리지 않고 양쪽 보호막과 체력을 각각 반영한다', () => {
    const start = startLabEncounter(introductions[0]!, { reinforced:1 }, undefined, 5, ['symbiosis','carapace']);
    const end = [...resolveLabVolley(start,['reinforced'])].at(-1)!.state;
    expect(end.stats).toMatchObject({ damage:{ ...empty,direct:16 }, absorbed:12, hpRemoved:4, hits:1 });
    accounting(end.stats);
  });

  it('소환과 분열로 나온 적의 처치도 실제 사망 사건으로 센다', () => {
    const start = startLabEncounter(historicalStage(middle[3]!),{ reinforced: 1 },undefined,5);
    const summoned = [...resolveLabVolley(start,['standard'])].at(-1)!.state;
    expect(summoned.stats.summons).toBe(1);
    const child = summoned.enemies.find(e => e.origin === 'summon')!;
    const after = [...resolveLabVolley(selectStartingTarget(summoned, child.id),['reinforced','standard','standard','standard'])].at(-1)!.state;
    expect(after.stats.kills).toBe(1);
    accounting(after.stats);
    const stage = structuredClone(singles[0]!);
    stage.enemies[0]!.hp = 1;
    const split = startLabEncounter(stage,{},undefined,5,['division']);
    const end = [...resolveLabVolley(split,['standard','standard','standard'])].at(-1)!.state;
    expect(end.stats).toMatchObject({ kills:2, summons:1, hpRemoved:13 });
    accounting(end.stats);
  });

  it('보존한 강화탄과 미발사 예약을 재고 소모에서 구분하고 이미 죽은 중심에는 기폭 피해를 주지 않는다', () => {
    const active = enter(createRun('예약'));
    currentEncounter(active).stage = { ...singles[0]!, enemies:[{...singles[0]!.enemies[0]!, hp:27}] };
    active.ownedAmmo = { preserve_round:1, reinforced:2, highExplosive:1 };
    const settled = finishFight(active,'encounter-1',[{ targetId:'e1',
      magazine:['highExplosive','preserve_round','reinforced','reinforced'] }], active.revision);
    expect(settled.log.at(-1)).toMatchObject({ result:{ shots:3,hits:2,details:{ damage:{ ...empty,direct:33 },
      hpRemoved:27,overkill:6,consumedSpecial:2,usedAmmo:{highExplosive:1,preserve_round:1,reinforced:1} } } });
    expect(summaryScreen(settled)).toContain('특수탄 사용 3발 · 소모 2발');
  });
});

function finish(active: RunState, lose = false) {
  const { id, stage, appliedMutationIds } = currentEncounter(active);
  let s = startLabEncounter(stage, active.ownedAmmo, undefined, active.hp, appliedMutationIds, runEra(active));
  expect(s.stats.damage).toEqual(runEra(active) === 'current' ? { ...empty, shock: 0 } : empty);
  const volleys: VolleyInput[] = [];
  while (s.phase === 'planning') {
    const targetId = decisionTarget(s, 'P2', active.attachments);
    s = selectStartingTarget(s,targetId);
    const magazine: Round[] = lose ? ['standard'] : decisionMagazine(s,active.attachments,'P5');
    volleys.push({ targetId,magazine });
    s = [...resolveLabVolley(s,magazine,active.attachments,runEra(active))].at(-1)!.state;
  }
  const run = finishFight(active,id,volleys,active.revision);
  accounting(s.stats);
  const { damage,hpRemoved,overkill,absorbed,kills,usedAmmo } = s.stats;
  expect(run.log.at(-1)).toMatchObject({ type:'fight',encounterId:id,result:{ turns:s.turns,shots:s.stats.cartridges,
    hits:s.stats.hits,hp:s.playerHp,damageTaken:s.stats.damageTaken,details:{damage,hpRemoved,overkill,absorbed,kills,usedAmmo} } });
  expect(finishFight(run,id,volleys,run.revision)).toBe(run);
  return run;
}

describe('결과 확인, 원장 복구와 12전 경제', () => {
  it('기존 12전의 기본 보급 24장, 11회 보상·상점·무료 교체, 방문별 복제 한도 및 보스 탈출', () => {
    let run = createRun('긴작전-13', 'LOCAL', '긴작전-13', 'linear-12');
    let income = 0;
    for (let d=1;d<=12;d++) {
      expect(run).toMatchObject({ phase:'entry', depth:d });
      const before = run.credits;
      run = finish(enter(run));
      expect(restore(run)).toEqual(run);
      if (d===12) {
        expect(income).toBe(24);
        expect(run).toMatchObject({ phase:'victory', encounters:12, credits:before+4, offers:[], progression:{ reward:[] } });
        expect(summaryScreen(run)).toContain('탈출 성공');
        expect(confirm(run)).toBe(run);
        break;
      }
      const base = [6,10].includes(d) ? 3 : 2;
      income += base;
      expect(run).toMatchObject({ phase:'results', credits:before+base });
      expect(ammoOptions(run, runEra(run))).toEqual([]);
      expect(next(run)).toBe(run);
      expect(removeOwnedAmmo(run,run.revision,'discard','reinforced',1)).toBe(run);
      expect(acknowledgeResults(run,run.revision-1)).toBe(run);
      const reward = confirm(run);
      expect(confirm(reward)).toBe(reward);
      expect(restore(reward)).toEqual(reward);
      expect(reward.progression).toEqual(run.progression);
      expect(reward.credits).toBe(run.credits);
      expect(new Set(ammoOptions(reward, runEra(reward)).map(o => o.id)).size).toBe(3);
      const option = ammoOptions(reward, runEra(reward))[0]!;
      expect(takeOffer(run,option.id,run.revision)).toBe(run);
      const shop = d<=8 ? takeOffer(reward,option.id,reward.revision) : next(reward);
      expect(shop).toMatchObject({ phase:'shop', rerolls:0,purchased:[],progression:{reward:[],duplications:0} });
      run = rerollShop(shop,shop.revision);
      expect(run).toMatchObject({ credits:shop.credits,rerolls:1 });
      if (d===2 || d===10) {
        const duplicate = d+'/duplicate/reinforced';
        run = takeOffer(run,duplicate,run.revision);
        expect(run.credits).toBe(shop.credits-3);
        expect(takeOffer(run,duplicate,run.revision)).toBe(run);
      }
      run = next(run);
    }
    expect(run.log.filter(a=>a.type==='acknowledgeResults')).toHaveLength(11);
    expect(run.log.filter(a=>a.type==='reroll')).toHaveLength(11);
    expect(run.log.filter(a=>a.type==='duplicate')).toHaveLength(2);
  });

  it('결과 원장의 임의 수치·확인 우회·일정 변경·경계 위조를 거부한다', () => {
    const run = finish(enter(createRun('복원')));
    for (const patch of [{phase:'reward'},{scheduleGeneration:'linear-7'},{scheduleGeneration:'unknown'},{resultsSince:1}])
      expect(restore({...run,...patch})).toBeNull();
    const last = run.log.at(-1)!;
    if (last.type !== 'fight') throw Error();
    last.result.details!.damage.direct++;
    expect(restore(run)).toBeNull();
    delete last.result.details;
    expect(restore(run)).toBeNull();
  });

  it('폐기된 탄약을 가진 실제 v11 보상 교환은 원본과 정산을 보존한다', () => {
    const raw = JSON.stringify(pending);
    const data = new Map([[V11_SAVE_KEY, raw]]);
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, value: string) => { data.set(k, value); } };
    expect(readV11Record(raw)?.log).toEqual(pending.log);
    expect(readRun(storage, true)).toBeNull();
    expect(data.get(V11_SAVE_KEY)).toBe(raw);
    expect(data.has(RUN_SAVE_KEY)).toBe(false);
    const next = createRun('새 판본');
    expect(writeRun(next, storage)).toBe(true);
    expect(readRun(storage)).toEqual(next);
    expect(data.get(V11_SAVE_KEY)).toBe(raw);
  });

  it('사망 직전까지의 피해와 사인을 유지하고 보급·보상을 지급하지 않는다', () => {
    const end = finish(enter(createRun('결과-1')),true);
    expect(end).toMatchObject({phase:'death',hp:0,credits:0,progression:{reward:[]}});
    expect(restore(end)).toEqual(end);
    expect(summaryScreen(end)).toMatch(/교전 패배[\s\S]+근접 접촉[\s\S]+총 피해량/);
    expect(summaryScreen(end)).not.toContain('보상 확인');
  });

  it('교전 중에만 장비를 잠그고 다른 단계의 거래 가능 범위는 그대로 둔다', () => {
    const run = createRun('장비');
    run.ownedAttachments = ['extendedBarrel'];
    for (const phase of ['entry','combat','results','reward','shop','victory','death'] as const) {
      const s = { ...run,phase };
      expect(canManageAttachments(phase)).toBe(phase !== 'combat');
      expect(kit(s).includes('data-manage disabled')).toBe(phase==='combat');
      expect(setEquipment(s,s.revision,'barrel','extendedBarrel') === s).toBe(phase==='combat');
    }
    const exchange = { ...run, phase:'shop' as const, pending:{offerId:'대기'} };
    expect(setEquipment(exchange,0,'barrel','extendedBarrel').pending).toEqual(exchange.pending);
  });

  it('0과 극소 비중, 큰 수를 표시하고 과거의 미기록 수치를 0으로 대체하지 않는다', () => {
    const result = { hp:0,turns:1,damageTaken:10,shots:1,hits:0 };
    expect(damageReport(result)).not.toContain('총 피해량');
    const report = (damage: LabStats['damage']) => damageReport({ ...result, details:{
      damage,hpRemoved:damage.direct+damage.echo,absorbed:0,overkill:0,kills:0,usedAmmo:{},consumedSpecial:0 } });
    expect(report(empty).match(/>0%/g)).toHaveLength(3);
    expect(report(empty)).not.toMatch(/반향|충격|파열/);
    expect(report(empty)).not.toMatch(/Infinity|NaN|width:-/);
    expect(report({...empty,direct:1})).toContain('100%');
    const large = report({...empty,direct:999999999,echo:1});
    expect(large).toContain('1,000,000,000');
    expect(large).toContain('&lt;0.1%');
    expect(large).toContain('&gt;99.9%');
    const huge = report({ ...empty, direct: 1, shock: String(10n ** 400n) });
    expect(huge).toContain((10n ** 400n + 1n).toLocaleString('ko-KR'));
    expect(huge).toContain('&lt;0.1%');
    expect(huge).not.toMatch(/Infinity|NaN/);
  });
});
