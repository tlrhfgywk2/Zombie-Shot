// 개발 진단 전용. 자연 장착된 회송 그립만 그 턴의 대조 선택에서 해제한다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { engine, hash, json, root, save, settings } from './engine.mjs';

const { api, code, config } = await engine();
const manifest = JSON.parse(readFileSync(root+'/manifest.json','utf8'));
const seeds = manifest.seeds.dev.slice(0,25);
const arms = ['A32','C32'];
const build = 'chamber';
assert.deepEqual(seeds,Array.from({length:25},(_,i)=>'D-chamber-'+(i+1)));
assert.deepEqual(manifest.settings,settings);
assert.equal(api.CURRENT_POLICY,'d-3');
assert.equal(config.A32.rules,config.C32.rules);

function tally() {
  return { turns:0,options:0,neither:0,same:0,added:0,dropped:0,sameTypeNewId:0,newType:0,
    equipped:0,without:0,carried:0,controlCarried:0,claims:0,delivered:0,alsoRetained:0 };
}
function merge(target,from) {
  for (const k of Object.keys(target)) target[k]+=from[k];
}
function compare(before,after) {
  if (!before) return after ? 'added':'neither';
  if (!after) return 'dropped';
  if (before.id===after.id) return 'same';
  return before.round===after.round ? 'sameTypeNewId':'newType';
}
function choice(s,kit,plan) {
  const evaluated = [];
  const input = api.decideVolley(s,kit,plan,(v,score)=>evaluated.push({v,score}));
  const reserve = s.deck.hand.find(c=>c.id===input.reserveId)??null;
  assert.equal(input.reserveId,reserve?.id);
  const options = evaluated.filter(({v})=>v.reserveId!==undefined);
  return {input,reserve,options:options.length,evaluated};
}
const didCarry = (end,pick) => !!pick.reserve && end.phase==='planning' && end.deck.chamber?.id===pick.reserve.id;
const kept = (end,id) => end.phase==='planning' && end.deck.hand.slice(0,end.deck.retained).some(c=>c.id===id);

function analyze(start,action,fight,plan,examples) {
  const gear = api.combatLoadout(start);
  assert.equal(gear.grip,'returnGrip');
  assert.ok(start.perks.includes('chamber'));
  const control = {...gear};
  delete control.grip;
  const stats = tally();
  const decisions = [];
  function observe(s,input,frames) {
    if (input.throwAim || input.swapId!==undefined) return;
    const original = hash(s);
    const on = choice(s,gear,plan);
    const off = choice(s,control,plan);
    assert.deepEqual(on.input,input,'자연 작전과 선택 불일치');
    assert.deepEqual(on.evaluated.map(x=>x.v),off.evaluated.map(x=>x.v),'후보 목록 불일치');
    const result = compare(off.reserve,on.reserve);
    const actual = frames.at(-1).state;
    const target = api.selectStartingTarget(s,off.input.targetId);
    const alternate = [...api.resolveLabVolley(target,off.input.magazine,control,'v28',off.input)].at(-1)?.state;
    assert.ok(alternate,'대조 장전 거부');
    assert.equal(hash(s),original,'관측 중 시작 상태 변경');
    stats.turns++;
    stats.options+=Number(on.options>0);
    stats[result]++;
    stats.equipped+=Number(!!on.reserve);
    stats.without+=Number(!!off.reserve);
    stats.carried+=Number(didCarry(actual,on));
    stats.controlCarried+=Number(didCarry(alternate,off));
    const claim = frames.find(f=>(f.kind==='shot'||f.kind==='support')&&f.entry.returned);
    if (claim) {
      assert.equal(claim.entry.copy.id,s.deck.chamber.id);
      stats.claims++;
      if (actual.phase==='planning') {
        assert.ok(kept(actual,s.deck.chamber.id));
        stats.delivered++;
        // 같은 발사 명령으로 비교해 확인 사살 등 다른 보존 원인과 겹친 건을 구분한다.
        const same = [...api.resolveLabVolley(s,input.magazine,control,'v28',input)].at(-1).state;
        assert.equal(same.phase,'planning');
        if (kept(same,s.deck.chamber.id)) stats.alsoRetained++;
      }
    }
    decisions.push([s.turns+1,off.reserve?.id??null,on.reserve?.id??null,result]);
    if (['neither','same'].includes(result) || examples[result]) return;
    const detail = (chosen,other,end) => ({
      input:chosen.input,reserve:chosen.reserve,carried:didCarry(end,chosen),
      score:chosen.evaluated.find(({v})=>v===chosen.input).score,
      alternativeScore:chosen.evaluated.find(({v})=>hash(v)===hash(other.input)).score,
    });
    examples[result]={seed:start.seed,arm:start.sampler,depth:start.depth,turn:s.turns+1,gear,
      hand:s.deck.hand,previous:s.deck.chamber??null,hp:s.playerHp,heat:s.weaponHeat,
      targets:s.enemies.filter(e=>e.hp).map(e=>[e.id,e.hp,e.grid.tile]),
      candidates:on.evaluated.length,without:detail(off,on,alternate),equipped:detail(on,off,actual)};
  }
  const replay=api.replayFight(start,action.encounterId,action.volleys,start.revision,'v28',observe);
  assert.equal(replay?.state.playerHp,fight.out);
  assert.equal(stats.turns,fight.turns);
  assert.equal(stats.equipped,fight.metrics.returnReservations??0);
  assert.equal(stats.carried,fight.metrics.carried??0);
  assert.equal(stats.claims,fight.metrics.returned??0);
  return {depth:start.depth,stats,decisions};
}

