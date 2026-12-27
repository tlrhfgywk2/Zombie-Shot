// 게임 진입점에서 이 도구를 참조하지 않는다. 각 작업 스레드에 판정기를 독립적으로 로드한다.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync, mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { parseArgs } from 'node:util';
import { resolve } from 'node:path';
import { summarize } from './expedition-report.mjs';

const hash = data => createHash('sha256').update(data).digest('hex');
const json = value => JSON.stringify(value) + '\n';
const load = path => JSON.parse(readFileSync(path,'utf8'));
const source = [
  'simulation/ExpeditionPolicy', 'simulation/ExpeditionRunner','run/dTuning',
  'run/operation','run/save','run/saveLog','run/campaign',
].map(path => "export * from './src/" + path + "';").join('\n');
const readBundle = async code => import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

async function worker() {
  const {code,config,bank,lean,flight,supply,edition,arm,kit,experiments,noBuy} = workerData;
  const api = await readBundle(code);
  Object.assign(api.dTuning,config);
  parentPort.on('message', job => {
    const {seed,id,plan,verify,checkpoint,n,trace,capture} = job;
    const decisions = {...plan,edition,arm,experiments,noBuy};
    const snapshots = {};
    try {
      let fixture;
      if (checkpoint) {
        const group = bank[plan.build]?.[checkpoint.depth];
        if (!group?.length) throw Error('고정 진입 덱 없음');
        const {snapshot,donor} = group[(n-1)%group.length];
        fixture = {...checkpoint,snapshot,donor,edition,arm,kit,experiments};
      }
      const {record,run} = supply ? api.simulateLoadout(seed,decisions,supply,verify)
        : (flight ? api.flightFirst : lean ? api.supplyDiagnostic : api.simulate)(seed,decisions,fixture,verify,r=>{
          if (capture) snapshots[r.depth] = api.inventory(r);
        });
      if (run.version!==edition || (run.sampler??'V'+run.version)!==(arm??'V26'))
        throw Error('실제 실험군이 요청과 다릅니다');
      parentPort.postMessage({record:{id,n,...record,verify,donor:fixture?.donor},snapshots,
        trace:trace ? {seed,plan:decisions,config,fixture,supply,save:JSON.parse(api.serializeRun(run))}:undefined});
    } catch (error) {
      parentPort.postMessage({record:{id,n,seed,status:error.kind ?? 'engine',error:String(error.message),fights:[]}});
    }
  });
}
const optionNames = ['out','count','start','prefix','route','build','policy','budget','workers','config','replay','bank',
  'depth','zone','capacity','hp','compare','capture','seed','supply','edition','arm','kit','price'];
