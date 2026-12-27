// 실제 손패와 지금 보이는 적만 이용한다. 난수·시드·제한 시간에 따라 후보 순서를 바꾸지 않는다.
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import { attachmentDefinition, type AttachmentId, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { dischargeEligible, isSupport, knownAmmo, type Round } from '../prototype/ammoCatalog';
import { ARMS, activeWindow, heartbeat } from '../prototype/finalBoss';
import { allowsPass, canAdvance, resolveLabVolley, selectStartingTarget, type LabEncounter, type LabEnemy } from '../prototype/labEncounter';
import { firingPlan } from '../prototype/firingPlan';
import { canExchangeCard } from '../prototype/ammoDeck';
import { overheated, type Mod, type Perk, type PhysicalRound } from '../prototype/tactics';
import { runEra, acknowledgeResults, advanceRun, buyThrowable, canModifyCopy, choosePerk, chooseRoute, currentEncounter, enterEncounter, firstAid, firstAidPreview,
  removeOwnedAmmo, rerollShop, resolveModification, selectCopy, selectMod, setEquipment, takeOffer, upgradeAttachment,
  upgradePreview, type RunState, type VolleyInput } from '../run/campaign';
import { ammoOptions, ammoRemovalPreview, offerPreview, type RunOffer } from '../run/economy';
import { rankGear, wanted, type BuildStyle } from './ExpeditionProfiles';
export { phaseBuilds, styles, wanted, preferred, type BuildStyle } from './ExpeditionProfiles';
import { physicalVolley } from './FourEncounterPolicy';

export const POLICY = 'd-1';
export const CURRENT_POLICY = 'd-3';
export const BUDGET = 10;
export const forks = [2, 3, 6, 7, 10, 13, 14];
export const routes = {
  safe: '1111111', danger: '2121121', mixed: '1211122', both: '2222222', manual: '1212212',
};
export type Arm = 'V27' | 'A32' | 'C32';
export type Plan = {
  policy: 'search' | 'simple'; route: keyof typeof routes; build: BuildStyle; budget: number;
  arm?: Arm; edition?: 26 | 27 | 28; experiments?: RunState['experiments']; noBuy?: boolean;
};

const historical: Partial<Record<BuildStyle, Round[]>> = {
  mixed: [], standard: [],
  wound: ['wounding_round','serrated_round','split_round'],
  shock: ['pulse_shock_round','shock_round','reserve_shock_round'],
  blast: ['highExplosive','explosive','dispersal'],
  direct: ['mixed','reinforced','follow_up','finisher','resonance','pain','vent_round','execution'],
};
const buy: Partial<Record<Round, number>> = {
  stop: 14, lure: 15,
  vulnerability: 17, wounding_round: 23, serrated_round: 24, split_round: 15, pain: 14, mixed: 19,
  lead_round: 17, preserve_round: 13, overheat_round: 12, insulate_round: 17, finisher: 17,
  highExplosive: 14, dispersal: 8, explosive: 14, copy: 19, vent_round: 20, reinforced: 15,
  pulse_shock_round: 18, shock_round: 16, reserve_shock_round: 12, follow_up: 16, resonance: 12, execution: 10,
};
function priceScore(r: RunState, round: Round, build: BuildStyle) {
  if (build === 'standard') return 0;
  if (r.version >= 27) {
    const index = wanted[build].indexOf(round);
    if (build === 'retain' && index < 0) return 0;
    const n = r.ownedAmmo[round] ?? 0;
    const unique = build === 'diverse' && !n ? 6 : 0;
    const multi = round === 'split_round' || round === 'pulse_shock_round';
    const combo = multi && (r.ownedAmmo.wounding_round || r.ownedAmmo.serrated_round) ? 7 :
      round === 'pain' && (r.ownedAmmo.vulnerability || r.attachments.rail === 'focusedFlashlight') ? 8 :
      round === 'follow_up' && r.ownedAmmo.reinforced ? 5 : 0;
    const preference = index < 0 ? (build === 'mixed' ? 0 : -6) : 21 - index * 2;
    const copies = build === 'resonance' || round === 'follow_up' ? 3 : isSupport(round) || round === 'vulnerability' ? 1 : 2;
    const pivot = (round === 'pulse_shock_round' && r.attachments.muzzle === 'capacitorCoil') ||
      (['reserve_shock_round','shock_round'].includes(round) && r.attachments.muzzle === 'rapidCharger') ||
      (['stop','lure'].includes(round) && r.attachments.rail === 'targetDesignator') ||
      (multi && ['matchBarrel','fractureBarrel'].includes(r.attachments.barrel ?? '')) ||
      (['serrated_round','wounding_round'].includes(round) && r.attachments.barrel === 'fractureBarrel') ||
      (['explosive','highExplosive'].includes(round) && r.attachments.muzzle === 'compressionDetonator') ||
      (['preserve_round','lead_round'].includes(round) && r.attachments.barrel === 'heavyBarrel');
    return (buy[round] ?? 10) + (pivot && !n ? 14 : 0) + preference + unique + combo - 9 * Math.max(0,n + 1 - copies);
  }
  const has = (x: Round) => r.ownedAmmo[x] ?? 0;
  const synergy = round === 'split_round' || round === 'pulse_shock_round'
    ? Math.min(8, (has('wounding_round') + has('serrated_round')) * 4) : 0;
  const same = has(round);
  const preference = historical[build]?.includes(round) ? 12 : build === 'mixed' ? 0 : -5;
  return (buy[round] ?? 0) + synergy + preference - Math.max(0, same - 1) * 3
    - (round === 'vulnerability' || isSupport(round) ? same * 5 : 0);
}

function gearValue(item: AttachmentId | undefined, run: RunState, plan: Plan) {
  if (run.version >= 27) return rankGear(item,run,plan.build);
  const multi = (run.ownedAmmo.split_round ?? 0) + (run.ownedAmmo.pulse_shock_round ?? 0);
  const grades: Partial<Record<AttachmentId, number>> = {
    openingExtendedMagazine: 41, extendedMagazine: 30, lightweightMagazine: 16, tacticalMagazine: 24,
    focusedFlashlight: 50, tacticalFlashlight: 27, extendedBarrel: 36, matchBarrel: multi >= 2 ? 29 : 13,
    highPowerLaserSight: 12, laserSight: 19, heavyGrip: 25, lightweightGrip: 25, customGrip: 37,
    secondRoundGrip: 23, lastRoundGrip: 22, linearCompensator: 20, pistolScope: 19, compensator: 16,
  };
  return item ? (grades[item] ?? 9) + (run.attachmentLevels?.[item] ?? 0) * 5 : 0;
}
function equipmentChange(r: RunState, plan: Plan) {
  for (const item of r.ownedAttachments) {
    const slot = attachmentDefinition(item, runEra(r))!.slot;
    const current = r.attachments[slot];
    if (gearValue(item, r, plan) > gearValue(current, r, plan)) return setEquipment(r, r.revision, slot, item);
  }
}
export function shop(r: RunState, plan: Plan, allowAmmo = true) {
  const rev = r.revision;
  const heal = firstAidPreview(r);
  if (!heal.reason) return firstAid(r, heal.visit, rev);
  const equip = equipmentChange(r,plan);
  if (equip) return equip;
  const score = (o: RunOffer) => {
    const effect = o.effect;
    if (effect.kind === 'ammo') return priceScore(r, effect.round, plan.build);
    if (effect.kind !== 'attachment') return -1;
    const slot = attachmentDefinition(effect.item, runEra(r))!.slot;
    return gearValue(effect.item, r, plan) - gearValue(r.attachments[slot], r, plan);
  };
  const best = r.offers.filter(o => (allowAmmo || o.effect.kind !== 'ammo') && !offerPreview(r, o, runEra(r)).disabled).sort((a, b) => score(b) - score(a))[0];
  const last = r.depth === 18;
  const revised = r.version >= 27;
  // 고가치 장비를 보기 전에 보급권을 전부 쓰지 않는다.
  if (best && score(best) >= (last ? 14 : revised ? (best.effect.kind === 'ammo' ? 32 : 24) : 20)) return takeOffer(r, best.id, rev);
  // 일반 진열의 고가치 장비·탄약이 먼저다. 결전 직전에는 파편만 추가한다.
  const item = r.throwableOffer;
  if (item && !plan.noBuy && (r.depth < 17 || item.kind === 'frag') && r.throwables?.some(slot => !slot)) {
    const cost = r.experiments?.price ?? 2;
    const reserve = item.kind === 'frag' || item.kind === 'flash' || plan.build === 'throw' ? 0 : revised ? 4 : 2;
    if (r.credits >= cost + reserve) {
      const purchased = buyThrowable(r,item.id,rev);
      if (purchased !== r) return purchased;
    }
  }
  if (r.rerolls === 0 && (r.credits >= 2 || revised)) return rerollShop(r, rev);
  const upgrade = r.ownedAttachments.filter(id => (!revised || Object.values(r.attachments).includes(id)) && !upgradePreview(r, id).reason)
    .sort((a, b) => gearValue(b, r, plan) - gearValue(a, r, plan))[0];
  if (upgrade && gearValue(upgrade, r, plan) >= (last ? 12 : 30)) return upgradeAttachment(r, upgrade, rev);
  const first = r.copies!.find(c => c.round === 'standard' && !c.mod);
  const keep = plan.build === 'standard' || plan.build === 'retain' ||
    (revised && (r.attachments.barrel === 'standardBarrel' || (r.attachments.grip === 'burnGrip' && r.standardCount! <= 4)));
  if (!keep && first && r.copies!.length > 10 &&
      (last || (revised ? r.credits >= 7 : r.credits >= 4 || r.depth >= 12)) &&
      ammoRemovalPreview(r, 'remove', 'standard', 1, runEra(r), first.id).valid)
    return removeOwnedAmmo(r, rev, 'remove', 'standard', 1, runEra(r), first.id);
  if (best && score(best) >= (last ? 1 : revised ? (r.credits >= 6 ? 19 : 27) : 16)) return takeOffer(r, best.id, rev);
  if (last && r.credits >= 4 && r.rerolls === 1) return rerollShop(r, rev);
  return advanceRun(r, rev);
}

export function decideCamp(r: RunState, plan: Plan): RunState {
  const rev = r.revision;
  switch (r.phase) {
    case 'route': {
      const i = forks.indexOf(r.depth);
      const branch = Number(routes[plan.route][i]);
      return chooseRoute(r, r.routes![branch - 1]!.id, rev);
    }
    case 'entry': {
      if (currentEncounter(r).zone === 'hot' && r.attachments.magazine === 'lightweightMagazine')
        return setEquipment(r, rev, 'magazine', null);
      return enterEncounter(r, currentEncounter(r).id, 0, rev);
    }
    case 'results': return acknowledgeResults(r, rev);
    case 'reward': {
      const score = (o: RunOffer) => o.effect.kind === 'ammo' ? priceScore(r, o.effect.round, plan.build) : -1;
      const choice = ammoOptions(r,runEra(r)).sort((a,b) => score(b) - score(a))[0];
      return choice && score(choice) >= (r.version >= 27 ? 16 : 10) ? takeOffer(r, choice.id, rev) : advanceRun(r, rev);
    }
    case 'shop': return shop(r, plan);
    case 'perk': {
      const priority: Perk[] = ['quick','chamber','reserve','reload','confirm'];
      const first: Partial<Record<BuildStyle,Perk>> = { chamber:'chamber', partial:'reload', chain:'confirm' };
      if (first[plan.build]) priority.unshift(first[plan.build]!);
      return choosePerk(r, priority.find(p => r.perkOffers!.includes(p))!, rev);
    }
    case 'mod': {
      if (!r.selectedMod) {
        const priority: Mod[] = ['overcharge','rapid','light','preheat','incendiary','retain','sustain'];
        if (r.version >= 27 && (plan.build === 'blast' || plan.build === 'lure')) priority.unshift('sustain');
        const m = priority.find(m => r.modOffers!.includes(m));
        return m ? selectMod(r, m, rev) : resolveModification(r, rev, true);
      }
      if (r.selectedCopy == null) {
        const score = (c: PhysicalRound) => (buy[c.round] ?? 0) + (r.version >= 27 && wanted[plan.build].includes(c.round) ? 12 : 0) + (c.round === 'pulse_shock_round' && r.selectedMod === 'rapid' ? 14 : 0);
        const copy = r.copies!.filter(c => !c.mod && canModifyCopy(r,r.selectedMod!, c)).sort((a, b) => score(b) - score(a))[0];
        return copy ? selectCopy(r, copy.id, rev) : resolveModification(r, rev, true);
      }
      return resolveModification(r, rev);
    }
    default: throw Error('정산할 수 없는 단계 ' + r.phase);
  }
}

// 교환 결정과 새 손패 판단을 분리한다. 교환이 확정되기 전에는 새 카드를 모른다.
export function exchangeChoice(s: LabEncounter, kit?: LoadoutSnapshot, plan?: Plan) {
  if (s.throwables && (plan?.build === 'retain' || plan?.build === 'standard' ||
      kit?.barrel === 'standardBarrel' || kit?.grip === 'texturedGrip' ||
      (kit?.grip === 'burnGrip' && s.deck!.hand.filter(c=>c.round==='standard').length <= 1))) return;
  if (!s.perks?.includes('quick') || overheated(s) || !canExchangeCard(s.deck!) || canAdvance(s)) return;
  return s.deck!.hand.find(c => c.round === 'standard' && !c.mod)?.id;
}
function cardValue(c: PhysicalRound, target: LabEnemy, s: LabEncounter) {
  const round = c.round;
  const bonus = (c.mod === 'rapid' ? 6 : 0) + (c.mod === 'incendiary' ? 3 : 0) + (c.mod === 'overcharge' ? 10 : 0);
  if (round === 'stop') return target.grid!.tile <= 3 ? 26 : 7;
  if (round === 'lure') return s.enemies.some(e => e.hp && e.grid!.tile > target.grid!.tile) ? 17 : 6;
  if (round === 'vulnerability') return target.vulnerable && target.vulnerable.remaining > 1 ? 8 : 18;
  if (round === 'execution') return target.hp / target.maxHp < 0.48 ? 22 : 6;
  if (round === 'split_round') return (target.wound || target.bloom || target.flower || target.spikes ? 25 : 11) + bonus;
  if (round === 'vent_round') return Math.min(26, 12 + s.weaponHeat) + bonus;
  if (round === 'insulate_round' || round === 'overheat_round') return s.zone === 'hot' ? 4 : s.weaponHeat < 60 ? 17 : 11;
  if (isSupport(round) && target.hearing) return 21;
  if (round === 'pain' && target.vulnerable) return 22;
  return (buy[round] ?? 6) + bonus;
}
function order(c: PhysicalRound, mode: number) {
  const r = c.round;
  if (r === 'lead_round') return -9;
  if (isSupport(r)) return -7;
  if (r === 'vulnerability') return -6;
  if (r === 'lure' || r === 'stop') return -5;
  if (r === 'serrated_round' || r === 'wounding_round') return -5;
  if (r === 'highExplosive' || r === 'explosive' || r === 'dispersal') return -4;
  if (r === 'split_round' || r === 'pulse_shock_round') return -2;
  if (r === 'finisher' || r === 'reserve_shock_round') return 40;
  if (r === 'copy' || r === 'follow_up') return 35;
  if (r === 'execution') return 32;
  return mode ? -knownAmmo[r].base / 10 : knownAmmo[r].base;
}
function beatOrder(cards: PhysicalRound[], s: LabEncounter, variant: number) {
  const { turn, capacity } = s.boss!;
  const beat = heartbeat(turn, capacity);
  const strength = (c: PhysicalRound) => isSupport(c.round) || c.round === 'vulnerability' ? 0 :
    c.round === 'copy' ? 15 : c.round === 'vent_round' ? 21 : c.round === 'split_round' ? 12 : knownAmmo[c.round].base;
  const sorted = [...cards].sort((a, b) => strength(a) - strength(b));
  const weak = sorted.shift()!;
  const strong = sorted.splice(Math.max(0,sorted.length - 1 - variant % 2), 1)[0]!;
  const cells = Array.from({length: capacity}, (_, i) => i).filter(i => i === beat.weak - 1 || i === beat.strong - 1)
    .concat(Array.from({length: capacity}, (_, i) => i).filter(i => i !== beat.weak - 1 && i !== beat.strong - 1).slice(0,cards.length - 2))
    .sort((a,b) => a - b);
  const rest = cards.filter(c => c !== weak && c !== strong);
  return { cells, placed: cells.map(i => i === beat.weak - 1 ? weak : i === beat.strong - 1 ? strong : rest.shift()!) };
}
// 일반 탄창과 약실을 한 번만 합친 뒤 최종 발사 순서에서 방출을 고른다.
function release(s:LabEncounter, input:VolleyInput, capacity:number, variant:number) {
  const locked = firingPlan(s,capacity,input.magazine,input);
  if (!locked) throw Error('시뮬레이션 장전 실패');
  if (!s.weaponCharge || variant===4) return input;
  const sequence = locked.entries.map(entry=>entry.copy.round);
  const eligible = locked.entries.filter((_,i)=>dischargeEligible(sequence,i));
  const origin = s.boss?.id==='origin' && heartbeat(s.boss.turn,capacity).strong;
  const selected = (origin && eligible.find(e=>e.cell===origin-1)) || (variant%2 ? eligible[0] : eligible.at(-1));
  return selected ? {...input,dischargeId:selected.copy.id} : input;
}

// 일반 장전과 이월 변형은 한 묶음이다. 한 표적만 독점하지 않도록 표적마다 한 묶음씩 순환한다.
function* tacticalOrders(hand: PhysicalRound[], target: LabEnemy, s: LabEncounter, kit: LoadoutSnapshot, n: number, capacity: number) {
  const top = hand.slice(0,n);
  const sort = (cards:PhysicalRound[]) => [...cards].sort((a,b)=>order(a,0)-order(b,0));
  const withFirst = (card:PhysicalRound) => [card,...hand.filter(c=>c!==card).slice(0,n-1)];
  const withLast = (card:PhysicalRound) => [...sort(hand.filter(c=>c!==card).slice(0,n-1)),card];
  const closing = hand.find(c=>c.round==='execution');
  if (closing && target.hp*10<=target.maxHp*3) yield withFirst(closing);
  const supports = sort(hand.filter(c=>isSupport(c.round)));
  if (kit.barrel === 'heavyBarrel' || (supports.length && kit.grip === 'tacticalGrip')) {
    // 계획된 공격 수에는 이전 약실도 포함한다. 지원은 마지막 공격 앞에 붙인다.
    const extra = Number(!!s.deck!.chamber && !isSupport(s.deck!.chamber.round));
    const attacks = hand.filter(c=>!isSupport(c.round)).sort((a,b)=> {
      const base = (c:PhysicalRound)=>c.round==='finisher'?18 : c.round==='vent_round'?8+Math.min(20,s.weaponHeat):knownAmmo[c.round].base;
      return base(b)-base(a);
    });
    for (const count of [1-extra,2-extra]) if (count>0 && count<=n && attacks.length>=count) {
      yield [...supports.slice(0,n-count),...attacks.slice(0,count)];
      const expose = hand.find(c=>c.round==='vulnerability');
      if (count===2 && expose && attacks[0]!==expose) yield [...supports.slice(0,n-2),expose,attacks[0]!];
    }
  }
  const standard = hand.find(c=>c.round==='standard');
  if (kit.grip === 'burnGrip' && standard) yield withLast(standard);
  if (kit.grip === 'texturedGrip' || hand.some(c=>c.round==='resonance')) {
    const counts = new Map<Round,number>();
    for (const {round} of hand) counts.set(round,(counts.get(round)??0)+1);
    const line = [...hand].sort((a,b)=>counts.get(b.round)!-counts.get(a.round)! ||
      (a.round<b.round ? -1 : a.round>b.round ? 1 : 0));
    yield line.slice(0,n);
  }
  const generic = sort(top);
  if (kit.rail==='focusedFlashlight' || s.boss?.id==='abyss' || s.perks?.includes('reload'))
    yield sort(hand.slice(0,Math.min(n,capacity-1)));
  yield generic;
  const control = hand.find(c=>c.round==='stop' || c.round==='lure');
  if (control) yield withFirst(control);
  const pulse = hand.find(c=>c.round==='pulse_shock_round');
  const reserve = hand.find(c=>c.round==='reserve_shock_round');
  if (pulse) {
    const early = withFirst(pulse);
    if (reserve && n>1) yield [...early.filter(c=>c!==reserve).slice(0,n-1),reserve];
    yield early;
  }
  if (reserve) yield withLast(reserve);
  const sustain = hand.find(c=>c.mod==='sustain');
  if (sustain) {
    yield withLast(sustain);
    yield withFirst(sustain);
  }
  if (kit.grip==='customGrip' || hand.some(c=>c.round==='mixed')) {
    const first = hand.filter((c,i)=>hand.findIndex(other=>other.round===c.round)===i);
    yield sort(first.slice(0,n));
  }
}

function* candidates(s: LabEncounter, target: LabEnemy, capacity: number, kit:LoadoutSnapshot): Generator<VolleyInput[]> {
  const scores = new Map(s.deck!.hand.map(c => [c,cardValue(c,target,s)]));
  const hand = [...s.deck!.hand].sort((a,b) => scores.get(b)! - scores.get(a)!);
  const n = Math.min(capacity, hand.length);
  const hearing = target.hearing;
  const chamber = s.deck!.chamber;
  const cap = hearing ? Math.max(0, hearing.limit - hearing.shots - Number(!!chamber && !isSupport(chamber.round))) : capacity;
  const danger = s.enemies.some(e => e.hp > 0 && e.archetype === 'resonator');
  const partial = s.boss?.id === 'abyss' || danger || s.zone === 'hot' || s.perks?.includes('reload');
  const lengths = [n];
  if (chamber && !n) yield [release(s,{targetId:target.id,turn:s.turns,magazine:[],copyIds:[]},capacity,0)];
  if (hearing) {
    const supports = hand.filter(c => isSupport(c.round)).length;
    const safe = Math.min(n,cap + supports);
    lengths.push(safe, Math.min(safe, Math.ceil(cap / (hearing.turn % 2 ? 2 : 1)) + supports), n-1, 1, 0);
  } else if (partial && n > 1) lengths.push(n-1);
  if (target.flower && target.flower.turn % 3 === 1) lengths.push(2);
  const distinct = [...new Set(lengths.filter(k => k >= 0 && k <= n))];
  const seen = new Set<string>();
  if (s.throwables && n && !hearing && s.boss?.id!=='origin') {
    let carry = 0;
    for (const cards of tacticalOrders(hand,target,s,kit,n,capacity)) {
      const magazine = cards.map(c=>c.round);
      const cells = cards.map((_,i)=>i && cards.length<capacity ? i+1 : i);
      const input = {targetId:target.id, turn:s.turns, magazine, cells, copyIds:cards.map(c=>c.id)};
      const choice = release(s,input,capacity,0);
      const key = cards.map(c=>c.round+(c.mod??'')).join('/') + ':' + cards.findIndex(c=>c.id===choice.dischargeId);
      if (seen.has(key)) continue;
      seen.add(key);
      const group = [choice];
      if (s.perks?.includes('chamber') && (cards.length>1 || chamber) && carry<2) {
        const card = !carry && cards.find(c=>['lead_round','preserve_round','vulnerability','serrated_round'].includes(c.round)) || cards.at(-1)!;
        const order = [...cards.filter(c=>c!==card),card];
        group.push(release(s,{...input,magazine:order.map(c=>c.round),copyIds:order.map(c=>c.id),reserveId:card.id},capacity,0));
        carry++;
      }
      yield group;
    }
  }
  for (let variant = 0; variant < 7; variant++) for (const size of distinct) {
    if (!size && !allowsPass(s)) continue;
    const pool = [...hand];
    if (variant >= 2 && variant <= 4) pool.splice(variant - 2, 1).forEach(c => pool.push(c));
    if (hearing && size < n) pool.sort((a,b) => Number(isSupport(b.round)) - Number(isSupport(a.round)));
    let placed = pool.slice(0,size).sort((a,b) => order(a,variant % 2) - order(b,variant % 2));
    if (variant === 5) placed.reverse();
    if (variant === 6 && placed.length > 2) placed.push(placed.shift()!);
    let cells = placed.map((_,i) => i);
    if (s.boss?.id === 'origin' && size >= 2 && variant !== 5) ({placed, cells} = beatOrder(placed,s,variant));
    const magazine = placed.map(c => c.round);
    const eligible = cells.map((_,i) => i).filter(i => dischargeEligible(magazine,i));
    const strong = s.boss?.id === 'origin' ? cells.indexOf(heartbeat(s.boss.turn,capacity).strong - 1) : -1;
    const discharge = !s.weaponCharge || variant === 4 ? undefined : eligible.includes(strong) ? strong : variant % 2 ? eligible[0] : eligible.at(-1);
    const key = placed.map(c => c.round + (c.mod ?? '')).join('/') + ':' + (s.throwables ? discharge ?? -1 : discharge);
    if (seen.has(key)) continue;
    seen.add(key);
    if (s.throwables) {
      const input = {targetId:target.id,turn:s.turns,magazine,cells,copyIds:placed.map(c=>c.id)};
      if (!size) {
        yield [{...input,pass:true},...(chamber && n ? [release(s,input,capacity,variant)] : [])];
        continue;
      }
      const group = [release(s,input,capacity,variant)];
      if (s.perks?.includes('chamber') && (size>1 || chamber) && (variant<2 || hearing || s.boss?.id==='origin')) {
        // 첫 발과 잘 맞는 실탄을 뒤로 옮긴 이월도 비교한다. 기원체의 칸은 움직이지 않는다.
        const reserve = s.boss?.id==='origin' ? -1 :
          placed.findIndex(c=>['lead_round','preserve_round','vulnerability','wounding_round','serrated_round'].includes(c.round));
        const moved = reserve<0 || variant%2 ? placed : [...placed.filter((_,i)=>i!==reserve),placed[reserve]!];
        group.push(release(s,{...input,magazine:moved.map(c=>c.round),copyIds:moved.map(c=>c.id),
          reserveId:moved.at(-1)!.id},capacity,variant));
      }
      yield group;
      continue;
    }
    yield [{ targetId:target.id, turn:s.turns, magazine, cells, copyIds:placed.map(c => c.id),
      ...(discharge !== undefined && {dischargeIndex:discharge}) }];
  }
}

function rank(start: LabEncounter, input: VolleyInput, kit: LoadoutSnapshot) {
  const focus = selectStartingTarget(start, input.targetId);
  let end = focus;
  let bonus = 0;
  let heat = start.weaponHeat;
  let attacks = 0;
  // 즉시 읽고 버리는 탐색 프레임이다. 추후 실제 사격과 전투 정산은 전체 프레임으로 검증한다.
  for (const frame of resolveLabVolley(focus,input.magazine,kit,undefined,{...input,forecast:!!start.throwables},true)) {
    end = frame.state;
    if (frame.kind === 'shot') attacks++;
    if (frame.kind === 'turn') {
      heat = end.weaponHeat;
      bonus += (end.redDotDraws ?? 0)*4;
    }
    if (frame.kind === 'approach' && frame.action === 'scales') bonus -= 13;
    if (frame.kind === 'approach' && frame.action === 'wingbeat') bonus -= input.magazine.some(r => knownAmmo[r].family === 'EXPLOSION') ? 0 : 14;
  }
  if (end === focus) throw Error('후보 탄창 판정 실패');
  if (end.phase === 'victory') return 100000 + end.playerHp! * 100;
  if (end.phase === 'defeat') return -100000 + end.stats.hpRemoved;
  const hp = end.playerHp!;
  const loss = start.playerHp! - hp;
  let value = end.stats.hpRemoved - start.stats.hpRemoved + bonus - loss * (start.boss ? 83 : 95);
  if (input.reserveId!==undefined && end.deck!.chamber?.id===input.reserveId) {
    const round = end.deck!.chamber.round;
    if (round!=='copy' && round!=='follow_up') value += Math.min(17,(buy[round] ?? 6)*.8) +
      (kit.grip === 'returnGrip' && round !== 'stop' && round !== 'standard' ? 8 : 0);
  }
  if (start.throwables) {
    value += ((end.deck!.exhausted?.length ?? 0)-(start.deck!.exhausted?.length ?? 0))*1.5;
    if (start.perks?.includes('reload') && input.magazine.length &&
        input.magazine.length<getMagazineCapacity(kit,undefined,'p220',start.enemies[0]?.era,start.turns)) value+=5;

  }
  for (const e of end.enemies) {
    if (!e.hp) continue;
    const prev = start.enemies.find(before => before.id === e.id);
    if (!prev) continue;
    const removed = prev.hp - e.hp;
    const tile = e.grid!.tile;
    if (!start.boss) {
      if (e.archetype === 'artillery') value += removed * .50;
      if (e.archetype === 'pouncer' || e.archetype === 'rambeast') value += removed * .17;
      if (e.archetype === 'stinger' || e.archetype === 'resonator') value += removed * .12;
      if (tile < 4) value += removed * (4 - tile) * .13;
      if (e.archetype === 'burstSac' && tile <= 3) value -= 35;
    }
    if (e.flower && e.flower.loss >= e.flower.threshold) value += 55;
    if (e.hearing && start.turns % 2 === 0) value -= Math.max(0, attacks - e.hearing.limit / 2) * 17;
    value += Math.min(e.hp * .4, e.wound * 2.3 + e.explosionStack * 1.4 + (e.vulnerable?.percent ?? 0) * .35);
  }
  value += (end.stats.kills - start.stats.kills) * 24;
  if (start.boss?.id === 'warden') {
    for (const arm of ['hammer','claw'] as const) {
      const turn = start.boss.turn;
      const before = start.enemies.find(e => e.id === arm)!;
      const after = end.enemies.find(e => e.id === arm)!;
      const next = activeWindow(arm,turn);
      if (before.hp && next === turn + 1 && start.boss.interrupted[arm] < ARMS[arm].threshold) {
        // 이번 사격만으로 차단할 수 없어도 다음 턴까지 합산한다. 두 다리가 겹치면 망치를 먼저 막는다.
        const weight = arm === 'hammer' ? 100 : 55;
        value += weight * Math.min(1, end.boss!.interrupted[arm] / ARMS[arm].threshold);
      }
      if (!next || start.boss.interrupted[arm] >= ARMS[arm].threshold) value -= (before.hp - after.hp) * .75;
    }
  }
  if (start.boss?.id === 'abyss' && end.enemies.some(e => e.id === 'tongue' && e.hp)) value -= 5;
  if (start.zone !== 'hot') value += Math.min(heat, 125) * .40;
  value += Number(end.weaponCharge ?? 0) * .68 + Number(end.weaponChargeRate ?? 0) * 3;
  return value;
}
export function publicBattle(state:LabEncounter):LabEncounter {
  const deck = state.deck!;
  const draw = [...deck.draw,...deck.discard].sort((a,b)=>a.id-b.id);
  return { ...state, enemies:state.enemies.map(e=>e.cocoon ? {...e,cocoon:{...e.cocoon,key:'',forced:undefined}} : e),
    deck:{...deck,key:'',draw,discard:[],shuffleIndex:0} };
}

export function decideVolley(state: LabEncounter, kit: LoadoutSnapshot, plan: Plan, inspect?:(input: VolleyInput, score:number)=>void): VolleyInput {
  if (canAdvance(state)) return {targetId:state.targetId,turn:state.turns,magazine:[],copyIds:[],advance:true};
  const targetId = state.enemies.find(e => e.hp)!.id;
  if (overheated(state)) return {targetId, turn:state.turns, magazine:[], copyIds:[], forceCool:true};
  // 교환 후 공개된 손패만 전달. 시드와 뽑기 순서, 보존 추첨값, 다음 손의 열은 보지 않는다.
  const visible = publicBattle(state);
  const capacity = getMagazineCapacity(kit,undefined,'p220',state.enemies[0]?.era,state.turns);
  if (plan.policy === 'simple') return physicalVolley(visible, kit);
  const choices = visible.enemies.filter(e => e.hp > 0).map(e => candidates(visible,e,capacity,kit));
  let best: VolleyInput | undefined;
  let top = -Infinity;
  let evaluated = 0;
  while (choices.length && evaluated < plan.budget) {
    for (const stream of [...choices]) {
      const sample = stream.next();
      if (sample.done) { choices.splice(choices.indexOf(stream),1); continue; }
      // 기본 장전 후보 수를 고정한다. 이월 특성을 얻어도 기존 후보가 예산 밖으로 밀리지 않는다.
      for (const choice of sample.value) {
        const score = rank(visible,choice,kit);
        inspect?.(choice,score);
        if (score > top) { top = score; best = choice; }
      }
      if (++evaluated >= plan.budget) break;
    }
  }
  if (!best) throw Error('선택 가능한 탄창이 없습니다');
  return best;
}
