// Node 24. 원정의 행동·정산·재생은 ExpeditionRunner, 관측기는 정책 호출 전후의 공개 상태만 읽는다.
import { Worker, parentPort, workerData, isMainThread } from 'node:worker_threads';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { engine, freeze, save, root, out, hash, arms, settings, json, load } from './engine.mjs';

function trial(api,job,config,buildHash) {
  const {seed,arm,build,index}=job;
  const plan={...settings,build,arm};
  const shops=[], transitions=[], actions=[],external=[];
  let last, saved;
  const verify=index===1;
  const expected=config[arm];
  const check=r=>{
    assert.equal(r.version,expected.edition);
    assert.equal(api.attachmentOrder(api.runEra(r)).length,expected.pool);
    assert.equal(r.sampler??'V27',arm);
    assert.equal(!!r.attachmentBags,arm==='C32');
    assert.equal(r.seed,seed);
  };
  const camp=(r,p)=>{
    check(r);
    const era=api.runEra(r);
    if (r.phase==='shop' && (!last || last.d!==r.depth || last.i!==r.rerolls)) {
      const o=r.offers.find(o=>o.effect.kind==='attachment');
      const id=o?.effect.item;
      const eligible=api.attachmentOrder(era).filter(x=>api.eligibleRunAttachment(r,x,era));
      if(id) assert.ok(eligible.includes(id)); else assert.equal(eligible.length,0);
      const tier=id && api.attachmentDefinition(id,era).rarity;
      const active=id && api.supportsAttachment(r.ownedAmmo,id,era,r);
      last={d:r.depth,i:r.rerolls,id,tier,credits:r.credits,price:o?.price,active,
        alternatives:r.offers.filter(x=>x!==o).map(x=>x.id),throwable:r.throwableOffer?.kind,
        eligible,cycle:r.attachmentBags?.[tier]?.cycle,decision:r.revision};
      shops.push(last);
      if(verify && !saved && r.depth>=7) {
        saved=api.serializeRun(r);
        const restored=api.readRun({getItem:()=>saved},true,'deck',r.version);
        assert.equal(JSON.stringify(restored),JSON.stringify(r),'상점 복원');
        r=restored;
      }
    }
    if(r.phase==='entry') {
      const encounter=api.currentEncounter(r);
      external.push([r.depth,hash([encounter.id,encounter.stage,encounter.appliedMutationIds,
        api.throwableSupply(seed,r.depth)]).slice(0,16)]);
    }
    const next=api.decideCamp(r,p);
    const a=next.log.at(-1);
    if(r.phase==='shop' && a.type==='take' && last.id && a.offerId.endsWith('/'+last.id)) {
      last.bought=true;
      last.activeAtBuy=api.supportsAttachment(r.ownedAmmo,last.id,era,r);
      last.paidFrom=r.credits;
    }
    for(const [slot,id] of Object.entries(r.attachments)) if(next.attachments[slot]!==id)
      transitions.push({d:r.depth,id,to:next.attachments[slot]});
    return next;
  };
  const {run,record}=api.simulate(seed,plan,undefined,verify,check,camp);
  check(run);
  assert.equal(record.arm,arm);
  assert.equal(record.edition,expected.edition);
  assert.equal(record.pool,expected.pool);
  assert.deepEqual(record.counts,expected.tiers);
  assert.equal(record.sampler,expected.sampler);
  assert.equal(record.eligibility,expected.eligibility);
  assert.ok(['victory','death'].includes(record.status));
  const costs={};
  for(const a of run.log) {
    if(a.cost) costs[a.type]=(costs[a.type]??0)+a.cost;
    actions.push(a.type==='fight' ? ['fight',hash(a.volleys).slice(0,16),a.reward] :
      [a.type,a.offerId??a.encounterId??a.item??a.perk??a.mod??a.copyId]);
  }
  const summary={...job,...expected,buildHash,verify,resumed:!!saved,status:record.status,depth:run.depth,
    hp:run.hp,credits:run.credits,costs,deck:run.copies.map(c=>c.round),gear:run.ownedAttachments,
    upgrades:run.attachmentLevels,shops,transitions,actions,external,fights:record.fights};
  if(verify) summary.trace={plan,save:JSON.parse(api.serializeRun(run)),shop:saved&&JSON.parse(saved)};
  return summary;
}

