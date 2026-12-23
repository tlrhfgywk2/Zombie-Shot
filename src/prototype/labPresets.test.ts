import { legacyLab } from './fixtures/legacyLab';
import { describe, expect, it } from 'vitest';
import { DEFAULT_ARENA, MAX_LIVING, MONSTERS, arenaNeighbors, nearbyPosition, spawnPosition, validPlacement } from './labArena';
import { calibrate } from './labCalibration';
import { BUILDS, SCENARIOS, STAGES, matchesRecommendation, type LabSetup } from './labPresets';
import { listSavedSetups, loadSetup, parseSetup, saveSetup, serializeSetup, validBuild, validEditorStage, validStage, validateSetup } from './labStorage';

const sample = (): LabSetup => structuredClone({ version: 1, stage: STAGES[0]!, build: BUILDS[0]! });
const memoryStorage = (): Storage => {
  const data = new Map<string,string>();
  return { get length() { return data.size; }, key: i => [...data.keys()][i] ?? null, getItem: k => data.get(k) ?? null,
    setItem: (k, v) => { data.set(k, v); }, removeItem: k => { data.delete(k); }, clear: () => data.clear() };
};

describe('시험장 설정과 저장', () => {
  it('실제 탄약·장착물·탄창으로 12개 추천과 비교 조합을 시작할 수 있다', () => {
    expect(BUILDS).toHaveLength(19);
    expect(SCENARIOS).toHaveLength(12);
    expect(BUILDS.every(validBuild)).toBe(true);
    expect(STAGES.every(validStage)).toBe(true);
    for (const s of SCENARIOS) {
      const stage = STAGES.find(item => item.id === s.stageId)!;
      for (const id of [s.buildId, ...s.alternatives]) {
        const original = { version: 1, stage, build: BUILDS.find(build => build.id === id)! } satisfies LabSetup;
        const copy = parseSetup(serializeSetup(original));
        copy.stage.enemies[0]!.hp++;
        expect(copy.stage).not.toEqual(stage);
        expect(Object.isFrozen(stage.enemies[0]!.position)).toBe(true);
      }
    }
  });
  it('밀집과 산개는 배치만 바뀌고 무리 순서와 체력이 같다', () => {
    const near = STAGES[4]!.enemies, far = STAGES[5]!.enemies;
    expect(near.map(e => [e.id, e.hp, e.archetype, e.order])).toEqual(far.map(e => [e.id, e.hp, e.archetype, e.order]));
    expect(STAGES[4]!.seed).toEqual(STAGES[5]!.seed);
    near.forEach(({ position }, i) => expect(Math.hypot(position.x, position.z)).toBeCloseTo(Math.hypot(far[i]!.position.x, far[i]!.position.z), 12));
    for (const origin of near) expect(arenaNeighbors([...near].reverse(), origin, DEFAULT_ARENA.neighborRadius)).toHaveLength(2);
    for (const origin of far) expect(arenaNeighbors(far, origin, MONSTERS.burstSac.stats.burstRadius)).toHaveLength(0);
  });
  it('큰 적의 경계와 발자국 겹침을 검사하고 이동 시 자신을 건너뛴다', () => {
    const giant = STAGES[10]!.enemies[0]!;
    expect(validPlacement(DEFAULT_ARENA, [giant], giant)).toBe(true);
    expect(validPlacement(DEFAULT_ARENA, [], { ...giant, position: { x: 7.8, z: 3 } })).toBe(false);
    const twin = { ...giant, id: 'twin' };
    expect(validPlacement(DEFAULT_ARENA, [giant], twin)).toBe(false);
    const position = nearbyPosition(DEFAULT_ARENA, [giant], twin)!;
    expect(validPlacement(DEFAULT_ARENA, [giant], { ...twin, position })).toBe(true);
    const full = legacyLab('T12').stage, spawn = { ...full.enemies[1]!, id: 'new' };
    expect(full.enemies).toHaveLength(MAX_LIVING);
    expect(spawnPosition(DEFAULT_ARENA, full.enemies, spawn, full.enemies[0]!.position)).toBeUndefined();
    expect(spawnPosition(DEFAULT_ARENA, full.enemies.slice(0,3), spawn, full.enemies[0]!.position)).toBeDefined();
    const mother = { ...full.enemies[0]!, position: { x: 0, z: 1 } };
    const narrow = { ...DEFAULT_ARENA, halfWidth: 1, depth: 3 };
    const tightPosition = spawnPosition(narrow, [mother], spawn, mother.position)!;
    expect(validPlacement(narrow, [mother], { ...spawn, position: tightPosition })).toBe(true);
    expect(spawnPosition({ ...narrow, depth: 2 }, [mother], spawn, mother.position)).toBeUndefined();
  });
  it('빈 편집기는 복원할 수 있고 잘못된 버전과 참조는 거절한다', () => {
    const empty = sample(); empty.stage.enemies = [];
    expect(parseSetup(serializeSetup(empty))).toEqual(empty);
    const cases: ((s: LabSetup) => void)[] = [
      s => { s.stage.enemies[0]!.position.z = -1; }, s => { s.stage.enemies[0]!.hp = Infinity; },
      s => { s.stage.enemies[0]!.ownerId = 'missing'; }, s => { s.targetId = 'missing'; },
      s => { s.stage.enemies[0]!.overrides = { preparation: 0 }; },
      s => { s.stage.enemies.push(structuredClone(s.stage.enemies[0]!)); },
      s => { s.build.ownedAmmo = { finisher: -1 }; }, s => { s.build.attachments = { optic: 'extendedBarrel' }; },
      s => { s.build.magazine[0] = 'finisher'; }, s => { s.build.magazine.pop(); },
      s => { s.build.recipes = [['copy']]; }, s => { s.stage.enemies[0]!.initialHp = 500; },
    ];
    for (const change of cases) {
      const copy = sample(); change(copy);
      expect(validateSetup(copy)).toBe(false);
      expect(() => serializeSetup(copy)).toThrow();
    }
    expect(validateSetup({ ...sample(), version: 2 })).toBe(false);
    expect(validStage({ ...STAGES[0], arena: { ...DEFAULT_ARENA, halfWidth: Number.MAX_VALUE }, enemies: [] })).toBe(false);
    expect(validStage({ ...STAGES[0], arena: { ...DEFAULT_ARENA, depth: 0.1 }, enemies: [] })).toBe(false);
    expect(() => parseSetup('{')).toThrow();
    const stock = JSON.parse('{"__proto__":3}');
    expect(validBuild({ ...BUILDS[0], ownedAmmo: stock })).toBe(false);
  });
  it('같은 ID로 가져온 수정본을 추천 난도로 표시하지 않는다', () => {
    const custom = structuredClone({version: 1 as const, stage: STAGES[8]!, build: BUILDS[4]!});
    const scenario = SCENARIOS[8]!;
    custom.stage.enemies.reverse();
    custom.stage.enemies[0]!.initialHp = custom.stage.enemies[0]!.hp;
    custom.build.ownedAmmo.wedge_round = 0;
    custom.build.attachments = Object.fromEntries(Object.entries(custom.build.attachments).reverse());
    expect(matchesRecommendation(custom, scenario)).toBe(true);
    custom.stage.enemies[0]!.position.z += 0.1;
    expect(matchesRecommendation(custom, scenario)).toBe(false);
    custom.stage = structuredClone(STAGES[8]!);
    custom.build.ownedAmmo.explosive!++;
    expect(matchesRecommendation(custom, scenario)).toBe(false);
  });
  it('기록된 소환 전장은 원형으로 불러오며 새 사용자 전장으로 만들 수 없다', () => {
    for (const id of ['T08', 'T09', 'T12'] as const) {
      const old = legacyLab(id);
      expect(parseSetup(JSON.stringify(old))).toEqual(old);
      expect(validEditorStage(old.stage)).toBe(false);
      expect(validateSetup(old)).toBe(false);
      expect(() => serializeSetup(old)).toThrow();
    }
  });
  it('이름을 지정해 독립 공간에 저장하고 유효하지 않은 변경은 이전 저장을 보존한다', () => {
    const storage = memoryStorage(), setup = sample();
    storage.setItem('progress', 'keep');
    saveSetup('  기준  ', setup, storage);
    const clone = loadSetup('기준', storage); clone.stage.enemies[0]!.hp = NaN;
    expect(() => saveSetup('기준', clone, storage)).toThrow();
    expect(listSavedSetups(storage)).toEqual(['기준']);
    expect(loadSetup('기준', storage)).toEqual(setup);
    expect(storage.getItem('progress')).toBe('keep');
    expect(() => loadSetup('없음', storage)).toThrow();
  });
  it('추천 빌드의 현행 대조군 결과와 모든 시나리오의 피해 정산을 검증한다', () => {
    const controls: Record<string, [number, number]> = { T01: [4, 14], T04: [3, 12], T05: [2, 8], T06: [2, 8] };
    for (const s of SCENARIOS) {
      const result = calibrate(STAGES.find(stage => stage.id === s.stageId)!, BUILDS.find(build => build.id === s.buildId)!);
      expect(result.outcome, s.id).toBe('victory');
      if (s.id in controls) expect([result.actions, result.cartridges], s.id).toEqual(controls[s.id]);
      expect(Object.values(result.damage).reduce((sum, value) => sum + BigInt(value), 0n)).toBe(BigInt(result.hpRemoved) + BigInt(result.overkill));
    }
    for (const id of ['T08', 'T12'] as const) {
      const { stage, build } = legacyLab(id);
      const prior = calibrate(stage, build, 'recipe', 40, 'v23');
      expect(prior.outcome).toBe('victory');
      expect([prior.actions, prior.cartridges]).toEqual([4, 17]);
    }
    for (const [id, expected] of [['T05', [2, 7]], ['T06', [4, 16]]] as const) {
      const s = SCENARIOS.find(s => s.id === id)!;
      const build = structuredClone(BUILDS.find(build => build.id === s.buildId)!);
      build.magazine[build.magazine.length - 1] = 'residual';
      build.ownedAmmo.residual = 3;
      const prior = calibrate(STAGES.find(stage => stage.id === s.stageId)!, build, 'recipe', 40, 'v15');
      expect([prior.actions, prior.cartridges]).toEqual(expected);
    }
    const limited = calibrate(STAGES[10]!, BUILDS[0]!, 'recipe', 1);
    expect(limited.outcome).toBe('action-limit');
    expect(limited.cartridges).toBe(4);
  });
});
