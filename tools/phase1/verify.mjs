// 공개한 원장과 요약만 검증한다. 실험 체크포인트나 생성 당시의 작업 디렉터리가 필요하지 않다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { arms, engine, hash, out, root, settings } from './engine.mjs';

const sample = process.argv[2] === '--sample';
assert.equal(process.argv.length, sample ? 3 : 2, '사용법 · node tools/phase1/verify.mjs [--sample]');
const dir = sample ? out + '/sample' : root;
const read = file => readFileSync(dir + '/' + file, 'utf8');
const zipped = file => gunzipSync(readFileSync(dir + '/' + file + '.gz')).toString('utf8');
const rows = file => zipped(file + '.jsonl').trimEnd().split('\n').map(line => JSON.parse(line));
const manifest = JSON.parse(readFileSync(root + '/manifest.json','utf8'));
const summary = JSON.parse(read('summary.json'));
const { api, code, config } = await engine();
const buildHash = hash(code);
const splits = sample ? ['dev'] : ['dev','holdout'];
const limit = sample ? 8 : 100;
const profiles = manifest.profiles;
const seeds = split => manifest.seeds[split].slice(0,limit);
const comparisons = [['A32','C32'],['V27','A32'],['V27','C32']];
const traceProfiles = ['mixed','chamber','exhaust'];
const total = splits.length * limit * profiles.length * arms.length;

function checkPlan() {
  assert.deepEqual(settings,{policy:'search',route:'mixed',budget:10});
  assert.deepEqual(manifest.settings,settings);
  assert.deepEqual(arms,['V27','A32','C32']);
  assert.deepEqual(manifest.arms,arms);
  assert.deepEqual(profiles,api.phaseBuilds);
  assert.equal(new Set(profiles).size,22);
  assert.equal(manifest.count,13200);
  for (const split of ['dev','holdout']) assert.deepEqual(manifest.seeds[split],
    Array.from({length:100},(_,i)=> split === 'dev' ? 'D-chamber-' + (i+1) : 'ZS-P1-holdout-' + String(i+1).padStart(4,'0')));
  assert.equal(config.A32.rules,config.C32.rules);
  assert.deepEqual(summary.lock,{buildHash,manifest:hash(manifest),config,settings,
    runner:hash(readFileSync(new URL('./study.mjs',import.meta.url),'utf8'))},'동결된 판정기·정책·실험 설정과 다릅니다.');
  if (!sample) assert.deepEqual(summary.status,{scheduled:total,completed:total,missing:0,timeouts:0,errors:0});
  assert.equal(summary.paired,total/arms.length);
}

function indexBy(list,key) {
  const map = new Map(list.map(row=>[key(row),row]));
  assert.equal(map.size,list.length,'중복된 검증 키');
  return map;
}
function aggregate(list) {
  const result = {};
  for (const row of list) for (const [key,n] of Object.entries(row)) result[key]=(result[key]??0)+Number(n);
  return result;
}
function csv(file,columns) {
  // 보고서의 CSV는 인용 부호 없는 식별자와 수치 열로만 구성된다.
  const [header,...lines] = read(file+'.csv').trimEnd().split(/\r?\n/);
  const fields = header.split(',');
  const records = new Map();
  for (const line of lines) {
    const values = line.split(',');
    const key = values.slice(0,columns).join('/');
    assert.equal(values.length,fields.length,key);
    assert.ok(!records.has(key),key);
    records.set(key,Object.fromEntries(fields.slice(columns).map((field,i)=>[field,Number(values[columns+i])])));
  }
  return records;
}

