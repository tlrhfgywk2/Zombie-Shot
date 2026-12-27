import { readFileSync,writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const load = path => JSON.parse(readFileSync(path,'utf8'));
function readRuns(path) {
  const records = readFileSync(resolve(path,'runs.ndjson'),'utf8').trim().split('\n').filter(Boolean).map(line=>JSON.parse(line));
  return records.sort((a,b)=>a.n-b.n || a.id.localeCompare(b.id));
}
const sum = xs=>xs.reduce((s,n)=>s+n,0);
function total(records,key) {
  const sums = {};
  for (const record of records) for (const [name,value] of Object.entries(record[key])) sums[name]=(sums[name]??0)+Number(value);
  return sums;
}
function count(xs) {
  const out = {};
  for (const x of xs) out[x] = (out[x] ?? 0)+1;
  return out;
}
const round = x=>Math.round(x*10000)/10000;
const fraction = (n,d)=>d?round(n/d):null;
function distribution(xs) {
  if (!xs.length) return null;
  const ys = [...xs].sort((a,b)=>a-b);
  return {n:ys.length,mean:fraction(sum(ys),ys.length),median:(ys[Math.floor((ys.length-1)/2)]+ys[Math.floor(ys.length/2)])/2,
    p10:ys[Math.floor(ys.length*.1)],p90:ys[Math.floor(ys.length*.9)]};
}
function rates(n,total) {
  if (!total) return {n,total,rate:null,ci:null};
  const p = n/total, z=1.96, scale = 1+z*z/total;
  const center = (p+z*z/(2*total))/scale;
  const error = z*Math.sqrt((p*(1-p)+z*z/(4*total))/total)/scale;
  return {n,total,rate:round(p),ci:[round(Math.max(0,center-error)),round(Math.min(1,center+error))]};
}

const won = r=>r.status==='victory'||r.status==='clear';
const ended = r=>won(r)||r.status==='death';
function encounter(records,d) {
  const fights = records.flatMap(r=>r.fights.filter(f=>f.d===d));
  const deaths = fights.filter(f=>!f.win),wins=fights.filter(f=>f.win);
  const histogram = key=>count(fights.map(f=>f[key]??'none'));
  const profiles = {};
  for (const cap of [3,4,5,6]) {
    const samples = fights.filter(f=>f.cap===cap);
    profiles[cap] = rates(samples.filter(f=>f.win).length,samples.length);
  }
  if (!fights.length) return {d,reach:rates(0,records.length),wins:0,deaths:0,clear:rates(0,0)};
  return {d,reach:rates(fights.length,records.length),wins:wins.length,deaths:deaths.length,clear:rates(wins.length,fights.length),profiles,
    turns:distribution(fights.map(f=>f.turns)),winTurns:distribution(wins.map(f=>f.turns)),turnHistogram:histogram('turns'),
    entry:distribution(fights.map(f=>f.in)),beforeHeal:distribution(wins.map(f=>f.out)),
    loss:distribution(fights.map(f=>f.in-f.out)),unhurt:fights.filter(f=>f.in===f.out).length,
    causes:count(deaths.map(f=>f.cause)),fatalTurns:count(deaths.map(f=>f.turns)),received:total(fights,'received'),
    firstAim:histogram('firstAim'),firstKill:histogram('firstKill'),zone:histogram('zone'),kind:histogram('kind'),
    metrics:total(fights,'metrics'),opens:count(fights.flatMap(f=>f.openings)),
    hearing:count(fights.flatMap(f=>f.pairs.map(p=>[p.turn,p.shots,p.limit,p.resolved?'strike':'cancel'].join('/')))),
    ammo:total(fights,'ammo'),damage:total(fights,'damage'),removed:sum(fights.map(f=>f.removed)),
    deck:total(fights,'deck'),gear:count(fights.flatMap(f=>Object.values(f.gear))),levels:total(fights,'levels'),
    mods:count(fights.flatMap(f=>f.mods)),perks:count(fights.flatMap(f=>f.perks)),
    tickets:distribution(fights.map(f=>f.tickets)),paid:sum(fights.map(f=>f.paid)),spent:sum(fights.map(f=>f.spent)),
    actions:total(fights,'actions'),examples:records.filter(r=>r.fights.some(f=>f.d===d && !f.win)).slice(0,3).map(r=>r.seed)};
}
// 같은 시드의 두 지표 차이를 짝으로 복원 추출한다. 분모가 작은 상황을 숨기지 않는다.
export function paired(a,b) {
  const from = new Map(a.map(r=>[r.n,r]));
  const pairs = b.map(r=>[from.get(r.n),r]).filter(([before,after])=>before && before.seed===after.seed && ended(before) && ended(after));
  const n = pairs.length;
  if (!n) return null;
  const changes = pairs.map(([before,after])=>Number(won(after))-Number(won(before)));
  let state = 40121;
  const rand = ()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
  const boot = Array.from({length:2000},()=>{
    let diff=0;
    for (let i=0;i<n;i++) diff+=changes[Math.floor(rand()*n)];
    return diff/n;
  }).sort((x,y)=>x-y);
  const examples = change=>pairs.filter((_,i)=>changes[i]===change).map(([r])=>r.seed);
  return {n,lossToWin:examples(1),winToLoss:examples(-1),diff:round(sum(changes)/n),ci:[round(boot[50]),round(boot[1949])]};
}

export function summarize(out,compare) {
  const meta = load(resolve(out,'experiment.json'));
  const {list,start,count:expected} = meta.descriptor;
  const records = readRuns(out);
  const reference = compare && readRuns(compare);
  if (meta.descriptor.arm && records.some(r=>ended(r) &&
      (r.arm!==meta.descriptor.arm || r.edition!==meta.descriptor.edition))) throw Error('원정 판본·실험군 불일치');
  if (compare) {
    const previous = load(resolve(compare,'experiment.json')).descriptor;
    const current = meta.descriptor;
    if (previous.arm && reference.some(r=>ended(r) && (r.arm!==previous.arm || r.edition!==previous.edition)))
      throw Error('비교 원정 판본·실험군 불일치');
    if (previous.version!==current.version || previous.bank!==current.bank ||
        JSON.stringify(previous.routes)!==JSON.stringify(current.routes))
      throw Error('비교할 정책·고정 덱·경로가 다릅니다');
    if (previous.arm && current.arm && previous.arm!==current.arm &&
        (previous.hash!==current.hash || ['config','experiments','kit','noBuy','supply','flight','lean'].some(k=>
          JSON.stringify(previous[k])!==JSON.stringify(current[k])))) throw Error('추첨기 비교의 판정기·조달 설정 불일치');
    for (const condition of list) {
      const other = previous.list.find(c=>c.id===condition.id);
      if (!other || JSON.stringify(other.plan)!==JSON.stringify(condition.plan))
        throw Error('대응 조건 또는 결정 예산이 다릅니다 ' + condition.id);
      const byIndex = new Map(reference.filter(r=>r.id===condition.id).map(r=>[r.n,r]));
      for (const r of records.filter(r=>r.id===condition.id)) {
        const baseline = byIndex.get(r.n);
        if (!baseline || (ended(r) && ended(baseline) && (baseline.seed!==r.seed || baseline.donor!==r.donor)))
          throw Error('같은 시드·진입 표본이 없습니다 ' + r.seed);
      }
    }
  }
  const results = {};
  let incomplete = false;
  const table = [];
  for (const {id,checkpoint} of list) {
    const group = records.filter(r=>r.id===id);
    const errors = group.filter(r=>!ended(r));
    const unique = new Set(group.map(r=>r.n));
    if (unique.size!==group.length || group.some(r=>r.n<start || r.n>=start+expected)) throw Error('시드 범위 중복 또는 초과');
    const wins = group.filter(won).length;
    const missing = expected-group.length;
    if (missing || errors.length) incomplete = true;
    const baseline = reference?.filter(r=>r.id===id);
    const summary = {expected,missing,status:count(group.map(r=>r.status)),
      wins:rates(wins,group.length),verified:group.filter(r=>r.verify).length,
      errors:errors.map(({seed,status,error})=>({seed,status,error})),
      comparison:baseline && paired(baseline,group),
      encounters:(checkpoint ? [checkpoint.depth] : Array.from({length:21},(_,i)=>i+1)).map(d=>encounter(group,d))};
    results[id] = summary;
    table.push({조건:id,시작:group.length,성공:wins,실패:group.filter(r=>r.status==='death').length,
      오류:errors.length,누락:missing,재생:summary.verified,...(reference && {차이:summary.comparison?.diff})});
  }
  console.table(table);
  writeFileSync(resolve(out,'summary.json'),JSON.stringify({meta,results})+'\n');
  if (incomplete) process.exitCode=1;
}
