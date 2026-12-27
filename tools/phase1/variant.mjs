// 개발 시드 전용 감도 분석. 별도로 읽은 메모리 내 판정기의 수치 하나만 바꾼다.
// 게임, 실험 잠금, 구매 가중치와 기본 실험의 생성 파일은 수정하지 않는다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { engine, hash, json, load, out, root, save, settings } from './engine.mjs';
const manifest=JSON.parse(readFileSync(root+'/manifest.json','utf8'));
const {code,api,config}=await engine();
const baseline=hash(code);
const profiles=['standard','retain','resonance','mixed'];
const variant={id:'dev-E21-base3',arm:'C32',split:'dev',profiles,settings,baseline,field:'texturedGrip.modifiers[0].value',from:2,to:3};
const chosen=await load(code+'\n// '+variant.id);
const item=chosen.ATTACHMENT_DEFINITIONS.texturedGrip;
assert.equal(item.modifiers[0].value,variant.from);
assert.equal(item.step,1);
item.modifiers[0].value=variant.to;
assert.equal(api.ATTACHMENT_DEFINITIONS.texturedGrip.modifiers[0].value,2);
assert.equal(chosen.resolvedAttachment('texturedGrip',{texturedGrip:2},'v28').modifiers[0].value,5);
const id=hash(variant);
const rows=[],summary={};
const measure=(win,depth,hp,fights)=>({win:Number(win),depth,hp,
  active:fights.some(f=>f.metrics['gear.texturedGrip']),
  joint:fights.some(f=>f.metrics['gear.texturedGrip']&&f.metrics['gear.standardBarrel']),
  hits:fights.reduce((sum,f)=>sum+(f.metrics.hitsTaken??0),0)});
for (const build of profiles) {
  const counts={pairs:0,gained:0,lost:0,both:0,neither:0,active:0,joint:0,before:0,after:0};
  for(const [index,seed] of manifest.seeds.dev.entries()){
    const key=['dev',index+1,build,'C32'].join('-');
    const r=JSON.parse(gunzipSync(readFileSync(out+'/runs/'+key+'.json.gz')));
    assert.equal(r.seed,seed);
    assert.equal(r.id,key);
    assert.equal(r.buildHash,baseline);
    assert.equal(config.C32.rules,r.rules);
    const before=measure(r.status==='victory',r.depth,r.hp,r.fights);
    const {run,record}=chosen.simulate(seed,{...settings,build,arm:'C32'},undefined,index===0);
    assert.equal(record.edition,28);
    assert.equal(record.arm,'C32');
    assert.equal(record.pool,32);
    assert.ok(['victory','death'].includes(record.status));
    const after=measure(record.status==='victory',run.depth,run.hp,record.fights);
    if(!before.active) assert.deepEqual(after,before);
    counts.pairs++;
    counts.before+=before.win;
    counts.after+=after.win;
    counts.active+=Number(before.active);
    counts.joint+=Number(before.joint);
    counts[before.win?(after.win?'both':'lost'):(after.win?'gained':'neither')]++;
    rows.push({key,seed,build,id,before,after});
  }
  assert.equal(counts.pairs,100);
  summary[build]=counts;
  console.log(build,counts);
}
assert.equal(new Set(rows.map(r=>r.key)).size,400);
save(root+'/variant.jsonl.gz',gzipSync(rows.map(json).join('')));
save(root+'/variant.json',JSON.stringify({variant,id,summary},null,2)+'\n');
