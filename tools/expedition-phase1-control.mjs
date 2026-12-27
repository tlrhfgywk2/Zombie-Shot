// 자연 획득과 독립적인 개발 진단. 실제 장전 판정기와 검증을 켠 원정 고정 진입 경로만 쓴다.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import { hash } from './phase1/engine.mjs';

const out = 'simulation/expedition/phase1';
const source = ['simulation/ExpeditionRunner', 'run/campaign', 'run/content', 'prototype/ammoDeck',
  'prototype/labEncounter', 'data/attachmentDefinitions', 'combat/AttachmentLoadout'];
const bundle = await build({
  stdin: { contents:source.map(s => "export * from './src/" + s + "'").join('\n'), resolveDir:process.cwd() },
  bundle:true, write:false, format:'esm', platform:'node',
});
const api = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
const current = api.ATTACHMENT_ORDER;
const retained = current.filter(id => api.V27_ATTACHMENT_ORDER.includes(id));
const features = {
  '제식':['standardBarrel'], '파쇄·압축':['fractureBarrel','compressionDetonator'],
  '충격':['rapidCharger','capacitorCoil'], '지시':['targetDesignator'], '소각':['burnGrip'], '회송':['returnGrip'],
};
assert.equal(retained.length,24);
assert.deepEqual([...retained,...Object.values(features).flat()].sort(), [...current].sort());

const ordinary = ['standard','standard','standard'];
const primer = ['lead_round','preserve_round','finisher'];
const cases = {
  lightweightBarrel:[['reinforced','standard'],{hp:1,count:2}],
  extendedBarrel:[['reinforced','copy','finisher']],
  matchBarrel:[['reinforced'],{rapid:true}],
  heavyBarrel:[primer],
  compensator:[ordinary], muzzleBrake:[ordinary], linearCompensator:[ordinary],
  tacticalMagazine:[ordinary], extendedMagazine:[ordinary], lightweightMagazine:[ordinary], openingExtendedMagazine:[ordinary],
  reflexSight:[ordinary], openingSight:[ordinary,{tile:1}], microRedDot:[['reinforced'],{hp:15,max:50,count:2}],
  pistolScope:[['stop','standard'],{tile:4}],
  laserSight:[['vulnerability','pain']], tacticalFlashlight:[ordinary],
  highPowerLaserSight:[['vulnerability','copy','pain']],
  highIntensityFlashlight:[['reinforced','standard'],{hp:1,count:2}],
  focusedFlashlight:[ordinary], texturedGrip:[ordinary], lastRoundGrip:[ordinary],
  tacticalGrip:[primer], customGrip:[['lead_round','standard','reinforced']],
  standardBarrel:[[...ordinary,'standard']],
  fractureBarrel:[['split_round','standard','standard'],{wound:6,rapid:true,count:3}],
  compressionDetonator:[['standard'],{stack:6,count:2}],
  rapidCharger:[['pulse_shock_round','copy'],{rapid:true}],
  capacitorCoil:[['pulse_shock_round','copy'],{rapid:true}],
  targetDesignator:[['lure','standard'],{count:2,rear:3}],
  burnGrip:[['stop','standard','standard']],
  returnGrip:[['lead_round','reinforced'],{chamber:true}],
};

function gear(ids, era) {
  const loadout = {};
  for (const id of ids) {
    const item = api.attachmentDefinition(id, era);
    assert.ok(item, '판본에 없는 장비 ' + id);
    assert.ok(!loadout[item.slot]);
    loadout[item.slot] = id;
  }
  return loadout;
}

