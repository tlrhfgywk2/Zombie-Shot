import { attachmentDefinition, ATTACHMENT_SLOT_ORDER, DEFAULT_LOADOUT, isAttachmentCompatible, type WeaponId, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import type { BalanceEra } from '../data/previousAttachmentBalance';
import { WEAPON_DEFINITIONS } from '../data/weaponDefinitions';
import type { AttachmentSlot, PlayerCombatState } from './types';

export const createPlayerCombatState = (): PlayerCombatState => ({ disabledSlots: {} });

export const getEnabledAttachmentIds = (loadout: LoadoutSnapshot, playerState: PlayerCombatState = createPlayerCombatState(), weapon: WeaponId = 'p220', era: BalanceEra = 'current'): AttachmentId[] => ATTACHMENT_SLOT_ORDER.flatMap((slot) => {
  const id = loadout[slot];
  return id && isAttachmentCompatible(id, weapon, slot, era) && !playerState.disabledSlots[slot] ? [id] : [];
});

export const getMagazineCapacity = (loadout: LoadoutSnapshot, playerState: PlayerCombatState = createPlayerCombatState(), weapon: WeaponId = 'p220', era: BalanceEra = 'current', turns = 0): number => {
  const definition = WEAPON_DEFINITIONS[weapon];
  const modifiers = getEnabledAttachmentIds(loadout, playerState, weapon, era).flatMap(id => attachmentDefinition(id, era)!.modifiers);
  const capacity = modifiers.reduce((current, mod) => mod.kind === 'capacity' || (mod.kind === 'openingCapacity' && turns === 0) ? current + mod.value : current,
    definition.baseMagazineCapacity);
  return Math.max(1, Math.min(definition.maximumMagazineCapacity, capacity));
};

export class AttachmentLoadout {
  constructor(public weapon: WeaponId = 'p220') {}
  private equipped: LoadoutSnapshot = { ...DEFAULT_LOADOUT };
  getSnapshot(): LoadoutSnapshot { return { ...this.equipped }; }
  equip(id: AttachmentId): AttachmentId | undefined { if (!isAttachmentCompatible(id, this.weapon)) return undefined; const definition = attachmentDefinition(id)!; const replaced = this.equipped[definition.slot]; this.equipped[definition.slot] = id; return replaced; }
  unequip(slot: AttachmentSlot): AttachmentId | undefined { const removed = this.equipped[slot]; delete this.equipped[slot]; return removed; }
  reset(): void { this.equipped = { ...DEFAULT_LOADOUT }; }
}
