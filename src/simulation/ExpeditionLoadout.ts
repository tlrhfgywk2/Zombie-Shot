// 조달만 교체한다. 손패·사격·경로·무료 보상과 판정기는 모든 조건에 공통이다.
import { attachmentDefinition, type AttachmentId } from '../data/attachmentDefinitions';
import type { Round } from '../prototype/ammoCatalog';
import { runEra, advanceRun, currentEncounter, enterEncounter, firstAid, firstAidPreview, removeOwnedAmmo, rerollShop,
  setEquipment, takeOffer, upgradeAttachment, upgradePreview, type RunState } from '../run/campaign';
import { ammoRemovalPreview, offerPreview, rerollCost, type RunOffer } from '../run/economy';
import { decideCamp, shop, type Plan } from './ExpeditionPolicy';
import { fight, simulate } from './ExpeditionRunner';
import { rankGear } from './ExpeditionProfiles';
import { leanShop } from './ExpeditionSupply';

export const SUPPLY_VERSION = 'kit-1';
export const supplyModes = ['original','lean','limit','neutral','adaptive','store','light','switch'] as const;
export type SupplyMode = typeof supplyModes[number];
const light = 'lightweightMagazine';
const probe = (mode:SupplyMode) => mode==='store' || mode==='light' || mode==='switch';

// 보유 레벨을 포함한 슬롯별 교체 이득. 단발 직접 타격과 열을 활용하는 부품을 우선한다.
const rank: Partial<Record<AttachmentId,number>> = {
  focusedFlashlight:56, extendedBarrel:60, customGrip:47, openingExtendedMagazine:35, tacticalMagazine:52,
  lightweightGrip:36, heavyGrip:38, lastRoundGrip:35, secondRoundGrip:33, compensator:38,
  tacticalFlashlight:26, laserSight:30, linearCompensator:22, pistolScope:27, texturedGrip:14,
  extendedMagazine:18, muzzleBrake:31,
};

function ammoValue(r:RunState,round:Round,plan:Plan,mode:SupplyMode) {
  const count = r.ownedAmmo[round] ?? 0;
  const direct = plan.build==='direct';
  // 중립 대조는 후속탄의 구매 점수만 강화탄과 동일하게 둔다. 무료 선택은 전 조건 공통이다.
  if (direct && mode!=='neutral' && round==='follow_up') return 65-Math.max(0,count-2)*12;
  const base: Partial<Record<Round,number>> = direct ? {
    follow_up:37, reinforced:37, mixed:42, pain:r.attachments.rail==='focusedFlashlight'?49:36,
    finisher:41, copy:31, lead_round:31, overheat_round:26, insulate_round:34, vent_round:22,
    vulnerability:r.attachments.rail==='laserSight'?36:26,
  } : {
    serrated_round:52, wounding_round:51, split_round:r.ownedAmmo.serrated_round || r.ownedAmmo.wounding_round ? 52 : 30,
    pulse_shock_round:42, vent_round:38, copy:38, mixed:35, follow_up:40,
  };
  return (base[round] ?? 0)-count*11;
}

function adaptiveShop(r:RunState,plan:Plan,mode:SupplyMode) {
  const rev = r.revision;
  const slot = (id:AttachmentId) => attachmentDefinition(id,runEra(r))!.slot;
  const base = (id:AttachmentId) => r.version>=27 ? rankGear(id,r,plan.build) : rank[id] ?? 0;
  const last = r.depth===18;
  const offers = r.offers.filter(o=>!offerPreview(r,o,runEra(r)).disabled);
  const target = probe(mode) && !r.ownedAttachments.includes(light);
  const gear = offers.find(o=>o.effect.kind==='attachment');
  const item = gear?.effect.kind==='attachment' ? gear.effect.item : undefined;
  if (target && gear && item===light) return takeOffer(r,gear.id,rev);

  const heal = firstAidPreview(r);
  if (!heal.reason) return firstAid(r,heal.visit,rev);
  const score = (id?:AttachmentId) => id ? base(id) + (r.version===26 ? (r.attachmentLevels?.[id] ?? 0)*(id==='extendedBarrel'?16:7) : 0) : 0;
  const gain = (id:AttachmentId) => score(id) - score(r.attachments[slot(id)]);
  const eligible = (id:AttachmentId) => !probe(mode) || slot(id)!=='magazine';
  const swap = r.ownedAttachments.find(id=>eligible(id) && gain(id)>0);
  if (swap) return setEquipment(r,rev,slot(swap),swap);

  const value = (o:RunOffer) => o.effect.kind==='ammo' ? ammoValue(r,o.effect.round,plan,mode) : 0;
  const ammo = offers.filter(o=>o.effect.kind==='ammo').sort((a,b)=>value(b)-value(a))[0];
  const power = ammo ? value(ammo) : 0;
  const improve = item && eligible(item) ? gain(item) : 0;
  const reserve = last ? 0 : 2;
  // 보급권을 전부 소진하기 전에 무료 갱신과 다음 방문의 구매 여력을 고려한다.
  if (gear && improve>=45) return takeOffer(r,gear.id,rev);
  if (ammo && power>=50 && r.copies!.length<21) return takeOffer(r,ammo.id,rev);
  if (gear && improve>=(last?1:15)) return takeOffer(r,gear.id,rev);
  if (ammo && power>=(last?32:39) && r.copies!.length<16 && r.credits>=4+reserve) return takeOffer(r,ammo.id,rev);
  if (!r.rerolls && r.credits>=2) return rerollShop(r,rev);
  const best = Object.values(r.attachments).filter(id=>!upgradePreview(r,id).reason && base(id)>=(last?1:25))
    .sort((a,b)=>base(b)-base(a))[0];
  if (best && r.credits>=upgradePreview(r,best).cost+(best==='extendedBarrel'?0:reserve))
    return upgradeAttachment(r,best,rev);
  if (ammo && power>=(last?31:33) && r.copies!.length<16 && r.credits>=3+reserve) return takeOffer(r,ammo.id,rev);
  if (target && r.rerolls===1 && r.credits>=rerollCost(r.rerolls)+4) return rerollShop(r,rev);
  const copy = r.copies!.find(c=>!c.mod && c.round==='standard');
  if (copy && r.attachments.barrel!=='standardBarrel' && r.copies!.length>10 && (last || r.credits>=7) && ammoRemovalPreview(r,'remove','standard',1,runEra(r),copy.id).valid)
    return removeOwnedAmmo(r,rev,'remove','standard',1,runEra(r),copy.id);
  if (last && r.rerolls===1 && r.credits>=5) return rerollShop(r,rev);
  return advanceRun(r,rev);
}

