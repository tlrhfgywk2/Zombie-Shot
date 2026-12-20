import { describe, expect, it } from 'vitest';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { ammoStats } from './AmmoStats';
import { AttachmentEffects } from './attachmentEffects';
import { startLabEncounter, resolveLabVolley } from './labEncounter';
import { labTestSetup } from './labTestSetup';
import { v11Ammo as ammo, isRound, type Round } from './ammoCatalog';
import { resolveDamage } from './shotImpact';

const stock = Object.fromEntries(Object.keys(ammo).filter(r => r !== 'standard').map(r => [r, 5]));
const start = () => startLabEncounter(labTestSetup({ hp: 100000, distance: 8 }).stage, stock, undefined, 100, [], 'v11');
function fire(row: Round[], gear: LoadoutSnapshot = {}, state = start()) {
  const frames = [...resolveLabVolley(state, row, gear, 'v11')];
  const shots = frames.flatMap(f => f.kind === 'shot' ? [f.shot] : []);
  return { shots, end: frames.at(-1)!.state };
}

describe('v11 탄약과 부착물의 경계 판정', () => {
  it.each(Object.keys(ammo).filter(isRound))('%s 이후 복제 연쇄는 유한하고 실제 재고만 소비한다', r => {
    const state = start();
    state.weaponHeat = 200;
    Object.assign(state.enemies[0]!, { wound: 15, explosionStack: 120, vulnerable: { percent: 100, remaining: 2 } });
    const row: Round[] = [r, 'copy', 'copy', 'copy', 'copy'];
    const gear = { magazine: 'enhancedExtendedMagazine', grip: 'ergonomicGrip', rail: 'laserLightModule' } as const;
    const { end, shots } = fire(row, gear, state);
    expect(shots.slice(1).every(s => s.source === shots[0]!.source && s.bonus === shots[0]!.bonus)).toBe(true);
    expect(shots.flatMap(s => s.hits).every(h => typeof h.damage === 'number' && Number.isSafeInteger(h.damage) && h.damage > 0)).toBe(true);
    expect(end.remainingAmmo.copy).toBe(r === 'copy' ? 0 : 1);
    expect(end.stats.cartridges).toBe(5);
    expect(BigInt(end.stats.hpRemoved + end.stats.absorbed) + BigInt(end.stats.overkill)).toBe(Object.values(end.stats.damage).reduce((sum, value) => sum + BigInt(value), 0n));
    expect(state.remainingAmmo.copy).toBe(5);
    expect(end.weaponHeat).toBeGreaterThanOrEqual(0);
  });
  it('복제탄은 조건부 추가량을 한 번 고정하고 종착과 보존의 일회 보너스를 물려받지 않는다', () => {
    const { shots } = fire(['terminal_round','preserve_round','finisher','copy','copy'], { magazine: 'enhancedExtendedMagazine' });
    expect(shots.map(s => s.directBases[0]?.adjusted)).toEqual([36, 8, 8]);
    expect(shots.map(s => s.preserved)).toEqual([true,false,false]);
    const boosted = fire(['reinforced','follow_up','copy','copy'], { grip: 'ergonomicGrip' });
    expect(boosted.shots.map(s => s.bonus)).toEqual([0,10.4,10.4,10.4]);
    expect(boosted.shots.map(s => s.directBases[0]!.adjusted)).toEqual([16,18.4,21.4,21.4]);
    expect(fire(['preserve_round','copy']).end.remainingAmmo.copy).toBe(4);
  });
  it('전도는 확정된 타격마다 적용하되 다음 복제에 고유율을 남기지 않는다', () => {
    const { shots } = fire(['reinforced','conduct_round','split_round','copy'], { rail: 'tacticalLight' });
    expect(shots[1]!.hits.map(h => h.appliedTransferBps)).toEqual([6000,6000,6000]);
    expect(shots[2]!.hits.map(h => h.appliedTransferBps)).toEqual([6000,0,0]);
    expect(ammoStats('split_round', true, undefined, { shot: shots[1] })).toContain('지원 반영 고유 충격 전이율 50%');
  });
  it('열 지원은 중복 가열하지 않으며 다음 턴에는 새 보온과 기존 보정기를 구분한다', () => {
    const gear = { muzzle: 'compensator' } as const;
    const a = fire(['overheat_round','overheat_round','insulate_round','standard'],gear);
    expect(a.end.weaponHeat).toBe(60);
    const b = fire(['insulate_round','insulate_round','standard'],gear,a.end);
    expect(b.end.weaponHeat).toBe(94);
    expect(fire(['standard'],gear,b.end).end.weaponHeat).toBe(61);
    expect(fire(['standard'],{magazine:'extraPowerSpringMagazine'}).shots[0]!.damage).toBe(8);
  });
  it('실제 반영된 상태·지원만 다음 타격을 강화하고 유산은 거리와 무관하게 살아 있는 표적을 찾는다', () => {
    const gear = { grip: 'slimGrip' } as const;
    const state = start();
    const enemy = state.enemies[0]!;
    state.enemies.push({ ...enemy, id: 'distant', order: 2, position: { x: 6, z: 8 } });
    const a = fire(['serrated_round','bequest_round','standard'],gear,state);
    expect(a.shots[1]!.inheritance).toEqual({ lane: 1, wound: 3, explosionStack: 0 });
    expect(a.shots[1]!.directBases[0]!.adjusted).toBe(14);
    expect(a.shots[2]!.directBases[0]!.adjusted).toBe(12);
    expect(fire(['serrated_round','bequest_round','standard'],gear).shots[2]!.directBases[0]!.adjusted).toBe(8);
    expect(fire(['standard','lead_round','standard'],gear).shots[1]!.directBases[0]!.adjusted).toBe(8);
    expect(fire(['amplify_round','serrated_round'],gear).shots[0]!.directBases[0]!.adjusted).toBe(7);
    expect(resolveDamage(enemy,'standard',-1)).toBeUndefined();
    expect(resolveDamage(enemy,'standard',0)).toBeUndefined();
  });
  it('중계 계승은 전환 시에만 90%로 올라가고 장전 설명과 일치한다', () => {
    const state = start();
    const enemy = state.enemies[0]!;
    state.enemies.push({ ...enemy, id: 'other', order: 2 });
    enemy.hp = 1;
    const gear = { grip: 'ergonomicGrip' } as const;
    expect(fire(['reinforced','relay_round'],gear,state).shots[1]!.bonus).toBe(14);
    expect(ammoStats('relay_round',false,new AttachmentEffects(gear, 'v11'))).toContain('90%');
  });
});