// 판매 가능 목록은 고정된 판본 순서의 32비트 마스크다. 최상위 비트도 양수로 읽는다.
function checkDisplays(row) {
  const era = row.arm==='V27'?'current':'v28';
  const catalog = api.attachmentOrder(era);
  const seen = new Set();
  const owned = new Set();
  let d=0, i=0;
  for (const [depth,reroll,id,credits,price,,bought,cycle,unlocked,mask,paidFrom] of row.decisions) {
    assert.ok(depth>d && reroll===0 || depth===d && reroll===i+1,row.id);
    d=depth;
    i=reroll;
    assert.ok(Number.isSafeInteger(mask) && mask>=0 && mask<2**catalog.length,row.id);
    const eligible = name => (mask >>> catalog.indexOf(name)) & 1;
    assert.equal(unlocked,era==='v28'?eligible('returnGrip'):0,row.id);
    if (!id) {
      assert.equal(mask,0,row.id);
      continue;
    }
    assert.ok(catalog.includes(id) && eligible(id) && !owned.has(id),row.id);
    const tier = api.attachmentDefinition(id,era).rarity;
    assert.equal(price,{common:3,advanced:4,rare:5}[tier],row.id);
    if (row.arm==='C32') {
      assert.ok(Number.isInteger(cycle) && cycle>=0,row.id);
      const key = cycle+'/'+id;
      assert.ok(!seen.has(key),'한 주기 안에 다시 진열됨 '+row.id+' '+id);
      seen.add(key);
    } else assert.equal(cycle,null,row.id);
    if (bought) {
      assert.ok(price<=paidFrom && paidFrom<=credits,row.id);
      owned.add(id);
    }
  }
  assert.deepEqual(row.gear,[...owned],row.id);
  assert.equal(row.displays,row.decisions.length,row.id);
  assert.equal(row.unique,new Set(row.decisions.map(x=>x[2]).filter(Boolean)).size,row.id);
}

function checkLedger() {
  const ledger = indexBy(rows('runs'),r=>r.id);
  const divergences = indexBy(rows('divergences'),r=>[r.split,r.build,r.seed].join('/'));
  const pairs = csv('pairs',3);
  const stages = csv('stages',4);
  assert.equal(ledger.size,total);
  assert.equal(summary.verified,[...ledger.values()].filter(r=>r.verify).length);
  assert.equal(summary.resumed,[...ledger.values()].filter(r=>r.resumed).length);
  assert.equal(divergences.size,summary.paired);
  assert.equal(pairs.size,splits.length*(profiles.length+1)*comparisons.length);
  assert.equal(Object.keys(summary.pairs).length,pairs.size);
  assert.equal(Object.keys(summary.totals).length,splits.length*(profiles.length+1)*arms.length);
  for (const split of splits) {
    const groups = new Map();
    for (const build of profiles) for (const [i,seed] of seeds(split).entries()) {
      const triplet = {};
      for (const arm of arms) {
        const id = [split,i+1,build,arm].join('-');
        const r = ledger.get(id);
        assert.ok(r,'누락된 작전 '+id);
        for (const [k,v] of Object.entries({seed,split,build,arm,buildHash,verify:i===0,...config[arm]}))
          assert.deepEqual(r[k],v,id+' '+k);
        assert.ok(r.win===0 || r.win===1,id);
        assert.equal(r.win,Number(r.hp>0),id);
        assert.equal(r.depth,r.stages.length,id);
        assert.ok(r.depth>0 && r.depth<=21 && (!r.win || r.depth===21),id);
        assert.equal(r.hp,r.stages.at(-1)[2],id);
        checkDisplays(r);
        for (const [j,stage] of r.stages.entries()) {
          assert.equal(stage[0],j+1,id);
          assert.equal(stage[2]===0,j===r.depth-1 && !r.win,id);
        }
        triplet[arm] = r;
      }
      const divergence = divergences.get([split,build,seed].join('/'));
      assert.equal(divergence.uniqueA,triplet.A32.unique);
      assert.equal(divergence.uniqueC,triplet.C32.unique);
      for (const name of [build,'all']) {
        if (!groups.has(name)) groups.set(name,[]);
        groups.get(name).push(triplet);
      }
    }
    for (const [build,group] of groups) {
      for (const arm of arms) {
        const key = [split,build,arm].join('/');
        const runs = group.map(t=>t[arm]);
        const t = summary.totals[key];
        assert.equal(t.n,runs.length,key);
        for (const field of ['metrics','damage','ammo','deck','early','final'])
          assert.deepEqual(t[field==='early'?'ordinary':field],aggregate(runs.map(r=>r[field])),key+' '+field);
        for (const [field,value] of Object.entries(t.run)) {
          const sum = runs.reduce((n,r)=>n+(field==='gear'?r.gear.length:r[field]),0);
          assert.equal(sum,value,key+' '+field);
        }
        if (build==='all') continue;
        for (let d=1;d<=21;d++) {
          const values = runs.flatMap(r=>r.depth<d?[]:[r.stages[d-1]]);
          if (!values.length) continue;
          const stage = stages.get(key+'/'+d);
          assert.equal(stage.n,values.length,key+'/'+d);
          assert.equal(stage.deaths,values.filter(x=>!x[2]).length,key+'/'+d);
          for (const [k,index] of [['hpIn',1],['hpOut',2],['turns',3],['hits',4],['throws',5]])
            assert.equal(stage[k],values.reduce((n,x)=>n+x[index],0),key+'/'+d+' '+k);
        }
      }
      for (const [base,test] of comparisons) {
        const key = [split,build,test+'-'+base].join('/');
        const counts = {base:0,test:0,gained:0,lost:0,both:0,neither:0,n:group.length};
        for (const t of group) {
          const x=t[base].win,y=t[test].win;
          counts.base+=x;
          counts.test+=y;
          counts[x ? (y?'both':'lost') : (y?'gained':'neither')]++;
        }
        const delta = Number((100*(counts.test-counts.base)/counts.n).toFixed(2));
        const {ci} = summary.pairs[key];
        assert.ok(ci[0]>=-100 && ci[0]<=ci[1] && ci[1]<=100,key);
        assert.deepEqual(summary.pairs[key],{...counts,delta,ci},key);
        assert.deepEqual(pairs.get(key),{...counts,delta,lower:ci[0],upper:ci[1]},key);
      }
    }
  }
  return ledger;
}

