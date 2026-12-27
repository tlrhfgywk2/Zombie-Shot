import assert from 'node:assert/strict';
import { engine, root, save } from './engine.mjs';
const {api:g}=await engine();
const N=10000;
const tiers=['common','advanced','rare'];
const wanted=['rapidCharger','capacitorCoil'];
const results={seeds:N,prefix:'ZS-P1-shop-',wanted};
function counter() {
  return {unique:0,buys:0,unaffordable:0,byShop:Array(15).fill(0),byTier:Object.fromEntries(tiers.map(t=>
    [t,{n:0,refill:0,within:0,repeat:0,boundary:0,adjacent:0}])),seen:{},first:{},both:0,pairAt:Array(30).fill(0)};
}
function measure(seed,arm,scenario,totals) {
  let r=g.createOperation(seed,'LOCAL',seed,'deck',undefined,arm);
  const seen=new Set(),within=new Set(),previous={},cycles={};
  const signature=[];
  let credit=r.credits;
  let display=0;
  for(let d=1;d<=18;d++){
    const fork=g.forks.indexOf(d);
    const encounter=g.operationAt(g.D,d,seed).routes[fork<0?0:Number(g.routes.mixed[fork])-1];
    credit+=encounter.credits;
    if(!encounter.shop) continue;
    const visit=g.dShops.indexOf(d);
    r={...r,depth:d,phase:'shop',perks:scenario==='open'||visit>=7?['chamber']:[],credits:credit,purchased:[]};
    for(let i=0;i<2;i++) {
      const before=r;
      const next=g.shopTransition(seed,encounter.id,i,r,'v28');
      r={...r,...next,rerolls:i,purchased:[]};
      const gear=r.offers.at(-1);
      const id=gear.effect.item;
      const tier=g.ATTACHMENT_DEFINITIONS[id].rarity;
      const cycle=r.attachmentBags?.[tier].cycle??0;
      const m=totals.byTier[tier];
      assert.ok(g.eligibleRunAttachment(before,id,'v28'));
      const key=JSON.stringify([g.D,seed,encounter.id+'/shop/'+i]);
      const roll=g.seededRandom(key+':gear')()*105;
      if(scenario!=='purchase') assert.equal(tier,roll<65?'common':roll<100?'advanced':'rare');
      signature.push([tier,r.offers.slice(0,-1),g.throwableSupply(seed,d)]);
      display++;
      m.n++;
      if(previous[tier]===id) m.adjacent++;
      if(cycle>(cycles[tier]??0)) {
        m.refill++;
        if(previous[tier]===id) m.boundary++;
      }
      cycles[tier]=cycle;
      previous[tier]=id;
      const token=cycle+'/'+id;
      if(within.has(token)) m.within++;
      if(seen.has(id)) m.repeat++;
      else {
        totals.seen[id]=(totals.seen[id]??0)+1;
        const first=totals.first[id]??=Array(30).fill(0);
        first[display-1]++;
      }
      if(wanted.includes(id)&&!seen.has(id)&&wanted.some(x=>seen.has(x))) totals.pairAt[display-1]++;
      seen.add(id);
      within.add(token);
      if(credit<gear.price) totals.unaffordable++;
      if(scenario==='purchase' && credit>=gear.price && (i===1 || !r.attachments[g.ATTACHMENT_DEFINITIONS[id].slot])) {
        const next=g.takeOffer(r,gear.id,r.revision);
        assert.ok(next.ownedAttachments.includes(id));
        assert.equal(next.credits,credit-gear.price);
        credit=next.credits;
        r=next;
        totals.buys++;
      }
    }
    totals.byShop[visit]+=seen.size;
  }
  assert.equal(display,30);
  totals.unique+=seen.size;
  if(wanted.every(x=>seen.has(x))) totals.both++;
  return JSON.stringify(signature);
}
for(const scenario of ['open','unlock','purchase']){
  const A32=counter(),C32=counter();
  for(let i=1;i<=N;i++){
    const seed=results.prefix+i;
    const a=measure(seed,'A32',scenario,A32);
    const c=measure(seed,'C32',scenario,C32);
    if(scenario!=='purchase') assert.equal(a,c,'등급·탄약·투척물 난수 불일치');
  }
  for(const m of Object.values(C32.byTier)) assert.equal(m.within,0);
  for (const r of [A32,C32]) {
    assert.equal(r.pairAt.reduce((a,b)=>a+b),r.both);
    if(scenario!=='open') assert.equal(r.first.returnGrip.slice(0,14).reduce((a,b)=>a+b),0);
    assert.equal(Object.values(r.byTier).reduce((n,t)=>n+t.n,0),N*30);
  }
  results[scenario]={A32,C32};
  console.log(scenario,[A32,C32].map(t=>[t.unique/N,t.buys/N,t.seen[wanted[0]]/N,t.both/N,t.byTier]));
}
let p=2**30/3**30;
let expectedC=0;
for(let k=0;k<=30;k++){
  expectedC+=p*Math.min(k,19)/19;
  p*= (30-k)/(k+1)/2;
}
for(const [arm,expected] of Object.entries({A32:1-(1-1/57)**30,C32:expectedC})){
  const actual=results.open[arm].seen[wanted[0]]/N;
  const se=Math.sqrt(expected*(1-expected)/N);
  results.open[arm].check={actual,expected,se,z:(actual-expected)/se};
  assert.ok(Math.abs(actual-expected)<4*se);
}
save(root+'/distribution.json',JSON.stringify(results,null,2)+'\n');
