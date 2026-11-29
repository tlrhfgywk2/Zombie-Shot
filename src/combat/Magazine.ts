import { COMBAT_BALANCE } from '../data/ammoDefinitions';
import { WEAPON_DEFINITIONS, type WeaponId } from '../data/weaponDefinitions';
import type { AmmoType } from './types';
import { getMagazineCapacity } from './AttachmentLoadout';
import { commitMagazine } from './AmmoRules';

export class Magazine {
  private rounds: AmmoType[] = [];
  private currentCapacity: number = COMBAT_BALANCE.baseMagazineCapacity;
  constructor(private weapon: WeaponId = 'p220') { this.setCapacity(WEAPON_DEFINITIONS[weapon].baseMagazineCapacity); }
  setWeapon(weapon: WeaponId): void { this.clear(); this.weapon = weapon; this.setCapacity(WEAPON_DEFINITIONS[weapon].baseMagazineCapacity); }
  setRounds(rounds: readonly AmmoType[]): void {
    if (rounds.length > this.capacity) throw new Error('탄창 용량을 초과했습니다.');
    this.rounds = [...rounds];
  }
  get capacity(): number { return this.currentCapacity; }
  get size(): number { return this.rounds.length; }
  getRounds(): readonly AmmoType[] { return [...this.rounds]; }
  commit() { return commitMagazine(this.rounds, this.capacity); }

  setCapacity(capacity: number): AmmoType[] {
    const minimum = getMagazineCapacity({ magazine: 'lightweightMagazine' }, undefined, this.weapon);
    const definition = WEAPON_DEFINITIONS[this.weapon];
    const requested = Number.isFinite(capacity) ? Math.floor(capacity) : definition.baseMagazineCapacity;
    this.currentCapacity = Math.max(minimum, Math.min(definition.maximumMagazineCapacity, requested));
    return this.rounds.splice(this.currentCapacity);
  }

  add(ammo: AmmoType): boolean { if (this.rounds.length >= this.capacity) return false; this.rounds.push(ammo); return true; }
  set(index: number, ammo: AmmoType): boolean { if (index < 0 || index >= this.capacity || index > this.rounds.length) return false; if (index === this.rounds.length) return this.add(ammo); this.rounds[index] = ammo; return true; }
  remove(index: number): AmmoType | undefined { if (index < 0 || index >= this.rounds.length) return undefined; return this.rounds.splice(index, 1)[0]; }
  swap(first: number, second: number): boolean { if (first < 0 || second < 0 || first >= this.rounds.length || second >= this.rounds.length) return false; const a = this.rounds[first]; const b = this.rounds[second]; if (!a || !b) return false; this.rounds[first] = b; this.rounds[second] = a; return true; }
  move(from: number, to: number): boolean { if (from < 0 || from >= this.rounds.length || to < 0 || to > this.rounds.length) return false; if (from === to || (from === this.rounds.length - 1 && to === this.rounds.length)) return true; const [round] = this.rounds.splice(from, 1); if (!round) return false; this.rounds.splice(Math.min(to, this.rounds.length), 0, round); return true; }
  clear(): void { this.rounds = []; }
}
