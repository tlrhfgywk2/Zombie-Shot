import { KNOWN_ATTACHMENTS as ATTACHMENT_DEFINITIONS, type LoadoutSnapshot } from '../data/attachmentDefinitions';
import { frameDelayMs, resolveLabVolley, selectStartingTarget, startLabEncounter } from '../prototype/labEncounter';
import type { StagePreset } from '../prototype/labPresets';
import type { AmmoStock } from '../prototype/labStock';
import { createRun, currentNode, enterNode, finishFight, leaveNode, offerPreview, removeOwnedAmmo, routeChoices, useMap, setEquipment, stockSize, takeOffer,
  type RunOffer, type RunState } from '../run/legacy/branching/campaign';
import { RUN_ENCOUNTERS } from '../run/legacy/branching/content';
import { isRound, type Round } from '../prototype/rules';
import { ammoPreference, equipmentPreference, favoredRound, policyMagazine, policyNames, policyTarget, type Policy } from './DemoPolicies';

export { policyNames };
export const developmentSeeds = Array.from({ length: 12 }, (_, i) => 'harbor-' + (101 + i));
export const heldOutSeeds = Array.from({ length: 12 }, (_, i) => 'quarry-' + (701 + i));
export type EconomyPolicy = 'keep' | 'surplus' | 'liquidate' | 'discard';

export function measureFight(stage: StagePreset, stock: AmmoStock, attachments: LoadoutSnapshot, hp: number, policy: Policy) {
  let state = startLabEncounter(stage, stock, undefined, hp);
  let animationMs = 0;
  let standardOnly = 0;
  let outOfSpecials = 0;
  let combos = 0;
  let rangedDamage = 0;
  let rangedHits = 0;
  let fatalEnemy: string | undefined;
  let reactionTurns: number | undefined;
  const firstSeen = new Map<string, number>();
  let maxLiving = state.enemies.length;
  while (state.phase === 'planning') {
    if (state.turns >= 80) throw new Error(stage.id + '에서 80턴을 초과했습니다.');
    for (const enemy of state.enemies.filter(e => e.hp > 0)) {
      if (!firstSeen.has(enemy.id)) firstSeen.set(enemy.id, state.turns + 1);
    }
    state = selectStartingTarget(state, policyTarget(policy, state, attachments));
    const rounds = policyMagazine(policy, state.remainingAmmo, attachments);
    if (rounds.every(round => round === 'standard')) standardOnly++;
    if (!Object.values(state.remainingAmmo).some(n => n && n > 0)) outOfSpecials++;
    let cartridges = 0;
    let hadTransfer = false;
    for (const frame of resolveLabVolley(state, rounds, attachments)) {
      state = frame.state;
      animationMs += frameDelayMs(frame);
      maxLiving = Math.max(maxLiving, state.enemies.filter(enemy => enemy.hp > 0).length);
      if (frame.kind === 'approach') {
        if (frame.action === 'ranged') {
          rangedDamage += frame.damage;
          if (frame.damage > 0) rangedHits++;
        }
        if (frame.lethal) {
          fatalEnemy = state.enemies.find(enemy => enemy.id === frame.actorId)?.archetype;
          reactionTurns = state.turns - firstSeen.get(frame.actorId)! + 1;
        }
      }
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
    deathCause: state.deathCause, fatalEnemy, reactionTurns, rangedDamage, rangedHits,
    shots: state.stats.cartridges, hits: state.stats.hits, combos, standardOnly, outOfSpecials,
    animationMs, maxLiving, used: state.stats.usedAmmo, damage: state.stats.damage, activations: state.stats.activations,
  };
}

/** 첫 칸 복제탄 한 발로 공격을 흘려 실제 적 행동이 처음 명중하는 시점을 관측한다. */
export function measureDeadlines() {
  return RUN_ENCOUNTERS.map(stage => {
    let state = startLabEncounter(stage, { copy: 80 }, undefined, 100);
    let firstRanged: number | null = null;
    while (state.phase === 'planning' && state.turns < 80) {
      for (const frame of resolveLabVolley(state, ['copy'])) {
        state = frame.state;
        if (frame.kind === 'approach' && frame.action === 'ranged' && frame.damage > 0) firstRanged ??= state.turns;
      }
    }
    if (state.phase !== 'defeat') throw new Error(stage.id + '의 무대응 시험이 종료되지 않았습니다.');
    return { stage: stage.id, firstRanged, deathTurn: state.turns, deathCause: state.deathCause };
  });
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
    case 'capacity': return run.capacity - stockSize(run.ownedAmmo) <= 2 ? 28 : 0;
    case 'map': case 'rope': case 'pack': case 'injector': return 10;
    default: return 0;
  }
}