function measure() {
  const runs=[];
  const totals={};
  const examples={};
  for(const arm of arms) {
    const plan={...settings,build,arm};
    const total=tally();
    for (const seed of seeds) {
      const starts=[];
      const {run,record}=api.simulate(seed,plan,undefined,false,r=>starts.push(r));
      assert.equal(record.edition,28);
      assert.equal(record.sampler,arm);
      assert.equal(record.pool,32);
      const actions=run.log.filter(a=>a.type==='fight');
      assert.equal(starts.length,actions.length);
      const fights=[];
      for (const [i,s] of starts.entries()) if (s.attachments.grip==='returnGrip') {
        const f=analyze(s,actions[i],record.fights[i],plan,examples);
        merge(total,f.stats);
        fights.push(f);
      }
      runs.push({seed,arm,owned:run.ownedAttachments.includes('returnGrip'),depth:run.depth,
        status:record.status,log:hash(run.log),fights});
    }
    const selected=runs.filter(r=>r.arm===arm);
    totals[arm]={runs:selected.length,owned:selected.filter(r=>r.owned).length,
      equippedRuns:selected.filter(r=>r.fights.length>0).length,
      changedRuns:selected.filter(r=>r.fights.some(f=>f.decisions.some(([,a,b])=>a!==b))).length,
      encounters:selected.flatMap(r=>r.fights).length,...total};
    console.log(arm,totals[arm]);
  }
  return {buildHash:hash(code),rules:config.A32.rules,policy:api.CURRENT_POLICY,settings,build,
    columns:['turn','withoutId','equippedId','change'],totals,examples,runs};
}
function markdown(data) {
  const totals=Object.entries(data.totals);
  const table=render=>totals.map(([arm,t])=>'| '+arm+' | '+render(t).join(' | ')+' |').join('\n');
  const sample=data.examples.added??data.examples.newType??Object.values(data.examples)[0];
  const ammo=c=>c ? api.knownAmmo[c.round].name+' #'+c.id : '없음';
  const chosen=pick=>[pick.input.targetId,pick.input.copyIds.map(id=>ammo(sample.hand.find(c=>c.id===id))).join(' → '),
    ammo(pick.reserve),pick.carried?'예':'아니요',pick.score.toFixed(2),pick.alternativeScore.toFixed(2)].join(' | ');
  const changed=t=>t.added+t.dropped+t.newType+t.sameTypeNewId;
  const both=data.runs.filter(r=>r.arm==='A32'&&r.fights.length &&
    data.runs.some(b=>b.arm==='C32'&&b.seed===r.seed&&b.fights.length)).length;
  return [
    '# 회송 그립이 약실 예약을 바꾼 턴',
    '',
    '개발 시드 D-chamber-1부터 25까지 각 군의 chamber 정책을 다시 실행했다. 전투 전에 회송 그립을 자연스럽게 장착한 경우만 비교했다. 두 군 모두 장착한 공통 시드는 '+both+'개였다. 각 작전 안에서 장착과 해제를 짝지었다.',
    '',
    '| 군 | 작전 | 구매한 작전 | 장착한 작전 | 예약이 바뀐 작전 | 장착 교전 | 비교 턴 | 예약 후보가 있던 턴 | 예약이 바뀐 턴 |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---:|',
    table(t=>[t.runs,t.owned,t.equippedRuns,t.changedRuns,t.encounters,t.turns,t.options,changed(t)]),
    '',
    '교환과 투척을 마친 매 턴의 같은 상태에서 장착·해제 두 조건으로 발사 정책을 실행했다. 표적과 장전을 다시 선택하도록 했고, 두 조건이 평가한 후보 목록과 순서가 일치하는지 확인했다. 장착 시 선택한 명령은 원래 원장과 모두 일치했다.',
    '',
    '## 예약 선택과 실제 이월',
    '',
    '다음 여섯 열은 해제 상태에서 장착 상태로 바뀔 때 예약한 실탄 ID를 비교한 상호 배타적인 턴 수다. 새 예약은 해제 시에만 예약이 없었던 경우다.',
    '',
    '| 군 | 둘 다 없음 | 같은 ID | 새 예약 | 예약 취소 | 같은 탄종 다른 ID | 다른 탄종 |',
    '|---|---:|---:|---:|---:|---:|---:|',
    table(t=>[t.neither,t.same,t.added,t.dropped,t.sameTypeNewId,t.newType]),
    '',
    '| 군 | 해제 시 예약 | 장착 시 예약 | 해제 시 이월 | 장착 시 이월 | 이전 약실 반환 판정 | 다음 손에 실제 보존 | 다른 원인과 겹친 보존 |',
    '|---|---:|---:|---:|---:|---:|---:|---:|',
    table(t=>[t.without,t.equipped,t.controlCarried,t.carried,t.claims,t.delivered,t.alsoRetained]),
    '',
    '이월은 다음 턴 약실에 실제로 남은 새 예약 실탄을 센다. 반환 판정은 이전 약실 실탄이 발사 또는 사용되어 회송이 발동한 횟수다. 다음 손이 지급되었을 때 보존된 ID만 실제 보존으로 집계했다. 같은 명령을 해제 상태에서 실행해도 해당 ID가 보존되면 중복으로 분류했다.',
    '',
    '## 재현 예시',
    '',
    sample.arm+' '+sample.seed+'의 '+sample.depth+'교전 '+sample.turn+'턴이다. '+(sample.previous?'약실에 '+ammo(sample.previous)+'이 있었다. ':'약실은 비어 있었다. ')+'손에는 '+sample.hand.map(ammo).join(', ')+'가 있었다. 정규 장전에는 새로 예약한 실탄도 포함된다.',
    '',
    '| 조건 | 표적 ID | 정규 장전 | 예약 | 이월 | 선택 점수 | 같은 조건에서 상대 명령 점수 |',
    '|---|---|---|---|---|---:|---:|',
    '| 해제 | '+chosen(sample.without)+' |',
    '| 장착 | '+chosen(sample.equipped)+' |',
    '',
    '## 해석 범위와 재현',
    '',
    '정책 '+data.policy+'는 실제 이월이 예상될 때 약실 가치를 평가하며, 회송을 장착하면 표준탄·저지탄·복제탄·후속탄을 제외한 예약에 8점을 더한다. 이 규칙을 그대로 사용했다. 선택 차이는 이 정책이 장비에 반응한 정도다. 최적 행동이나 승률 개선을 입증하지 않는다.',
    '',
    '해제 조건은 해당 턴만 판정했다. 이후 턴은 항상 원래 작전의 진행을 따른다. 시작 손패에는 앞서 회송으로 돌아온 실탄도 있을 수 있다. 같은 작전에서 여러 턴을 관측했고 두 군의 장착 시드도 달라 군 간 차이로 추첨 효과를 추정하지 않는다.',
    '',
    '저장소 루트에서 `node tools/phase1/retention.mjs`를 실행하면 원정 D 혼합 경로와 탐색 예산 10으로 50작전을 순차 재실행한다. [원자료](retention.json)에 시드별 장착 교전과 턴별 예약 ID, 유형별 첫 사례, 원장과 판정기의 해시를 남겼다.',
    '',
  ].join('\n');
}

try {
  const result=measure();
  const report=markdown(result);
  save(root+'/retention.json',json(result));
  save(root+'/retention.md',report);
} catch(error) {
  console.error('회송 검증 실패',error.message.slice(0,750),error.stack?.split('\n').find(s=>s.includes('/retention.mjs:'))?.trim());
  process.exitCode=1;
}
