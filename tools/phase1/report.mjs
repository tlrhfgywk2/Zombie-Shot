// 실행 중인 디렉터리는 --sample N으로 앞 N개 개발 시드만 별도 집계할 수 있다.
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { engine, root, out, hash, arms, settings, json, save } from './engine.mjs';
const sample=process.argv[2]==='--sample'?Number(process.argv[3]):0;
assert.ok(!process.argv[2] || (Number.isInteger(sample)&&sample>0&&sample<=100));
const dest=sample?out+'/sample':root;
mkdirSync(dest,{recursive:true});
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const plan=read(root+'/manifest.json'),lock=read(out+'/lock.json');
const {api:g,config,code}=await engine();
assert.deepEqual(lock.config,config);
assert.equal(lock.buildHash,hash(code));
assert.equal(lock.runner,hash(readFileSync('tools/phase1/study.mjs','utf8')));
assert.equal(lock.manifest,hash(plan));
assert.deepEqual(plan.settings,settings);
assert.equal(lock.config.A32.rules,lock.config.C32.rules);
const files=readdirSync(out+'/runs');
const jobs=readFileSync(out+'/jobs.jsonl','utf8').trim().split('\n').map(x=>JSON.parse(x));
const planned=new Set(jobs.map(j=>j.id));
assert.equal(jobs.length,planned.size);
assert.equal(planned.size,plan.count);
const pending=jobs.filter(j=>!existsSync(out+'/runs/'+j.id+'.json.gz'));
const errors=pending.filter(j=>existsSync(out+'/'+j.id+'.error.json')).map(j=>read(out+'/'+j.id+'.error.json'));
const status={scheduled:plan.count,completed:jobs.length-pending.length,missing:pending.length-errors.length,
  timeouts:errors.filter(e=>e.kind==='timeout').length,errors:errors.filter(e=>e.kind!=='timeout').length};