function visitFork(run: RunState, policy: Policy) {
  let choices = routeChoices(run);
  if (policy !== 'direct' && choices.length > 1 && choices.some(c => !c.known)) {
    run = useMap(run);
    choices = routeChoices(run);
  }
  const rank = (kind: typeof choices[number]['kind']) => {
    if (kind === 'danger') return run.hp >= 0.7 * run.maxHp ? 4 : -4;
    if (kind === 'medical' || kind === 'shop' || kind === 'event') return run.hp < 0.65 * run.maxHp ? 5 : 1;
    return 0;
  };
  const chosen = policy === 'direct' ? choices[0]! : [...choices].sort((a, b) => rank(b.kind) - rank(a.kind))[0]!;
  return enterNode(run, chosen.id);
}

export function measureRun(seed: string, policy: Policy, revision: string, economy: EconomyPolicy = 'surplus') {
  let run = createRun(seed, revision);
  const startingStock: AmmoStock = { ...run.ownedAmmo };
  const fights: ReturnType<typeof measureFight>[] = [];
  let unaffordableShopVisits = 0;
  let noUsableRewards = 0;
  let transactionChoices = 0;
  let firstGrowthAt: number | null = null;
  let firstUsedGrowthAt: number | null = null;
  let firstComboAt: number | null = null;
  let firstAttachmentDepth: number | null = null;
  const ledger = { earned: 0, spent: 0, proceeds: 0, ammoRewarded: 0, ammoBought: 0, ammoSold: 0,
    ammoDiscarded: 0, ammoExchanged: 0, upgrades: 0, attachmentsBought: 0, attachmentsAwarded: 0,
    resaleLoss: null as number | null,
    shopEntry: [] as { depth: number; credits: number; cartridges: number; sale: number }[] };
  const selections: { node: string; kind: string; offered: string[]; chosen: string }[] = [];
  const visits: string[] = [];
  for (let transition = 0; run.phase !== 'victory' && run.phase !== 'death'; transition++) {
    if (transition > 200) throw new Error(seed + '의 경로가 종료되지 않았습니다.');
    const before = run;
    if (run.phase === 'route') {
      run = visitFork(run, policy);
      const node = currentNode(run)!;
      visits.push(node.kind);
      if (node.kind === 'shop') {
        const entry = { depth: run.depth, credits: run.credits, cartridges: stockSize(run.ownedAmmo), sale: 0 };
        // 별도 상태에서 실제 구매와 즉시 매각을 한 번씩 정산한다. 정책이 이어 갈 상점에는 영향을 주지 않는다.
        const cartridge = run.offers.find(o => o.effect.kind === 'ammo' && !offerPreview(run, o).disabled && !offerPreview(run, o).overflow);
        if (ledger.resaleLoss === null && cartridge?.effect.kind === 'ammo') {
          const bought = takeOffer(run, node.id, cartridge.id);
          const sold = removeOwnedAmmo(bought, bought.revision, 'sell', cartridge.effect.round, 1);
          ledger.resaleLoss = run.credits - sold.credits;
          if (ledger.resaleLoss !== 1 || stockSize(sold.ownedAmmo) !== entry.cartridges) throw new Error('구매·즉시 판매의 손익이 맞지 않습니다.');
        }
        const sellAll = economy === 'liquidate' && !ledger.shopEntry.length;
        if (sellAll || economy === 'surplus' || economy === 'liquidate') {
          for (const round of Object.keys(run.ownedAmmo).filter(isRound)) {
            if (!sellAll && favoredRound(policy, round)) continue;
            const quantity = run.ownedAmmo[round]!;
            const previous = run;
            run = removeOwnedAmmo(run, run.revision, 'sell', round, quantity);
            if (run === previous) throw new Error('합법적인 상점 매각을 처리하지 못했습니다.');
            entry.sale += run.credits - previous.credits;
            ledger.ammoSold += quantity;
            transactionChoices++;
          }
        }
        ledger.proceeds += entry.sale;
        ledger.shopEntry.push(entry);
      }
    } else if (run.phase === 'combat') {
      const node = currentNode(run)!;
      const fight = measureFight(node.stage!, run.ownedAmmo, run.attachments, run.hp, policy);
      fights.push(fight);
      if (fight.combos > 0) firstComboAt ??= fights.length;
      const firedNewStock = (Object.keys(fight.used) as (keyof AmmoStock)[]).some(
        round => round !== 'standard' && fight.used[round]! > (startingStock[round] ?? 0));
      if (firedNewStock || Object.keys(fight.activations).length) firstUsedGrowthAt ??= fights.length;
      const { hp, turns, shots, hits } = fight;
      run = finishFight(run, node.id, { hp, turns, shots, hits, ...(fight.deathCause ? { deathCause: fight.deathCause } : {}) });
      ledger.earned += run.credits - before.credits;
    } else {
      const nodeId = currentNode(run)!.id;
      if (economy === 'discard' && run.phase !== 'shop' && stockSize(run.ownedAmmo) >= run.capacity) {
        const unwanted = Object.keys(run.ownedAmmo).filter(isRound).find(round => !favoredRound(policy, round));
        if (unwanted) {
          const quantity = Math.min(2, run.ownedAmmo[unwanted]!);
          run = removeOwnedAmmo(run, run.revision, 'discard', unwanted, quantity);
          if (run === before) throw new Error('합법적인 탄약 폐기를 처리하지 못했습니다.');
          ledger.ammoDiscarded += quantity;
          transactionChoices++;
        }
      }
      const options = run.offers.map(offer => ({ offer, preview: offerPreview(run, offer) }));
      const legal = options.filter(choice => !choice.preview.disabled && !run.purchased.includes(choice.offer.id));
      if (run.phase === 'shop' && !run.purchased.length && !legal.length) unaffordableShopVisits++;
      if (run.phase === 'reward' && !legal.length) noUsableRewards++;
      const score = (choice: typeof legal[number]) => {
        const replacements = choice.preview.discardOptions.map(round => ammoPreference(policy, round, run.ownedAmmo));
        const loss = replacements.length ? Math.max(0, Math.min(...replacements)) : 0;
        return scoreOffer(run, choice.offer, policy) - loss - choice.offer.hpCost - choice.offer.price * 0.3;
      };
      const best = legal.sort((a, b) => score(b) - score(a))[0];
      const chosen = best && score(best) > 0 ? best : undefined;
      const discard = chosen?.preview.discardOptions.slice().sort((a, b) =>
        ammoPreference(policy, a, run.ownedAmmo) - ammoPreference(policy, b, run.ownedAmmo))
        .flatMap(r => Array<Round>(chosen.preview.remaining[r] ?? 0).fill(r)).slice(0, chosen.preview.overflow);
      selections.push({ node: nodeId, kind: run.phase, offered: run.offers.map(o => o.id), chosen: chosen?.offer.id ?? 'skip' });
      transactionChoices++;
      if (chosen) {
        const offer = chosen.offer;
        const wasShop = run.phase === 'shop';
        const checkpoint = run;
        run = takeOffer(run, nodeId, offer.id, discard);
        if (run === checkpoint) throw new Error('선택 가능한 상품의 정산을 처리하지 못했습니다.');
        ledger.spent += offer.price;
        ledger.earned += offer.extraCredits ?? 0;
        if (offer.effect.kind === 'credits') ledger.earned += offer.effect.amount;
        if (offer.effect.kind === 'capacity') ledger.upgrades++;
        if (offer.effect.kind === 'ammo') {
          if (wasShop) ledger.ammoBought += offer.effect.amount ?? 1;
          else ledger.ammoRewarded += offer.effect.amount ?? 1;
          ledger.ammoExchanged += discard?.length ?? 0;
        }
        if (offer.effect.kind === 'attachment') {
          const item = offer.effect.item;
          run = setEquipment(run, run.revision, ATTACHMENT_DEFINITIONS[item].slot, item);
          firstAttachmentDepth ??= run.depth;
          if (wasShop) ledger.attachmentsBought++;
          else ledger.attachmentsAwarded++;
        }
        if (offer.effect.kind === 'ammo' || offer.effect.kind === 'attachment') firstGrowthAt ??= fights.length;
      } else run = leaveNode(run, nodeId);
    }
    if (before === run) throw new Error(seed + ' ' + policy + ' ' + run.phase + ': 진행하지 못했습니다.');
  }
  const finalStock = stockSize(run.ownedAmmo);
  if (ledger.earned + ledger.proceeds - ledger.spent !== run.credits || finalStock > run.capacity ||
    stockSize(startingStock) + ledger.ammoRewarded + ledger.ammoBought - ledger.ammoSold - ledger.ammoExchanged - ledger.ammoDiscarded !== finalStock) {
    throw new Error('거래 원장과 런 잔액이 일치하지 않습니다.');
  }
  return {
    seed, policy, outcome: run.phase, depth: run.depth, encounters: fights.length, hp: run.hp, credits: run.credits, firstGrowthAt,
    firstUsedGrowthAt, firstComboAt, unaffordableShopVisits, noUsableRewards, transactionChoices, visits, fights, selections, log: run.log,
    economy, ledger, firstAttachmentDepth, finalCapacity: run.capacity, finalStock,
  };
}
