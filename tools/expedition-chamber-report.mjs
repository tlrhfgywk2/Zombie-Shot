// 원정 D 26·27판을 같은 시드로 실행한다. 판본 외 통제 변수는 한 번에 하나만 바꾼다.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { paired } from './expedition-report.mjs';

const { values: args } = parseArgs({ options:{
  out:{type:'string'}, run:{type:'boolean'}, original:{type:'string'}, workers:{type:'string',default:'4'},
}});
if (!args.out) throw Error('결과 경로를 --out으로 지정하세요.');
const suite = [];
const old = ['--edition','26'];
for (const [depth,kits] of [
  [15,['plain','chamber','stop','lure','flash','sticky','pressure','frag','decoy']],
  [16,['plain','chamber']], [18,['plain','chamber','overcharge','corrosion']], [21,['plain','overcharge','corrosion']],
]) {
  const base = 'fixed-'+depth;
  const flags = ['--depth', String(depth)];
  if (depth!==21) suite.push(['v26-'+base,[...flags,...old]]);
  for (const kit of kits) suite.push([base+'-'+kit,[...flags,'--kit',kit],
    kit!=='plain' ? base+'-plain' : depth!==21 ? 'v26-'+base : undefined]);
}
for (const kit of ['plain','lure']) suite.push(['fixed-15-blast-'+kit,['--depth','15','--build','blast','--kit',kit],
  kit==='lure' ? 'fixed-15-blast-plain' : undefined]);
for (const route of ['mixed','manual']) {
  suite.push(['v26-'+route,['--route',route,...old]], [route,['--route',route],'v26-'+route]);
}
for (const option of ['no-flash','no-buy','price1','price3','overcharge','corrosion'])
  suite.push([option,option.startsWith('price') ? ['--price',option.at(-1)] : ['--'+option],'mixed']);