console.log('실행 원장',status);
if(!sample) {
  save(out+'/pending.jsonl',pending.map(json).join(''));
  assert.equal(pending.length,0,'미완료 작업이 있습니다.');
  assert.equal(files.filter(x=>x.endsWith('.json.gz')).length,plan.count);
}
const splits=sample?['dev']:['dev','holdout'];
const size=sample||100;
const add=(obj,key,n=1)=>{obj[key]=(obj[key]??0)+Number(n)};
const merge=(obj,values)=>{for(const [k,n] of Object.entries(values)) add(obj,k,n)};
const sum=values=>values.reduce((a,b)=>a+b,0);
const freq=values=>{const x={};for(const key of values)add(x,key);return x};
const compact=(x,d=2)=>Number(x.toFixed(d));
const totals={},items={},stages={},competition={},buildItems={},paths={},choices={},pairs={},sampleTraces=[];
const ledger=[],divergences=[],diffs=[],matchedItems={},matches={};
let verified=0,resumed=0;
const enabled=(row,id)=>Object.values(row.gear).includes(id);
const eligible=(r,id)=>r.shops.some(o=>o.eligible.includes(id));
const active=(f,id)=>f.metrics['gear.'+id]??0;
const pathsOf=(r)=>r.fights.some(f=>{
  const has=id=>f.ammo[id]>0;
  const hasGear=id=>enabled(f,id);
  const wound=has('wounding_round')||has('serrated_round');
  const multi=has('split_round')||has('pulse_shock_round')||active(f,'matchBarrel');
  const blast=has('explosive')||has('highExplosive')||has('dispersal')||wound&&has('transmute_round');
  const shock=has('shock_round')||has('reserve_shock_round')||has('pulse_shock_round');
  switch(r.build){
    case 'mixed':return true;
    case 'standard':return f.deck.standard===10&&f.deck.reinforced===2&&f.deck.vulnerability===1&&r.deck.length===13;
    case 'retain':return f.deck.standard>=3 && active(f,'standardBarrel');
    case 'resonance':return has('resonance')&&Object.values(f.ammo).some(n=>n>=2);
    case 'diverse':return has('mixed')||active(f,'customGrip');
    case 'direct':return has('reinforced')&&has('follow_up');
    case 'solo':return hasGear('heavyBarrel')&&active(f,'heavyBarrel')&&f.metrics.supportedSolo;
    case 'partial':return f.metrics.partial&&((r.arm!=='V27'&&active(f,'focusedFlashlight'))||f.perks.includes('reload'));
    case 'multi':return multi;
    case 'wound':return wound&&f.damage.wound;
    case 'fracture':return active(f,'fractureBarrel');
    case 'blast':return blast&&f.metrics.blasts;
    case 'lure':return has('lure')&&f.metrics.lureMoves&&f.metrics.blasts;
    case 'push':return f.metrics.stopMoves||f.metrics['throw.pressure'];
    case 'fast':return shock&&active(f,'rapidCharger');
    case 'scale':return has('pulse_shock_round')&&active(f,'capacitorCoil');
    case 'heat':return ['overheat_round','insulate_round','vent_round'].some(k=>f.ammo[k]);
    case 'vulnerability':return active(f,'highPowerLaserSight');
    case 'chain':return active(f,'lightweightBarrel')||f.metrics['gear.highIntensityFlashlight'];
    case 'exhaust':return f.exhausted.length;
    case 'chamber':return f.metrics.chamberFired;
    case 'throw':return f.metrics.throws;
    default:throw Error('경로 누락 '+r.build);
  }
});
function collect(r) {
  const {split,build,arm}=r;
  const key=[split,build,arm].join('/');
  const win=Number(r.status==='victory');
  if(build==='standard') {
    assert.equal(r.deck.length,13);
    assert.ok(r.fights.every(f=>f.deck.standard===10&&f.deck.reinforced===2&&f.deck.vulnerability===1));
    assert.ok(!r.actions.some(([a])=>a==='remove'||a==='claimReward'));
  }
  if (r.verify) verified++;
  if (r.resumed) resumed++;
  const record={win,depth:r.depth,hp:r.hp,credits:r.credits,visits:new Set(r.shops.map(x=>x.d)).size,
    displays:r.shops.length,unique:new Set(r.shops.map(x=>x.id).filter(Boolean)).size,
    usable:new Set(r.shops.filter(x=>x.active).map(x=>x.id)).size,
    gear:r.gear.length,upgrades:sum(Object.values(r.upgrades)),deckSize:r.deck.length,
    purchases:r.actions.filter(([a])=>a==='take'||a==='buyThrowable').length,
    rerolls:r.actions.filter(([a])=>a==='reroll').length,rerollSpend:r.costs.reroll??0,
    removal:r.actions.filter(([a])=>a==='remove').length,
    equipmentActions:r.actions.filter(([a])=>a==='equipment').length,
    swaps:r.transitions.filter(t=>t.to).length,unequip:r.transitions.filter(t=>!t.to).length,
    throwBuys:r.actions.filter(([a])=>a==='buyThrowable').length,
    gearSpend:sum(r.shops.filter(o=>o.bought).map(o=>o.price)),upgradeSpend:r.costs.upgrade??0,
    throwSpend:r.costs.buyThrowable??0,expense:sum(r.fights.map(f=>f.spent)),
    pivot:0,inactive:0,neverActive:0,affordable:0,missed:0,inactiveSkipped:0};
  // 작전 단위로 두 효과를 따로 발동한 것과 한 교전에서 같이 쓴 것을 분리한다.
  record.serviceStreak=+r.fights.some(f=>active(f,'standardBarrel')&&active(f,'texturedGrip'));
  record.serviceStreakWins=record.serviceStreak*win;
  record.streakActive=+r.fights.some(f=>active(f,'texturedGrip'));
  record.neverUsable=new Set(r.shops.filter(o=>!o.active && !r.shops.some(t=>t.id===o.id&&t.active) &&
    !r.fights.some(f=>active(f,o.id))).map(o=>o.id)).size;
  const metrics={},damage={},early={},final={},ammo={};
  for(const f of r.fights){
    merge(metrics,f.metrics);merge(damage,f.damage);merge(ammo,f.ammo);
    const outcomes=['clawChecks','clawStops','hammerChecks','hammerStops','beatPresent','beats',
      'beatSuccess','beatWeak','beatStrong','abyssChecks','abyssLoss','instantEcho','instantDamage','delayed'];
    assert.equal(f.in-f.out,sum(Object.values(f.received)));
    assert.equal(f.turns,sum(['full','partial','chamberOnly','pass','advance','cool'].map(k=>f.metrics[k]??0)));
    assert.equal(sum(Object.values(f.ammo)),(f.metrics.attacks??0)+(f.metrics.supports??0));
    assert.equal(new Set(f.exhausted).size,f.exhausted.length);
    for(const section of [f.d<19?early:final,stages[key+'/'+f.d]??={}]){
      add(section,'n');add(section,'deaths',!f.win);add(section,'turns',f.turns);
      add(section,'hpIn',f.in);add(section,'hpOut',f.out);add(section,'loss',f.in-f.out);
      add(section,'removed',f.removed);
      for(const k of outcomes) add(section,k,f.metrics[k]??0);
      add(section,'hits',f.metrics.hitsTaken??0);add(section,'throws',f.metrics.throws??0);
    }
    for(const id of Object.values(f.gear)) {
      const section=competition[[split,arm,id,f.d>=19?'boss':'ordinary',f.turns<=3?'short':'long'].join('/')]??={};
      add(section,'fights');add(section,'activeFights',active(f,id)>0);add(section,'events',active(f,id));
      add(section,'turns',f.turns);add(section,'hpLoss',f.in-f.out);
      add(section,'stops',f.metrics.stopMoves??0);add(section,'lures',f.metrics.lureMoves??0);
      add(section,'blasts',f.metrics.blasts??0);add(section,'keep',f.metrics.sustainBlasts??0);
      add(section,'returnAttempts',f.metrics.returnReservations??0);
      add(section,'carried',f.metrics.carried??0);
      add(section,'chamberTurns',f.perks.includes('chamber')?f.turns:0);
      add(section,'won',f.win);
      for(const metric of ['twoAttack','supportedSolo','bareSolo','standardExhausted','burnNextHand','burnSameHand',
        'burnReshuffles','carryAttempt','returned','release','sustainLast','extraBlastHits','partial'])
        add(section,metric,f.metrics[metric]??0);
      add(section,'rapid',f.mods.filter(m=>m.endsWith('/rapid')).length);
      merge(section,f.damage);
    }
  }
  const activated={},worn=[],promotions=[],retired=[];
  for(const id of g.attachmentOrder(arm==='V27'?'current':'v28')){
    const views=r.shops.filter(o=>o.id===id),first=views[0];
    const bought=views.find(o=>o.bought);
    const owned=r.gear.includes(id),equipped=r.fights.some(f=>enabled(f,id));
    const count=sum(r.fights.map(f=>active(f,id)));
    assert.equal(owned,!!bought);
    if(count) {assert.ok(equipped);activated[id]=count}
    if(equipped) worn.push(id);
    if(owned&&!count) record.neverActive++;
    const replaced=r.transitions.some(t=>t.id===id&&t.to);
    if(replaced) retired.push(id);
    const pivot=!!(bought&&!bought.activeAtBuy&&count);
    if(pivot) {record.pivot++;promotions.push(id)}
    const affordable=views.filter(o=>o.credits>=o.price).length;
    const afterAidAffordable=views.filter(o=>o.credits-Number(r.actions[o.decision][0]==='firstAid')>=o.price).length;
    assert.ok(afterAidAffordable>=Number(owned));
    const earlyOffers=views.filter(o=>!o.active).length;
    record.inactive+=earlyOffers;
    record.inactiveSkipped+=views.filter(o=>!o.active&&!o.bought).length;
    record.affordable+=affordable;
    record.missed+=affordable-Number(owned);
    const data={runs:1,firstInactive:+!!(first&&!first.active),earlySkipped:views.filter(o=>!o.active&&!o.bought).length,
      firstBought:+!!first?.bought,recoveredBuy:+!!(first&&first.credits<first.price&&owned),
      eligible:+eligible(r,id),eligibleDisplays:r.shops.filter(o=>o.eligible.includes(id)).length,
      shown:+!!first,firstVisit:first?r.shops.filter(o=>o.i===0&&o.d<=first.d).length:0,
      firstDepth:first?.d??0,displays:views.length,affordable,afterAidAffordable,everAffordable:+!!affordable,
      firstShort:+!!(first&&first.credits<first.price),reshown:+(views.length>1),
      recovered:+!!(first&&first.credits<first.price&&affordable),missed:affordable-Number(owned),
      earlyOffers,earlyBought:+!!(bought&&!bought.activeAtBuy),pivot:+pivot,owned:+owned,equipped:+equipped,
      activated:+!!count,events:count,upgraded:+!!r.upgrades[id],levels:r.upgrades[id]??0,replaced:+replaced,
      neverActive:+(owned&&!count),storedOnly:+(owned&&!equipped)};
    merge(items[split+'/'+arm+'/'+id]??={},data);
    merge(buildItems[key+'/'+id]??={},data);
  }
  const achieved=+pathsOf(r);
  const signature=+r.fights.some(f=>g.preferred[build].length&&g.preferred[build].every(id=>enabled(f,id)));
  const focus=g.preferred[build][0];
  const focalActive=+!!(focus&&activated[focus]);
  merge(paths[key]??={},{achieved,signature,winsWith:achieved*win,focalActive});
  for(const name of [key,split+'/all/'+arm]){
    const t=totals[name]??={n:0,run:{},metrics:{},damage:{},ordinary:{},final:{},deck:{},ammo:{}};
    t.n++;
    for(const [k,v] of Object.entries({run:record,metrics,damage,ordinary:early,final,ammo,deck:freq(r.deck)}))merge(t[k],v);
  }
  const catalogue=g.attachmentOrder(arm==='V27'?'current':'v28');
  const decisions=r.shops.map(o=>[o.d,o.i,o.id,o.credits,o.price,+!!o.active,+!!o.bought,o.cycle,
    +o.eligible.includes('returnGrip'),o.eligible.reduce((mask,id)=>mask+2**catalogue.indexOf(id),0),o.paidFrom,
    o.credits-Number(r.actions[o.decision][0]==='firstAid')]);
  add(choices,split+'/'+arm+'/'+record.visits);
  ledger.push(json({id:r.id,seed:r.seed,split,arm,build,edition:r.edition,sampler:r.sampler,pool:r.pool,tiers:r.tiers,
    eligibility:r.eligibility,rules:r.rules,buildHash:r.buildHash,verify:r.verify,resumed:r.resumed,
    ...record,achieved,signature,deck:freq(r.deck),gear:r.gear,worn,activated,promotions,retired,levels:r.upgrades,
    early,final,metrics,damage,ammo,decisions,death:r.fights.at(-1).cause,
    stages:r.fights.map(f=>[f.d,f.in,f.out,f.turns,f.metrics.hitsTaken??0,f.metrics.throws??0])}));
  return {...r,record};
}

