// 패배한 전투의 마지막 턴만 검사한다. 승패를 다시 분류하거나 본 실험에 선택지를 추가하지 않는다.
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { loadoutReport } from './expedition-loadout-report.mjs';

function* permutations(indices) {
  if (!indices.length) yield [];
  for (const i of indices) for (const tail of permutations(indices.filter(j=>j!==i))) yield [i,...tail];
}

function audit(api, plan, mode, record) {
  let start;
  const {run,record:again} = api.simulate(record.seed,plan,undefined,false,r=>{ start=r; },
    (r,p)=>api.supplyAction(r,p,mode));
  const action = run.log.at(-1);
  if (action?.type!=='fight' || run.phase!=='death' || JSON.stringify(again.fights)!==JSON.stringify(record.fights))
    throw Error('자연 진행 패배를 재현하지 못했습니다 · '+record.seed);
  const original = action.volleys.at(-1);
  const prefix = action.volleys.slice(0,-1);
  let saved, killed, legal=0;
  // 고른 실탄 ID만 재배열한다. 교환·표적·칸·방출 위치와 앞선 턴은 유지한다.
  for (const order of permutations(original.copyIds.map((_,i)=>i))) {
    if (order.every((j,i)=>i===j)) continue;
    const alternative = { ...original, magazine:order.map(i=>original.magazine[i]), copyIds:order.map(i=>original.copyIds[i]) };
    const inputs = [...prefix,alternative];
    const replay = api.replayFight(start,action.encounterId,inputs,start.revision);
    if (!replay) continue;
    legal++;
    if (replay.state.phase==='defeat') continue;
    saved ??= alternative;
    if (replay.state.phase==='victory') {
      const next = api.finishFight(start,action.encounterId,inputs,start.revision);
      if (next===start || next.hp<=0) throw Error('전투 승리 정산 거부 · '+record.seed);
      killed ??= alternative;
    }
  }
  return { legal, saved, killed, original };
}

const root = process.argv[2];
const {meta,results} = loadoutReport(root);
const code = await build({ stdin:{ resolveDir:process.cwd(), loader:'ts', contents:[
  'run/campaign','run/dTuning','simulation/ExpeditionPolicy','simulation/ExpeditionLoadout','simulation/ExpeditionRunner',
].map(path=>"export * from './src/"+path+"';").join('\n') }, bundle:true, write:false, platform:'node', format:'esm' });
const api = await import('data:text/javascript;base64,'+Buffer.from(code.outputFiles[0].text).toString('base64'));
if (meta.supplyVersion!==api.SUPPLY_VERSION || meta.version!==api.POLICY || !isDeepStrictEqual(meta.config,api.dTuning))
  throw Error('현재 정책과 배포 설정의 원장을 지정하세요');
const report = {};
for (const name of ['direct-adaptive','mixed-adaptive','direct-light','mixed-light']) {
  if (!results[name]) throw Error('필수 조건 누락 · '+name);
  const [build,mode] = name.split('-');
  const plan = { build, policy:meta.policy, route:meta.route, budget:meta.budget, edition:26 };
  const rows = readFileSync(join(root,name,'runs.ndjson'),'utf8').trim().split('\n').map(line=>JSON.parse(line));
  const groups = report[name] = {};
  for (const r of rows.sort((a,b)=>a.n-b.n)) {
    const last = r.fights.at(-1);
    if (r.status!=='death' || (mode==='light' && last.cap!==3)) continue;
    const g = groups[last.d] ??= { deaths:0, alternatives:0, survived:0, won:0, examples:[] };
    const {legal,saved,killed,original} = audit(api,plan,mode,r);
    g.deaths++;
    g.alternatives+=legal;
    if (saved) g.survived++;
    if (killed) g.won++;
    if (saved && g.examples.length<3) g.examples.push({ seed:r.seed, turn:last.turns, original,
      alternative:killed ?? saved, won:!!killed });
  }
}
console.log(JSON.stringify({meta,report}));
