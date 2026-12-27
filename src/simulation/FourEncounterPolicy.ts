import { bossVolley } from './BossPolicy';
import { getMagazineCapacity } from '../combat/AttachmentLoadout';
import type { LoadoutSnapshot } from '../data/attachmentDefinitions';
import { ammo, dischargeEligible, isRound, type Round } from '../prototype/ammoCatalog';
import { canAdvance, quickExchange, resolveLabVolley, selectStartingTarget, startLabEncounter, type LabEncounter } from '../prototype/labEncounter';
import { canModify, overheated, type Mod, type PhysicalRound } from '../prototype/tactics';
import { runEra, acknowledgeResults, advanceRun, choosePerk, chooseRoute, combatLoadout, currentEncounter,
  encounterDeckSeed, enterEncounter, mutationLimit, finishFight, firstAid, rerollShop, resolveModification, selectCopy,
  selectMod, takeOffer, type RunState, type VolleyInput } from '../run/campaign';
import { positionAt } from '../run/content';
import { ammoOptions, type RunOffer } from '../run/economy';
import { decisionTarget } from './DecisionPolicy';

// 사람의 승률 추정이 아닌 재현용 고정 정책. 미래 더미·경로·재추첨 결과를 읽지 않는다.
const priority: Partial<Record<Round, number>> = {
  vulnerability: 18, serrated_round: 15, wounding_round: 14, highExplosive: 13, reinforced: 12,
  pulse_shock_round: 11, shock_round: 10, split_round: 9, follow_up: 8, resonance: 8,
  explosive: 8, dispersal: 8, finisher: 8, copy: 7, mixed: 7, pain: 7, standard: 6,
};
const value = (c: PhysicalRound) => (priority[c.round] ?? 4) + (c.mod === 'rapid' ? 5 : 0);
export function physicalVolley(state: LabEncounter, kit: LoadoutSnapshot): VolleyInput {
  if (canAdvance(state)) return { targetId:state.targetId, turn:state.turns, magazine:[], copyIds:[], advance:true };
  const input = regularVolley(state,kit);
  if (state.throwables && input.dischargeIndex!==undefined) {
    input.dischargeId = input.copyIds![input.dischargeIndex];
    delete input.dischargeIndex;
  }
  return input;
}
function regularVolley(state: LabEncounter, kit: LoadoutSnapshot): VolleyInput {
  const hand = [...state.deck!.hand];
  const turn = state.turns;
  if (state.boss) return bossVolley(state, state.boss.id === 'warden' ? 'interrupt' : state.boss.id === 'origin' ? 'order' : 'adaptive');
  const boss = state.enemies.find(e => e.archetype === 'colossus' && e.hp);
  const targetId = boss?.id ?? decisionTarget(state, 'P2', kit);
  if (overheated(state)) return { targetId, turn, magazine: [], copyIds: [], forceCool: true };
  const capacity = getMagazineCapacity(kit, undefined, 'p220', 'current', turn);
  const placed: PhysicalRound[] = [];
  while (placed.length < capacity && hand.length) {
    const last = placed.at(-1);
    const score = (c: PhysicalRound) => {
      if (c.round === 'copy') return last && isRound(last.round) && ammo[last.round].base >= 10 ? 20 : 0;
      if (c.round === 'finisher') return placed.length + 1 === capacity ? 19 : 1;
      if (c.round === 'follow_up' && last?.round === 'reinforced') return 18;
      if (c.round === 'vulnerability' && placed.length) return 2;
      if (c.round === 'split_round' && (placed.some(p => p.round === 'serrated_round') ||
        state.enemies.find(e => e.id === targetId)?.wound)) return 19;
      return value(c);
    };
    hand.sort((a,b) => score(b) - score(a) || a.id - b.id);
    placed.push(hand.shift()!);
  }
  const magazine = placed.map(c => c.round);
  const release = magazine.findIndex((r, i) => !!state.weaponCharge && dischargeEligible(magazine, i) && r !== 'vulnerability');
  return { targetId, turn, magazine, copyIds: placed.map(c => c.id), ...(release >= 0 && { dischargeIndex: release }) };
}

