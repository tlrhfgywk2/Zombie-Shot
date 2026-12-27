// 한국어 표는 자연 원정 집계가 끝난 후에만 생성한다. 표본 출력은 로컬 진단 디렉터리에 격리한다.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { engine, root, out, save, arms } from './engine.mjs';

const sample=process.argv[2]==='--sample';
assert.ok(sample||process.argv.length===2);
const dir=sample?out+'/sample':root;
const read=file=>JSON.parse(readFileSync(file,'utf8'));
const {api:g}=await engine();
const study=read(dir+'/summary.json');
const {totals,pairs,paths,matches,status}=study;
const manifest=read(root+'/manifest.json');
if(!sample) assert.equal(status.completed,manifest.count);
const splits=sample?['dev']:['dev','holdout'];
const splitName={dev:'개발',holdout:'독립 검증'};
const profiles=['all',...manifest.profiles];
const profileNames=['전체','혼합','시작 덱','표준탄 잔류','동조','이종 배열','직격 계승','지원 단발','부분 장전',
  '다단','상처','파쇄','집중 기폭','유인','저지','급속','축전','고열','취약','연속 처치','소진','약실','투척'];
assert.equal(profiles.length,profileNames.length);
const name=p=>profileNames[profiles.indexOf(p)];
const avg=(x,n,digits=2)=>n?((x??0)/n).toFixed(digits):'—';
const pct=(x,n)=>n?avg(100*(x??0),n,1)+'%':'—';
const fraction=(x,n)=>(x??0)+'/'+(n??0);
const sign=x=>(x>0?'+':'')+x;
const row=cells=>'| '+cells.join(' | ')+' |';
const table=(head,rows)=>[row(head),row(head.map((_,i)=>i?'---:':'---')),...rows.map(row)].join('\n');
const write=(name,parts)=>save(dir+'/'+name+'.md',parts.join('\n\n')+'\n');
function csv(name) {
  const [head,...rows]=readFileSync(dir+'/'+name+'.csv','utf8').trim().split('\n').map(s=>s.split(','));
  return rows.map(cells=>Object.fromEntries(head.map((key,i)=>[key,isNaN(+cells[i])?cells[i]:+cells[i]])));
}
const items=csv('items'), stages=csv('stages');
const itemName=(id,arm)=>g.attachmentDefinition(id,arm==='V27'?'current':'v28').name;
const lookup=(split,p,arm)=>totals[[split,p,arm].join('/')];
const rates=['# 작전별 완주와 짝 비교',
  '한 행은 같은 시드·경로의 두 작전을 짝지어 비교한다. 차이는 절 제목의 첫 군에서 둘째 군을 뺀 완주율 차이(%p)다. 표에서는 오른쪽 군에서 왼쪽 군을 뺀다. 획득은 비교 대상만 완주, 손실은 기준만 완주한 쌍이다. 양쪽 성공·양쪽 실패를 포함해 네 칸의 합이 쌍 수다.',
  '각 표의 전체 행은 시드 하나의 22개 프로필을 한 묶음으로 복원 추출했다. 프로필별 행은 시드 쌍을 복원 추출했다. 10,000회 백분위 구간으로 다중 비교를 보정하지 않았다. 차이가 없다는 증명에 사용할 수 없다.',
  'C32−A32만 진열 주기의 차이다. A32−V27은 목록·진열 자격·전투 규칙의 변화, C32−V27은 전체 변화다. [선호·대체 행동과 보류 경로](profiles.md)에서 판본 27의 대체 전략을 확인할 수 있다.'];
