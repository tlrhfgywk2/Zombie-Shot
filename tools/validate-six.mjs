/* global document, location, window, MutationObserver */
import { createServer } from 'vite';
import assert from 'node:assert/strict';
const server = await createServer({ server: {host:'127.0.0.1', port:0, hmr:false, watch:null} });
const load = path => server.ssrLoadModule('/src/' + path + '.ts');
const { sixFixture } = await load('run/debug/sixFixture');
const { bossVolley } = await load('simulation/BossPolicy');
const { enterEncounter, currentEncounter, commitVolley, replayFight } = await load('run/campaign');

function trace(depth, seed, build='wound', capacity=4, dual=false) {
  const query = '?runDebug=1&encounter='+depth+'&capacity='+capacity+'&build='+build+'&seed='+seed;
  let run = sixFixture(depth, seed, build, capacity);
  const { id } = currentEncounter(run);
  run = enterEncounter(run,id,0,0);
  const frames=[];
  while (run.phase==='combat') {
    const s = replayFight(run,id,run.inFlight ?? [],run.revision).state;
    const input = bossVolley(s, depth===20 ? 'interrupt' : depth===21 ? 'order':'adaptive');
    if (dual && s.turns<7) {
      const arm = s.turns===2 ? 'hammer' : s.turns===4 ? 'claw' : undefined;
      input.targetId=arm ?? 'body';
      let n=1;
      if(arm){
        const threshold=arm==='hammer'?90:65;
        for (;n<input.magazine.length;n++) {
          const volley={...input,copyIds:input.copyIds.slice(0,n),magazine:input.magazine.slice(0,n)};
          const after = replayFight(run,id,[...run.inFlight ?? [],volley],run.revision).state;
          if(after.boss.interrupted[arm]>=threshold)break;
        }
      }
      input.magazine.length=input.copyIds.length=n;
    }
    frames.push({query,run,input,s});
    const next=commitVolley(run,id,input,run.revision);
    assert.notEqual(next,run);
    run=next;
  }
  return {frames,end:run};
}
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.env.COMBAT_VALIDATION_DIR || 'docs/validation/six/screens';
await mkdir(dir,{recursive:true});
await server.listen();
const base = 'http://127.0.0.1:'+server.httpServer.address().port+'/Zombie-Shot/';
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
const both=trace(20,'shot-0','direct',4,true).frames[7];
const warden=trace(20,'shot-2','wound',3).frames.at(-1);
const origin=trace(21,'shot-3','direct').frames;
const opening=trace(21,'shot-0','wound',6).frames[0];
const shock=trace(21,'shot-32','shock',6).frames[0];
const abyss=trace(22,'shot-0','shock').frames;
const finish=trace(22,'shot-1','wound',5).frames.at(-1);
const tail=trace(22,'shot-0','blast').frames.at(-1);
const errors = [];
async function validate(width,height) {
  const touch=width<500;
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch});
  page.setDefaultTimeout(30000);
  page.on('pageerror',e=>errors.push(e.stack));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const loc = s=>page.locator(s);
  const press=async selector=>touch ? loc(selector).tap():loc(selector).click();
  const save=()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('six.practice.'+location.search)));
  const screen=async name=>{
    await page.mouse.move(1,1);
    await page.waitForTimeout(560);
    const problems=await page.evaluate(()=>[...document.querySelectorAll('.target-card,[data-slot],.grid-forecast,.slot-value,.lab-slots,.lab-field')].filter(e=>e.scrollWidth>e.clientWidth+3 && e.clientWidth).map(e=>[e.className,e.innerText,e.scrollWidth,e.clientWidth]));
    assert.deepEqual(problems,[]);
    await page.screenshot({path:dir+'/'+width+'-'+name+'.png'});
    console.log(width,name,await loc('.grid-forecast').first().textContent({timeout:50}).catch(()=>''));
  };
  const confirm=async frame=>{
    await loc('[data-slot]').first().waitFor();
    assert.equal(await loc('[data-slot]').count(),frame.s.boss.capacity);
    assert.match(await loc('.grid-forecast').innerText(),new RegExp(frame.s.boss.turn+'턴'));
    if(frame.run.depth<22)assert.doesNotMatch(await loc('body').innerText(),/심연|21\/22|2\/3층/);
  };
  const open=async(frame,load=true)=>{
    await page.evaluate(({query,run})=>sessionStorage.setItem('six.practice.'+query,JSON.stringify(run)),{query:frame.query,run:frame.run});
    await page.goto(base+frame.query);
    await confirm(frame);
    if(load)await page.evaluate(input=>{
      document.querySelector('[data-target="'+input.targetId+'"]').click();
      for(const id of input.copyIds) document.querySelector('[data-copy="'+id+'"]').click();
      if(input.dischargeIndex!==undefined) document.querySelector('[data-discharge="'+input.dischargeIndex+'"]').click();
    },frame.input);
    await page.evaluate(()=>document.querySelector('.campaign').scrollTop=0);
  };
  async function drag(from,to){
    const center=async index=>{
      const box=await loc('[data-slot="'+index+'"]').boundingBox();
      return {x:box.x+box.width/2,y:box.y+box.height/2};
    };
    const before=await loc('[data-slot]').evaluateAll(els=>els.map(e=>e.dataset.roundId));
    const [a,b]=await Promise.all([center(from),center(to)]);
    if (touch) {
      const dev=await page.context().newCDPSession(page);
      for (const [type,touchPoints] of [['touchStart',[a]],['touchMove',[b]],['touchEnd',[]]]) await dev.send('Input.dispatchTouchEvent',{type,touchPoints});
      await dev.detach();
    } else {
      await page.mouse.move(a.x,a.y);
      await page.mouse.down();
      await page.mouse.move(b.x,b.y,{steps:5});
      await page.mouse.up();
    }
    const after=await loc('[data-slot]').evaluateAll(els=>els.map(e=>e.dataset.roundId));
    assert.equal(after[from],before[to]);
    assert.equal(after[to],before[from]);
  }
  try {
    await page.goto(base+'?runDebug=1&encounter=19');
    await loc('[data-enter]').waitFor();
    const storage=await page.evaluate(()=>JSON.stringify(localStorage));
    await screen('zone');
    await press('[data-enter]');
    await loc('[data-copy]').first().waitFor();
    await screen('colossus');
    await open(both,false);
    await screen('warden');
    const arena = await loc('.lab-scene canvas').boundingBox();
    for (const [id,x,y] of [['hammer',.65,.385], ['claw',.36,.464]]) {
      const px=arena.x+arena.width*x, py=arena.y+arena.height*y;
      if(touch)await page.touchscreen.tap(px,py);
      else await page.mouse.click(px,py);
      assert.equal(await loc('[data-target="'+id+'"]').getAttribute('aria-pressed'),'true');
    }
    await press('[data-target="hammer"]');
    if(touch)await loc('[data-copy]').first().tap(); else await loc('[data-copy]').first().click();
    assert.equal(await loc('[data-target="hammer"]').getAttribute('aria-pressed'),'true');
    await drag(0,2);
    await screen('partial');
    if(!touch) {
      await page.keyboard.press('3');
      assert.equal(await loc('[data-slot="2"]').getAttribute('data-round-id'),'');
    }
    await open(warden);
    assert.ok(await loc('[data-unfired]').count()>0);
    await screen('warden-final');
    await press('[data-fire]');
    // 짧은 수문 연출은 자연 종료시킨다. 아래 무전과 결말에서 두 건너뛰기 경로를 검사한다.
    await loc('[data-results]').waitFor();
    await press('[data-results]');
    await loc('[data-enter]').waitFor();
    assert.equal((await save()).depth,21);
    await open(opening);
    assert.equal(await loc('[data-beat]').count(),2);
    const wound = loc('[data-target="hearts"] [data-ammo-stat="wound"]');
    assert.match(await wound.innerText(),/상처 0 → 4/);
    await screen('origin-six');
    await press('[data-fire]');
    await page.waitForFunction(()=>document.querySelector('.grid-forecast')?.innerText.startsWith('2턴'));
    await page.reload();
    await loc('[data-copy]').first().waitFor();
    assert.equal(await loc('[data-slot]').count(),4);
    assert.equal((await save()).inFlight.length,1);
    assert.match(await wound.innerText(),/상처 4$/);
    await press('[data-copy="2"]'); // 속사 분열탄 단독, 취약한 표적의 상처 4로 네 번 타격
    assert.match(await wound.innerText(),/상처 4 → 1/);
    const slot = loc('[data-slot="0"]');
    const details = await slot.evaluate(el => el.querySelector('template').innerHTML);
    assert.match(details,/1타 5 · 2타 5 · 3타 5 · 4타 5/);
    assert.match(details,/다단 타격 · 상처 −1/);
    await screen('wound-preview');
    await page.evaluate(()=>{
      const card = document.querySelector('.lab-targets');
      window.wounds = [];
      new MutationObserver(()=>window.wounds.push(card.innerText)).observe(card,{childList:true});
    });
    await press('[data-fire]');
    await page.waitForFunction(()=>document.querySelector('.grid-forecast')?.innerText.startsWith('3턴'));
    assert.ok(await page.evaluate(()=>window.wounds.some(text=>text.includes('상처 3'))));
    assert.match(await wound.innerText(),/상처 1$/);
    await screen('wound-next');
    await open(shock, false);
    for (const [id, grant] of [[0,'+2×3'], [1,'+7'], [3,'+2×2'], [4,'+7']]) {
      assert.equal(await loc('[data-copy="'+id+'"] [data-ammo-stat="shock"] b').innerText(), grant);
    }
    await press('[data-copy="1"]');
    await press('[data-copy="0"]');
    assert.match(await loc('.volley-effects').textContent(), /충격 잔량 13 → 다음 턴 17/);
    const pulse = await loc('[data-slot="1"] template').evaluate(el => el.innerHTML);
    assert.match(pulse, /충격 \+2×3 · 턴당 충격 \+3/);
    await screen('shock-charge');
    await press('[data-fire]');
    await page.waitForFunction(()=>document.querySelector('.grid-forecast')?.innerText.startsWith('2턴'));
    assert.equal(await loc('[data-weapon-charge]').innerText(), '17 (+4/턴)');
    await screen('shock-next');
    await open(origin[3]);
    await screen('reverse');
    await open(origin[7]);
    await screen('contract');
    await press('[data-fire]');
    await loc('[data-skip]').waitFor();
    assert.equal((await save()).phase,'results');
    await page.reload();
    await loc('[data-skip]').waitFor();
    await page.waitForTimeout(1800);
    await screen('radio');
    if(touch) {
      await page.waitForFunction(()=>document.querySelector('.conclusion p')?.textContent.includes('위치 전체'));
      await page.waitForTimeout(1100);
      await screen('reveal');
    } else await page.keyboard.press('Escape');
    await loc('[data-enter]').waitFor();
    assert.equal((await save()).depth,22);
    await page.reload();
    await loc('[data-enter]').waitFor();
    await press('[data-enter]');
    await loc('[data-copy]').first().waitFor();
    await screen('abyss');
    await open(abyss[1]);
    await screen('adjacent');
    await open(abyss[5]);
    await screen('scream');
    await open(tail);
    assert.ok(await loc('[data-unfired]').count()>0);
    await screen('tail');
    await open(finish);
    await screen('core');
    await press('[data-fire]');
    await loc('[data-skip]').waitFor();
    const won=await save();
    assert.equal(won.phase,'victory');
    assert.equal(won.log.at(-1).result.finish.method,'delayed');
    await press('[data-skip]');
    await loc('.outcome').waitFor();
    await page.reload();
    await loc('.outcome').waitFor();
    assert.match(await loc('.outcome').innerText(),/작전 성공/);
    assert.equal((await save()).revision,won.revision);
    assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),storage);
    await screen('victory');
  } catch(e) {
    console.log('검증 실패',width,errors,(await loc('body').innerText()).slice(0,500));
    await page.screenshot({path:dir+'/error.png'});
    throw e;
  } finally {await page.close();}
}
try {
  for(const [w,h] of [[1440,900],[390,844]]) await validate(w,h);
  assert.deepEqual(errors,[]);
  console.log('양쪽 화면 통과');
} finally {await browser.close(); await server.close();}