export function supplyAction(r:RunState,plan:Plan,mode:SupplyMode) {
  if (mode==='original') return decideCamp(r,plan);
  if (r.phase==='shop') {
    if (mode==='limit') return shop(r,plan,r.copies!.length<16);
    if (mode==='lean') return leanShop(r,plan);
    return adaptiveShop(r,plan,mode);
  }
  if (r.phase==='entry' && probe(mode)) {
    // 고온·청음 한도·문지기 팔의 시간 제한을 피하는 교체 가설. 입구 정보만 사용한다.
    const preferLight = mode==='light' || (mode==='switch' && currentEncounter(r).zone!=='hot' && r.depth!==18 && r.depth!==19);
    const item = preferLight && r.ownedAttachments.includes(light) ? light : null;
    if ((r.attachments.magazine ?? null)!==item) return setEquipment(r,r.revision,'magazine',item);
    return enterEncounter(r,currentEncounter(r).id,0,r.revision);
  }
  return decideCamp(r,plan);
}

type Row = ReturnType<typeof fight>['row'];
type Display = {d:number; reroll:number; credits:number; light:boolean; affordable:boolean; bought:boolean; auto:boolean};
export function simulateLoadout(seed:string, plan:Plan, mode:SupplyMode, verify=false) {
  if (!supplyModes.includes(mode)) throw Error('조달 방식 오류');
  const shops: Display[] = [];
  const purchases = {ammo:0,gear:0,upgrade:0,remove:0,reroll:0,heal:0,throwable:0};
  const switches: {d:number; from:string; to:string}[] = [];
  const owned: number[] = [];
  const alternatives = new Map<number,Row>();
  function camp(r:RunState) {
    const next = supplyAction(r,plan,mode);
    const action = next.log.at(-1)!;
    const d = r.depth;
    if (r.phase==='shop') {
      let display = shops.at(-1);
      if (!display || display.d!==d || display.reroll!==r.rerolls) {
        const item = r.offers.find(o=>o.effect.kind==='attachment' && o.effect.item===light);
        display = {d,reroll:r.rerolls,credits:r.credits,light:!!item,
          affordable:!!item && !offerPreview(r,item,runEra(r)).disabled,bought:false,auto:false};
        shops.push(display);
      }
      const spent = r.credits-next.credits;
      if (action.type==='take') {
        const effect = r.offers.find(o=>o.id===action.offerId)!.effect;
        purchases[effect.kind==='ammo'?'ammo':'gear'] += spent;
        if (effect.kind==='attachment' && effect.item===light) {
          display.bought = true;
          display.auto = next.attachments.magazine===light;
        }
      } else if (action.type==='buyThrowable') purchases.throwable += spent;
      else if (action.type==='firstAid') purchases.heal += spent;
      else if (action.type==='upgrade' || action.type==='remove' || action.type==='reroll') purchases[action.type] += spent;
    }
    if (r.attachments.magazine!==next.attachments.magazine)
      switches.push({d,from:r.attachments.magazine ?? 'basic',to:next.attachments.magazine ?? 'basic'});
    if (action.type==='enter' && r.ownedAttachments.includes(light)) {
      owned.push(d);
      // 보관군의 실제 입장 직전 상태에서만 분기한다. 결과는 원래 작전의 결정에 전달하지 않는다.
      if (mode==='store' && (d===11 || d>=15)) {
        const alt = setEquipment(r,r.revision,'magazine',light);
        const active = enterEncounter(alt,currentEncounter(alt).id,0,alt.revision);
        if (alt===r || active===alt || r.attachments.magazine) throw Error('경량 장착 비교 거부');
        alternatives.set(d,fight(active,plan,verify).row);
      }
    }
    return next;
  }
  const {run,record} = simulate(seed,plan,undefined,verify,undefined,camp);
  const pairs = record.fights.flatMap(basic=>{
    const other = alternatives.get(basic.d);
    return other ? [{d:basic.d,zone:basic.zone,basic,light:other}] : [];
  });
  return {run,record:{...record,supply:{mode,shops,purchases,owned,switches,pairs}}};
}