// 통제 장전에서는 원정 첫 교전의 손·대형을 고정하고 공격 전 상태를 기록한다.
function assay(ids, cards, opts = {}, edition = 28) {
  const { hp=3000, max=3000, count=1, tile=8, rear=1, wound=0, stack=0, chamber=false, rapid=false } = opts;
  const run = (edition === 28 ? api.createOperation : api.createV27Operation)('D-chamber-1');
  const era = api.runEra(run);
  assert.equal(run.version,edition);
  const order = api.attachmentOrder(era);
  const sampler = run.sampler ?? 'independent-v27';
  const eligibility = edition === 28 ? 'chamber-only-v28' : 'legacy';
  const counts = ['common','advanced','rare'].map(t => order.filter(id => api.attachmentDefinition(id,era).rarity===t).length);
  assert.deepEqual(counts, edition === 28 ? [10,19,3] : [10,13,4]);
  assert.equal(sampler, edition === 28 ? 'C32' : 'independent-v27');
  const kit = gear(ids,era);
  const copies = cards.map((round,id) => ({ round, id, ...(rapid && !id && {mod:'rapid'}) }));
  const standards = copies.filter(c => c.round === 'standard').length;
  while (copies.length < cards.length + 10 - standards) copies.push({id:copies.length,round:'standard'});
  while (copies.length < 18) copies.push({id:copies.length,round:'reinforced'});
  const { standard, ...owned } = api.countRounds(copies);
  Object.assign(run,{ copies,standardCount:standard,ownedAmmo:owned,perks:['chamber'] });
  const s = api.startLabEncounter(api.currentEncounter(run).stage,owned,undefined,5,[],era,kit,api.encounterDeckSeed(run));
  const handSize = s.deck.hand.length;
  s.deck.hand = copies.slice(Number(chamber), handSize + Number(chamber));
  s.deck.draw = copies.slice(handSize + Number(chamber));
  if (chamber) s.deck.chamber = copies[0];
  s.remainingAmmo = api.countRounds(s.deck.hand);
  delete s.zone;
  const first = s.enemies[0];
  s.enemies = Array.from({length:count}, (_,i) => ({
    ...first, id:'적'+i, order:i+1, archetype:'remnant', hp:i ? max : hp, maxHp:max,
    grid:{tile:i ? tile + rear : tile,credit:0}, position:{x:i,z:tile}, shield:0, maxShield:0,
    wound:i ? 0 : wound, explosionStack:i ? 0 : stack,
  }));
  s.targetId = s.enemies[0].id;
  const regular = cards.slice(Number(chamber));
  const input = {copyIds:regular.map((_,i) => i+Number(chamber))};
  const frames = [...api.resolveLabVolley(s,regular,kit,era,input)];
  const turn = frames.find(f => f.kind === 'turn')?.state;
  assert.ok(turn, '통제 장전 거부 ' + ids);
  const shots = frames.filter(f => f.kind === 'shot').map(f => f.shot);
  const end = frames.at(-1).state;
  return {
    edition, pool:order.length, counts, sampler, eligibility, kit, handSize, capacity:api.getMagazineCapacity(kit,undefined,'p220',era),
    base:shots.map(shot => shot.directBases.map(h => h.adjusted)), damage:turn.stats.damage,
    loss:turn.stats.hpRemoved, heat:turn.weaponHeat, charge:turn.weaponCharge, rate:turn.weaponChargeRate,
    stacks:turn.enemies.map(e => e.explosionStack), retained:turn.deck.retained, draw:turn.redDotDraws ?? 0,
    exhausted:turn.deck.exhausted.map(c => c.id), activations:turn.stats.activations,
    tiles:end.enemies.map(e => e.grid.tile), hp:end.playerHp,
  };
}

const base24 = retained.map(id => {
  const [cards, opts] = cases[id];
  return {id, cards, opts, before:assay([id],cards,opts,27), after:assay([id],cards,opts)};
});
const revisions = ['extendedBarrel','matchBarrel','heavyBarrel','microRedDot','pistolScope','highPowerLaserSight',
  'focusedFlashlight','texturedGrip'];