function checkTables(ledger) {
  const perBuild = JSON.parse(zipped('build-items.json'));
  const items = csv('items',3);
  const paths = csv('paths',3);
  const slots = csv('slots',5);
  const counts = {};
  assert.equal(paths.size,splits.length*profiles.length*arms.length);
  for (const r of ledger.values()) {
    const key = [r.split,r.build,r.arm].join('/');
    const p = counts[key]??={achieved:0,signature:0,winsWith:0,focalActive:0};
    p.achieved+=r.achieved;
    p.signature+=r.signature;
    p.winsWith+=r.achieved*r.win;
    p.focalActive+=Number(!!r.activated[api.preferred[r.build][0]]);
  }
  assert.deepEqual(counts,summary.paths);
  assert.deepEqual(counts,Object.fromEntries(paths));
  let n=0;
  for (const split of splits) for (const arm of arms) {
    const catalog = api.attachmentOrder(arm==='V27'?'current':'v28');
    for (const id of catalog) {
      const key = [split,arm,id].join('/');
      const row = items.get(key);
      assert.equal(row.runs,limit*profiles.length,key);
      const groups = profiles.map(build=>perBuild[[split,build,arm,id].join('/')]);
      for (const [field,value] of Object.entries(aggregate(groups))) assert.equal(row[field],value,key+' '+field);
      const events = [...slots].filter(([slot])=>slot.startsWith(key+'/')).reduce((sum,[,f])=>sum+f.events,0);
      assert.equal(events,row.events,key);
      n++;
    }
  }
  assert.equal(n,items.size);
  assert.equal(n*profiles.length,Object.keys(perBuild).length);
}

function restore(data,row,finished) {
  const raw = JSON.stringify(data);
  const run = api.readRun({getItem:()=>raw},finished,'deck',row.edition);
  assert.ok(run,'검증기에서 거부된 저장 '+row.id);
  assert.equal(run.buildId,api.CURRENT_POLICY);
  assert.equal(run.seed,row.seed);
  assert.equal(run.version,row.edition);
  assert.equal(run.sampler??'V27',row.arm);
  assert.equal(!!run.attachmentBags,row.arm==='C32');
  assert.equal(hash(api.serializeRun(run)),hash(raw),'재생 후 원장 불일치 '+row.id);
  return run;
}

