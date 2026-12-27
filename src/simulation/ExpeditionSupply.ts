import { attachmentDefinition, type AttachmentId } from '../data/attachmentDefinitions';
import { advanceRun, firstAid, firstAidPreview, removeOwnedAmmo, rerollShop, setEquipment, takeOffer,
  upgradeAttachment, upgradePreview, type RunState } from '../run/campaign';
import { ammoRemovalPreview, offerPreview } from '../run/economy';
import { decideCamp, type Plan } from './ExpeditionPolicy';
import { simulate } from './ExpeditionRunner';

// 직접 화력 선호의 손실이 상점 과구매 때문인지 분리한다. d-1과 다른 입력은 상점뿐이다.
const rank: Partial<Record<AttachmentId,number>> = {
  focusedFlashlight:50, extendedBarrel:48, customGrip:45, openingExtendedMagazine:43, tacticalMagazine:40,
  lightweightGrip:36, heavyGrip:36, lastRoundGrip:32, secondRoundGrip:30, compensator:28,
  tacticalFlashlight:27, laserSight:26, linearCompensator:24, pistolScope:22, texturedGrip:18, extendedMagazine:17,
};
export function leanShop(r: RunState) {
  const rev = r.revision;
  const heal = firstAidPreview(r);
  if (!heal.reason) return firstAid(r,heal.visit,rev);
  function improvement(id: AttachmentId) {
    const slot = attachmentDefinition(id,'current')!.slot;
    const curr = r.attachments[slot];
    return (rank[id] ?? 0) - (curr ? (rank[curr] ?? 0) + (r.attachmentLevels?.[curr] ?? 0) * 4 : 0);
  }
  const equip = r.ownedAttachments.find(id=>improvement(id)>0);
  if (equip) return setEquipment(r,rev,attachmentDefinition(equip,'current')!.slot,equip);
  const offers = r.offers.filter(o=>!offerPreview(r,o).disabled);
  const last = r.depth===18;
  const gear = offers.find(o=>o.effect.kind==='attachment' && improvement(o.effect.item)>=(last ? 1 : 15));
  if (gear) return takeOffer(r,gear.id,rev);
  const shot = offers.find(o=>o.effect.kind==='ammo' && ['vent_round','mixed','finisher','pain','copy','reinforced'].includes(o.effect.round));
  if (shot && r.copies!.length < 16 && (r.credits >= 5 || last)) return takeOffer(r,shot.id,rev);
  if (!r.rerolls && r.credits>=3) return rerollShop(r,rev);
  const upgrade = Object.values(r.attachments).sort((a,b)=>(rank[b] ?? 0)-(rank[a] ?? 0))
    .find(id=>!upgradePreview(r,id).reason && (rank[id] ?? 0)>=(last?1:25));
  if (upgrade) return upgradeAttachment(r,upgrade,rev);
  const copy = r.copies!.find(c=>!c.mod && c.round==='standard');
  if (copy && r.copies!.length>10 && (r.credits>=6 || last) && ammoRemovalPreview(r,'remove','standard',1).valid)
    return removeOwnedAmmo(r,rev,'remove','standard',1,'current',copy.id);
  if (last && r.credits>=5 && r.rerolls===1) return rerollShop(r,rev);
  return advanceRun(r,rev);
}
export function supplyDiagnostic(seed:string,plan:Plan,_fixture:undefined,verify:boolean) {
  return simulate(seed,{...plan,edition:26},undefined,verify,undefined,(r,p)=>r.phase==='shop' ? leanShop(r) : decideCamp(r,p));
}