async function work() {
  const {code,config,buildHash}=workerData;
  const api=await load(code);
  parentPort.on('message',job=>{
    try {
      const row=trial(api,job,config,buildHash);
      const data=json(row);
      const file=out+'/runs/'+job.id+'.json.gz';
      if(existsSync(file)) assert.deepEqual(readFileSync(file),gzipSync(data,{level:1}),'순서에 따른 결과 변경');
      else save(file,gzipSync(data,{level:1}));
      parentPort.postMessage({id:job.id});
    } catch(err) {
      parentPort.postMessage({id:job.id,error:String(err.message).slice(0,500),kind:err.kind??'engine',
        location:err.stack?.split('\n').slice(1,5).map(s=>s.replace(/data:.*:(\d+:\d+)/,'bundle:$1').slice(-180))});
    }
  });
}
async function main() {
  const [mode='manifest',threads='4']=process.argv.slice(2);
  const {api,code,config}=await engine();
  const jobs=[];
  for(const split of ['dev','holdout']) for(let index=1;index<=100;index++) {
    const seed=split==='dev'?'D-chamber-'+index:'ZS-P1-holdout-'+String(index).padStart(4,'0');
    for(const build of api.phaseBuilds) for(const arm of arms) jobs.push({
      id:[split,index,build,arm].join('-'),split,index,seed,build,arm});
  }
  assert.equal(new Set(jobs.map(j=>j.id)).size,13200);
  assert.equal(new Set(jobs.map(j=>j.seed)).size,200);
  mkdirSync(out+'/runs',{recursive:true});
  const plan={settings,arms,profiles:api.phaseBuilds,seeds:Object.fromEntries(['dev','holdout'].map(split=>
    [split,[...new Set(jobs.filter(j=>j.split===split).map(j=>j.seed))]])),count:jobs.length};
  freeze(root+'/manifest.json',JSON.stringify(plan,null,2)+'\n');
  freeze(out+'/jobs.jsonl',jobs.map(json).join(''));
  const buildHash=hash(code);
  const lock={buildHash,manifest:hash(plan),config,settings,runner:hash(readFileSync(new URL(import.meta.url),'utf8'))};
  if(mode==='manifest') return console.log(lock);
  const workers=Number(threads);
  assert.ok(Number.isInteger(workers)&&workers>0&&workers<=32);
  assert.ok(['pilot','dev','holdout','repeat'].includes(mode));
  freeze(out+'/lock.json',json(lock));
  const queue=jobs.filter(j=>mode==='repeat'?j.split==='dev' && j.index===1 && ['mixed','chamber','exhaust'].includes(j.build)
    :(mode==='pilot'?j.split==='dev' && j.index===1:j.split===mode) && !existsSync(out+'/runs/'+j.id+'.json.gz'));
  if(mode==='repeat') {
    queue.reverse();
    assert.ok(queue.every(j=>existsSync(out+'/runs/'+j.id+'.json.gz')));
  }
  let done=0,errors=0;
  console.log('시작',mode,queue.length,buildHash);
  const dispatch=()=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{code,config,buildHash}});
    worker.on('error',reject);
    const next=()=>{
      const task=queue.shift();
      if(task) worker.postMessage(task);
      else worker.terminate().then(resolve);
    };
    worker.on('message',r=>{
      if(r.error) {
        console.error(r);
        save(out+'/'+r.id+'.error.json',json(r));
        if(++errors>=5) return reject(Error('오류 5건, 중단'));
      }
      if(++done%100===0) console.log(mode,done,queue.length,'대기');
      next();
    });
    next();
  });
  await Promise.all(Array.from({length:workers},dispatch));
  console.log(mode,'처리',done,'오류',errors);
  assert.equal(errors,0);
}
try { await (isMainThread?main():work()); }
catch(e) { console.error(String(e.stack).slice(-1600)); process.exit(1); }
