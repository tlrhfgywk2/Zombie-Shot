/* global document */
// 실제 시드에서 생성한 합법적인 원장만 이어한다. 전투 중 조작은 버튼·키·터치 입력을 거친다.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createServer } from 'vite';
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const out = process.env.COMBAT_VALIDATION_DIR ?? 'simulation/expedition.local/screens';
await mkdir(out,{recursive:true});
const server = await createServer({server:{host:'127.0.0.1',port:0,hmr:false,watch:null}});
await server.listen();
const base = 'http://127.0.0.1:'+server.httpServer.address().port+'/Zombie-Shot/';
const load = name=>server.ssrLoadModule('/src/'+name+'.ts');
const { simulate } = await load('simulation/ExpeditionRunner');
const { currentEncounter, finishFight, acknowledgeResults } = await load('run/campaign');
const { storageKeys } = await load('run/save');
const { serializeRun } = await load('run/saveLog');
const { BUDGET } = await load('simulation/ExpeditionPolicy');
const { run, record } = sample();
function sample(){
  const battles=[];
  const result=simulate('D-cal-7',{build:'mixed',policy:'search',budget:BUDGET,route:'danger'},undefined,true,r=>battles.push(r));
  assert.equal(result.run.phase,'victory');
  return {run:battles,record:result.run.log.filter(a=>a.type==='fight')};
}
const key=storageKeys('deck').save;
function settlement(depth){
  const r=run[depth-1];
  const state=finishFight(r,currentEncounter(r).id,record[depth-1].volleys,r.revision);
  assert.equal(state.phase,'results');
  return state;
}
const evidence=[];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
async function check(width,height){
  const touch=width===390;
  const page=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
  const errors=[];
  page.setDefaultTimeout(90000);
  page.on('pageerror',e=>errors.push(e.message));
  const loc=selector=>page.locator(selector).first();
  async function click(selector){
    if (touch) await loc(selector).tap();
    else await loc(selector).click();
  }
  const text=()=>loc('body').innerText();
  const stored=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  // 앞선 저장을 새 게임에 한 번 더 로드하지 않도록 같은 출처의 빈 문서에서 교체한다.
  await page.route(base+'restore',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>복원</title>'}));
  const resume=async (state,radio=false)=>{
    await page.goto(base+'restore');
    if (radio) {
      // 소프트웨어 렌더러에서 짧은 무전 구간이 통째로 건너뛰어지는 일을 방지한다.
      await page.clock.install({time:new Date('2026-01-01T00:00:00Z')});
      await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'));
    }
    await page.evaluate(([key,data])=>localStorage.setItem(key,data),[key,serializeRun(state)]);
    await page.goto(base+'?check='+state.depth+'-'+state.revision+'#continue');
    await loc('main[data-run-phase]:not([data-run-phase=title])').waitFor();
    assert.equal((await stored()).depth,state.depth);
  };
  const capture=async (label,afterReveal=false)=>{
    await page.mouse.move(1,1);
    await page.waitForTimeout(450);
    const body=await text();
    if (!afterReveal) assert.doesNotMatch(body,/심연|신경핵|21교전|전투 21|\d층|돌연변이/);
    assert.doesNotMatch(body,/undefined|NaN|시뮬레이션|연습 · 기록 제외/);
    assert.match(body,/BUILD /);
    const overflow=await page.evaluate(()=>[...document.querySelectorAll('main,.operation-status,.run-panel,.offer-card,[data-slot],[data-copy],.target-card,.grid-forecast')].filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+3).map(e=>[e.className,e.scrollWidth,e.clientWidth]));
    await page.screenshot({path:out+'/'+width+'-'+label+'.png'});
    console.log(width,label,JSON.stringify(overflow));
    evidence.push({width,height,touch,label,overflow});
    assert.deepEqual(errors,[]);
    assert.deepEqual(overflow,[]);
  };
  try{
    await page.goto(base);
    await click('[data-new]');
    await loc('#operation-seed').fill('심부-입력');
    await click('[data-confirm-new]');
    await loc('[data-enter]').waitFor();
    await capture('start');
    await click('[data-enter]');
    await click('button[data-kind=flash]');
    assert.equal(await loc('[data-fire]').isDisabled(),true);
    if (touch) await click('button[data-cancel]');
    else await page.keyboard.press('Escape');
    assert.equal((await stored()).throwables[0].kind,'flash');
    assert.equal((await stored()).inFlight,undefined);
    if (touch) await click('button[data-view=load]');
    await loc('[data-copy]').waitFor();
    if (!touch) await page.keyboard.press('2');
    await click('[data-copy][data-round=standard]');
    if (!touch) await page.keyboard.press('r');
    else await click('[data-fire]');
    await page.waitForFunction(()=>document.querySelector('[data-turns]')?.textContent==='1' && document.querySelector('.run-content')?.dataset.phase==='planning');
    const one=await stored();
    assert.deepEqual(one.inFlight[0].cells,[touch?0:1]);
    await page.reload();
    await click('[data-continue]');
    await loc('.target-card').waitFor();
    assert.match(await loc('.target-card').innerText(),/거리 6칸/);
    assert.deepEqual((await stored()).inFlight,one.inFlight);
    await capture('restore');
    for(const d of [8,15,18]){
      const state=settlement(d);
      await resume(state);
      await loc('[data-results]').waitFor();
      await capture(d+'-payout');
      await click('[data-results]');
      await loc('[data-mod-skip]').waitFor();
      if (d===15) assert.match(await text(),/무음 관측소.*지대/);
      await capture(d+'-mod');
      await click('[data-mod-skip]');
      if(d===15) {
        await loc('[data-enter]').waitFor();
        assert.equal((await stored()).depth,16);
      } else {
        await loc('[data-reroll]').waitFor();
        assert.equal((await stored()).credits,state.credits);
        await capture(d+'-shop');
        if (d===18) {
          assert.match(await text(),/마지막 상점/);
          await click('[data-offer]:not(:disabled)');
          await page.waitForFunction(([k,c])=>JSON.parse(localStorage.getItem(k)).credits<c,[key,state.credits]);
          await click('[data-advance]');
          await loc('[data-enter]').waitFor();
          assert.equal((await stored()).depth,19);
          await capture('19-gate');
        }
      }
    }
    await resume(acknowledgeResults(settlement(17),run[16].revision+1));
    await click('[data-advance]');
    await loc('[data-reroll]').waitFor();
    assert.match(await text(),/마지막 상점 1회/);
    await capture('17-shop');
    await resume(run[19]);
    if (touch) await click('button[data-view=load]');
    await loc('[data-copy]').waitFor();
    await capture('20-hearts');
    await resume(settlement(20),true);
    await loc('[data-skip]').waitFor();
    await page.clock.fastForward(4500);
    assert.match(await loc('.conclusion p').textContent(),/작전 목표 달성/);
    await capture('20-radio');
    await page.clock.fastForward(9100);
    await page.clock.resume();
    await loc('[data-enter]').waitFor();
    assert.equal((await stored()).depth,21);
    assert.doesNotMatch(await text(),/신경핵/);
    await capture('21-reveal',true);
    await click('[data-enter]');
    await loc('.target-card').waitFor();
    assert.equal(await page.locator('[data-target=core]').count(),0);
    await capture('21-gated',true);
  } catch (e) {
    console.error((await text()).slice(0,700),errors);
    await page.screenshot({path:out+'/'+width+'-error.png'});
    throw e;
  } finally { await page.close(); }
}
try {
  for (const [w,h] of [[1440,900],[390,844]]) if (!process.env.CHECK_WIDTH || w===Number(process.env.CHECK_WIDTH)) await check(w,h);
  await writeFile(out+'/checks.json',JSON.stringify(evidence,null,2));
} finally { await browser.close(); await server.close(); }
