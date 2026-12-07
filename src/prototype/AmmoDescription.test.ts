import { describe, expect, it } from 'vitest';
import { ammo, isRound, magazineResolution, startEncounter, defaultScenario } from './rules';
import { ammoDetail, describeAmmo } from './AmmoDescription';

describe('플레이 가능한 탄약 설명', () => {
  for (const id of Object.keys(ammo).filter(isRound)) {
    it(`${ammo[id].name}의 수치와 용어를 표시한다`, () => {
      const d = describeAmmo(id);
      expect(d.heat).toBe(ammo[id].heat);
      expect(d.text).toMatch(/다\.$/);
      for (const term of d.terms) expect(ammoDetail(id, 3)).toContain(`<dt>${term}</dt>`);
      const shot = magazineResolution([id], {}).fire([startEncounter(defaultScenario)], 0, 0,
        { weaponHeat: 0, hasFired: false }).shot;
      expect(shot.heatAfter).toBe(d.heat);
      const hits = shot.directBases.map(h => h.original);
      if (id === 'copy') expect(d.damage).toBe('복제');
      else if (hits.length > 1) {
        expect(d.damage).toBe(hits.every(h => h === hits[0]) ? `${hits[0]} × ${hits.length}` : hits.join(' + '));
      } else expect(d.damage).toBe(String(hits[0] ?? 0));
    });
  }

  it('직접 타격으로 표적이 죽어도 기존 폭발은 발생하고 살아남은 이웃에게만 새 폭발치가 쌓인다', () => {
    const target = (hp: number, stack: number) => startEncounter({ ...defaultScenario, maxHp: hp, initialExplosion: stack });
    const result = magazineResolution(['dispersal'], {}).fire([target(1, 5), target(12, 4), target(2, 0), target(12, 0)],
      0, 0, { weaponHeat: 0, hasFired: false }, [0, 1, 2]);
    expect(result.formation.map(e => [e.hp, e.explosionStack])).toEqual([[0, 0], [7, 4 + ammo.dispersal.adjacentStack], [0, 0], [12, 0]]);
    expect(describeAmmo('dispersal', 4.5).text).toContain('4.5m 이내');
    expect(ammoDetail('dispersal', 4.5)).toContain('폭발치 0 → ' + ammo.dispersal.adjacentStack);
  });
});

it('충격 전이의 부착물 보정과 잔류탄 소모율의 단위를 구분한다', () => {
  expect(describeAmmo('residual').text).toContain('50%에서 25%로');
  expect(ammoDetail('pulse_round', 3)).toContain('전이율이 10%포인트 증가');
  expect(ammoDetail('pulse_round', 3)).toContain('전이율이 20%포인트 증가');
});

it('같은 탄창에서 동조탄은 최대 중복 수, 혼합탄은 서로 다른 탄종 수를 센다', () => {
  const slots = ['standard', 'standard', 'resonance', 'mixed'] as const;
  const magazine = magazineResolution(slots, {});
  for (const [index, id, count] of [[2, 'resonance', 2], [3, 'mixed', 3]] as const) {
    const result = magazine.fire([startEncounter(defaultScenario)], 0, index, { weaponHeat: 0, hasFired: true });
    const unit = id === 'mixed' ? ammo.mixed.perType : ammo.resonance.perRound;
    expect(result.shot.bonus).toBe(count * unit);
    expect(ammoDetail(id, 3)).toContain(slots.map(r => `<li>${ammo[r].name}</li>`).join(''));
  }
});
