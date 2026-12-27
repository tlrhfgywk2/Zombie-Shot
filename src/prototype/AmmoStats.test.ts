import { describe, expect, it } from 'vitest';
import { AttachmentEffects } from './attachmentEffects';
import { ammoDamage, ammoStats, ammoStock } from './AmmoStats';
import { combatIcon, type CombatIcon } from './CombatIcons';
import { ammo, isRound, isClassicRound, resolveVolley, startEncounter, defaultScenario, type Round } from './rules';

const specialStats = {
  shock_round: [['shock', '+7']], pulse_shock_round: [['shock', '+2×2']], reserve_shock_round: [['shock', '+3/11']],
  standard: [], reinforced: [], split_round: [], wedge_round: [],
  follow_up: [['followUp', '50%']], finisher: [['finisher', '×2.25']], execution: [['execution', '×3.5']],
  vulnerability: [['vulnerability', '+25%'], ['turns', '2턴']], pain: [['vulnerability', '×2']],
  resonance: [['resonance', '+4']], mixed: [['mixed', '+2']], copy: [['copy', '']],
  wounding_round: [['wound', '+4']], serrated_round: [['wound', '+6']],
  pursuit_round: [['pursuit', '+5']], echo_round: [['echo', '+5']],
  conduit_round: [['transfer', '40%']], pulse_round: [['transfer', '20%']], convergence_round: [['convergence', '+2']],
  explosive: [['explosive', '+4']], highExplosive: [['explosive', '+6']], stickyCharge: [['explosive', '+8']],
  dispersal: [['explosive', '+3'], ['spread', '+5']], residual: [['consumption', '0']],
} satisfies Partial<Record<Round, [CombatIcon, string][]>>;