function divergence(a,c){
  const events=r=>Object.fromEntries(r.external);
  const ext=events(a),extC=events(c);
  for(const d of Object.keys(ext)) if(extC[d]) assert.equal(ext[d],extC[d],a.id+' 외부 교전 불일치 '+d);
  const matched=[];
  for(const s of a.shops){
    const t=c.shops.find(t=>t.i===s.i&&t.d===s.d);
    if(!t) continue;
    assert.deepEqual(s.alternatives,t.alternatives);
    if(!s.i || (s.throwable && t.throwable)) assert.equal(s.throwable,t.throwable);
    matched.push([s,t]);
  }
  const first=matched.find(([s,t])=>s.id!==t.id);
  let decision=a.actions.findIndex((x,i)=>JSON.stringify(x)!==JSON.stringify(c.actions[i]));
  if (decision<0 && c.actions.length>a.actions.length) decision=a.actions.length;
  if(decision>=0) assert.ok(first&&first[0].decision<=decision,'진열 전에 행동이 달라짐 '+a.id);
  const item=first?.[0]?.id;
  const selected=decision<0?null:[a.actions[decision],c.actions[decision]];
  const result={split:a.split,build:a.build,seed:a.seed,visits:matched.length,depth:first?.[0].d,i:first?.[0].i,
    a:item,c:first?.[1].id,decision,selected,uniqueA:a.record.unique,uniqueC:c.record.unique};
  const distinct=index=>new Set(matched.map(p=>p[index].id)).size;
  result.equalDisplaysA=distinct(0);result.equalDisplaysC=distinct(1);
  const m=matches[a.split]??={};
  add(m,'pairs');add(m,'addresses',matched.length);add(m,'firstOffer',!!first);add(m,'firstChoice',decision>=0);
  add(m,'external',Object.keys(ext).filter(d=>extC[d]).length);
  for(const [index,key] of [[0,'A32'],[1,'C32']]){
    const unique=new Set(matched.map(row=>row[index].id));
    const active=new Set(matched.filter(row=>row[index].active).map(row=>row[index].id));
    add(m,key+'Unique',unique.size);add(m,key+'Active',active.size);
    for(const id of unique) add(matchedItems,a.split+'/'+key+'/'+id);
  }
  const chance=matched.find(([s,t])=>s.id===t.id && s.credits<s.price && t.credits<t.price &&
    a.shops.find(x=>x.id===s.id)===s && c.shops.find(x=>x.id===s.id)===t &&
    matched.some(([v,w])=>v.id===s.id&&v.decision>s.decision&&v.bought&&w.credits>=s.price) &&
    !c.shops.some(v=>v.id===s.id&&v.decision>t.decision&&v.credits>=v.price));
  if(chance&&distinct(1)>distinct(0)) {
    const second=a.shops.find(v=>v.id===chance[0].id&&v.bought);
    result.missed={id:chance[0].id,first:chance[0].d,price:second.price,again:second.d,
      i:chance[0].i,secondIndex:second.i,firstA:chance[0].credits,firstC:chance[1].credits,
      counterCredits:matched.find(p=>p[0]===second)[1].credits,credits:second.credits,winA:a.record.win,winC:c.record.win};
    diffs.push(result);
  }
  divergences.push(json(result));
}
function bootstrap(columns,label){
  const random=g.seededRandom('phase1-bootstrap-v1/'+label);
  const draws=[];
  for(let b=0;b<10000;b++){
    let total=0;
    for(let j=0;j<columns.length;j++) total+=columns[Math.floor(random()*columns.length)];
    draws.push(100*total/columns.length);
  }
  draws.sort((a,b)=>a-b);
  return [compact(draws[249]),compact(draws[9749])];
}
for(const split of splits) {
  const group={};
  for(let index=1;index<=size;index++) for(const build of plan.profiles) {
    const rows=arms.map(arm=>{
      const id=[split,index,build,arm].join('-');
      assert.ok(planned.has(id));
      const r=JSON.parse(gunzipSync(readFileSync(out+'/runs/'+id+'.json.gz')));
      assert.equal(r.id,id);
      assert.equal(r.seed,plan.seeds[split][index-1]);
      assert.equal(r.arm,arm);
      assert.equal(r.build,build);
      assert.equal(r.split,split);
      assert.equal(r.buildHash,lock.buildHash);
      for(const [k,v] of Object.entries(config[arm])) assert.deepEqual(r[k],v);
      assert.ok(['victory','death'].includes(r.status));
      assert.equal(r.depth,r.fights.length);
      assert.equal(r.fights.at(-1).win,r.status==='victory');
      if(index===1&&['mixed','exhaust','chamber'].includes(build)) sampleTraces.push({id,seed:r.seed,...r.trace});
      return collect(r);
    });
    const [v,a,c]=rows;
    assert.equal(a.rules,c.rules);
    divergence(a,c);
    for(const [x,y] of [[a,c],[v,a],[v,c]]) for(const b of [build,'all']) {
      const key=[split,b,y.arm+'-'+x.arm].join('/');
      const p=group[key]??={base:0,test:0,gained:0,lost:0,both:0,neither:0,n:0,columns:Array(size).fill(0)};
      const start=x.record.win,end=y.record.win;
      p.base+=start;p.test+=end;p.n++;
      add(p,start?(end?'both':'lost'):(end?'gained':'neither'));
      p.columns[index-1]+=(end-start)/(b==='all'?plan.profiles.length:1);
    }
  }
  for(const [key,p] of Object.entries(group)){
    const {columns,...counts}=p;
    assert.equal(p.gained+p.lost+p.both+p.neither,p.n);
    pairs[key]={...counts,delta:compact(100*(p.test-p.base)/p.n),ci:bootstrap(columns,key)};
  }
}
function csv(file,keys,rows) {
  const fields=[...new Set(Object.values(rows).flatMap(row=>Object.keys(row)))];
  const lines=Object.entries(rows).map(([key,r])=>[...key.split('/'),...fields.map(f=>r[f]??0)].join(','));
  save(dest+'/'+file+'.csv',[[...keys,...fields].join(','),...lines].join('\n')+'\n');
}
csv('pairs',['split','profile','comparison'],Object.fromEntries(Object.entries(pairs).map(([key,p])=>{
  const {ci,...data}=p;return [key,{...data,lower:ci[0],upper:ci[1]}];
})));
for(const [key,row] of Object.entries(items)) if(!key.includes('/V27/'))row.commonAddress=matchedItems[key]??0;
csv('items',['split','arm','item'],items);
csv('stages',['split','profile','arm','stage'],stages);
csv('paths',['split','profile','arm'],paths);
csv('slots',['split','arm','item','phase','duration'],competition);
for(const [file,data] of Object.entries({'runs.jsonl':ledger.join(''),'divergences.jsonl':divergences.join(''),
  'build-items.json':json(buildItems),'traces.jsonl':sampleTraces.map(json).join('')}))save(dest+'/'+file+'.gz',gzipSync(data));
const summary={status,lock,totals,choices,pairs,paths,missed:diffs,paired:divergences.length,verified,resumed,traces:sampleTraces.length,matches};
save(dest+'/summary.json',json(summary));
for(const split of splits)console.log(split,pairs[split+'/all/C32-A32']);
console.log('두 번째 구매 기회 차이',diffs.length);
