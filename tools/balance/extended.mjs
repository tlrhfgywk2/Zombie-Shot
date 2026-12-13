// 동일한 획득 정책을 적용하고, 실제 배포 직전 코드와 12전 후보를 별도 번들로 비교한다.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { builds, stockOf } from './plans.mjs';
import { group, load, paired, sum } from './summary.mjs';

const [dir='audit.local/extended', candidate='HEAD', mode='run'] = process.argv.slice(2);
const baseline = 'caf75fde60170c10c14b2917002b0f996d5a2a8c';
if (mode === 'run') {
  for (const [label,ref] of [['base',baseline],['extended',candidate]]) {
    for (const task of ['runs','goals']) execFileSync(process.execPath,
      ['tools/balance/audit.mjs',join(dir,label+'-'+task),'holdout','128',ref,task,'length'],{stdio:'inherit'});
  }
}
const code = await build({entryPoints:['src/run/ammoSynergy.ts'],bundle:true,platform:'node',format:'esm',write:false});
const { synergyScores } = await import('data:text/javascript;base64,'+Buffer.from(code.outputFiles[0].text).toString('base64'));
function linked(stock,attachments) {
  return Object.keys(stock).some(r => {
    const ownedAmmo = { ...stock,[r]:stock[r]-1 };
    return (synergyScores({ ownedAmmo,attachments }).get(r) ?? 0) >= .7;
  });
}
const ratio = (a,b) => b ? +(a/b).toFixed(5) : null;
const mean = (rows,k) => ratio(sum(rows,k),rows.length);
const total = (rows,keys) => Object.fromEntries(keys.map(k=>[k,sum(rows,k)]));
const means = (rows,keys) => Object.fromEntries(keys.map(k=>[k,mean(rows,k)]));
const channels = ['direct','echo','wound','impact','explosion','burst'];
function damage(entries) {
  const values = total(entries,channels);
  const generated = Object.values(values).reduce((a,b)=>a+b,0);
  assert.equal(generated,sum(entries,'hpRemoved')+sum(entries,'absorbed')+sum(entries,'overkill'));
  return { encounters:entries.length,generated,...values,...total(entries,['hpRemoved','absorbed','overkill']) };
}
function distribution(depths) {
  const values = depths.filter(Boolean);
  return { n:values.length, mean:ratio(values.reduce((a,b)=>a+b,0),values.length),
    depths:group(values,d=>d,rs=>rs.length) };
}
function stage(rows) {
  const won = rows.length-sum(rows,'lost');
  return { n:rows.length,won,survival:ratio(won,rows.length),full:sum(rows,'full'),saturation:mean(rows,'full'),
    ...means(rows,['entryHp','hp','damageTaken','turns','stock','distinct','duplicates','ownedGear','gear','credits']) };
}
const expenses = ['ammoSpend','duplicateSpend','attachmentSpend','catalystSpend','rerollSpend'];
function measures(rows) {
  const metrics = rows.map(r=>r.metrics);
  const entries = rows.flatMap(r=>r.entries);
  const boss = entries.filter(e=>e.kind==='boss');
  const totals = total(metrics,['win','visits','rewards','skips','rewardAcquired','ammoAcquired','duplicateAcquired','attachmentAcquired',
    'fullRewards','exchange','replacements','sell','discard','free','paid','income','baseIncome','left',...expenses,
    'standard','attacks','supportUsed','cartridges','turns','damageTaken','full']);
  totals.expenditure = expenses.reduce((n,k)=>n+totals[k],0);
  const { standard,attacks,cartridges,supportUsed,full,replacements,rewardAcquired,ammoAcquired,duplicateAcquired } = totals;
  for (const m of metrics) {
    assert.equal(m.attacks + (m.supportUsed??0),m.cartridges);
    assert.equal(m.rewards,(m.rewardAcquired??0)+(m.skips??0));
    assert.equal(m.rewards,m.visits);
    assert.equal(m.ammo,2+(m.rewardAcquired??0)+(m.ammoAcquired??0)+(m.duplicateAcquired??0)-m.exchange-m.discard-m.sell);
    assert.equal(m.left + expenses.reduce((n,k)=>n+(m[k]??0),0),m.income+m.sell);
    assert.equal(m.damageTaken,100-m.hp);
  }
  return { n:rows.length,clear:mean(metrics,'win'),bossEntry:ratio(boss.length,rows.length),boss:stage(boss),
    totals,average:means(metrics,['turns','damageTaken','hp','income','left','ammo','attachments']),
    firstFull:distribution(rows.map(r=>r.entries.find(e=>e.full)?.depth)),
    firstLink:distribution(rows.map(r=>r.entries.find(e=>linked(e.inventory,e.equipped))?.depth)),
    saturation:ratio(full,entries.length),runsExchanged:metrics.filter(m=>m.exchange).length,
    overflowPerAcquisition:ratio(replacements,rewardAcquired+ammoAcquired+duplicateAcquired),
    standardPerAttack:ratio(standard,attacks),specialPerAttack:ratio(attacks-standard,attacks),supportPerSlot:ratio(supportUsed,cartridges),
    damage:damage(entries),depth:group(entries,e=>e.depth,stage),byStage:group(entries,e=>e.stage,stage) };
}