const flags = ['matrix','fixtures','trace','summarize','lean','flight','help','no-flash','overcharge','corrosion','no-buy'];
function positive(value, name) {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n<1) throw Error('양의 정수 필요 ' + name);
  return n;
}
function conditions(o, api, edition) {
  const shared = {budget:positive(o.budget ?? api.BUDGET,'budget'),route:o.route ?? 'mixed',
    policy:o.policy ?? 'search',build:o.build ?? 'mixed'};
  const builds = edition===26 ? ['mixed','direct','wound','blast','shock','standard'] : api.styles;
  if (!Object.hasOwn(api.routes,shared.route) || !builds.includes(shared.build) ||
      !['simple','search'].includes(shared.policy)) throw Error('경로·빌드·정책 오류');
  const entry = (changes,checkpoint) => {
    const plan = {...shared,...changes};
    const id = [plan.route,plan.build,plan.policy, ...Object.values(checkpoint ?? {}).filter(Boolean)].join('-');
    return {id,plan,checkpoint};
  };
  if (o.matrix || o.capture) {
    if (o.capture) return ['mixed','blast','direct','standard'].map(build=>entry({build}));
    if (shared.route !== 'mixed' || shared.build !== 'mixed' || shared.policy !== 'search') throw Error('표준 행렬 조합 오류');
    return [...Object.keys(api.routes).map(route=>entry({route})),
      ...builds.filter(b=>b!=='mixed').map(build=>entry({build})),entry({policy:'simple'})];
  }
  const profiles = [3,4,5,6];
  const zones = ['cold','hot','toxic','fog'];
  if (o.fixtures) {
    const tests = [8,16,17,19,20,21].map(depth=>entry({},{depth}));
    tests.push(...profiles.map(capacity=>entry({},{depth:11,capacity})));
    for (const build of ['direct','blast']) for (const hp of [3,5]) tests.push(entry({build},{depth:15,capacity:4,hp}));
    for (const zone of zones) for (const capacity of profiles)
      tests.push(entry({},{depth:18,capacity,zone,hp:5}));
    tests.push(entry({},{depth:18,capacity:3,zone:'toxic',hp:3}));
    return tests;
  }
  if (o.depth) {
    const depth = positive(o.depth,'depth');
    const {zone} = o;
    const capacity = o.capacity && positive(o.capacity,'capacity');
    const hp = o.hp && positive(o.hp,'hp');
    if ((zone && (!zones.includes(zone) || depth<16 || depth>18)) || (capacity && !profiles.includes(capacity))
      || hp > 5 || depth>21) throw Error('고정 진입 조건 오류');
    return [entry({},{depth,capacity,zone,hp})];
  }
  return [entry({})];
}
function configure(name,api) {
  if (!name || name === 'default') return {...api.dTuning};
  if (name === 'baseline') return {...api.dBaseline};
  const custom = JSON.parse(name);
  if (!custom || typeof custom!=='object' || Array.isArray(custom)) throw Error('비교 변수 객체가 필요합니다');
  for (const [k,v] of Object.entries(custom)) if (!Object.hasOwn(api.dBaseline,k) || typeof v !== typeof api.dBaseline[k] ||
    (typeof v === 'number' && (!Number.isFinite(v) || v<=0))) throw Error('비교 변수 오류 ' + k);
  return {...api.dBaseline,...custom};
}
async function main() {
  const {values:o} = parseArgs({options:Object.fromEntries([...optionNames.map(k=>[k,{type:'string'}]),...flags.map(k=>[k,{type:'boolean'}])])});
  if (o.help) {
    console.log([
      '원정 D 실전 시뮬레이션',
      '  --matrix | --fixtures | --depth 번호 [--capacity 3..6] [--zone toxic] [--hp 3]',
      '  --route safe|danger|mixed|both|manual --build mixed|direct|wound|blast|shock|standard 등',
      '  --arm V27|A32|C32 (기본 C32, 기존 26판 진단은 --edition 26)',
      '  --policy search|simple --budget 10 --workers 3 --config baseline|default|JSON',
      '  --edition 26|27|28 (선제 진단 전용 --flight는 26판)',
      '  --price 1|2|3 --no-flash --no-buy --overcharge --corrosion',
      '  --depth 번호 --kit plain|chamber|stop|lure|flash|sticky|pressure|frag|decoy|overcharge|corrosion',
      '  --supply original|lean|limit|neutral|adaptive|store|light|switch (직접·혼합 자연 진행)',
      '  --prefix D-cal- --start 1 --count 100 | --seed 개별시드',
      '  --out 경로 [--compare 기준선경로] [--trace] [--summarize] | --replay 재생파일',
      '세부 판정 및 진단 명령은 simulation/expedition/README.md를 참조하세요.',
    ].join('\n'));
    return;
  }
  if ([o.matrix,o.fixtures,o.depth,o.capture].filter(Boolean).length>1) throw Error('한 종류의 실험만 지정하세요');
  if (!o.depth && (o.hp || o.zone || o.capacity)) throw Error('고정 진입 교전을 지정하세요');
  const out = o.out ?? 'simulation/expedition.local';
  if (o.summarize) return summarize(out,o.compare);
  if (o.lean && (o.depth || o.matrix || o.fixtures || o.capture || !['direct','shock'].includes(o.build)))
    throw Error('조달 진단은 direct, shock 단일 자연진행에서만 가능합니다');
  if (o.flight && (o.depth!=='8' || o.matrix || o.fixtures || o.capture || o.lean)) throw Error('비상체 선제 조준은 08 고정 진입 전용입니다');
  if (o.supply !== undefined && (o.lean || o.flight || o.depth || o.matrix || o.fixtures || o.capture ||
      !['mixed','direct'].includes(o.build ?? 'mixed'))) throw Error('조달 비교는 direct, mixed 단일 자연 진행 전용입니다');
  const extra = o.supply !== undefined ? 'ExpeditionLoadout' : o.flight ? 'ExpeditionOpener' : o.lean ? 'ExpeditionSupply' : '';
  const contents = source + (extra ? "\nexport * from './src/simulation/" + extra + "';" : '');
  const bundle = await build({stdin:{contents,resolveDir:process.cwd(),loader:'ts'},bundle:true,
    write:false,platform:'node',format:'esm',metafile:true});
  const code = bundle.outputFiles[0].text;
  const api = await readBundle(code);
  if (o.supply !== undefined && !api.supplyModes.includes(o.supply)) throw Error('조달 정책 오류');
  if (o.replay) {
    const {config,save,fixture,seed} = load(o.replay);
    if ((o.edition !== undefined && Number(o.edition)!==save.version) ||
        (o.arm !== undefined && o.arm!==(save.sampler ?? 'V'+save.version)))
      throw Error('원장의 판본·실험군과 요청이 다릅니다');
    Object.assign(api.dTuning,config);
    const raw = JSON.stringify(save);
    let run;
    if (fixture) {
      const entry = api.atCheckpoint(seed,{...fixture,edition:save.version});
      const id = api.currentEncounter(entry).id;
      const active = api.enterEncounter(entry,id,0,entry.revision);
      run = api.finishFight(active,id,api.parseRun(raw).log.at(-1).volleys,active.revision);
    } else run = api.readRun({getItem:()=>raw},true,'deck',save.version);
    if (!run || api.serializeRun(run) !== raw) throw Error('원장 재생 불일치');
    console.log('재생 일치',run.seed,run.depth+'교전',run.phase==='death'?'패배':'승리','체력',run.hp);
    return;
  }
  const start = positive(o.start ?? 1,'start');
  const edition = Number(o.edition ?? (o.flight ? 26 : o.arm==='V27' ? 27 : 28));
  const arm = o.arm ?? (edition===27 ? 'V27' : edition===28 ? 'C32' : undefined);
  const kit = o.kit;
  const noBuy = o['no-buy'];
  if (![26,27,28].includes(edition) || (o.flight && edition!==26) ||
      (edition===26 ? arm!==undefined : edition===27 ? arm!=='V27' : !['A32','C32'].includes(arm)))
    throw Error('판본·실험군 오류 또는 26판 전용 진단입니다');
  if (kit && (!o.depth || !api.kits.includes(kit))) throw Error('고정 진입 교전과 올바른 장비 조건을 지정하세요');
  if (o.price && !['1','2','3'].includes(o.price)) throw Error('투척 가격 범위 오류');
  if (edition===26 && (o.price || kit || noBuy || o['no-flash'] || o.overcharge || o.corrosion))
    throw Error('신규 전술 실험은 27판부터 가능합니다');
  if (kit && (o.price || noBuy || o['no-flash'] || o.overcharge || o.corrosion))
    throw Error('고정 장비 실험에서는 단일 조건만 변경합니다');
  const options = {
    ...(o.price && {price:Number(o.price)}),
    ...(o['no-flash'] && {startingFlash:false}),
    ...((o.overcharge || kit==='overcharge') && {overcharge:true}),
    ...((o.corrosion || kit==='corrosion') && {corrosion:true}),
  };
  const experiments = Object.keys(options).length ? options : undefined;
  const count = positive(o.count ?? 1,'count');
  const prefix = o.prefix ?? 'D-cal-';
  if (o.seed && count!==1) throw Error('단일 시드는 1회만 지정 가능');
  const config = configure(o.config,api);
  const list = conditions(o,api,edition);
  const bank = list.some(c=>c.checkpoint) ? load(o.bank ?? 'simulation/expedition/decks.json') : {};
  const version = edition===26 ? api.POLICY : api.CURRENT_POLICY;
  const descriptor = {version,edition,arm,kit,experiments,noBuy,config, prefix, seed:o.seed, start, count, routes:api.routes,
    hash:hash(code), supply:o.supply, supplyVersion:api.SUPPLY_VERSION, lean:o.lean, flight:o.flight, bank:hash(json(bank)), list,trace:o.trace,capture:o.capture};
  mkdirSync(out,{recursive:true});
  const meta = resolve(out,'experiment.json');
  const path = resolve(out,'runs.ndjson');
  if (existsSync(meta) && json(load(meta).descriptor)!==json(descriptor)) throw Error('다른 실험이 있습니다. 새 --out을 지정하세요');
  if (!existsSync(meta)) writeFileSync(meta,json({descriptor,base:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
    files:Object.keys(bundle.metafile.inputs).filter(k=>k.startsWith('src/')).sort()}));
  const done = new Set();
  if (existsSync(path)) {
    const raw = readFileSync(path,'utf8');
    const complete = raw.slice(0,raw.lastIndexOf('\n')+1);
    for (const line of complete.split('\n').filter(Boolean)) {
      const {id,n}=JSON.parse(line);
      done.add(id + ':' + n);
    }
    if (complete!==raw) writeFileSync(path,complete);
  }
  const jobs = [];
  for (let n=start;n<start+count;n++) for (const c of list) if (!done.has(c.id+':'+n)) {
    jobs.push({...c,n,seed:o.seed ?? prefix+n,verify:n===start || !!o.trace,trace:o.trace,capture:o.capture});
  }
  const total = jobs.length;
  let finished = 0;
  let errors = 0;
  const captured = Object.fromEntries(list.map(c=>[c.plan.build,{}]));
  if (o.capture && done.size) throw Error('덱 추출은 빈 경로에서 실행하세요');
  console.log('실험',out,version,'시작',total,'이미 완료',done.size);
  const launch = () => new Promise((accept,reject)=>{
    const child = new Worker(new URL(import.meta.url),{workerData:{code,config,bank,supply:o.supply,lean:o.lean,flight:o.flight,
      edition,arm,kit,experiments,noBuy}});
    child.on('error',reject);
    function assign() {
      const job = jobs.shift();
      if (job) child.postMessage(job);
      else child.terminate().then(accept,reject);
    }
    child.on('message',({record,snapshots,trace})=>{
      if (record.error) {
        ++errors;
        if (errors<=4) console.error(record.id,record.n,record.error);
      }
      if (trace) writeFileSync(resolve(out,record.id+'-'+record.n+'.json'), json(trace));
      if (o.capture) {
        const build = list.find(c=>c.id===record.id).plan.build;
        const data = captured[build];
        for (const [depth,snapshot] of Object.entries(snapshots ?? {})) {
          if (![8,11,15,16,17,18,19,20,21].includes(+depth)) continue;
          if (build!=='mixed' && !['15','18'].includes(depth)) continue;
          (data[depth] ??= []).push({donor:record.seed,snapshot});
        }
      }
      appendFileSync(path,json(record));
      if (++finished%100===0) console.log('완료',finished,'/',total);
      assign();
    });
    assign();
  });
  await Promise.all(Array.from({length:Math.min(total,positive(o.workers ?? 3,'workers'))},launch));
  if (o.capture) {
    for (const sections of Object.values(captured)) for (const group of Object.values(sections))
      group.sort((a,b)=>a.donor.localeCompare(b.donor,'en',{numeric:true}));
    writeFileSync(o.capture,json(captured));
  }
  summarize(out,o.compare);
  if (errors) process.exitCode=1;
}
if (isMainThread) await main();
else await worker();