const unchanged = base24.filter(row => !revisions.includes(row.id));
assert.equal(unchanged.length,16);
for (const {id,before,after} of unchanged) {
  for (const key of ['handSize','capacity','base','damage','loss','heat','charge','rate','stacks','retained',
    'draw','exhausted','activations','tiles','hp']) assert.deepEqual(before[key],after[key],id+' '+key);
}
const additions = Object.entries(features).flatMap(([group,ids]) => ids.map(id => {
  const [cards,opts] = cases[id];
  const after = assay([id],cards,opts);
  assert.ok(after.activations[id], '신규 장비 미발동 ' + id);
  return {group,id,cards,opts,before:assay([],cards,opts),after};
}));

const supports = [];
for (const attacks of [1,2]) for (let n=0;n<=3;n++) for (const chamber of [false,true]) {
  const cards = ['lead_round','preserve_round','insulate_round'].slice(0,n);
  if (attacks === 2) cards.push('reinforced');
  cards.push('finisher');
  const kit = ['heavyBarrel','tacticalGrip','extendedMagazine'];
  supports.push({attacks,n,chamber,cards,before:assay(kit,cards,{chamber},27),after:assay(kit,cards,{chamber})});
}
const wounds = [];
for (const count of [1,2,3,4]) for (const stack of [0,6]) {
  const cards = ['split_round','standard','standard'];
  const opts = {count,stack,wound:6,rapid:true};
  const precise = assay(['matchBarrel'],cards,opts);
  const fracture = assay(['fractureBarrel'],cards,opts);
  wounds.push({cards,opts,precise,fracture,delta:fracture.loss-precise.loss});
}
const preservation = [1,2,3,4].map(count => {
  const cards = ['standard'];
  const opts = {count,stack:6};
  return {cards,opts,normal:assay([],cards,opts),compressed:assay(['compressionDetonator'],cards,opts)};
});

