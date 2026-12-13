import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { builds, stockOf } from './plans.mjs';
import { group, load, paired, sum } from './summary.mjs';

const [dir = 'audit.local/progression', candidate = '1e5639aba79b2b58e4f76273cc3776a43176ffed', mode = 'run'] = process.argv.slice(2);
const baseline = 'a51b51d77d6658dc60f6ecd465625b968bf4035e';
const variants = ['uniform','weighted','duplicate','free'];
if (mode === 'run') {
  const run = (folder, ref, selection, variant) => execFileSync(process.execPath,
    ['tools/balance/audit.mjs',join(dir,folder),'holdout','128',ref,selection,variant], { stdio:'inherit' });
  for (const [label, ref] of [['base',baseline],['combined',candidate]]) {
    for (const selection of ['runs','goals']) run(label+'-'+selection,ref,selection,label);
  }
  for (const label of variants) run(label,candidate,'adaptive',label);
}

// 전후 모두 같은 현행 관계표로 사후 분류한다. 탄 하나를 빼고 나머지와의 관계를 조사한다.
const code = await build({ entryPoints:['src/run/ammoSynergy.ts'],bundle:true,platform:'node',format:'esm',write:false });
const { synergyScores } = await import('data:text/javascript;base64,' + Buffer.from(code.outputFiles[0].text).toString('base64'));
function linked(stock, attachments) {
  return Object.keys(stock).some(r => {
    const other = { ...stock, [r]: stock[r]-1 };
    return (synergyScores({ ownedAmmo:other, attachments }).get(r) ?? 0) >= .7;
  });
}
const ratio = (a,b) => b ? +(a/b).toFixed(5) : null;
const mean = (rows,key) => ratio(sum(rows,key),rows.length);
const total = (rows,keys) => Object.fromEntries(keys.map(k=>[k,sum(rows,k)]));
const firstLink = depths => ({
  linked: depths.length, beforeBoss: depths.filter(d=>d<7).length,
  meanFirstDepth: ratio(depths.reduce((a,b)=>a+b,0),depths.length),
  histogram: group(depths,d=>d,v=>v.length),
});
function measures(rows) {
  const m = rows.map(r=>r.metrics);
  const entries = rows.flatMap(r=>r.entries);
  const totals = total(m,['win','visits','rewards','rewardAcquired','skips','ammoAcquired','duplicateAcquired','attachmentAcquired',
    'fullRewards','replacements','free','paid','ammoSpend','duplicateSpend','attachmentSpend','catalystSpend','rerollSpend',
    'standard','attacks','supportUsed','cartridges','full']);
  const { standard, attacks, cartridges, supportUsed, rewards, rewardAcquired, skips, full, replacements } = totals;
  assert.ok(standard <= attacks);
  assert.equal(attacks + supportUsed, cartridges);
  assert.equal(rewards, rewardAcquired + skips);
  for (const [index,r] of m.entries()) {
    assert.equal(r.ammo, 2 + (r.ammoAcquired??0) + (r.rewardAcquired??0) + (r.duplicateAcquired??0) - (r.replacements??0));
    assert.equal(r.left + ['ammoSpend','duplicateSpend','attachmentSpend','catalystSpend','rerollSpend'].reduce((n,k)=>n+(r[k]??0),0),
      rows[index].entries.reduce((n,e)=>n+(e.lost ? 0 : (e.depth === 7 ? 4 : e.depth === 6 ? 3 : 2) + e.mutations),0));
  }
  return { n:rows.length, encounters:entries.length, totals,
    clear:ratio(totals.win,rows.length), encounterClear:ratio(entries.length-sum(entries,'lost'),entries.length),
    end: Object.fromEntries(['hp','left','ammo','attachments'].map(k=>[k,mean(m,k)])),
    standardPerAttack:ratio(standard,attacks), specialPerAttack:ratio(attacks-standard,attacks),
    standardPerSlot:ratio(standard,cartridges), specialPerSlot:ratio(cartridges-standard,cartridges), supportPerSlot:ratio(supportUsed,cartridges),
    takeRate:ratio(rewardAcquired,rewards), skipRate:ratio(skips,rewards), saturation:ratio(full,entries.length),
    overflowPerAcquisition:ratio(replacements, rewardAcquired + totals.ammoAcquired + totals.duplicateAcquired),
    runsAtCapacity: m.filter(r=>r.full).length, runsExchanged:m.filter(r=>r.replacements).length,
    synergy:firstLink(rows.map(r=>r.entries.find(e=>linked(e.inventory,e.equipped))?.depth).filter(Boolean)),
    depth:group(entries,e=>e.depth,es=>({ n:es.length, stock:mean(es,'stock'), distinct:mean(es,'distinct'), duplicates:mean(es,'duplicates'),
      full:sum(es,'full'), clear:ratio(es.length-sum(es,'lost'),es.length), hp:mean(es,'hp'), gear:mean(es,'ownedGear'), credits:mean(es,'credits') })),
  };
}