const exposure=['# 부착물별 진열과 실제 사용',
  '세 표의 수치는 해당 분할·실험군의 22개 프로필을 합산했다. 같은 시드의 프로필끼리 독립된 표본이라고 가정하지 않는다. 원자료는 [품목별](items.csv)과 [프로필·품목별](build-items.json.gz)로 나뉜다.',
  '진열 가능은 방문 시 자격이 있는 미보유 장비였던 작전 수다. 공통 진열은 A32·C32에서 둘 다 도달한 교전과 갱신 차수에서 해당 군이 그 품목을 한 번이라도 본 작전 수다. 첫 방문은 그 장비를 처음 본 상점의 평균 순번이다. 첫 부족과 재등장은 한 번 이상 본 작전이 분모다. 나중에 구매 가능은 첫 부족 중 추후 살 수 있었던 작전이다.',
  '구매 가능은 개별 진열 직후의 잔액으로 가격을 낼 수 있던 횟수다. 치료 뒤 열은 응급처치를 우선하는 정책이 처음 장비를 비교하는 때를 기준으로 한다. 미구매는 진열 직후 가격을 낼 수 있었지만 사지 않은 횟수다. 미가동은 당시 덱에 사용 조건이 부족했던 진열이다. 전환은 당시 조건이 안 맞아도 산 뒤 실제 발동한 작전이다. 실제로 구매했을 때의 잔액도 원장에 따로 남겼다.',
  '구매·장착·발동·강화·교체는 해당 사건이 한 번 이상 있던 작전 수다. 장착은 그 장비로 교전에 진입한 경우, 교체는 장착 중 다른 장비로 바뀐 경우다. 미발동은 보관만 한 경우를 포함한다. 발동 합은 판정기가 기록한 횟수로 직접 타격별 발동과 탄창·턴별 발동의 단위가 다르다. 발동한 작전이 30개 미만이면 †로 표시했다.'];
const fights=['# 교전과 조달',
 '모든 평균은 패배를 포함한다. 교전 수, 체력 손실, 피격, 투척, 구매와 장비는 작전당 평균이다. 피격은 체력이 실제로 감소한 프레임 수다. 동시 피해는 한 번으로 세고 투척은 명령별로 확인한다. 종료 체력은 작전 종료 시점이고 결전 진입 시 체력 회복을 적용한다. [단계별 원자료](stages.csv)에 진입과 종료 체력 합계가 있다.',
 '일반 구간은 중간 보스를 포함한 1~18전이다. 결전은 19~21전이다. 갈퀴와 망치는 공격 예정 턴 시작에 살아 있던 팔의 차단 기준 도달 수다. 팔 파괴와 본체 처치도 가능하므로 예방한 피격 수와 다르다. 박동 성공의 분모는 빈칸 실패를 포함한 전체 판정 수다. 약·강 평균은 두 정규 칸이 실제 발사된 경우에만 각각 잃은 체력을 집계한다. 심연은 정규 기록이 있는 턴의 마지막 정규 실탄 체력 손실과 즉시 메아리 적중을 센다. 약실은 정규 칸에서 제외한다.'];
