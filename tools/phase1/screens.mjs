/* global document */
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from 'vite';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const output=process.env.COMBAT_VALIDATION_DIR || 'simulation/phase1.local/screens';
mkdirSync(output,{recursive:true});
// 이 서버에서만 연습 교전의 시작 덱과 장비를 고정한다. 전투 입력·저장·예고·정산은 그대로 사용한다.
const server=await createServer({server:{host:'127.0.0.1',port:0,hmr:false,watch:null},plugins:[{
  name:'p1-screen-fixtures',enforce:'pre',
  transform(source,id) {
    if(!id.endsWith('/run/debug/dFixture.ts')) return;
    return source.replace('  const items = params.get',`
    if (params.has('case')) {
      const test=params.get('case');
      const round=test==='shock'?'pulse_shock_round':test==='early'?'reinforced':'standard';
      run.copies=Array.from({length:15},(_,id)=>({round,id,...(test==='shock'?{mod:'rapid'}:{})}));
      run.standardCount=round==='standard'?15:0;
      run.ownedAmmo=round==='standard'?{}:{[round]:15};
      run.attachments={grip:test==='return'?'returnGrip':'burnGrip',barrel:'standardBarrel',
        rail:'focusedFlashlight',muzzle:'capacitorCoil',optic:'pistolScope',magazine:run.attachments.magazine};
      run.ownedAttachments=Object.values(run.attachments);
      run.attachmentLevels={pistolScope:12,focusedFlashlight:2,...(test!=='return'?{burnGrip:1}:{})};
    }
    const items = params.get`);
  },
}]});
await server.listen();
const base='http://127.0.0.1:'+server.httpServer.address().port+'/Zombie-Shot/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
const errors=[];
const emptyOnly=process.argv.includes('--desktop-empty');
try {
  for(const phone of emptyOnly?[false]:[false,true]) {
    const page=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1440,height:900},hasTouch:phone,isMobile:phone});
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    page.setDefaultTimeout(90000);
    const at=s=>page.locator(s);
    const press=async l=>l[phone?'tap':'click']();
    const pick=async n=>{
      for(let i=0;i<n;i++) await press(at('[data-copy][aria-pressed=false]').first());
    };
    const snap=async name=>{
      await page.waitForTimeout(180);
      assert.ok(await page.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth),name);
      const view=await at('.lab-slots').evaluate(el=>{
        el.scrollIntoView({block:'center'});
        return [...el.querySelectorAll('[data-round-id]')].map(b=>[b.innerText,b.scrollWidth-b.clientWidth]);
      });
      console.log(phone?'세로':'PC',name,JSON.stringify(view));
      await page.screenshot({path:output+'/'+(phone?'m':'d')+'-'+name+'.png'});
    };
    const begin=async()=>{
      if(await at('[data-enter]').count()) await press(at('[data-enter]'));
      await at('[data-fire]').waitFor({state:'attached'});
      if(phone) await press(at('[data-view=load]'));
      await at('[data-copy]:enabled').first().waitFor();
      await page.waitForTimeout(600);
    };
    for(const test of ['burn','return','shock','early']){
      const early=test==='early';
      await page.goto(base+'?runDebug=1&operation=d&encounter='+(early?1:11)+'&chamber=1&case='+test+'&capacity='+(early?6:4)+'&seed=P1-'+test+'#continue');
      await begin();
      if(test==='burn') {
        // 첫 WebGL 프레임을 포함하도록 장전 입력이 실제로 처리된 뒤 비운다.
        await pick(1);
        await press(at('[data-empty]'));
        assert.equal(await at('[data-copy][aria-pressed=true]').count(),0);
        await snap('empty');
        if(emptyOnly) break;
      }
      await pick(early?6:3);
      if(early){
        assert.ok(await at('[data-unfired]').count());
        await at('[data-slot="5"]').scrollIntoViewIfNeeded();
        await snap('early');
        continue;
      }
      assert.match(await at('.plan-summary').innerText(),/부분 3\/4/);
      if(test==='shock'){
        assert.match(await at('.lab-slots').innerText(),/턴당 \+6/);
        await snap('shock');
        continue;
      }
      await press(at('[data-carry]'));
      assert.equal(await at('[data-final-round]').getAttribute('data-slot'),'1');
      if(test==='burn'){
        assert.equal(await at('[data-final-round] .exhaust-mark').innerText(),'소진');
        await snap('partial');
      }
      await press(at('[data-fire]'));
      await page.waitForFunction(()=>Object.keys(sessionStorage).some(k=>k.startsWith('six.practice') && JSON.parse(sessionStorage.getItem(k)).inFlight?.length));
      await page.reload({ waitUntil: "domcontentloaded" });
      await begin();
      assert.equal(await at('[data-chamber]').getAttribute('data-round-id'),'standard');
      await pick(4);
      await press(at('[data-carry]'));
      assert.match(await at('.plan-summary').innerText(),/정규 4\/4/);
      if(test==='return') assert.equal(await at('[data-chamber] .exhaust-mark').innerText(),'회송');
      await snap(test);
    }
    await page.close();
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  await server.close();
}