describe('탄약 능력치', () => {
  it.each(Object.keys(ammo).filter(isRound))('%s의 능력치, 표시 순서와 값', round => {
    const markup = ammoStats(round);
    const d = ammo[round];
    if (d.role === 'support') {
      expect(markup).toContain(d.summary);
      expect(markup).toContain(d.detail);
      expect(markup).not.toContain('data-ammo-stat="damage"');
      return;
    }
    const damage = 'secondHit' in d ? `${d.base}→${d.secondHit}` : 'hits' in d ? `${d.base}×${d.hits}` : String(d.base);
    const expected = [
      ...(round === 'copy' ? [] : [['damage', damage]]),
      ['heat', '+' + d.heat], ...(isClassicRound(round) ? specialStats[round] : round in specialStats ? specialStats[round as keyof typeof specialStats] : []),
    ];
    const stats = [...markup.matchAll(/data-ammo-stat="([^"]+)"[^>]*>(.*?)<\/span>(?:<b>(.*?)<\/b>)?/g)];
    expect(stats.map(([, id,, value]) => [id, value ?? ''])).toEqual(expected);
    expect(stats.every(([, id, svg]) => svg?.includes(combatIcon(id as CombatIcon)) && /class="sr-only">[가-힣]/.test(svg))).toBe(true);
  });

  it('경량 총열 장착 시 발사 순서가 없는 탄약 카드는 조건만 알리고 기본 피해를 유지한다', () => {
    const kit = { barrel: 'lightweightBarrel', levels: { lightweightBarrel: 5 } } as const;
    const effects = new AttachmentEffects(kit);
    expect(ammoStats('standard', false, effects)).toContain('다음 공격탄 첫 타격 피해 +21');
    expect(ammoDamage('standard', effects)).toContain('<b>6</b>');
    expect(ammoStats('insulate_round', false, effects)).not.toContain('경량 총열');
    expect(ammoDamage('standard', new AttachmentEffects(kit, 'v14'))).toContain('<b>15</b>');
    expect(ammoDamage('standard', new AttachmentEffects(kit, 'v13'))).toContain('<b>9</b>');
  });

  it('일곱 조건부 효과가 각자 구별되는 아이콘을 사용한다', () => {
    const ids = [
      'follow_up', 'finisher', 'execution', 'resonance', 'mixed', 'convergence_round', 'pursuit_round',
    ].filter(isClassicRound).map(round => specialStats[round][0]![0]);
    expect(new Set(ids).size).toBe(7);
    expect(new Set(ids.map(id => combatIcon(id).match(/aria-hidden="true">(.*)<\/svg>/)?.[1])).size).toBe(7);
  });

  it('복제, 다회 타격, 무제한 탄약의 읽기 방식을 구별한다', () => {
    expect(ammoDamage('copy')).not.toContain('data-ammo-stat="damage"');
    expect(ammoDamage('copy')).toContain('직전 원본 탄');
    expect(ammoDamage('split_round')).toContain('씩 3회 타격');
    expect(ammoDamage('wedge_round')).toContain('두 번째 타격 8');
    expect(ammoStock(Infinity, { live: true })).toContain('data-stock aria-hidden="true">∞');
    expect(ammoStock(Infinity)).toContain('무제한');
    expect(ammoStock(4)).toContain('<b>4</b>');
  });

  it('충격 피해와 상처 피해를 열 보정된 타격 피해와 분리해 표시한다', () => {
    const start = startEncounter({ ...defaultScenario, initialVulnerability: 25, initialExplosion: 7 });
    start.weaponHeat = 56.5;
    start.weaponCharge = 8;
    start.wound = 5;
    const shot = [...resolveVolley(start, ['standard'], {}, 'current', { dischargeIndex: 0 })].find(f => f.kind === 'shot')!.shot;
    const stats = ammoStats('standard', true, undefined, { shot });
    expect(stats).toContain('타격 피해 ×1.565');
    expect(stats).toContain('직접 타격 피해 · 1타 12');
    expect(stats).toContain('상처 피해 · 1타 6');
    expect(stats).toContain('기폭 피해 · 9');
    expect(stats).toContain('충격 피해 10');
    expect(stats).not.toContain('방출 피해');
  });

  it('절개탄과 충격 잔량의 현행 수치 및 이전 탄약 수치를 표시한다', () => {
    const target = { ...startEncounter({ maxHp: 15, distance: 8, approach: 1 }), weaponHeat: 60, weaponCharge: 40 };
    const shot = [...resolveVolley(target, ['standard'], {}, 'current', { dischargeIndex: 0 })].find(f => f.kind === 'shot')!.shot;
    const stats = ammoStats('standard', true, undefined, { shot });
    expect(stats).toContain('40→0');
    expect(stats).toContain('충격 피해 40');
    expect(ammoStats('shock_round')).toContain('보유 충격을 모두 소모합니다.');
    expect(ammoStats('shock_round', true, undefined, { mod: 'rapid' })).toContain('충격 +7 · 턴당 충격 +1');
    expect(ammoStats('shock_round', true, undefined, { legacyShockCharge: true })).toContain('충격 +5 · 턴당 충격 +1');
    expect(ammoStats('pulse_shock_round', true, undefined, { mod: 'rapid' })).toContain('충격 +2×3 · 턴당 충격 +3');
    expect(ammoStats('pulse_shock_round', true, undefined, { mod: 'rapid', legacyShockCharge: true })).toContain('충격 +2×2 · 턴당 충격 +2');
    expect(ammoStats('pulse_shock_round')).toContain('충격 +2×2 · 턴당 충격 +2');
    expect(ammoStats('wounding_round')).toContain('턴 종료 시 상처의 25%가 감소합니다. (올림, 최소 2)');
    expect(ammoStats('serrated_round')).toContain('모든 직접 타격 후 상처를 1 소모');
    expect(ammoStats('wounding_round', false, undefined, { legacyFixedWounds: true })).toContain('턴 종료 시 상처 2 감소');
    expect(ammoStats('wounding_round', false, new AttachmentEffects({}, 'v18'))).toContain('상처 +3');
  });

  it('툴팁 문구에 조건과 수치를 함께 표시한다', () => {
    expect(ammoStats('execution')).toContain(`남은 체력이 ${ammo.execution.threshold}% 이하`);
    expect(ammoStats('residual', false, new AttachmentEffects({}, 'v17'))).toContain('중심 폭발치 유지');
    expect(ammoStats('residual', false, new AttachmentEffects({}, 'v15'))).toContain('폭발치 37.5% 소모');
    expect(ammoStats('finisher')).toContain('탄창의 마지막 탄일 때');
    expect(ammoStats('pursuit_round')).toContain('직전 탄의 계열이 다를 때');
    expect(ammoStats('convergence_round')).toContain('이번 턴 같은 표적');
    expect(ammoStats('echo_round')).toContain('턴 종료 시');
  });

  it('장착 상태에 따라 탄약의 능력치와 설명을 갱신한다', () => {
    const setup = new AttachmentEffects({ magazine: 'lightweightMagazine', barrel: 'matchBarrel', rail: 'laserSight' });
    expect(ammoStats('vulnerability', false, setup)).toContain('취약 상태가 2턴 동안 지속');
    expect(ammoStats('follow_up')).toContain('보정 직접 피해 중 50% 추가');
    expect(ammoStats('vulnerability', false, setup)).toContain('받는 피해 +35%');
    expect(ammoStats('split_round', false, setup)).toContain('1타 5 · 2타 5 · 3타 5');
    const heavy = new AttachmentEffects({ barrel: 'heavyBarrel', magazine: 'extendedMagazine' });
    expect(ammoStats('split_round', false, heavy)).toContain('3×3');
    expect(ammoStats('standard', false, heavy)).toContain('<b>6</b>');

    const infrared = new AttachmentEffects({ rail: 'infraredAimingModule' }, 'v12');
    expect(ammoStats('residual', false, infrared)).toContain('폭발치 17.5% 소모');
    expect(ammoStats('standard', false, infrared)).toContain('폭발치 30% 소모');

    const module = new AttachmentEffects({ rail: 'laserLightModule' }, 'v12');
    expect(ammoStats('conduit_round', false, module)).toContain('취약한 표적에게는 60%');
  });

  it('장전한 탄의 설명에 해석된 타격, 지원 효과, 계승과 복제 수치를 표시한다', () => {
    const loadout = { muzzle: 'muzzleBrake', optic: 'reflexSight' } as const;
    const effects = new AttachmentEffects(loadout);
    const frames = [...resolveVolley(startEncounter(defaultScenario),
      ['reinforced', 'overheat_round', 'follow_up', 'copy'], loadout)];
    const shots = frames.flatMap(frame => frame.kind === 'shot' ? [frame.shot] : []);
    expect(ammoStats('follow_up', true, effects, { shot: shots[1] })).toContain('50% 추가 · 이번 추가 피해 +10');
    const copied = ammoStats('copy', true, effects, { shot: shots[2] });
    expect(copied).toContain('후속탄 복제');
    expect(copied).toContain('복제한 추가 피해 +10');
    expect(copied).toContain('>+5</b>');
    expect(ammoStats('follow_up', true, effects, { shot: shots[1] })).toContain('>+10</b>');
  });

});

it('작전 덱 수와 충격 변환을 장전 전 손패에도 반영한다', () => {
  const effects = new AttachmentEffects({ barrel: 'standardBarrel', muzzle: 'capacitorCoil' }, 'v28');
  expect(ammoStats('standard', true, effects, { standardCount: 10, mod: 'rapid' })).toContain('9→2');
  expect(ammoStats('standard', true, effects, { standardCount: 8 })).toContain('<b>8</b>');
  expect(ammoStats('copy', true, effects, { standardCount: 10 })).not.toContain('<b>9</b>');
  const shock = ammoStats('pulse_shock_round', true, effects, { mod: 'rapid' });
  expect(shock).toContain('턴당 +6');
  expect(shock).not.toContain('0×3');
  const fast = new AttachmentEffects({ muzzle: 'rapidCharger' }, 'v28');
  expect(ammoStats('reserve_shock_round', true, fast)).toContain('충격 +6 · 끝 발 +22 · 턴당 충격 +0');
});