const where=(split,arm,p)=>[split,p,arm].join('/');
for(const split of splits){
  const s=splitName[split];
  const n=lookup(split,'all','C32').n;
  for(const comp of ['C32-A32','A32-V27','C32-V27']){
    const [end,begin]=comp.split('-');
    rates.push('## '+s+' · '+end+' − '+begin,table(['경로','쌍',begin,end,'차이 %p','95% 구간','획득','손실','양쪽 성공','양쪽 실패'],profiles.map(p=>{
      const x=pairs[[split,p,comp].join('/')];
      return [name(p),x.n,pct(x.base,x.n),pct(x.test,x.n),sign(x.delta),x.ci.map(sign).join(' ~ '),x.gained,x.lost,x.both,x.neither];
    })));
  }
  rates.push('## '+s+' · 전략 사용', '각 셀은 사용 단서가 있는 작전 수 / 첫 선호 장비 발동 작전 수 / 선호 장비 세 가지를 한 교전에서 함께 착용한 작전 수다. 분모는 셀마다 '+lookup(split,'mixed','C32').n+'작전이다. 혼합은 장비 선호가 없다. 사용 단서는 조합 완성을 보장하지 않는다. 단서와 판본별 불가 항목은 [판정 설명](README.md)과 [경로표](profiles.md)에 명시했다.',
    table(['경로',...arms],manifest.profiles.map(p=>[name(p),...arms.map(a=>{
      const x=paths[where(split,a,p)];
      return p==='mixed'?'—':[x.achieved,x.focalActive,x.signature].join(' / ');
    })])));
  const m=matches[split];
  exposure.push('## '+s+' · 군당 '+n+'작전',
    '공통 주소 '+m.addresses+'회에서 서로 다른 진열 품목은 작전당 A32 '+avg(m.A32Unique,m.pairs)+'종, C32 '+avg(m.C32Unique,m.pairs)+'종이었다. 당시 사용 가능한 품목만 세면 각각 '+avg(m.A32Active,m.pairs)+'종과 '+avg(m.C32Active,m.pairs)+'종이었다.');
  for(const a of arms) {
    const rows=items.filter(r=>r.split===split&&r.arm===a);
    const label=r=>itemName(r.item,a)+(r.activated<30?' †':'');
    exposure.push('### '+a+' · 첫 진열과 재등장',
      table(['이름','가능/작전','노출/가능','공통 진열','첫 방문','첫 부족','재등장','나중에 구매 가능/첫 부족','이후 구매'],rows.map(r=>[
        label(r),fraction(r.eligible,r.runs),fraction(r.shown,r.eligible),a==='V27'?'—':r.commonAddress,avg(r.firstVisit,r.shown),
        r.firstShort,r.reshown,fraction(r.recovered,r.firstShort),r.recoveredBuy])),
      '### '+a+' · 가격과 활용',
      table(['이름','구매 가능/진열','치료 뒤','미구매','미가동','미가동 구매','전환','구매','장착','발동','미발동','강화','교체','발동 합'],rows.map(r=>[
        label(r),fraction(r.affordable,r.displays),r.afterAidAffordable,r.missed,r.earlyOffers,r.earlyBought,r.pivot,r.owned,r.equipped,r.activated,
        r.neverActive,r.upgraded,r.replaced,r.events])));
  }
  const rows=profiles.flatMap(p=>arms.map(a=>({p,a,...lookup(split,p,a)})));
  fights.push('## '+s+' · 생존과 피격',
    table(['경로','군','작전','일반 사망','결전 사망','교전','평균 턴/전','종료 체력','일반 손실','결전 손실','피격','투척'],
    rows.map(({p,a,n,run:r,ordinary:o,final:f})=>[name(p),a,n,o.deaths,f.deaths,avg(o.n+f.n,n),avg(o.turns+f.turns,o.n+f.n),
      avg(r.hp,n),avg(o.loss,n),avg(f.loss,n),avg(o.hits+f.hits,n),avg(o.throws+f.throws,n)])),
    '## '+s+' · 교전별 도달과 사망',
    table(['교전',...arms.map(a=>a+' 사망/도달'),...arms.map(a=>a+' 턴/전')],Array.from({length:21},(_,i)=>{
      const step=arms.map(a=>stages.filter(r=>r.split===split&&r.arm===a&&r.stage===i+1).reduce((x,y)=>({n:x.n+y.n,deaths:x.deaths+y.deaths,turns:x.turns+y.turns}),{n:0,deaths:0,turns:0}));
      return [i+1,...step.map(o=>fraction(o.deaths,o.n)),...step.map(o=>avg(o.turns,o.n))];
    })),
    '## '+s+' · 결전 성과',
    table(['경로','군','갈퀴 65','망치 90','박동 성공','양쪽 발사','약 평균','강 평균','끝 발 평균','즉시/정규 기록','즉시 평균','지연 적중'],
      rows.map(({p,a,final:f})=>[name(p),a,fraction(f.clawStops,f.clawChecks),fraction(f.hammerStops,f.hammerChecks),
        fraction(f.beatSuccess,f.beats),fraction(f.beatPresent,f.beats),avg(f.beatWeak,f.beatPresent),avg(f.beatStrong,f.beatPresent),
        avg(f.abyssLoss,f.abyssChecks),fraction(f.instantEcho,f.abyssChecks),avg(f.instantDamage,f.instantEcho),f.delayed])),
    '## '+s+' · 조달과 최종 덱',
    '구매는 유료 탄약·장비와 투척물 거래의 합이다. 강화와 교체는 별도다. 사용 가능 종류는 해당 진열 시점의 덱을 기준으로 중복을 없앴다. 유료 갱신 비용의 단위는 보급권이다.',
    table(['경로','군','방문','진열','종류','사용 가능','구매','장비','강화','교체','갱신비','제거','덱','표준탄'],rows.map(({p,a,n,run:r,deck})=>[
      name(p),a,...['visits','displays','unique','usable','purchases','gear','upgrades','swaps','rerollSpend','removal','deckSize'].map(k=>avg(r[k],n,k==='rerollSpend'?3:2)),avg(deck.standard,n)])),
    '## '+s+' · 피해 구성',
    '분모는 전투 통계의 모든 피해 항목 합계다. 방어와 초과분이 포함될 수 있어 별도로 표시한 실제 체력 손실과 다르다. 기타는 반향·전이·결전 전용 피해 등을 포함한다.',
    table(['경로','군','피해 합','실제 손실','직격','상처','폭발','충격','기타'],rows.map(({p,a,damage:d,ordinary:o,final:f})=>{
      const total=Object.values(d).reduce((x,y)=>x+y,0);
      const main=['direct','wound','explosion','shock'].map(k=>d[k]??0);
      return [name(p),a,total,o.removed+f.removed,...main.map(x=>pct(x,total)),pct(total-main.reduce((x,y)=>x+y,0),total)];
    })));
}
write('pairs',rates);
const slots=csv('slots');
const focus=['# 자연 획득 뒤 실제로 쓴 조합과 부위 경쟁',
  '작전 합계에는 사망과 조기 종료도 포함한다. 특정 장비 장착과 교전 길이는 결과와 관련이 있으므로 조건별 승수가 장비의 효과 크기를 뜻하지 않는다. 같은 상황의 대조는 [통제 전투](control.md)를 본다.'];