function checkTrace(trace,row,restart) {
  const {id,seed,plan} = trace;
  assert.equal(seed,row.seed,id);
  assert.deepEqual(plan,{...settings,build:row.build,arm:row.arm},id);
  assert.ok(row.verify && row.resumed,id);
  const end = restore(trace.save,row,true);
  assert.equal(end.phase,row.win?'victory':'death',id);
  assert.equal(end.depth,row.depth,id);
  assert.equal(end.hp,row.hp,id);
  assert.equal(end.credits,row.credits,id);
  assert.deepEqual(end.ownedAttachments,row.gear,id);
  assert.deepEqual(end.attachmentLevels,row.levels,id);
  assert.deepEqual(aggregate(end.copies.map(c=>({[c.round]:1}))),row.deck,id);
  const fights = end.log.filter(a=>a.type==='fight');
  assert.equal(fights.length,row.depth,id);
  assert.deepEqual(aggregate(fights.map(f=>f.result.details.damage)),row.damage,id);
  assert.deepEqual(aggregate(fights.map(f=>f.result.details.usedAmmo)),row.ammo,id);
  for (const [i,f] of fights.entries()) {
    const {combatHp,damageTaken,turns} = f.result;
    const stage = row.stages[i];
    assert.deepEqual([i+1,combatHp+damageTaken,combatHp,turns],stage.slice(0,4),id);
    assert.equal(f.volleys.filter(v=>v.throwAim).length,stage[5],id);
  }

  // 중간 저장 뒤의 행동은 원장에서 가져오지 않는다. 같은 정책으로 다시 선택하고 매번 비교한다.
  let r = restore(trace.shop,row,false);
  assert.equal(r.phase,'shop',id);
  assert.equal(r.depth,7,id);
  assert.deepEqual(r.log,end.log.slice(0,r.revision),id);
  while (r.phase!=='death' && r.phase!=='victory') {
    const revision = r.revision;
    assert.ok(revision<end.revision,id);
    r = r.phase==='combat' ? api.fight(r,plan,true).next : api.decideCamp(r,plan);
    assert.equal(r.revision,revision+1,id);
    assert.deepEqual(r.log[revision],end.log[revision],id+' '+revision+'번째 행동');
  }
  const expected = hash(api.serializeRun(end));
  assert.equal(hash(api.serializeRun(r)),expected,'이어하기 종료 불일치 '+id);
  if (restart) {
    const {run,record} = api.simulate(seed,plan,undefined,true);
    assert.equal(hash(api.serializeRun(run)),expected,'처음부터 재실행한 원장 불일치 '+id);
    assert.equal(record.arm,row.arm,id);
    assert.equal(record.edition,row.edition,id);
    assert.deepEqual(aggregate(record.fights.map(f=>f.metrics)),row.metrics,id);
  }
}

try {
  checkPlan();
  const ledger = checkLedger();
  checkTables(ledger);
  const traces = indexBy(rows('traces'),t=>t.id);
  assert.equal(traces.size,splits.length*traceProfiles.length*arms.length);
  assert.equal(traces.size,summary.traces);
  console.log('동결 설정 및 측정값 검증',api.CURRENT_POLICY,buildHash,ledger.size+'작전');
  for (const split of splits) for (const build of traceProfiles) for (const arm of arms) {
    const id = [split,1,build,arm].join('-');
    assert.ok(traces.has(id),'누락된 대표 원장 '+id);
    checkTrace(traces.get(id),ledger.get(id),split==='dev' && build==='mixed');
  }
  console.log('종료 원장 재생 및 7교전 상점부터 이어하기',traces.size+'건','개발 혼합군 재실행',arms.length+'건 일치');
} catch (error) {
  console.error('검증 실패',error.message.slice(0,600),error.stack?.split('\n').find(s=>s.includes('/verify.mjs:'))?.trim());
  process.exitCode = 1;
}
