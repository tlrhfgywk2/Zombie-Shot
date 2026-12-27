import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { engine, root, save } from './engine.mjs';
const {api}=await engine();
const measure=JSON.parse(readFileSync(root+'/distribution.json','utf8'));
const sample=measure.seeds;
assert.equal(sample,10000);
const rates={common:65/105,advanced:35/105,rare:5/105};
const names={common:'일반',advanced:'고급',rare:'희귀'};
const p=x=>(x*100).toFixed(2)+'%';
const mean=x=>(x/sample).toFixed(3);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const blocks=['# 상점만 고정한 짝 실험',
  'ZS-P1-shop-1부터 10000까지 각 시드에 같은 혼합 경로를 배정했다. 15개 상점마다 최초 진열과 무료 갱신을 모두 사용했다. 조건당 군별 300,000회, 전체 1,800,000회다. 전투·생존·회복을 생략했으므로 자연 작전의 획득률과 구별한다.',
  '무구매 두 조건에서 매번 같은 :gear 첫 난수에 등급을 대조했다. 등급과 부착물을 제외한 진열 필드, 투척물 공급이 한 쌍이라도 다르면 실행을 중단한다. 가중치는 합이 105인 일반 65, 고급 35, 희귀 5다. 구매 실험에서는 등급을 소진하면 그 등급을 뺀 나머지 가중치로 뽑는다.',
  '특정 고급 한 종이 30회 중 한 번 이상 나올 확률은 A32에서 1 − (1 − 1/57)³⁰이다. C32에서는 고급 횟수 K가 이항분포(30, 1/3)를 따를 때 E[min(K,19)] / 19다. 아래 검산은 항상 해금된 조건에서 사전 지정한 급속 충전기를 사용했다. 표준오차는 시드 10,000개의 이항 표준오차이고 z는 관측과 이론의 차이를 표준오차로 나눈 값이다.',
  grid(['군','이론','관측','표준오차 %p','z'],['A32','C32'].map(arm=>{
    const {expected,actual,se,z}=measure.open[arm].check;
    return [arm,p(expected),p(actual),(100*se).toFixed(3),z.toFixed(3)];
  })),
  '반복은 시드 안에서 이미 한 번이라도 본 품목을 다시 본 횟수다. 주기 내 반복은 C32에서만 의미가 있다. 경계 연속은 해당 등급의 마지막 진열과 다음 주기 첫 진열이 같은 경우다. 중간에 다른 등급이 끼어도 그 등급만 따로 본다. 두 종은 급속 충전기와 축전 코일을 모두 한 번 이상 본 경우다. 최초 동시 달성은 두 번째 종류를 처음 본 진열 순번이다.'];
function grid(columns,rows) {
  const line=x=>'| '+x.join(' | ')+' |';
  return [line(columns),line(columns.map((_,i)=>i?'---:':'---')),...rows.map(line)].join('\n');
}
for(const [key,title] of [['open','모두 해금 · 무구매'],['unlock','여덟 번째 방문부터 회송 해금 · 무구매'],
  ['purchase','여덟 번째 방문부터 회송 해금 · 구매']]){
  const result=measure[key];
  blocks.push('## '+title);
  if(key==='purchase') blocks.push('기본 보급권과 각 교전의 기본 지급분을 누적했다. 최초 진열에서는 빈 부위만, 갱신 뒤에는 이미 장착한 부위도 잔액이 충분하면 구매했다. 실제 구매 처리와 보관 규칙을 사용했다. 별도의 탄약 구매나 치료는 없다.');
  blocks.push(grid(['군','종류/작전','구매/작전','잔액 부족/진열','급속/시드','두 종/시드','두 종 최초 평균','회송/시드'],
  Object.entries(result).map(([arm,x])=>[arm,mean(x.unique),mean(x.buys),p(x.unaffordable/(30*sample)),p(x.seen.rapidCharger/sample),
    p(x.both/sample),(sum(x.pairAt.map((n,i)=>(i+1)*n))/x.both).toFixed(2),p(x.seen.returnGrip/sample)])),
  grid(['군·등급','진열','비중','반복','같은 등급 연속','주기 내 반복','재충전','경계 연속'],
  Object.entries(result).flatMap(([arm,x])=>Object.entries(x.byTier).map(([tier,t])=>[arm+' '+names[tier],t.n,p(t.n/(30*sample)),
    t.repeat,t.adjacent,...(arm==='A32'?['—','—','—']:[t.within,t.refill,t.boundary])]))),
  grid(['방문','교전 뒤','A32 누적 종류','C32 누적 종류','A32 급속 노출','C32 급속 노출','A32 두 종 노출','C32 두 종 노출'],
    api.dShops.map((d,i)=>[i+1,d,...Object.values(result).map(x=>mean(x.byShop[i])),
      ...Object.values(result).map(x=>p(sum(x.first.rapidCharger.slice(0,2*(i+1)))/sample)),
      ...Object.values(result).map(x=>p(sum(x.pairAt.slice(0,2*(i+1)))/sample))])));
}
const deltas=[];
for(const [tier,weight] of Object.entries(rates)) {
  const observed=measure.open.C32.byTier[tier].n/(30*sample);
  const z=(observed-weight)/Math.sqrt(weight*(1-weight)/(30*sample));
  deltas.push(names[tier]+' '+z.toFixed(2));
}
blocks.push('무구매 등급 횟수의 이항 표준오차 기준 편차는 '+deltas.join(', ')+'였다. 장비별 30칸의 첫 노출 분포는 [원자료](distribution.json)의 first, 두 종류를 모두 본 시점은 pairAt에 있다.');


// 관측한 희귀 빈도 편차가 독립된 두 번째 시드군에서도 나타나는지 첫 난수만 재확인한다.
function rawTiers(start) {
  const counts={common:0,advanced:0,rare:0};
  for(let i=start;i<start+sample;i++){
    const seed=measure.prefix+i;
    for(const d of api.dShops){
      const fork=api.forks.indexOf(d);
      const enc=api.operationAt(api.D,d,seed).routes[fork<0?0:Number(api.routes.mixed[fork])-1];
      for(const index of [0,1]){
        const key=JSON.stringify([api.D,seed,enc.id+'/shop/'+index]);
        const u=api.seededRandom(key+':gear')()*105;
        counts[u<65?'common':u<100?'advanced':'rare']++;
      }
    }
  }
  return counts;
}
const original=rawTiers(1);
const extra=rawTiers(1+sample);
for(const [tier,value] of Object.entries(original)){
  assert.equal(value,measure.open.C32.byTier[tier].n);
  assert.equal(value,measure.open.A32.byTier[tier].n);
}
const sd=Math.sqrt(30*sample*rates.rare*(1-rates.rare));
blocks.push('### 희귀 등급 편차 점검',
  '양쪽에서 같은 희귀 횟수가 나와 원래 :gear의 첫 난수만 다시 읽었다. 최초 표본과 원래 난수의 등급별 횟수가 모두 같았다. 추가로 ZS-P1-shop-10001~20000에서 같은 주소의 첫 난수만 검사했다. 두 번째 300,000회 중 일반 '+extra.common+'회, 고급 '+extra.advanced+'회, 희귀 '+extra.rare+'회로 희귀 편차는 '+((extra.rare-30*sample*rates.rare)/sd).toFixed(2)+' 표준오차였다. 두 번째 표본은 진열·구매 실험에 합산하지 않았다.');
save(root+'/distribution.md',blocks.join('\n\n')+'\n');