// 20장 또는 시작 덱 6장 등가 전용 덱. 동일 비교 안에서는 고급 장비 한 칸 외에 손·경제·특성·탐색 정책이 같다.
const pairs = [
  ['시작 덱 총열','standardBarrel','lightweightBarrel','texturedGrip',[]],
  ['시작 덱 그립','texturedGrip','lastRoundGrip','standardBarrel',[]],
  ['지원 단발','heavyBarrel','extendedBarrel','tacticalGrip',['lead_round','lead_round','preserve_round','preserve_round','finisher','reinforced']],
  ['상처 다단','fractureBarrel','matchBarrel','compressionDetonator',['serrated_round','serrated_round','split_round','split_round','wounding_round','pulse_shock_round']],
  ['집중 기폭','compressionDetonator','linearCompensator','extendedMagazine',['explosive','highExplosive','highExplosive','dispersal','lure','pain']],
  ['맥동','rapidCharger','capacitorCoil','matchBarrel',['pulse_shock_round','pulse_shock_round','pulse_shock_round','copy','copy','pain']],
  ['축전','rapidCharger','capacitorCoil','pistolScope',['reserve_shock_round','reserve_shock_round','shock_round','shock_round','pain','finisher']],
  ['저지·유인','targetDesignator','highPowerLaserSight','pistolScope',['lure','lure','stop','stop','vulnerability','pain']],
  ['소진·회송','burnGrip','returnGrip','extendedMagazine',['stop','lead_round','split_round','preserve_round','finisher','reinforced']],
];
const depths = [1,6,8,15,18,19,20,21];
const seeds = Array.from({length:8},(_,i) => 'D-chamber-'+(i+1));
const plan = {route:'mixed',policy:'search',budget:10,arm:'C32',build:'mixed'};
const runs = [];
const initial = new Map();
for (const [name,left,right,shared,cards] of pairs) {
  const catalog = api.ATTACHMENT_DEFINITIONS;
  assert.equal(catalog[left].slot,catalog[right].slot);
  for (const choice of [left,right]) {
    const prices = api.RUN_TUNING.prices;
    const ownedAttachments = [choice,shared];
    const price = cards.length*prices.ammo + ownedAttachments.reduce((n,id) => n + prices.attachment[catalog[id].rarity],0);
    assert.equal(price,cards.length ? 20 : 6);
    for (const seed of seeds) for (const depth of depths) {
      const snapshot = api.inventory(api.createOperation(seed));
      Object.assign(snapshot, { ownedAttachments, attachments:gear(ownedAttachments,'v28'), perks:['chamber'] });
      for (const round of cards) snapshot.copies.push({id:snapshot.nextId++,round});
      // 두 안의 최초 손·화기 상태·적·지형·행동 예고가 일치하는지 장전 정책 호출 직전에 대조한다.
      let opening, openingHeat;
      const capture = run => {
        const enc = api.currentEncounter(run);
        const s = api.startLabEncounter(enc.stage,run.ownedAmmo,undefined,run.hp,enc.appliedMutationIds,api.runEra(run),
          api.combatLoadout(run),api.encounterDeckSeed(run));
        // 예열 보정기의 첫 열 +18은 비교하려는 장비 효과이므로 별도 검증한다.
        openingHeat = s.weaponHeat;
        const bonus = choice==='linearCompensator' ? 18 : 0;
        assert.equal(openingHeat,bonus);
        opening = hash([s.playerHp,s.targetId,s.weaponHeat-bonus,s.weaponCharge,s.deck.hand,s.enemies,s.boss,s.zone]);
      };
      const { record } = api.simulate(seed,plan,{depth,snapshot,kit:'plain'},true,capture);
      assert.ok(opening);
      const key = [name,seed,depth].join('/');
      if (choice===left) initial.set(key,opening);
      else assert.equal(initial.get(key),opening,'첫 손·적 상태 불일치 '+key);
      const { edition, pool, counts, sampler, eligibility, fights:[row] } = record;
      assert.equal(edition,28);
      assert.equal(record.seed,seed);
      assert.equal(row.d,depth);
      assert.equal(sampler,'C32');
      const {win, turns, out, removed, metrics:m} = row;
      const details = Object.fromEntries(Object.entries(m).filter(([key]) => key.startsWith('carry.') ||
        ['burnSameHand','burnNextHand','burnReshuffles','clawChecks','clawStops','hammerChecks','hammerStops',
          'beatPresent','beatWeak','beatStrong','beats','abyssChecks','abyssLoss','instantDamage'].includes(key)));
      runs.push({name,choice,price,seed,depth,opening,openingHeat,edition,pool,counts,sampler,eligibility,win,turns,out,removed,
        activations:m['gear.'+choice] ?? 0, reserved:m.carried ?? 0, returned:m.returned ?? 0,
        exhausted:m.standardExhausted ?? 0, armStops:m.armStops ?? 0, beats:m.beatSuccess ?? 0,
        instant:m.instantEcho ?? 0,details});
    }
  }
}
const summary = [];
for (const [name,left,right] of pairs) {
  for (const choice of [left,right]) {
    const outcomes = runs.filter(r => r.name === name && r.choice === choice);
    assert.equal(outcomes.length,depths.length*seeds.length);
    for (const depth of depths) {
      const rows = outcomes.filter(r => r.depth === depth);
      const total = key => rows.reduce((n,r) => n + Number(r[key]),0);
      summary.push({name,choice,depth,n:rows.length,wins:total('win'),turns:total('turns'),hp:total('out'),
        damage:total('removed'),active:rows.filter(r => r.activations).length});
    }
  }
}

mkdirSync(out,{recursive:true});
const result = {base24,features,additions,supports,wounds,preservation,
  dedicated:{seeds,depths,plan,pairs,summary,runs}};
const target = out + '/control.json';
writeFileSync(target,JSON.stringify(result) + '\n');
assert.deepEqual(JSON.parse(readFileSync(target,'utf8')).dedicated.runs,runs);
console.log('통제 시험 완료', {기존:base24.length,신규:additions.length,지원:supports.length,전용:runs.length});