function target(rows, id) {
  const [wanted,gear] = builds[id];
  const need = stockOf(wanted.split(' '));
  const rounds = Object.values(need).reduce((a,b)=>a+b,0);
  const types = Object.keys(need).length;
  const samples = rows.map(r=>{
    const entries = r.entries.map(e=>{
      const stock = Object.fromEntries(Object.entries(need).filter(([k])=>e.inventory[k]).map(([k,q])=>[k,Math.min(q,e.inventory[k])]));
      const parts = Object.values(stock).reduce((a,b)=>a+b,0);
      const attachments = Object.fromEntries(Object.entries(e.equipped).filter(([,v])=>v===gear));
      return { ...e, parts, copies:parts-e.pieces, linked:linked(stock,attachments) };
    });
    assert.equal(r.metrics.complete, +entries.some(e=>e.parts === rounds && e.fitted));
    return { types:Math.max(...entries.map(e=>e.pieces)), copies:Math.max(...entries.map(e=>e.copies)),
      rounds:Math.max(...entries.map(e=>e.parts)), gear:+entries.some(e=>e.fitted),
      half:+entries.some(e=>e.parts+e.fitted >= (rounds+1)/2), allAmmo:+entries.some(e=>e.parts === rounds),
      first:entries.find(e=>e.linked)?.depth, complete:r.metrics.complete };
  });
  return { n:rows.length, need, types, rounds, copies:rounds-types,
    bestTypes:mean(samples,'types'), bestCopies:mean(samples,'copies'), bestRounds:mean(samples,'rounds'),
    ...total(samples,['gear','half','allAmmo','complete']), attachment:gear,
    synergy:firstLink(samples.map(s=>s.first).filter(Boolean)) };
}

const report = {};
for (const label of ['base','combined']) {
  const data = load(join(dir,label+'-runs'));
  const goals = load(join(dir,label+'-goals'));
  assert.equal(data.catalog.hash, goals.catalog.hash);
  assert.equal(goals.runs.length,774);
  assert.equal(data.runs.length,640);
  report[label] = { source:data.catalog.source, hash:data.catalog.hash, overall:measures(data.runs),
    policies:group(data.runs,r=>r.policy,measures), targetRuns:measures(goals.runs), targets:group(goals.runs,r=>r.goal,target) };
}
const before = load(join(dir,'base-runs')), after = load(join(dir,'combined-runs'));
const seeds = rows => rows.map(r=>[r.seed,r.policy,r.goal]);
assert.deepEqual(seeds(before.runs),seeds(after.runs));
assert.deepEqual(seeds(load(join(dir,'base-goals')).runs),seeds(load(join(dir,'combined-goals')).runs));
report.paired = paired(before,after);
report.isolated = {};
for (const label of variants) {
  const data = load(join(dir,label));
  assert.equal(data.catalog.hash, report.combined.hash);
  assert.deepEqual(data.runs.map(r=>r.seed),before.runs.filter(r=>r.policy==='adaptive').map(r=>r.seed));
  report.isolated[label] = measures(data.runs);
}
writeFileSync(join(dir,'metrics.json'),JSON.stringify(report,null,2)+'\n');
console.log('획득 비교',join(dir,'metrics.json'));