// 5칸 목표의 표준탄은 보유 조건에서 제외한다. 사용 판정에는 실제 표준탄 사용량도 포함한다.
function targetRun(row,length) {
  const [wanted,gear] = builds[row.goal];
  const rounds = wanted.split(' ');
  const need = stockOf(rounds);
  const required = Object.entries(need);
  const amount = Object.values(need).reduce((a,b)=>a+b,0);
  const copies = required.filter(([,q])=>q>1);
  const entries = row.entries.map(e=>{
    const partial = Object.fromEntries(required.filter(([r])=>e.inventory[r]).map(([r,q])=>[r,Math.min(q,e.inventory[r])]));
    const parts = Object.values(partial).reduce((a,b)=>a+b,0);
    const fitted = Object.fromEntries(Object.entries(e.equipped).filter(([,v])=>v===gear));
    assert.equal(e.complete,+(parts===amount && e.fitted));
    return { ...e,linked:linked(partial,fitted),half:parts+e.fitted >= (amount+1)/2,allAmmo:parts===amount,
      copies:copies.length>0 && copies.every(([r,q])=>partial[r]===q),
      used:e.complete && (e.usedAmmo.standard??0)>=rounds.length-amount && required.every(([r,q])=>(e.usedAmmo[r]??0)>=q) };
  });
  const first = entries.find(e=>e.complete)?.depth;
  const played = entries.filter(e=>e.depth>=first);
  const used = played.filter(e=>e.used);
  return { first,link:entries.find(e=>e.linked)?.depth, complete:+!!first, half:+entries.some(e=>e.half),
    allAmmo:+entries.some(e=>e.allAmmo),copies:+entries.some(e=>e.copies),owned:+entries.some(e=>e.ownedAttachments.includes(gear)),
    fitted:+entries.some(e=>e.fitted),beforeBoss:+(first<length),remaining:first ? length-first+1 : 0,played:played.length,
    assembled:played.filter(e=>e.complete).length,used:+!!used.length,uses:used.length,
    activated:+used.some(e=>e.activations[gear]>0),usedEntries:used };
}
function targets(rows,length) {
  const runs = rows.map(r=>targetRun(r,length));
  const done = runs.filter(r=>r.complete);
  return { n:runs.length,...total(runs,['half','allAmmo','copies','owned','fitted','complete','beforeBoss','remaining','played','assembled',
    'used','uses','activated']),firstLink:distribution(runs.map(r=>r.link)),firstComplete:distribution(runs.map(r=>r.first)),
    afterCompletion:means(done,['remaining','played','assembled','uses']),damage:damage(rows.flatMap(r=>r.entries)),
    usedDamage:damage(runs.flatMap(r=>r.usedEntries)) };
}
const report = {};
const pairs = {};
for (const [label,length] of [['base',7],['extended',12]]) {
  const data = load(join(dir,label+'-runs'));
  const goals = load(join(dir,label+'-goals'));
  assert.equal(data.catalog.hash,goals.catalog.hash);
  assert.equal(data.catalog.variant,'length');
  assert.equal(data.runs.length,640);
  assert.equal(goals.runs.length,774);
  assert.ok(data.runs.every(r=>r.entries.every(e=>(e.kind==='boss')===(e.depth===length))));
  const ordinary = goals.runs.filter(r=>r.goal!=='standard');
  report[label] = { source:data.catalog.source,hash:data.catalog.hash,firstSeed:data.catalog.first,count:data.catalog.count,
    overall:measures(data.runs),policies:group(data.runs,r=>r.policy,measures),
    nonStandard:targets(ordinary,length),targets:group(goals.runs,r=>r.goal,rs=>targets(rs,length)) };
  pairs[label] = { data,goals };
}
for (const key of ['data','goals']) {
  const early = r=>[r.seed,r.goal,r.policy,r.entries.slice(0,6)];
  pairs.base[key].runs.forEach((r,i)=>assert.deepEqual(early(r),early(pairs.extended[key].runs[i])));
}
report.paired = paired(pairs.base.data,pairs.extended.data);
writeFileSync(join(dir,'metrics.json'),JSON.stringify(report,null,2)+'\n');
console.log('같은 시드의 1~6전 기록 일치, 집계 완료',join(dir,'metrics.json'));