const sum = (rows,fn) => rows.reduce((n,r)=>n+(fn(r)??0),0);
const count = (rows,key) => {
  const out = {};
  for (const r of rows) {
    const k = key(r);
    out[k]=(out[k]??0)+1;
  }
  return out;
};
const read = path=>JSON.parse(readFileSync(path,'utf8'));
const runs = path=>readFileSync(join(path,'runs.ndjson'),'utf8').trim().split('\n').map(JSON.parse).sort((a,b)=>a.n-b.n);
const controls = new Map();
const descriptors = new Map();
const report = { conditions:{}, legacyChecks:0 };
const originalNames = {
  'v26-mixed':'original', 'v26-manual':'manual-original', 'v26-fixed-15':'fixed-15-original',
  'v26-fixed-16':'fixed-original', 'v26-fixed-18':'fixed-18-original',
};
for (const [name,flags,control] of suite) {
  const path = join(args.out,name);
  const fixed = flags.includes('--depth');
  const prefix = fixed ? 'D-fixed-' : 'D-chamber-';
  if (args.run) execFileSync(process.execPath,['tools/expedition.mjs','--config','default','--trace','--workers',
    args.workers,'--prefix',prefix,'--count','100',...flags,...(flags.includes('--edition')?[]:['--edition','27']),'--out',path],{stdio:['ignore',2,2]});
  const {descriptor:d} = read(join(path,'experiment.json'));
  const records = runs(path);
  report.hash ??= d.hash;
  assert.equal(d.hash,report.hash,'판정기 변경 · '+name);
  assert.equal(d.edition,name.startsWith('v26-') ? 26 : 27);
  if (d.edition===26) assert.equal(d.version,'d-1');
  else {
    assert.ok(['d-2','d-3'].includes(d.version),'27판 정책 불일치');
    report.policy ??= d.version;
    assert.equal(d.version,report.policy,'정책 혼합');
  }
  const shared = {bank:d.bank,routes:d.routes,config:d.config};
  if (descriptors.has(fixed)) assert.deepEqual(shared,descriptors.get(fixed),'덱 표본·경로·설정 변경 · '+name);
  else descriptors.set(fixed,shared);
  assert.equal(d.prefix,prefix);
  assert.equal(d.start,1);
  assert.equal(d.count,100);
  assert.equal(records.length,100);
  assert.equal(d.config.tightPair,4);
  assert.equal(d.list.length,1);
  assert.ok(d.trace && d.list[0].plan.budget===10 && d.list[0].plan.policy==='search');
  assert.equal(d.list[0].plan.route,name.endsWith('manual')?'manual':'mixed');
  assert.equal(d.list[0].plan.build,name.includes('-blast-')?'blast':'mixed');
  assert.equal(d.kit,fixed && d.edition===27 ? name.split('-').at(-1) : undefined);
  assert.equal(d.experiments?.price,name.startsWith('price') ? Number(name.at(-1)) : undefined);
  assert.equal(d.experiments?.startingFlash,name==='no-flash' ? false : undefined);
  assert.equal(!!d.noBuy,name==='no-buy');
  for (const key of ['overcharge','corrosion']) assert.equal(!!d.experiments?.[key],name.endsWith(key));
  for (const [i,r] of records.entries()) {
    assert.equal(r.seed,prefix+(i+1));
    assert.ok(r.verify && !r.error && ['clear','death','victory'].includes(r.status),r.error??r.seed);
    if (fixed) assert.equal(r.fights[0].d,Number(name.match(/fixed-(\d+)/)[1]));
  }
  if (args.original && originalNames[name]) {
    const before = join(args.original,originalNames[name]);
    const {descriptor:original} = read(join(before,'experiment.json'));
    assert.deepEqual(shared,{bank:original.bank,routes:original.routes,config:original.config});
    const baseline = runs(before);
    assert.equal(baseline.length,records.length);
    for (const [index,record] of records.entries()) {
      const actual = structuredClone(record);
      // 옛 도구가 기록하지 않았던 관측 열만 제외한다. 기존 행동·실손·지표·저장 값은 그대로 비교한다.
      if (baseline[index].edition===undefined) {
        for (const key of ['edition','arm','sampler','eligibility','pool','counts']) delete actual[key];
        for (const f of actual.fights) for (const key of Object.keys(f.metrics))
          if (key.startsWith('gear.') || ['hitsTaken','instantEcho','instantDamage','clawChecks','hammerChecks',
            'clawStops','hammerStops','beatPresent','beatWeak','beatStrong','abyssChecks','abyssLoss'].includes(key))
            delete f.metrics[key];
      }
      assert.deepEqual(actual,baseline[index],'26판 원본 실행 결과 불일치 · '+record.seed);
    }
    for (const r of records) {
      const file = r.id+'-'+r.n+'.json';
      assert.deepEqual(read(join(before,file)).save,read(join(path,file)).save,'26판 저장 불일치 · '+file);
      report.legacyChecks++;
    }
  }
  const fights = records.flatMap(r=>r.fights);
  const metrics = {};
  for (const f of fights) for (const [k,n] of Object.entries(f.metrics)) metrics[k]=(metrics[k]??0)+n;
  const losses = records.filter(r=>r.status==='death');
  const entry = report.conditions[name] = {
    n:records.length, wins:records.length-losses.length, deaths:count(losses,r=>r.fights.at(-1).d),
    fights:fights.length, turns:sum(fights,f=>f.turns), damageTaken:sum(fights,f=>f.in-f.out),
    tickets:sum(fights,f=>f.spent), acquired:records.filter(r=>r.fights.some(f=>f.perks.includes('chamber'))).length,
    lateFrag:sum(fights.filter(f=>f.d>=19),f=>f.metrics['throw.frag']), exhausted:sum(fights,f=>f.exhausted?.length), metrics,
  };
  if (control) {
    const prior = controls.get(control);
    assert.deepEqual(records.map(r=>[r.seed,r.donor]),prior.map(r=>[r.seed,r.donor]));
    const {n,lossToWin,winToLoss,diff,ci} = paired(prior,records);
    assert.equal(n,records.length);
    entry.paired={control,gain:lossToWin.length,loss:winToLoss.length,diff,ci};
    if (fixed && (d.experiments?.overcharge || d.experiments?.corrosion)) {
      // 같은 실탄을 대조군에서 두 번 이상 발사했다면 2회차 이후의 실손만 센다.
      const repeat = records.flatMap((r,i)=>r.fights[0].exhausted.flatMap(id=>prior[i].fights[0].direct[id]?.slice(1)??[]));
      entry.repeat={shots:repeat.length,hp:sum(repeat,x=>x)};
    }
  }
  controls.set(name,records);
}
console.log(JSON.stringify(report));