export function playFourFight(run: RunState, observe?: (state: LabEncounter, beforePlanning?: LabEncounter) => void) {
  const encounter = currentEncounter(run);
  const kit = combatLoadout(run);
  let state = startLabEncounter(encounter.stage, run.ownedAmmo, undefined, run.hp, encounter.appliedMutationIds, runEra(run), kit, encounterDeckSeed(run));
  const volleys: VolleyInput[] = [];
  let beforePlanning: LabEncounter | undefined;
  while (state.phase === 'planning') {
    observe?.(state, beforePlanning);
    const weak = state.deck!.hand.find(c => c.round === 'standard' && !c.mod);
    if (weak && !overheated(state) && !canAdvance(state)) state = quickExchange(state, weak.id);
    const input = physicalVolley(state, kit);
    if (state.deck!.exchanged !== undefined) {
      if (state.throwables) volleys.push({targetId:state.targetId,turn:state.turns,magazine:[],copyIds:[],swapId:state.deck!.exchanged});
      else input.exchangeId = state.deck!.exchanged;
    }
    const targeted = selectStartingTarget(state, input.targetId);
    const frames = [...resolveLabVolley(targeted, input.magazine, kit, runEra(run), input)];
    const end = frames.at(-1);
    if (observe) beforePlanning = frames.at(-2)?.state;
    if (!end) throw Error('실탄 또는 발사 입력 오류');
    state = end.state;
    volleys.push(input);
  }
  return { state, volleys };
}

const wanted: Round[] = ['reinforced', 'serrated_round', 'vulnerability', 'wounding_round', 'pulse_shock_round',
  'highExplosive', 'split_round', 'follow_up', 'shock_round', 'finisher', 'copy', 'resonance'];
function pick(offers: RunOffer[]) {
  const rank = (o: RunOffer) => o.effect.kind === 'ammo' ? wanted.indexOf(o.effect.round) : -1;
  return offers.filter(o => rank(o) >= 0).sort((a,b) => rank(a) - rank(b))[0];
}

export function playFourStep(run: RunState, path: readonly number[] = [1, 1]): RunState {
  const rev = run.revision;
  switch (run.phase) {
    case 'route': {
      const branch = path[positionAt(run.depth, run.version) - 2]!;
      return chooseRoute(run, run.routes![branch - 1]!.id, rev);
    }
    case 'entry': return enterEncounter(run, currentEncounter(run).id, mutationLimit(run), rev);
    case 'combat': return finishFight(run, currentEncounter(run).id, playFourFight(run).volleys, rev);
    case 'results': return acknowledgeResults(run, rev);
    case 'reward': {
      const ammo = pick(ammoOptions(run, runEra(run)));
      return ammo ? takeOffer(run, ammo.id, rev) : advanceRun(run, rev);
    }
    case 'shop': {
      if (run.hp < run.maxHp && run.credits && run.firstAidVisit !== currentEncounter(run).id) return firstAid(run, currentEncounter(run).id, rev);
      if (run.credits >= 2 && !run.purchased.length) {
        const offer = pick(run.offers);
        if (offer) return takeOffer(run, offer.id, rev);
        if (!run.rerolls) return rerollShop(run, rev);
      }
      return advanceRun(run, rev);
    }
    case 'perk': return choosePerk(run, run.perkOffers![0]!, rev);
    case 'mod': {
      if (!run.modOffers?.length) return resolveModification(run, rev, true);
      if (!run.selectedMod) {
        const order: Mod[] = ['rapid', 'preheat', 'incendiary', 'light', 'retain', 'sustain'];
        return selectMod(run, order.find(m => run.modOffers!.includes(m))!, rev);
      }
      if (run.selectedCopy == null) {
        const copy = run.copies!.filter(c => !c.mod && canModify(run.selectedMod!, c, runEra(run))).sort((a,b) => value(b) - value(a))[0];
        return copy ? selectCopy(run, copy.id, rev) : resolveModification(run, rev, true);
      }
      return resolveModification(run, rev);
    }
    default: return run;
  }
}