for(const split of splits) {
  focus.push('## '+splitName[split]+' · 표준탄과 단발',
    '동시 발동은 같은 교전에서 제식 총열과 연사 그립을 모두 발동한 작전이다. 같은 발에 적용될 필요는 없다. 지원 유무에 따른 단발 및 두 발은 공격탄 수로 구분한 계획 횟수다. 시작 덱은 탄종과 수량을 고정했지만 장비와 개조를 허용했다.',
    table(['정책','군','완주/작전','연사 발동 작전','동시 발동 작전 중 완주','지원 없는 단발','지원 단발','두 발','발사 계획'],
      ['all','standard','retain','resonance','solo','mixed'].flatMap(p=>arms.map(a=>{
        const {run:r,n,metrics:m}=lookup(split,p,a);
        return [name(p),a,fraction(r.win,n),r.streakActive,fraction(r.serviceStreakWins,r.serviceStreak),m.bareSolo??0,
          m.supportedSolo??0,m.twoAttack??0,(m.full??0)+(m.partial??0)+(m.chamberOnly??0)];
      }))),
    '## '+splitName[split]+' · 구매하지 못한 기회와 선구매',
    '첫 부족은 처음 봤을 때 돈이 부족한 작전·품목 쌍이다. 회복은 나중 진열 때 잔액이 충분했던 경우, 회복 구매는 나중에 실제 산 경우다. 선구매는 덱 사용 조건을 갖추기 전에 산 경우다. 미활용 종류는 진열될 때마다 덱 조건이 맞지 않았고 끝까지 발동 기록도 없는 품목의 작전당 평균이다. 나중에 쓸 수 있게 되었지만 재진열되지 않은 품목도 들어갈 수 있다.',
    table(['군','15곳 방문/작전','첫 부족/첫 노출','회복/첫 부족','회복 구매','선구매 후 발동/선구매','미발동/구매','미활용 종류'],
      arms.map(a=>{
        const list=items.filter(r=>r.split===split&&r.arm===a);
        const sum=k=>list.reduce((total,r)=>total+r[k],0);
        const {run:r,n}=lookup(split,'all',a);
        return [a,fraction(study.choices[split+'/'+a+'/15'],n),fraction(sum('firstShort'),sum('shown')),
          fraction(sum('recovered'),sum('firstShort')),sum('recoveredBuy'),fraction(sum('pivot'),sum('earlyBought')),
          fraction(r.neverActive,r.gear),avg(r.neverUsable,n)];
      })),
    '### 등급별 두 번째 기회',
    '진열 횟수는 같은 작전 안에서도 여러 번 셀 수 있다. 그 외에는 작전과 품목을 묶어 한 번씩 센다. 첫 잔액은 치료 전 기준이다. 보유권을 얻으면 더 이상 진열되지 않는다.',
    table(['군','등급','진열 횟수','첫 노출/자격','첫 부족','재등장/첫 노출','구매 가능해짐/첫 부족','부족 뒤 구매','총 구매'],
      arms.flatMap(a=>['common','advanced','rare'].map((tier,i)=>{
        const rows=items.filter(r=>r.arm===a && r.split===split &&
          g.attachmentDefinition(r.item,a==='V27'?'current':'v28').rarity===tier);
        const sum=k=>rows.reduce((v,r)=>v+r[k],0);
        return [a,['일반','고급','희귀'][i],sum('displays'),fraction(sum('shown'),sum('eligible')),sum('firstShort'),
          fraction(sum('reshown'),sum('shown')),fraction(sum('recovered'),sum('firstShort')),sum('recoveredBuy'),sum('owned')];
      }))),
    '## '+splitName[split]+' · 장착한 교전',
    '일반은 1~18전, 결전은 19~21전이다. 단기는 3턴 이하, 장기는 4턴 이상이다. 각 값은 해당 부품을 장착한 교전 전체의 합이다. 충격 피해와 폭발 피해는 장비 자체의 추가분으로 분리할 수 없다. 이동은 저지·유인 이동 기록의 합이다. 발동이 30교전 미만인 행은 †로 표시한다.');
  for(const a of ['A32','C32']) {
    const rows=slots.filter(r=>r.split===split&&r.arm===a&&['matchBarrel','fractureBarrel','heavyBarrel','compressionDetonator',
      'rapidCharger','capacitorCoil','targetDesignator','pistolScope','burnGrip','returnGrip'].includes(r.item));
    const key=r=>[r.item,r.phase,r.duration].join('/');
    rows.sort((x,y)=>key(x).localeCompare(key(y),'en'));
    focus.push('### '+a,table(['부착물','구간','길이','발동 교전/장착','승리','턴','방출','충격 피해','기폭','기폭 개조','폭발 피해','이동','표준 소진','새 이월','회송'],
      rows.map(r=>[itemName(r.item,a)+(r.activeFights<30?' †':''),r.phase==='boss'?'결전':'일반',r.duration==='short'?'단기':'장기',
        fraction(r.activeFights,r.fights),r.won,r.turns,r.release,r.shock,r.blasts,r.keep,r.explosion,r.stops+r.lures,
        r.standardExhausted,r.carried,r.returned])));
  }
}
write('focus',focus);
write('items',exposure);
write('combat',fights);
console.log('비교·품목·교전 표 생성 완료',dir);
