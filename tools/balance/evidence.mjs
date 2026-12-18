// 같은 이름으로 실행한 실험의 집계만 저장한다. 프레임·시드별 행동은 제외한다.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { average, group, quantiles, round, sum } from './summary.mjs';
import { add } from './runs.mjs';

const [root = 'audit.local', dest = 'docs/validation/mid-development-balance'] = process.argv.slice(2);
const read = (name, file = 'summary') => JSON.parse(readFileSync(join(root,name,file + '.json'),'utf8'));
const map = (record,fn) => Object.fromEntries(Object.entries(record).map(([k,v])=>[k,fn(v,k)]));
const keep = keys => obj => Object.fromEntries(keys.split(' ').map(k => [k,obj[k] ?? 0]));
const compact = keep('n first firstDirect firstGenerated firstHeat firstUsed firstUnused attacks generated carried cooled spentHeat impact explosion wound actions harmful turns hp win remaining preserved');
const short = keep('n first turns hp win harmful');
const splitByLength = rows => {
  const pairs = new Map(rows.filter(r=>r.variant==='standard').map(r=>[r.stage+r.heat,r]));
  const differences = rows.filter(r=>r.variant==='item').map(r=>{
    const b = pairs.get(r.stage+r.heat);
    const early = ['service-door','springwell','tank','platform','ramp'].includes(r.stage);
    const late = ['bunker','nest','furnace','extraction-gate'].includes(r.stage);
    return { part:early?'early':late?'late':'middle', opening:r.first-b.first, better:+(r.first>b.first),
      survived:r.hp-b.hp, faster:+(r.turns<b.turns && r.win), turns:r.turns-b.turns, savedActions:(b.actions??0)-(r.actions??0),
      savedAttacks:(b.harmful??0)-(r.harmful??0), generated:r.firstGenerated-b.firstGenerated };
  });
  return group(differences,r=>r.part,average);
};
const paired = dir => read(dir,'paired');
function items(runs) {
  const rows = runs.flatMap(r => Object.entries(r.items).map(([id,v]) => ({ id, ...v })));
  return group(rows,r => r.id,rs => rs.reduce(add,{}));
}
function aggregate(name, held, experiments, regression) {
  const dev = read(name), validation = read(held), goals = read(experiments), fixed = read(regression);
  const runs = read(held,'runs');
  const control = read(name,'controls');
  for (const set of [validation,goals,fixed]) assert.equal(set.source, dev.source);
  assert.equal(goals.first,validation.first);
  const split = control.filter(c => c.kind === 'item' && c.size === 4 && ['item','standard'].includes(c.variant));
  const heat = group(split,c=>c.id,rs=>group(rs,c=>c.heat,rows=>group(rows,c=>c.variant,x=>short(average(x)))));
  const meta = keep('source hash first count set');
  const catalog = read(name,'catalog');
  const equipment = catalog.attachments;
  const price = id => id === 'none' ? 0 : catalog.tuning.prices.attachment[equipment[id].rarity];
  const cases = Object.values(Object.groupBy(control.filter(c=>c.kind==='gear'),r=>[r.variant,r.heat,r.stage].join('/')));
  const leaders = map(equipment,(def,id)=>{
    const result = { samples:cases.length, first:0, turns:0, withinPrice:0 };
    for (const rows of cases) {
      const item = rows.find(r=>r.id===id);
      const others = rows.filter(r=>r.id==='none' || (r.id!==id && equipment[r.id].slot===def.slot));
      if (others.every(r=>item.first>r.first)) result.first++;
      if (item.win && others.every(r=>!r.win || item.turns<r.turns)) result.turns++;
      if (item.win && others.filter(r=>price(r.id)<=price(id)).every(r=>!r.win || item.turns<r.turns)) result.withinPrice++;
    }
    return result;
  });
  const market = items(runs);
  const purchases = Object.values(market).map(x=>x.bought ?? 0);
  const all = purchases.reduce((a,b)=>a+b,0);
  const encounters = runs.flatMap(r=>r.entries);
  const economy = {
    maxStock: Math.max(...encounters.map(e=>e.stock)),
    fullStockEntries: encounters.filter(e=>e.stock === (e.capacity ?? catalog.tuning.capacity)).length,
    duplicateRuns: runs.filter(r=>Object.keys(catalog.ammo).some(id=>r.items[id]?.bought>=2)).length,
    ...Object.fromEntries(['sales','rerollSpend','swaps','catalystSpend','mutations','supportUsed','supportUseful'].map(k=>
      [k,{ runs:runs.filter(r=>r.metrics[k]>0).length, total:sum(runs.map(r=>r.metrics),k) }])),
  };
  const policy = map(validation.policy,(row,p)=>{
    const selected = runs.filter(r=>r.policy === p);
    const total = sum(selected.map(r=>r.metrics),'win');
    const data = { ...row, wins:total, stage:map(row.stage,keep('n lost hp turns mutations stock gear credits actions harmful')) };
    return data;
  });
  const order = group(control.filter(c=>c.kind === 'order'),r=>r.id,rs=>({
    ...average(rs), distribution:quantiles(rs,'spread'), meaningful:rs.filter(r=>r.distinct>1).length,
  }));
  return {
    dev:meta(dev), regression:meta(fixed), holdout:meta(validation), goals:meta(goals),
    development: map(dev.policy,keep('n win hp turns')), regressionRuns:map(fixed.policy,keep('n win hp turns')),
    controls:control.length, combats:encounters.length, policies:policy,
    stages:map(validation.stage,keep('n lost hp turns actions harmful damageTaken mutations')),
    purchases:all, concentration:round(purchases.reduce((s,n)=>s+(n/all)**2,0)), market, economy,
    marketByPolicy:map(validation.shopByPolicy,rows=>map(rows,keep('offered affordable bought fired gain usedFights'))),
    builds:map(dev.builds, variants=>map(variants,compact)),
    focus:map(goals.goals,row=>({ ...keep('n win hp depth turns ammoSpend attachmentSpend pieces fitted complete')(row),
      stage:map(row.stage,keep('n lost hp pieces fitted stock gear turns')) })),
    order, heat, byPeriod:group(split,r=>r.id,splitByLength),
    adaptiveSubset:average(runs.filter(r=>r.policy==='adaptive').slice(0,goals.goals.standard.n).map(r=>r.metrics)),
    leaders, gear:map(dev.gear,compact),
    gearBuilds:map(dev.gearBuilds,rows=>map(rows,short)),
    rounds:map(dev.item,rows=>map(rows,compact)),
    capacities:map(dev.capacity,caps=>map(caps,rows=>map(rows,short))),
    preservation:map(dev.reserve,rows=>map(rows,short)),
    mutations:map(dev.mutation,compact),
  };
}
const before = aggregate('base','hold-base','goals-base','reg-base');
const after = aggregate('final','hold','goals','reg');
assert.equal(before.controls, after.controls);
assert.equal(before.holdout.count,after.holdout.count);
// 변이를 한 번도 선택하지 않은 공통 부분집합도 표시한다. 사후 분류이므로 인과 추정에 사용하지 않는다.
const key = r => [r.seed,r.policy,r.goal].join('/');
const reference = new Map(read('hold-base','runs').map(r=>[key(r),r.metrics]));
const noMutation = group(read('hold','runs').filter(r=>!r.metrics.mutations && !reference.get(key(r)).mutations),
  r=>r.policy, rows=>({ n:rows.length, before:sum(rows.map(r=>reference.get(key(r))),'win'), after:sum(rows.map(r=>r.metrics),'win') }));
const data = { before, after, paired: { dev:paired('final'), regression:paired('reg'), holdout:paired('hold'), noMutation } };
mkdirSync(dest,{recursive:true});
// 각 항목을 한 줄로 묶어 수만 줄짜리 변경 이력을 피한다.
function encode(record,depth=0) {
  if (depth === 3 || record === null || typeof record !== 'object' || Array.isArray(record)) return JSON.stringify(record);
  return '{\n' + Object.entries(record).map(([k,v])=>'  '.repeat(depth+1)+JSON.stringify(k)+': '+encode(v,depth+1)).join(',\n')
    + '\n'+'  '.repeat(depth)+'}';
}
writeFileSync(join(dest,'metrics.json'),encode(data)+'\n');
