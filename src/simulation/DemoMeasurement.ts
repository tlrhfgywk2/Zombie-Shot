import { ATTACHMENT_DEFINITIONS, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { frameDelayMs, resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import type { StagePreset } from '../prototype/labPresets';
import type { AmmoStock } from '../prototype/labStock';
import { createRun, currentNode, enterNode, finishFight, leaveNode, offerPreview, routeChoices, scout, takeOffer,
  type RunOffer, type RunState } from '../run/campaign';
import { ammoPreference, equipmentPreference, policyMagazine, policyNames, policyTarget, type Policy } from './DemoPolicies';

export { policyNames };
export const developmentSeeds = Array.from({ length: 12 }, (_, i) => 'harbor-' + (101 + i));
export const heldOutSeeds = Array.from({ length: 12 }, (_, i) => 'quarry-' + (701 + i));

export function measureFight(stage: StagePreset, stock: AmmoStock, attachments: LoadoutSnapshot, hp: number, policy: Policy) {
  let state = startLabEncounter(stage, stock, undefined, hp);
  let animationMs = 0;
  let standardOnly = 0;
  let outOfSpecials = 0;
  let combos = 0;
  let maxLiving = state.enemies.length;
  while (state.phase === 'planning') {
    if (state.turns >= 80) throw new Error(stage.id + '에서 80턴을 초과했습니다.');
    state = selectStartingTarget(state, policyTarget(policy, state));
    const rounds = policyMagazine(policy, state.remainingAmmo, attachments);
    if (rounds.every(round => round === 'standard')) standardOnly++;
    if (!Object.values(state.remainingAmmo).some(n => n && n > 0)) outOfSpecials++;
    let cartridges = 0;
    let hadTransfer = false;
    for (const frame of resolveLabVolley(state, rounds, attachments)) {
      state = frame.state;
      animationMs += frameDelayMs(frame);
      maxLiving = Math.max(maxLiving, state.enemies.filter(enemy => enemy.hp > 0).length);
      if (frame.kind !== 'shot') continue;
      cartridges++;
      const shot = frame.shot;
      hadTransfer ||= shot.hits.some(hit => hit.impactBonus > 0);
      if (policy === 'direct' && ['reinforced', 'finisher', 'mixed', 'resonance'].includes(shot.round) && shot.damage > 0) combos++;
      if (policy === 'wound' && shot.hits.length >= 2 && shot.hits.some(hit => hit.woundDamage > 0)) combos++;
      if (policy === 'transfer' && hadTransfer && shot.round === 'follow_up' && shot.bonus > 0) combos++;
      if (policy === 'blast' && shot.explosion?.hits.some(hit => hit.lane !== shot.explosion!.origin)) combos++;
    }
    if (!cartridges || maxLiving > 4) throw new Error(stage.id + '의 전투 진행 또는 정원 오류');
  }
  return {
    stage: stage.id, turns: state.turns, hp: state.playerHp!, damageTaken: state.stats.damageTaken,
    shots: state.stats.cartridges, hits: state.stats.hits, combos, standardOnly, outOfSpecials,
    animationMs, maxLiving, used: state.stats.usedAmmo, damage: state.stats.damage, activations: state.stats.activations,
  };
}

function scoreOffer(run: RunState, offer: RunOffer, policy: Policy) {
  const effect = offer.effect;
  const missingHp = run.maxHp - run.hp;
  switch (effect.kind) {
    case 'ammo': return ammoPreference(policy, effect.round, run.ownedAmmo);
    case 'attachment': {
      const current = run.attachments[ATTACHMENT_DEFINITIONS[effect.item].slot];
      return equipmentPreference(policy, effect.item) - (current ? equipmentPreference(policy, current) : 0);
    }
    case 'heal': return Math.min(missingHp, effect.amount) * 3;
    case 'credits': return 15;
    case 'capacity': return 18;
    case 'map': case 'scout': return 10;
  }
}

function visitFork(run: RunState, policy: Policy) {
  let choices = routeChoices(run);
  if (policy !== 'direct' && choices.length > 1 && choices.some(c => !c.known)) {
    if (run.scoutCharges) run = scout(run, 'scout', choices[0]!.id);
    else if (run.mapCharges) run = scout(run, 'map', choices[0]!.id);
    choices = routeChoices(run);
  }
  const rank = (kind: typeof choices[number]['kind']) => {
    if (kind === 'danger') return run.hp >= 0.7 * run.maxHp ? 4 : -4;
    if (kind === 'shop' || kind === 'event') return run.hp < 0.65 * run.maxHp ? 5 : 1;
    return 0;
  };
  const chosen = policy === 'direct' ? choices[0]! : [...choices].sort((a, b) => rank(b.kind) - rank(a.kind))[0]!;
  return enterNode(run, chosen.id);
}

export function measureRun(seed: string, policy: Policy, revision: string) {
  let run = createRun(seed, revision);
  const startingStock: AmmoStock = { ...run.ownedAmmo };
  const fights: ReturnType<typeof measureFight>[] = [];
  let unaffordableShopVisits = 0;
  let noUsableRewards = 0;
  let transactionChoices = 0;
  let firstGrowthAt: number | null = null;
  let firstUsedGrowthAt: number | null = null;
  let firstComboAt: number | null = null;
  const selections: { node: string; kind: string; offered: string[]; chosen: string }[] = [];
  const visits: string[] = [];
  for (let transition = 0; run.phase !== 'victory' && run.phase !== 'death'; transition++) {
    if (transition > 200) throw new Error(seed + '의 경로가 종료되지 않았습니다.');
    const before = run;
    if (run.phase === 'route') {
      run = visitFork(run, policy);
      const node = currentNode(run)!;
      visits.push(node.kind);
    } else if (run.phase === 'combat') {
      const node = currentNode(run)!;
      const fight = measureFight(node.stage!, run.ownedAmmo, run.attachments, run.hp, policy);
      fights.push(fight);
      if (fight.combos > 0) firstComboAt ??= fights.length;
      const firedNewStock = (Object.keys(fight.used) as (keyof AmmoStock)[]).some(
        round => round !== 'standard' && fight.used[round]! > (startingStock[round] ?? 0));
      if (firedNewStock || Object.keys(fight.activations).length) firstUsedGrowthAt ??= fights.length;
      const { hp, turns, shots, hits } = fight;
      run = finishFight(run, node.id, { hp, turns, shots, hits });
    } else {
      const nodeId = currentNode(run)!.id;
      const options = run.offers.map(offer => ({ offer, preview: offerPreview(run, offer) }));
      const legal = options.filter(choice => !choice.preview.disabled && !run.purchased.includes(choice.offer.id));
      if (run.phase === 'shop' && !run.purchased.length && !legal.length) unaffordableShopVisits++;
      if (run.phase === 'reward' && !legal.length) noUsableRewards++;
      const score = (choice: typeof legal[number]) => scoreOffer(run, choice.offer, policy) - choice.offer.hpCost - choice.offer.price * 0.3;
      const best = legal.sort((a, b) => score(b) - score(a))[0];
      const chosen = best && score(best) > 0 ? best : undefined;
      const discard = chosen?.preview.discardOptions.slice().sort((a, b) =>
        ammoPreference(policy, a, run.ownedAmmo) - ammoPreference(policy, b, run.ownedAmmo))[0];
      selections.push({ node: nodeId, kind: run.phase, offered: run.offers.map(o => o.id), chosen: chosen?.offer.id ?? 'skip' });
      transactionChoices++;
      if (chosen) {
        run = takeOffer(run, nodeId, chosen.offer.id, discard);
        if (run !== before && (chosen.offer.effect.kind === 'ammo' || chosen.offer.effect.kind === 'attachment')) firstGrowthAt ??= fights.length;
      } else run = leaveNode(run, nodeId);
    }
    if (before === run) throw new Error(seed + ' ' + policy + ' ' + run.phase + ': 진행하지 못했습니다.');
  }
  return {
    seed, policy, outcome: run.phase, depth: run.depth, encounters: fights.length, hp: run.hp, credits: run.credits, firstGrowthAt,
    firstUsedGrowthAt, firstComboAt, unaffordableShopVisits, noUsableRewards, transactionChoices, visits, fights, selections, log: run.log,
  };
}
